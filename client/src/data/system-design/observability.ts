import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Observability is how well you can tell what a running system is doing from the signals it emits. Monitoring answers questions you thought of in advance, such as “is the error rate above 1%?”. Observability also lets you answer new ones during an incident, such as “why are payments slow only for Android users in Đà Nẵng?”.',
      'Three kinds of signal do most of the work. Metrics are numbers over time, cheap to keep and ideal for dashboards and alerts. Logs are records of individual events, rich in detail. Traces follow one request through every service it touches.',
    ],
    [
      'Khả năng quan sát (observability) là mức độ bạn có thể biết một hệ thống đang chạy làm gì từ những tín hiệu nó phát ra. Giám sát (monitoring) trả lời những câu hỏi đã nghĩ trước, như “tỉ lệ lỗi có vượt 1% không?”. Khả năng quan sát còn cho phép trả lời những câu hỏi mới giữa lúc có sự cố, như “vì sao thanh toán chỉ chậm với người dùng Android ở Đà Nẵng?”.',
      'Ba loại tín hiệu làm phần lớn công việc. Chỉ số (metric) là các con số theo thời gian, lưu rẻ và hợp với bảng điều khiển và cảnh báo. Log là bản ghi của từng sự kiện riêng lẻ, giàu chi tiết. Trace theo chân một yêu cầu qua mọi dịch vụ nó đi qua.',
    ],
  ),

  how_it_works: prose(
    [
      'Metrics come in three types: counters that only go up, such as requests served; gauges that go up and down, such as queue depth; and histograms that record distributions, such as latency, from which percentiles are computed. Two short checklists help. For every service, watch RED: request rate, errors and duration. For every resource, watch USE: utilisation, saturation and errors.',
      'Logs are far more useful when they are structured, written as fields such as JSON rather than free text, and when every line carries the request’s trace ID, so all the lines for one request can be pulled together. Distributed tracing passes that trace ID along with each call; every service records a span with its start, duration and outcome, and the spans assemble into a timeline of the whole request. OpenTelemetry is the common standard for producing all three signals.',
      'Alerts should fire on symptoms users feel, not on causes. A service level objective such as “99.9% of requests succeed within 300 ms” defines an error budget, and the alert fires when that budget is being burned too fast. High CPU is worth a dashboard; it only deserves to wake someone at night if users are affected.',
    ],
    [
      'Chỉ số có ba loại: bộ đếm chỉ tăng, như số yêu cầu đã phục vụ; đồng hồ đo tăng giảm được, như độ dài hàng đợi; và histogram ghi lại phân bố, như độ trễ, từ đó tính ra các phân vị. Hai danh sách ngắn rất hữu ích. Với mỗi dịch vụ, theo dõi RED: tốc độ yêu cầu (rate), lỗi (errors) và thời gian xử lý (duration). Với mỗi tài nguyên, theo dõi USE: mức sử dụng (utilisation), mức bão hòa (saturation) và lỗi (errors).',
      'Log hữu ích hơn nhiều khi được cấu trúc hóa, viết thành các trường như JSON thay vì văn bản tự do, và khi mỗi dòng mang mã trace của yêu cầu, để mọi dòng của một yêu cầu được gom lại với nhau. Truy vết phân tán chuyển mã trace đó theo mỗi lời gọi; mỗi dịch vụ ghi một span với thời điểm bắt đầu, thời lượng và kết quả, và các span ghép thành dòng thời gian của cả yêu cầu. OpenTelemetry là tiêu chuẩn chung để tạo ra cả ba loại tín hiệu.',
      'Cảnh báo nên kích hoạt theo triệu chứng người dùng cảm nhận, không theo nguyên nhân. Một mục tiêu mức dịch vụ như “99,9% yêu cầu thành công trong 300 ms” xác định một ngân sách lỗi, và cảnh báo kích hoạt khi ngân sách đó bị tiêu quá nhanh. CPU cao đáng được đưa lên bảng điều khiển; nó chỉ đáng đánh thức ai đó lúc nửa đêm khi người dùng bị ảnh hưởng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A traditional herbal doctor, the thầy lang, examines a patient in three ways. He takes the pulse at the wrist: a few numbers that sum up the body’s state at a glance, like metrics. He asks about symptoms, meals and sleep in detail: the story of what happened, like logs. And he follows where the illness travels from one organ to the next: like a trace through services.',
      'A good doctor does not wait for the patient to collapse; a small change in the pulse is reason to look closer, just as an alert should fire when the error budget starts burning faster than usual, before users are badly hurt.',
    ],
    [
      'Thầy lang khám bệnh theo ba cách. Ông bắt mạch ở cổ tay: vài con số tóm gọn tình trạng cơ thể trong nháy mắt, giống chỉ số. Ông hỏi kỹ về triệu chứng, ăn uống và giấc ngủ: câu chuyện về những gì đã xảy ra, giống log. Và ông lần theo đường bệnh đi từ tạng này sang tạng khác: giống một trace đi qua các dịch vụ.',
      'Thầy giỏi không đợi tới khi người bệnh ngã quỵ; mạch hơi đổi đã là lý do để xem kỹ hơn, cũng như cảnh báo nên kích hoạt khi ngân sách lỗi bắt đầu bị tiêu nhanh hơn thường lệ, trước khi người dùng bị ảnh hưởng nặng.',
    ],
  ),

  architecture: prose(
    [
      'Each service sends metrics, logs and spans to an OpenTelemetry collector, which batches them and forwards each kind to its own store. Alert rules on the metrics database watch the error budget and page the on-call engineer, who then follows the trace ID from the alert into the matching logs and traces.',
    ],
    [
      'Mỗi dịch vụ gửi chỉ số, log và span tới một bộ thu thập OpenTelemetry, nơi gom lô rồi chuyển từng loại về kho riêng của nó. Các quy tắc cảnh báo trên cơ sở dữ liệu chỉ số theo dõi ngân sách lỗi và gọi kỹ sư trực, người sau đó lần theo mã trace từ cảnh báo vào log và trace tương ứng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'api', label: 'API', kind: 'service', x: 0, y: 0.4 },
      { id: 'orders', label: 'Order service', kind: 'service', x: 0, y: 1.8 },
      { id: 'collector', label: 'OTel collector', kind: 'service', x: 1.4, y: 1.1 },
      { id: 'metrics', label: 'Metrics DB', kind: 'database', x: 2.8, y: 0 },
      { id: 'logs', label: 'Log store', kind: 'database', x: 2.8, y: 1.1 },
      { id: 'traces', label: 'Trace store', kind: 'database', x: 2.8, y: 2.2 },
      { id: 'alerts', label: 'Alerting', kind: 'service', x: 4.2, y: 0, detail: ['SLO burn rules'] },
      { id: 'oncall', label: 'On-call engineer', kind: 'client', x: 4.2, y: 1.1 },
    ],
    edges: [
      { from: 'api', to: 'orders', kind: 'request', label: 'trace ID' },
      { from: 'api', to: 'collector', kind: 'async' },
      { from: 'orders', to: 'collector', kind: 'async' },
      { from: 'collector', to: 'metrics', kind: 'data' },
      { from: 'collector', to: 'logs', kind: 'data' },
      { from: 'collector', to: 'traces', kind: 'data' },
      { from: 'metrics', to: 'alerts', kind: 'request' },
      { from: 'alerts', to: 'oncall', kind: 'async', label: 'page' },
    ],
  },

  when_to_use: prose(
    [
      'Build observability in from the first service, not after the first outage. Use metrics for dashboards and alerts, logs for the detail of individual events and errors, and traces as soon as a request crosses more than two or three services. Define SLOs for every user-facing service and alert on them.',
    ],
    [
      'Hãy đưa khả năng quan sát vào ngay từ dịch vụ đầu tiên, đừng đợi tới sự cố đầu tiên. Dùng chỉ số cho bảng điều khiển và cảnh báo, log cho chi tiết của từng sự kiện và lỗi, và trace ngay khi một yêu cầu đi qua nhiều hơn hai ba dịch vụ. Đặt SLO cho mọi dịch vụ phục vụ người dùng và cảnh báo theo chúng.',
    ],
  ),

  figures: [
    figure(['Error budget at 99.9% over 30 days', 'Ngân sách lỗi ở mức 99,9% trong 30 ngày'], ['~43 minutes', '~43 phút'], ['0.1% of 43,200 minutes.', '0,1% của 43.200 phút.']),
    figure(['Logs at 2,000 requests a second', 'Log với 2.000 yêu cầu mỗi giây'], ['~200 GB / day', '~200 GB / ngày'], ['1 KB per request × 10⁵ seconds a day.', '1 KB mỗi yêu cầu × 10⁵ giây mỗi ngày.']),
  ],

  tradeoffs: [
    table(
      ['Metrics, logs and traces', 'Chỉ số, log và trace'],
      [['Signal', 'Tín hiệu'], ['Answers', 'Trả lời'], ['Cost', 'Chi phí']],
      [
        [['Metrics', 'Chỉ số'], ['Is something wrong, and since when?', 'Có gì bất thường không, từ lúc nào?'], ['Low, if labels stay few', 'Thấp, nếu ít nhãn']],
        [['Logs', 'Log'], ['What exactly happened in this event?', 'Chuyện gì đã xảy ra trong sự kiện này?'], ['High at volume; needs retention limits', 'Cao khi khối lượng lớn; cần giới hạn thời gian lưu']],
        [['Traces', 'Trace'], ['Where did this request spend its time?', 'Yêu cầu này tiêu tốn thời gian ở đâu?'], ['Moderate; usually sampled', 'Trung bình; thường chỉ lấy mẫu']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Alerting on causes such as CPU or memory, which wakes people for problems users never notice.',
      'Putting user IDs or URLs into metric labels, which multiplies the number of series and the bill.',
      'Unstructured log lines without a trace ID, which cannot be searched or joined during an incident.',
      'Logging passwords, tokens or personal data, which turns the log store into a security risk.',
      'So many noisy alerts that people stop reacting to them, including the one that matters.',
    ]],
    [[
      'Cảnh báo theo nguyên nhân như CPU hay bộ nhớ, đánh thức mọi người vì những vấn đề người dùng không hề nhận ra.',
      'Đưa mã người dùng hay URL vào nhãn của chỉ số, nhân số chuỗi dữ liệu và hóa đơn lên gấp bội.',
      'Dòng log không có cấu trúc và không có mã trace, không thể tìm kiếm hay ghép nối khi có sự cố.',
      'Ghi mật khẩu, token hay dữ liệu cá nhân vào log, biến kho log thành một rủi ro bảo mật.',
      'Quá nhiều cảnh báo nhiễu tới mức mọi người thôi phản ứng, kể cả với cảnh báo thực sự quan trọng.',
    ]],
  ),

  related: ['availability', 'resilience', 'microservices', 'latency-throughput', 'event-streaming'],
}

export default article
