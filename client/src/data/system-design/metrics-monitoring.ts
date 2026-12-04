import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A metrics monitoring system collects numbers such as CPU load, request rate, error count and queue depth from every machine and service, stores them as time series, draws them on dashboards and wakes someone up when they cross a line. It is the system you rely on when everything else is failing, so it must keep working during exactly the incidents it is meant to reveal.',
      'The design below covers 10,000 hosts and the services on them, about 10 million active time series, sampled every 10 seconds, kept at full resolution for two weeks and in summary form for a year.',
    ],
    [
      'Hệ thống giám sát metric thu thập những con số như tải CPU, tốc độ yêu cầu, số lỗi và độ dài hàng đợi từ mọi máy và mọi dịch vụ, lưu chúng thành chuỗi thời gian, vẽ chúng lên bảng điều khiển và đánh thức ai đó khi chúng vượt ngưỡng. Đó là hệ thống bạn trông cậy khi mọi thứ khác đang hỏng, nên nó phải tiếp tục chạy đúng trong những sự cố mà nó được dùng để phát hiện.',
      'Thiết kế dưới đây bao quát 10.000 máy chủ cùng các dịch vụ chạy trên đó, khoảng 10 triệu chuỗi thời gian đang hoạt động, lấy mẫu mỗi 10 giây, giữ ở độ phân giải đầy đủ trong hai tuần và ở dạng tóm tắt trong một năm.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Collect counters, gauges and histograms with labels such as service, host and region.',
        'Query by metric and label filters, with functions such as rate, sum by label and percentiles.',
        'Dashboards that refresh every few seconds.',
        'Alert rules evaluated continuously, with notifications routed to the owning team and grouped to avoid floods.',
      ]],
      [[
        'Thu thập bộ đếm (counter), giá trị tức thời (gauge) và biểu đồ phân bố (histogram) kèm nhãn như dịch vụ, máy chủ và vùng.',
        'Truy vấn theo tên metric và bộ lọc nhãn, với các hàm như tốc độ thay đổi, tổng theo nhãn và phân vị.',
        'Bảng điều khiển tự làm mới sau mỗi vài giây.',
        'Quy tắc cảnh báo được đánh giá liên tục, thông báo được chuyển tới đúng đội sở hữu và gom nhóm để tránh dồn dập.',
      ]],
    ),
    non_functional: prose(
      [[
        'Ingest about a million samples a second, with bursts.',
        'Alerts fire within a minute of the condition starting.',
        'The monitoring system stays up when the monitored systems are down; it must not share their failure modes.',
        'Recent data is queried in well under a second; year-old data may take a few seconds.',
      ]],
      [[
        'Nhận khoảng một triệu mẫu mỗi giây, kể cả lúc dồn dập.',
        'Cảnh báo được phát trong vòng một phút sau khi tình trạng bắt đầu.',
        'Hệ thống giám sát vẫn chạy khi các hệ thống được giám sát sập; nó không được chung kiểu hỏng với chúng.',
        'Dữ liệu gần đây được truy vấn trong chưa tới một giây; dữ liệu một năm trước có thể mất vài giây.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Ingest rate', 'Tốc độ nhận dữ liệu'], ['~1 million samples / s', '~1 triệu mẫu / giây'], ['10 million series ÷ 10-second interval.', '10 triệu chuỗi ÷ chu kỳ 10 giây.']),
      figure(['Raw storage, two weeks', 'Dung lượng thô, hai tuần'], ['~2 TB', '~2 TB'], ['1.2 million samples per series × 10 million × ~1.5 bytes after compression.', '1,2 triệu mẫu mỗi chuỗi × 10 triệu × ~1,5 byte sau nén.']),
      figure(['Compressed sample size', 'Kích thước một mẫu sau nén'], ['~1.5 bytes', '~1,5 byte'], ['Delta-of-delta timestamps and XOR-encoded values, against 16 bytes raw.', 'Dấu thời gian mã hóa hiệu của hiệu và giá trị mã hóa XOR, so với 16 byte thô.']),
      figure(['One year of 5-minute rollups', 'Một năm dữ liệu tóm tắt 5 phút'], ['~1.5 TB', '~1,5 TB'], ['105,000 points per series × 10 million × min, max, sum and count.', '105.000 điểm mỗi chuỗi × 10 triệu × min, max, tổng và số lượng.']),
    ],
    notes: prose(
      [
        'Writes dominate: a million small appends a second, almost never updated, read mostly as recent ranges. That favours a specialised time-series store that appends to in-memory chunks and compresses heavily, rather than a general database that indexes every row.',
      ],
      [
        'Lượt ghi chiếm phần lớn: một triệu lần ghi nối nhỏ mỗi giây, gần như không bao giờ bị sửa, và chủ yếu được đọc theo những khoảng thời gian gần đây. Điều đó nghiêng hẳn về một kho chuỗi thời gian chuyên dụng ghi nối vào các khối trong bộ nhớ và nén mạnh, thay vì một cơ sở dữ liệu đa năng đánh chỉ mục cho từng dòng.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/write [{ name, labels{}, timestamp, value }]', purpose: text(['Batched push from agents; collectors may also pull from each service’s /metrics endpoint.', 'Tác tử đẩy dữ liệu theo lô; bộ thu cũng có thể kéo từ điểm /metrics của từng dịch vụ.']) },
    { signature: 'GET /v1/query?expr=…&start=…&end=…&step=…', purpose: text(['Evaluates an expression over a range, for dashboards and ad hoc analysis.', 'Tính một biểu thức trên một khoảng thời gian, cho bảng điều khiển và phân tích tùy ý.']) },
    { signature: 'PUT /v1/rules/{name} { expr, for, severity, team }', purpose: text(['Defines an alert: fire when the expression holds continuously for the given duration.', 'Định nghĩa một cảnh báo: phát khi biểu thức đúng liên tục trong khoảng thời gian đã cho.']) },
  ],

  data_model: [
    {
      name: 'Series',
      fields: ['series_id', 'metric name', 'labels (sorted key=value pairs)'],
      note: text(['An inverted index from each label pair to series IDs answers filters such as service="cart", region="hn".', 'Một chỉ mục ngược từ mỗi cặp nhãn tới các mã chuỗi trả lời những bộ lọc như service="cart", region="hn".']),
    },
    {
      name: 'Chunk',
      fields: ['series_id', 'start_time', 'end_time', 'compressed samples (~2 hours)'],
      note: text(['Immutable once closed; blocks of chunks are compacted and later downsampled.', 'Bất biến khi đã đóng; các khối chunk được nén gộp và về sau được giảm độ phân giải.']),
    },
  ],

  architecture: prose(
    [
      'An agent on each host collects local metrics and scrapes services, then sends batches to a fleet of ingesters behind a load balancer. Ingesters are sharded by series ID; each appends samples to in-memory chunks, writes a write-ahead log for safety, and every two hours flushes compressed blocks to object storage. A compactor merges blocks and produces 5-minute and 1-hour rollups. The query service reads recent data from ingesters and older data from object storage. A separate rule evaluator runs alert queries every 30 seconds and sends firing alerts to an alert manager, which groups, silences and routes them.',
    ],
    [
      'Một tác tử trên mỗi máy chủ thu metric tại chỗ và kéo dữ liệu từ các dịch vụ, rồi gửi theo lô tới một đội ingester phía sau bộ cân bằng tải. Ingester được chia mảnh theo mã chuỗi; mỗi ingester ghi nối mẫu vào các chunk trong bộ nhớ, ghi nhật ký ghi trước cho an toàn, và cứ hai giờ đẩy các khối đã nén sang kho đối tượng. Một bộ nén gộp (compactor) gộp các khối và sinh dữ liệu tóm tắt theo 5 phút và 1 giờ. Dịch vụ truy vấn đọc dữ liệu gần đây từ ingester và dữ liệu cũ hơn từ kho đối tượng. Một bộ đánh giá quy tắc riêng chạy các truy vấn cảnh báo mỗi 30 giây và gửi cảnh báo đang phát tới bộ quản lý cảnh báo, nơi chúng được gom nhóm, tạm tắt và chuyển đi.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'agents', label: 'Host agents', kind: 'client', x: 0, y: 1, detail: ['×10,000'] },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1.2, y: 1 },
      { id: 'ingest', label: 'Ingesters', kind: 'service', x: 2.4, y: 1, detail: ['sharded by series', 'WAL + memory chunks'] },
      { id: 'blocks', label: 'Block storage', kind: 'storage', x: 3.7, y: 1, detail: ['2-hour blocks'] },
      { id: 'compact', label: 'Compactor', kind: 'service', x: 3.7, y: 2.4, detail: ['5 min, 1 h rollups'] },
      { id: 'query', label: 'Query service', kind: 'service', x: 3.7, y: -0.4 },
      { id: 'rules', label: 'Rule evaluator', kind: 'service', x: 5, y: -0.4, detail: ['every 30 s'] },
      { id: 'alerts', label: 'Alert manager', kind: 'external', x: 5, y: 1, detail: ['group, route, page'] },
    ],
    edges: [
      { from: 'agents', to: 'lb', kind: 'request', label: 'batches' },
      { from: 'lb', to: 'ingest', kind: 'request' },
      { from: 'ingest', to: 'blocks', kind: 'data', label: 'flush' },
      { from: 'compact', to: 'blocks', kind: 'data' },
      { from: 'query', to: 'ingest', kind: 'request', label: 'recent' },
      { from: 'query', to: 'blocks', kind: 'data', label: 'older' },
      { from: 'rules', to: 'query', kind: 'request' },
      { from: 'rules', to: 'alerts', kind: 'async', label: 'firing' },
    ],
  },

  deep_dives: [
    {
      title: text(['Storing time series compactly', 'Lưu chuỗi thời gian thật gọn']),
      body: prose(
        [
          'Samples in one series arrive at nearly regular intervals and change slowly. Storing the difference between consecutive time gaps, usually zero, takes a bit or two; XOR-ing each value with the previous one leaves mostly zero bits, which also encode in a few bits. Together they bring a 16-byte sample down to about 1.5 bytes, which is what makes keeping recent data in memory affordable.',
          'Chunks of about two hours per series are the unit of storage. Recent chunks stay in memory and in the write-ahead log; older ones are immutable files in object storage, cheap and easy to replicate.',
          'Downsampling keeps the long tail affordable. After two weeks, each series is reduced to one point per five minutes, holding the minimum, maximum, sum and count of the raw samples it replaces, so averages and peaks can still be computed exactly. After three months the five-minute points become hourly ones. The query service picks the coarsest resolution that still gives enough points for the requested range.',
        ],
        [
          'Các mẫu trong một chuỗi đến với khoảng cách gần như đều và thay đổi chậm. Lưu hiệu giữa hai khoảng thời gian liên tiếp, thường bằng không, chỉ tốn một hai bit; XOR mỗi giá trị với giá trị trước để lại phần lớn là bit 0, cũng mã hóa được trong vài bit. Gộp lại, chúng đưa một mẫu 16 byte xuống còn khoảng 1,5 byte, và đó là điều khiến việc giữ dữ liệu gần đây trong bộ nhớ trở nên khả thi.',
          'Mỗi chunk dài khoảng hai giờ cho một chuỗi là đơn vị lưu trữ. Chunk gần đây nằm trong bộ nhớ và nhật ký ghi trước; chunk cũ hơn là những tệp bất biến trong kho đối tượng, rẻ và dễ nhân bản.',
          'Giảm độ phân giải giữ cho phần dữ liệu cũ có chi phí chấp nhận được. Sau hai tuần, mỗi chuỗi được rút xuống còn một điểm cho mỗi năm phút, giữ giá trị nhỏ nhất, lớn nhất, tổng và số lượng của các mẫu thô mà nó thay thế, nên trung bình và đỉnh vẫn tính chính xác được. Sau ba tháng, các điểm năm phút lại được gộp thành điểm theo giờ. Dịch vụ truy vấn chọn độ phân giải thô nhất mà vẫn cho đủ điểm với khoảng thời gian được hỏi.',
        ],
      ),
    },
    {
      title: text(['Cardinality', 'Lực lượng nhãn (cardinality)']),
      body: prose(
        [
          'Every distinct combination of label values is a new series. A label such as user_id or request_id turns one metric into millions of series, exhausting ingester memory and the index. Cardinality explosions are the most common way such systems fall over.',
          'Defences: reject or drop labels known to be unbounded, cap series per metric and per tenant, show each team its series count, and send per-request detail to logs or traces instead of metrics.',
        ],
        [
          'Mỗi tổ hợp giá trị nhãn khác nhau là một chuỗi mới. Một nhãn như user_id hay request_id biến một metric thành hàng triệu chuỗi, làm cạn bộ nhớ của ingester và chỉ mục. Bùng nổ lực lượng nhãn là cách phổ biến nhất khiến những hệ thống như thế này sụp đổ.',
          'Cách phòng: từ chối hoặc bỏ những nhãn biết trước là không có giới hạn, đặt trần số chuỗi cho mỗi metric và mỗi bên dùng, cho mỗi đội thấy số chuỗi của mình, và đưa chi tiết theo từng yêu cầu vào log hoặc trace thay vì metric.',
        ],
      ),
    },
    {
      title: text(['Alerts people trust', 'Cảnh báo mà người ta tin']),
      body: prose(
        [
          'An alert should require action. Rules use a “for” duration so a single spike does not page anyone, and they alert on symptoms users feel, such as error rate or latency against an objective, rather than on every cause. The alert manager groups many firing alerts from one incident into one notification and lets on-call engineers silence known issues.',
          'The monitoring system watches itself too: a “dead man’s switch” alert fires continuously, and an outside service pages someone if it ever stops arriving.',
        ],
        [
          'Một cảnh báo phải đòi hỏi hành động. Quy tắc dùng khoảng thời gian “for” để một đỉnh nhọn đơn lẻ không gọi ai dậy, và cảnh báo dựa trên triệu chứng người dùng cảm nhận được, như tỉ lệ lỗi hay độ trễ so với mục tiêu, thay vì mọi nguyên nhân. Bộ quản lý cảnh báo gom nhiều cảnh báo đang phát của cùng một sự cố thành một thông báo và cho kỹ sư trực tạm tắt những vấn đề đã biết.',
          'Hệ thống giám sát cũng tự theo dõi chính mình: một cảnh báo “công tắc người chết” phát liên tục, và một dịch vụ bên ngoài gọi người trực nếu nó bao giờ ngừng tới.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Along the Red River, water-level gauges have been read at fixed hours for generations, and the readings are written into flood logs. Officials do not need every reading from fifty years ago; they keep the daily peaks for history and the hourly readings for the current season, which is downsampling and retention.',
      'Alarm levels one, two and three are the alert rules: a level is declared only when the water stays above the mark, not for a passing wave, which is the “for” duration. And the gauge post must stand when the dyke is threatened, the very moment it is most needed, just as monitoring must survive the outage it reports.',
    ],
    [
      'Dọc sông Hồng, cột thủy chí được đọc vào những giờ cố định từ bao đời nay, và số đo được ghi vào sổ theo dõi lũ. Người ta không cần mọi số đo của năm mươi năm trước; họ giữ đỉnh lũ từng ngày cho lịch sử và số đo từng giờ cho mùa này, đó là giảm độ phân giải và thời hạn lưu giữ.',
      'Báo động cấp một, cấp hai, cấp ba là các quy tắc cảnh báo: một cấp chỉ được công bố khi nước nằm trên vạch một thời gian, chứ không vì một con sóng thoáng qua, đó là khoảng thời gian “for”. Và cột thủy chí phải đứng vững khi đê bị đe dọa, đúng lúc người ta cần nó nhất, cũng như hệ thống giám sát phải sống sót qua sự cố mà nó báo.',
    ],
  ),

  tradeoffs: [
    table(
      ['Pull or push collection', 'Thu thập kiểu kéo hay đẩy'],
      [['Aspect', 'Khía cạnh'], ['Pull (scrape)', 'Kéo (scrape)'], ['Push', 'Đẩy']],
      [
        [['Knows a target is down', 'Biết một đích đã chết'], ['Yes, the scrape fails', 'Có, lần kéo thất bại'], ['Only by noticing silence', 'Chỉ khi để ý thấy im lặng']],
        [['Short-lived jobs', 'Tác vụ sống ngắn'], ['May finish before a scrape', 'Có thể xong trước khi bị kéo'], ['Push before exit', 'Đẩy trước khi thoát']],
        [['Network setup', 'Cấu hình mạng'], ['Collector must reach every target', 'Bộ thu phải với tới mọi đích'], ['Targets reach one endpoint', 'Các đích chỉ cần với tới một điểm']],
        [['Load control', 'Kiểm soát tải'], ['Collector sets the pace', 'Bộ thu quyết định nhịp'], ['Senders can flood the system', 'Bên gửi có thể làm ngập hệ thống']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Unbounded labels such as user ID that explode the number of series.',
      'Averaging percentiles across hosts, which is mathematically meaningless; aggregate histograms, then compute percentiles.',
      'Running monitoring on the same cluster it monitors, so it dies in the same outage.',
      'Alerting on every cause, so on-call engineers learn to ignore pages.',
    ]],
    [[
      'Nhãn không giới hạn như mã người dùng làm bùng nổ số chuỗi.',
      'Lấy trung bình các phân vị giữa nhiều máy, điều vô nghĩa về mặt toán học; hãy gộp histogram trước rồi mới tính phân vị.',
      'Chạy hệ thống giám sát trên chính cụm mà nó giám sát, nên nó chết cùng sự cố.',
      'Cảnh báo cho mọi nguyên nhân, khiến kỹ sư trực học cách phớt lờ các cuộc gọi.',
    ]],
  ),

  related: ['observability', 'availability', 'object-storage', 'sharding', 'batch-stream-processing'],
}

export default article
