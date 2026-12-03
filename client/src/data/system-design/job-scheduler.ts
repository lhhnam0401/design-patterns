import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A distributed job scheduler runs work at the right time: send this reminder at 9:00 tomorrow, generate every customer’s invoice on the first of the month, retry this failed webhook in five minutes. On one machine, cron does the job. Across a company it must hold millions of schedules, survive machines dying in the middle of a job, never run a job twice when that would hurt, and stop one noisy team from starving everyone else.',
      'The design below is a shared internal service holding 100 million scheduled jobs, of which 10 million fire on a typical day, with bursts of several million at the top of popular hours.',
    ],
    [
      'Bộ lập lịch công việc phân tán chạy việc đúng lúc: gửi lời nhắc này lúc 9 giờ sáng mai, tạo hóa đơn cho mọi khách hàng vào ngày đầu tháng, thử lại webhook bị lỗi này sau năm phút. Trên một máy, cron làm được việc đó. Ở quy mô cả công ty, nó phải giữ hàng triệu lịch, sống sót khi máy chết giữa chừng một công việc, không bao giờ chạy một việc hai lần khi điều đó gây hại, và không để một đội ồn ào làm những đội khác bị bỏ đói.',
      'Thiết kế dưới đây là một dịch vụ nội bộ dùng chung giữ 100 triệu công việc theo lịch, trong đó 10 triệu việc tới hạn vào một ngày bình thường, với những đợt dồn hàng triệu việc vào đầu các giờ phổ biến.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Schedule a one-off job at a time, or a recurring job by cron expression and time zone.',
        'Deliver each due job to a worker pool, which runs it by calling a handler.',
        'Retry failures with backoff, up to a limit, then move the job to a dead-letter list.',
        'Cancel or pause jobs, and show each job’s run history.',
      ]],
      [[
        'Đặt lịch một việc chạy một lần vào một thời điểm, hoặc một việc định kỳ theo biểu thức cron và múi giờ.',
        'Giao mỗi việc tới hạn cho một nhóm worker, nơi việc được chạy bằng cách gọi một hàm xử lý.',
        'Thử lại khi lỗi với thời gian chờ tăng dần, tới một giới hạn, rồi chuyển việc vào danh sách thư chết (dead letter).',
        'Hủy hoặc tạm dừng việc, và hiển thị lịch sử chạy của từng việc.',
      ]],
    ),
    non_functional: prose(
      [[
        'A job starts within a few seconds of its due time.',
        'At-least-once execution, with an idempotency key so handlers can make it effectively once.',
        'No single point of failure; a scheduler node can die at any moment.',
        'Fairness between tenants: one team’s burst must not delay others for long.',
      ]],
      [[
        'Một việc bắt đầu trong vòng vài giây sau thời điểm tới hạn.',
        'Chạy ít nhất một lần, kèm khóa lũy đẳng để hàm xử lý biến nó thành về thực chất đúng một lần.',
        'Không có điểm hỏng duy nhất; một nút lập lịch có thể chết bất cứ lúc nào.',
        'Công bằng giữa các bên dùng: đợt dồn việc của một đội không được làm chậm các đội khác quá lâu.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Average firing rate', 'Tốc độ tới hạn trung bình'], ['~120 / s', '~120 / giây'], ['10 million jobs a day ÷ 86,400 s.', '10 triệu việc mỗi ngày ÷ 86.400 giây.']),
      figure(['Peak firing rate', 'Tốc độ tới hạn cao điểm'], ['~50,000 / s', '~50.000 / giây'], ['3 million jobs due at 09:00, spread over one minute.', '3 triệu việc tới hạn lúc 9:00, dàn trải trong một phút.']),
      figure(['Schedule storage', 'Dung lượng lưu lịch'], ['~50 GB', '~50 GB'], ['100 million jobs × about 500 bytes.', '100 triệu việc × khoảng 500 byte.']),
      figure(['Run history', 'Lịch sử chạy'], ['~1.5 TB a year', '~1,5 TB mỗi năm'], ['10 million runs a day × 400 bytes × 365.', '10 triệu lượt chạy mỗi ngày × 400 byte × 365.']),
    ],
    notes: prose(
      [
        'Average load is tiny; the design problem is the peak. Humans pick round times, so millions of jobs share the same minute. The scheduler must find due jobs cheaply, hand them out fast, and let workers absorb the burst through a queue rather than all at once.',
      ],
      [
        'Tải trung bình rất nhỏ; bài toán thiết kế nằm ở lúc cao điểm. Con người hay chọn giờ tròn, nên hàng triệu việc chung một phút. Bộ lập lịch phải tìm việc tới hạn với chi phí thấp, giao đi thật nhanh, và để worker hấp thụ đợt dồn qua một hàng đợi thay vì nhận tất cả cùng lúc.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/jobs { tenant, handler, payload, run_at | cron, tz, idempotency_key } → { job_id }', purpose: text(['Creates a one-off or recurring job. The key makes a repeated create return the same job.', 'Tạo một việc chạy một lần hoặc định kỳ. Khóa giúp lần tạo lặp lại trả về đúng việc cũ.']) },
    { signature: 'DELETE /v1/jobs/{id}', purpose: text(['Cancels future runs; a run already in progress finishes.', 'Hủy các lượt chạy sau; lượt đang chạy vẫn chạy cho xong.']) },
    { signature: 'GET /v1/jobs/{id}/runs → [{ run_id, started_at, status, attempt }]', purpose: text(['Run history for debugging and audit.', 'Lịch sử chạy để gỡ lỗi và kiểm tra.']) },
  ],

  data_model: [
    {
      name: 'Job',
      fields: ['job_id', 'tenant', 'handler', 'payload JSON', 'cron TEXT NULL', 'tz', 'next_run_at TIMESTAMP', 'status'],
      note: text(['Indexed by (next_run_at, shard), so finding due jobs is a range scan, never a full scan.', 'Đánh chỉ mục theo (next_run_at, shard), nên tìm việc tới hạn là quét một khoảng chứ không phải quét toàn bộ.']),
    },
    {
      name: 'Run',
      fields: ['run_id', 'job_id', 'scheduled_for', 'attempt', 'lease_owner', 'lease_expires_at', 'status'],
      note: text(['(job_id, scheduled_for) is unique, so the same occurrence can never be enqueued twice.', '(job_id, scheduled_for) là duy nhất, nên cùng một lần tới hạn không bao giờ bị đưa vào hàng đợi hai lần.']),
    },
  ],

  architecture: prose(
    [
      'Clients create jobs through the API, which writes them to a sharded jobs database. Scheduler nodes each own a set of shards, assigned through a coordination service. Every second a node scans its shards for jobs due in the next few seconds, inserts a Run row, which fails harmlessly if another node already did, and pushes the run into a per-tenant queue. Workers pull from the queues with a lease, call the handler, and report the outcome. For recurring jobs the scheduler computes and stores the next run time in the same transaction.',
    ],
    [
      'Client tạo việc qua API; API ghi chúng vào một cơ sở dữ liệu công việc đã chia mảnh. Mỗi nút lập lịch sở hữu một tập mảnh, được phân qua một dịch vụ điều phối. Mỗi giây, một nút quét các mảnh của mình để tìm việc tới hạn trong vài giây tới, chèn một dòng Run, lần chèn này thất bại vô hại nếu nút khác đã làm rồi, và đẩy lượt chạy vào hàng đợi của từng bên dùng. Worker lấy việc từ hàng đợi kèm một lease, gọi hàm xử lý và báo kết quả. Với việc định kỳ, bộ lập lịch tính và lưu thời điểm chạy kế tiếp trong cùng giao dịch.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'clients', label: 'Client services', kind: 'client', x: 0, y: 0 },
      { id: 'api', label: 'Jobs API', kind: 'service', x: 1.2, y: 0 },
      { id: 'db', label: 'Jobs DB', kind: 'database', x: 2.4, y: 0, detail: ['sharded', 'index on next_run_at'] },
      { id: 'coord', label: 'Coordinator', kind: 'database', x: 2.4, y: 1.5, detail: ['shard leases'] },
      { id: 'sched', label: 'Scheduler nodes', kind: 'service', x: 3.6, y: 0.75, detail: ['scan due, enqueue'] },
      { id: 'queue', label: 'Per-tenant queues', kind: 'queue', x: 4.8, y: 0.75 },
      { id: 'workers', label: 'Workers', kind: 'service', x: 4.8, y: 2.1, detail: ['lease, run, ack'] },
    ],
    edges: [
      { from: 'clients', to: 'api', kind: 'request', label: 'create job' },
      { from: 'api', to: 'db', kind: 'data' },
      { from: 'sched', to: 'db', kind: 'data', label: 'due jobs' },
      { from: 'sched', to: 'coord', kind: 'request' },
      { from: 'sched', to: 'queue', kind: 'async', label: 'runs' },
      { from: 'queue', to: 'workers', kind: 'async' },
    ],
  },

  deep_dives: [
    {
      title: text(['Finding due jobs', 'Tìm việc tới hạn']),
      body: prose(
        [
          'Scanning 100 million rows every second is impossible; scanning an index on next_run_at for “due before now + 5 s” is cheap, and splitting the table into shards lets many scheduler nodes scan in parallel. Each shard has exactly one owner at a time, held as a lease in the coordinator, so two nodes do not race over the same rows.',
          'An alternative is a timing wheel or a sorted set per shard in memory, loaded from the database for the next hour. It answers “what is due now” in constant time and refills in the background, at the cost of rebuilding the wheel when a node takes over a shard.',
        ],
        [
          'Quét 100 triệu dòng mỗi giây là không thể; quét một chỉ mục trên next_run_at cho điều kiện “tới hạn trước lúc này + 5 giây” thì rẻ, và chia bảng thành nhiều mảnh cho phép nhiều nút lập lịch quét song song. Mỗi mảnh chỉ có đúng một chủ tại một thời điểm, được giữ như một lease trong bộ điều phối, nên hai nút không tranh nhau cùng những dòng ấy.',
          'Một cách khác là bánh xe thời gian (timing wheel) hoặc một sorted set trong bộ nhớ cho mỗi mảnh, nạp từ cơ sở dữ liệu cho một giờ sắp tới. Nó trả lời “việc nào tới hạn bây giờ” trong thời gian hằng số và được nạp thêm ở phía sau, đổi lại phải dựng lại bánh xe khi một nút nhận một mảnh mới.',
        ],
      ),
    },
    {
      title: text(['Leases, retries and “exactly once”', 'Lease, thử lại và “đúng một lần”']),
      body: prose(
        [
          'A worker that takes a run gets a lease of, say, 60 seconds and must extend it while working. If the worker dies, the lease expires and the run becomes visible again for another worker. A worker that was only slow may also finish late, so the same run can execute twice. True exactly-once is not achievable across a network; what is achievable is at-least-once plus idempotent handlers, keyed by run ID.',
          'Failures retry with exponential backoff and jitter, so a broken downstream service is not hammered by thousands of synchronised retries. After the last attempt the run moves to a dead-letter list for a human to inspect.',
        ],
        [
          'Worker nhận một lượt chạy sẽ có một lease, chẳng hạn 60 giây, và phải gia hạn trong lúc làm. Nếu worker chết, lease hết hạn và lượt chạy lại hiện ra cho worker khác. Một worker chỉ chậm thôi cũng có thể làm xong muộn, nên cùng một lượt chạy có thể thực thi hai lần. Đúng một lần thật sự là điều không đạt được qua mạng; điều đạt được là ít nhất một lần cộng với hàm xử lý lũy đẳng, theo khóa là mã lượt chạy.',
          'Lỗi được thử lại với thời gian chờ tăng theo cấp số nhân cộng một khoảng ngẫu nhiên (jitter), để một dịch vụ phía sau đang hỏng không bị hàng nghìn lần thử đồng loạt dội vào. Sau lần thử cuối, lượt chạy được chuyển vào danh sách thư chết để con người xem xét.',
        ],
      ),
    },
    {
      title: text(['Fairness between tenants', 'Công bằng giữa các bên dùng']),
      body: prose(
        [
          'If a billing team schedules five million invoices at midnight in one shared queue, a reminder from another team waits behind all of them. Separate queues per tenant, served round-robin or by weighted fair queuing, keep a burst contained to the tenant that caused it. Per-tenant concurrency limits protect downstream systems, and jobs marked as low priority, such as reports, yield to time-sensitive ones.',
        ],
        [
          'Nếu đội tính tiền đặt lịch năm triệu hóa đơn lúc nửa đêm trong một hàng đợi dùng chung, một lời nhắc của đội khác phải chờ sau tất cả. Mỗi bên dùng một hàng đợi riêng, phục vụ xoay vòng hoặc theo hàng đợi công bằng có trọng số, giữ cho đợt dồn chỉ ảnh hưởng tới bên đã gây ra nó. Giới hạn số việc chạy đồng thời của từng bên bảo vệ các hệ thống phía sau, và những việc đánh dấu ưu tiên thấp, như báo cáo, nhường chỗ cho việc gấp về thời gian.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Vietnamese farmers have long planned their year by the 24 solar terms: sow the seedbed around Lập xuân, transplant before Thanh minh, harvest the fifth-month crop by Mang chủng. The calendar holds recurring jobs, each with its due date, and the household works through what is due without thinking about the rest of the year.',
      'If rain spoils a day’s work, it is done again a day or two later, a retry with backoff. If two sons both think they were told to fertilise the same field, the field must not get double the fertiliser, so they check the notch on the field post first: an idempotency key. And when the whole village needs the buffalo on the same morning, the buffalo is lent in turns so that no family’s field is left waiting all season, which is fair queuing between tenants.',
    ],
    [
      'Người nông dân Việt từ lâu đã lên kế hoạch cả năm theo 24 tiết khí: gieo mạ quanh tiết Lập xuân, cấy trước Thanh minh, gặt vụ chiêm theo Mang chủng. Cuốn lịch chứa những công việc định kỳ, mỗi việc có ngày tới hạn, và cả nhà làm lần lượt những việc đã tới hạn mà không phải nghĩ tới phần còn lại của năm.',
      'Nếu mưa làm hỏng việc của một ngày, việc đó được làm lại một hai hôm sau, là thử lại có thời gian chờ. Nếu hai người con đều tưởng mình được dặn bón phân cho cùng một thửa ruộng, thửa ruộng không được nhận gấp đôi phân, nên họ xem dấu khắc trên cọc ruộng trước: đó là khóa lũy đẳng. Và khi cả làng cùng cần con trâu vào một buổi sáng, trâu được cho mượn theo lượt để không nhà nào phải chờ cả mùa, đó là hàng đợi công bằng giữa các bên dùng.',
    ],
  ),

  tradeoffs: [
    table(
      ['Finding due jobs', 'Cách tìm việc tới hạn'],
      [['Approach', 'Cách làm'], ['Latency', 'Độ trễ'], ['Scale', 'Quy mô'], ['Weakness', 'Điểm yếu']],
      [
        [['Cron on one machine', 'Cron trên một máy'], ['Exact', 'Chính xác'], ['Thousands of jobs', 'Hàng nghìn việc'], ['Single point of failure', 'Điểm hỏng duy nhất']],
        [['Database index scan', 'Quét chỉ mục cơ sở dữ liệu'], ['About the scan interval', 'Khoảng bằng chu kỳ quét'], ['Hundreds of millions, sharded', 'Hàng trăm triệu, khi chia mảnh'], ['Polling load on the database', 'Tải hỏi vòng lên cơ sở dữ liệu']],
        [['In-memory timing wheel', 'Bánh xe thời gian trong bộ nhớ'], ['Milliseconds', 'Vài mili giây'], ['Bounded by memory per node', 'Giới hạn bởi bộ nhớ mỗi nút'], ['Rebuilt on failover', 'Phải dựng lại khi chuyển dự phòng']],
        [['Broker delayed messages', 'Thông điệp trễ của broker'], ['Good', 'Tốt'], ['Large', 'Lớn'], ['Hard to cancel or list jobs', 'Khó hủy hoặc liệt kê việc']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Running scheduled jobs from every application replica, so a cron job fires once per replica.',
      'Computing the next cron run in UTC for a job meant to run at 9:00 local time, which drifts with daylight saving.',
      'Non-idempotent handlers: a lease expiry during a slow run sends the invoice twice.',
      'Letting every job’s retry fire at the same instant after an outage, which knocks the recovering service down again.',
    ]],
    [[
      'Chạy công việc theo lịch từ mọi bản sao của ứng dụng, khiến một tác vụ cron chạy một lần trên mỗi bản sao.',
      'Tính lần chạy cron kế tiếp theo UTC cho một việc lẽ ra chạy lúc 9 giờ giờ địa phương, bị lệch theo giờ mùa hè.',
      'Hàm xử lý không lũy đẳng: lease hết hạn trong lúc chạy chậm khiến hóa đơn bị gửi hai lần.',
      'Để lần thử lại của mọi việc cùng nổ ra một lúc sau sự cố, đánh gục lại dịch vụ vừa mới hồi phục.',
    ]],
  ),

  related: ['message-queues', 'idempotency', 'sharding', 'consensus', 'resilience', 'notification-system'],
}

export default article
