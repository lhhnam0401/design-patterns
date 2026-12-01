import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Latency is how long one operation takes, usually in milliseconds. Throughput is how many operations finish per unit of time, usually per second. They are linked but not the same: a road can carry thousands of cars an hour while each car still takes twenty minutes to reach the end.',
      'Many design choices trade one for the other. Batching, buffering and queues raise throughput but make each item wait longer; answering every request immediately keeps latency low but uses resources less efficiently.',
    ],
    [
      'Độ trễ (latency) là thời gian một thao tác mất, thường tính bằng mili giây. Thông lượng (throughput) là số thao tác hoàn tất trong một đơn vị thời gian, thường là mỗi giây. Hai đại lượng liên quan nhưng không giống nhau: một con đường có thể chở hàng nghìn xe mỗi giờ trong khi mỗi xe vẫn mất hai mươi phút mới tới cuối đường.',
      'Nhiều lựa chọn thiết kế đổi cái này lấy cái kia. Gom lô (batching), đệm và hàng đợi làm tăng thông lượng nhưng khiến từng phần tử phải chờ lâu hơn; trả lời mọi yêu cầu ngay lập tức giữ độ trễ thấp nhưng dùng tài nguyên kém hiệu quả hơn.',
    ],
  ),

  how_it_works: prose(
    [
      'Little’s law ties the two together: requests in flight = throughput × latency. A service handling 2,000 requests a second at 50 ms each has about 100 requests in progress at any moment, so it needs at least 100 workers, threads or connections. Slow down every request to 500 ms and the same traffic needs 1,000.',
      'Latency should be reported as percentiles, not averages. The p50 is the typical request, the p99 is the slowest one in a hundred. Tails matter more than they look: if a page calls 100 backends and each is slow 1% of the time, 1 − 0.99¹⁰⁰ ≈ 63% of page loads hit at least one slow call.',
      'Queues explain why systems slow down sharply when busy. In the simplest queueing model, the time a request spends in the system is its service time divided by (1 − utilisation). At 50% utilisation a request takes twice its service time; at 90% it takes ten times as long. Running servers “efficiently” near full capacity is exactly what makes latency explode.',
    ],
    [
      'Định luật Little nối hai đại lượng: số yêu cầu đang xử lý = thông lượng × độ trễ. Một dịch vụ xử lý 2.000 yêu cầu mỗi giây, mỗi yêu cầu 50 ms, lúc nào cũng có khoảng 100 yêu cầu đang chạy, nên cần ít nhất 100 tiến trình, luồng hay kết nối. Nếu mỗi yêu cầu chậm lại thành 500 ms thì cùng lưu lượng đó cần tới 1.000.',
      'Độ trễ nên được báo theo phân vị (percentile), không theo trung bình. p50 là yêu cầu điển hình, p99 là yêu cầu chậm nhất trong một trăm. Phần đuôi quan trọng hơn vẻ ngoài: nếu một trang gọi 100 dịch vụ phía sau và mỗi dịch vụ chậm 1% số lần, thì 1 − 0,99¹⁰⁰ ≈ 63% lượt tải trang gặp ít nhất một lời gọi chậm.',
      'Lý thuyết hàng đợi giải thích vì sao hệ thống chậm hẳn đi khi bận. Trong mô hình hàng đợi đơn giản nhất, thời gian một yêu cầu nằm trong hệ thống bằng thời gian phục vụ chia cho (1 − mức sử dụng). Ở mức sử dụng 50%, yêu cầu mất gấp đôi thời gian phục vụ; ở 90%, mất gấp mười. Chạy máy chủ “hiệu quả” sát công suất tối đa chính là thứ làm độ trễ bùng nổ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a river crossing there are two ways over. The rowing boat leaves as soon as a few passengers step in and crosses quickly: low latency, but it carries only a handful of people an hour. The ferry waits until its deck is full of people and motorbikes, then crosses slowly: each passenger waits longer, yet far more people reach the other bank every hour. Waiting for the ferry to fill is batching.',
      'On a holiday, when the landing is crowded, queues form for both and waiting time grows much faster than the crowd does. That is high utilisation. And the passenger who arrives just as the ferry pulls away waits a whole crossing: that unlucky one is the p99.',
    ],
    [
      'Ở một bến sông có hai cách sang bờ bên kia. Con đò ngang nhổ sào ngay khi vài người bước lên và qua sông rất nhanh: độ trễ thấp, nhưng mỗi giờ chỉ chở được dăm người. Chiếc phà chờ tới khi boong đầy người và xe máy rồi mới chạy chậm rãi: mỗi người phải chờ lâu hơn, nhưng mỗi giờ có nhiều người sang bờ hơn hẳn. Chờ phà đầy chính là gom lô.',
      'Ngày lễ, bến đông người, cả đò lẫn phà đều xếp hàng và thời gian chờ tăng nhanh hơn nhiều so với lượng khách. Đó là mức sử dụng cao. Còn người tới bến đúng lúc phà vừa tách bến thì phải chờ trọn một chuyến: người kém may ấy chính là p99.',
    ],
  ),

  architecture: prose(
    [
      'The API answers reads from a cache within a millisecond to keep user-facing latency low. Writes that users do not need to wait for, such as activity events, go onto a queue; a worker collects them into batches of 500 and inserts each batch in one round trip, trading a few seconds of delay for far higher database throughput.',
    ],
    [
      'API trả lời lượt đọc từ cache trong vòng một mili giây để giữ độ trễ phía người dùng thấp. Những lượt ghi mà người dùng không cần chờ, như sự kiện hoạt động, được đẩy vào hàng đợi; một tiến trình gom chúng thành lô 500 bản ghi và chèn mỗi lô trong một vòng khứ hồi, đổi vài giây chậm trễ lấy thông lượng cơ sở dữ liệu cao hơn nhiều.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'api', label: 'API', kind: 'service', x: 1, y: 1, detail: ['p99 < 200 ms'] },
      { id: 'cache', label: 'Cache', kind: 'cache', x: 1, y: 0, detail: ['p99 ≈ 1 ms'] },
      { id: 'queue', label: 'Event queue', kind: 'queue', x: 2, y: 1 },
      { id: 'worker', label: 'Batch writer', kind: 'service', x: 3, y: 1, detail: ['500 rows per insert'] },
      { id: 'db', label: 'Events DB', kind: 'database', x: 4, y: 1 },
    ],
    edges: [
      { from: 'users', to: 'api', kind: 'request' },
      { from: 'api', to: 'cache', kind: 'data', label: 'reads' },
      { from: 'api', to: 'queue', kind: 'async', label: 'events' },
      { from: 'queue', to: 'worker', kind: 'async' },
      { from: 'worker', to: 'db', kind: 'data', label: 'bulk insert' },
    ],
  },

  when_to_use: prose(
    [
      'Optimise for latency when a person is waiting: page loads, search, checkout, chat. Optimise for throughput when work can wait a little: analytics, log shipping, emails, video encoding, nightly reports.',
      'Most systems need both, so separate them: keep the interactive path short and synchronous, and push bulk work onto queues where it can be batched.',
    ],
    [
      'Hãy tối ưu độ trễ khi có người đang chờ: tải trang, tìm kiếm, thanh toán, chat. Hãy tối ưu thông lượng khi công việc chờ được một chút: phân tích dữ liệu, chuyển log, gửi email, mã hóa video, báo cáo ban đêm.',
      'Phần lớn hệ thống cần cả hai, nên hãy tách chúng ra: giữ luồng tương tác ngắn và đồng bộ, còn đẩy việc khối lượng lớn vào hàng đợi để gom lô.',
    ],
  ),

  figures: [
    figure(['Requests in flight', 'Số yêu cầu đang xử lý'], ['100', '100'], ['2,000 / s × 0.05 s, by Little’s law.', '2.000 / giây × 0,05 giây, theo định luật Little.']),
    figure(['Pages hitting a slow call', 'Trang gặp ít nhất một lời gọi chậm'], ['63%', '63%'], ['100 backends, each slow 1% of the time.', '100 dịch vụ, mỗi dịch vụ chậm 1% số lần.']),
    figure(['Delay at 90% utilisation', 'Thời gian chờ ở mức sử dụng 90%'], ['10 × service time', '10 × thời gian phục vụ'], ['1 / (1 − 0.9) in a simple queue.', '1 / (1 − 0,9) trong một hàng đợi đơn giản.']),
  ],

  tradeoffs: [
    table(
      ['Techniques and their effect', 'Các kỹ thuật và tác động'],
      [['Technique', 'Kỹ thuật'], ['Throughput', 'Thông lượng'], ['Latency', 'Độ trễ']],
      [
        [['Batching', 'Gom lô'], ['Much higher: fewer round trips', 'Cao hơn nhiều: ít vòng khứ hồi hơn'], ['Higher: items wait for the batch', 'Cao hơn: phần tử phải chờ đủ lô']],
        [['Caching', 'Cache'], ['Higher: the source does less work', 'Cao hơn: nguồn dữ liệu làm ít việc hơn'], ['Lower on hits', 'Thấp hơn khi trúng cache']],
        [['Parallel calls', 'Gọi song song'], ['Unchanged or lower', 'Không đổi hoặc thấp hơn'], ['Lower: the slowest call sets the pace', 'Thấp hơn: lời gọi chậm nhất quyết định']],
        [['Async queue', 'Hàng đợi bất đồng bộ'], ['Higher and steadier', 'Cao hơn và đều hơn'], ['Lower for the caller, higher for the work', 'Thấp hơn cho bên gọi, cao hơn cho công việc']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Reporting averages: a 40 ms mean can hide a p99 of two seconds.',
      'Load-testing at low concurrency, which never reveals the queueing behaviour of a busy system.',
      'Planning capacity for 90% utilisation, where small bursts produce long queues.',
      'Long chains of synchronous calls, where each hop adds its own latency and its own tail.',
      'Measuring only on the server and ignoring network time, retries and rendering on the client.',
    ]],
    [[
      'Báo cáo theo trung bình: con số 40 ms có thể che một p99 lên tới hai giây.',
      'Thử tải với ít yêu cầu đồng thời, nên không bao giờ thấy hành vi xếp hàng của một hệ thống bận rộn.',
      'Lên kế hoạch công suất cho mức sử dụng 90%, nơi chỉ một đợt tăng nhỏ cũng tạo hàng đợi dài.',
      'Chuỗi dài các lời gọi đồng bộ, mỗi chặng cộng thêm độ trễ và phần đuôi của riêng nó.',
      'Chỉ đo ở máy chủ mà bỏ qua thời gian mạng, các lần thử lại và việc hiển thị phía client.',
    ]],
  ),

  related: ['estimation', 'caching', 'message-queues', 'load-balancer', 'scalability'],
}

export default article
