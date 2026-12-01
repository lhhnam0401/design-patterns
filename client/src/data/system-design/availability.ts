import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Availability is the share of time a system answers requests correctly. It is usually written in “nines”: 99.9% availability allows about 8.76 hours of downtime a year, 99.99% only about 52 minutes. Each extra nine costs far more than the one before it, so the target should follow from what an outage really costs.',
      'Three terms are worth keeping apart. A service level indicator (SLI) is what you measure, such as the share of successful requests. A service level objective (SLO) is the target you aim for. A service level agreement (SLA) is a contract that promises a level to customers, with penalties if it is missed.',
    ],
    [
      'Tính sẵn sàng (availability) là tỉ lệ thời gian hệ thống trả lời yêu cầu đúng. Người ta thường viết nó bằng “số chín”: 99,9% cho phép ngừng khoảng 8,76 giờ mỗi năm, 99,99% chỉ còn khoảng 52 phút. Mỗi số chín thêm vào tốn kém hơn hẳn số chín trước, nên mục tiêu phải xuất phát từ cái giá thật của một lần gián đoạn.',
      'Có ba thuật ngữ nên phân biệt. Chỉ số mức dịch vụ (SLI) là thứ được đo, chẳng hạn tỉ lệ yêu cầu thành công. Mục tiêu mức dịch vụ (SLO) là con số cần đạt. Thỏa thuận mức dịch vụ (SLA) là hợp đồng cam kết một mức với khách hàng, kèm khoản phạt nếu không đạt.',
    ],
  ),

  how_it_works: prose(
    [
      'Availability comes from removing single points of failure. Every component that the request path cannot do without gets a redundant copy, a way to detect that the active copy has failed, and a way to switch over.',
      [
        'Active-passive: one copy serves while a standby waits. On failure the standby is promoted. Simple, but the switch takes time and the standby’s capacity sits idle.',
        'Active-active: every copy serves traffic all the time. Losing one only reduces capacity, provided the others have room to absorb its share.',
      ],
      'The arithmetic is worth knowing. Components in series multiply: a request that needs two services at 99.9% each succeeds 99.8% of the time. Redundant copies in parallel fail only together: two independent 99.9% copies give 1 − 0.001² = 99.9999%.',
      'Availability can also be written as MTBF / (MTBF + MTTR): mean time between failures over itself plus mean time to repair. Making failures rarer is hard; making recovery fast through automatic failover, quick rollbacks and good alerts is often the cheaper way to add a nine.',
    ],
    [
      'Tính sẵn sàng đến từ việc loại bỏ điểm lỗi đơn. Mọi thành phần mà luồng yêu cầu không thể thiếu đều cần một bản dự phòng, một cách phát hiện bản đang chạy đã hỏng, và một cách chuyển sang bản kia.',
      [
        'Active-passive: một bản phục vụ trong khi bản dự phòng chờ sẵn. Khi có sự cố, bản dự phòng được nâng lên. Đơn giản, nhưng việc chuyển đổi mất thời gian và công suất của bản dự phòng bị bỏ không.',
        'Active-active: mọi bản đều phục vụ cùng lúc. Mất một bản chỉ giảm công suất, miễn là các bản còn lại đủ sức gánh phần của nó.',
      ],
      'Phép tính đáng nhớ. Các thành phần nối tiếp nhân với nhau: một yêu cầu cần hai dịch vụ, mỗi dịch vụ sẵn sàng 99,9%, sẽ thành công 99,8% số lần. Các bản dự phòng song song chỉ hỏng khi hỏng cùng nhau: hai bản độc lập 99,9% cho 1 − 0,001² = 99,9999%.',
      'Tính sẵn sàng cũng có thể viết là MTBF / (MTBF + MTTR): thời gian trung bình giữa hai sự cố chia cho chính nó cộng thời gian trung bình để khắc phục. Làm sự cố hiếm hơn thì khó; làm việc khôi phục nhanh hơn nhờ tự động chuyển đổi, quay lui phiên bản nhanh và cảnh báo tốt thường là cách rẻ hơn để thêm một số chín.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the flood season, villages along the Red River keep watch on the dikes day and night. Guards work in rotating shifts at small watch posts, so there is never a moment with nobody on duty: that is redundancy. A guard who spots seepage raises the alarm and a reserve team rushes out with sandbags: detection and failover.',
      'Two lessons carry over directly. A dike is only as strong as its weakest stretch, just as components in series multiply their availability. And how quickly the sandbags arrive matters as much as how rarely the water breaks through: a short time to repair adds nines just as surely as fewer failures do.',
    ],
    [
      'Vào mùa lũ, các làng ven sông Hồng canh đê cả ngày lẫn đêm. Người canh đê chia phiên luân phiên ở những điếm canh nhỏ, nên không lúc nào không có người trực: đó là dự phòng. Người phát hiện mạch sủi thì báo động, đội ứng cứu lập tức mang bao cát tới: đó là phát hiện sự cố và chuyển đổi dự phòng.',
      'Có hai bài học dùng được ngay. Con đê chỉ vững bằng đoạn yếu nhất của nó, cũng như các thành phần nối tiếp nhân tính sẵn sàng với nhau. Và bao cát tới nhanh hay chậm quan trọng không kém việc nước ít khi tràn: thời gian khắc phục ngắn thêm số chín chắc chắn chẳng kém việc ít sự cố hơn.',
    ],
  ),

  architecture: prose(
    [
      'The service runs active-active in two availability zones, separate datacenters a few kilometres apart. The load balancer health-checks both and stops sending traffic to a zone that fails. The primary database in zone A replicates synchronously to a standby in zone B, so promoting the standby loses no committed data.',
    ],
    [
      'Dịch vụ chạy active-active ở hai vùng sẵn sàng (availability zone), là hai trung tâm dữ liệu riêng biệt cách nhau vài cây số. Bộ cân bằng tải kiểm tra sức khỏe cả hai vùng và ngừng gửi lưu lượng tới vùng gặp sự cố. Cơ sở dữ liệu chính ở vùng A nhân bản đồng bộ sang bản dự phòng ở vùng B, nên khi nâng bản dự phòng lên sẽ không mất dữ liệu đã cam kết.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1, y: 1, detail: ['health checks'] },
      { id: 'appA', label: 'App, zone A', kind: 'service', x: 2, y: 0 },
      { id: 'appB', label: 'App, zone B', kind: 'service', x: 2, y: 2 },
      { id: 'dbA', label: 'Primary, zone A', kind: 'database', x: 3.2, y: 0 },
      { id: 'dbB', label: 'Standby, zone B', kind: 'database', x: 3.2, y: 2 },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request' },
      { from: 'lb', to: 'appA', kind: 'request' },
      { from: 'lb', to: 'appB', kind: 'request' },
      { from: 'appA', to: 'dbA', kind: 'data' },
      { from: 'appB', to: 'dbA', kind: 'data' },
      { from: 'dbA', to: 'dbB', kind: 'replicates', label: 'synchronous' },
    ],
  },

  when_to_use: prose(
    [
      'Decide the target from the cost of downtime, then design for it:',
      [
        '99% (3.65 days a year) suits internal tools and batch jobs;',
        '99.9% suits most business applications;',
        '99.99% suits payments, logins and anything other services depend on;',
        'beyond that, expect multi-region designs and a large operations budget.',
      ],
    ],
    [
      'Hãy chọn mục tiêu dựa trên cái giá của thời gian ngừng, rồi thiết kế theo nó:',
      [
        '99% (3,65 ngày mỗi năm) hợp với công cụ nội bộ và tác vụ chạy theo lô;',
        '99,9% hợp với phần lớn ứng dụng kinh doanh;',
        '99,99% hợp với thanh toán, đăng nhập và mọi thứ các dịch vụ khác phụ thuộc vào;',
        'cao hơn nữa thì phải tính tới thiết kế nhiều khu vực và ngân sách vận hành lớn.',
      ],
    ],
  ),

  figures: [
    figure(['99.9% availability', 'Tính sẵn sàng 99,9%'], ['8.76 h / year', '8,76 giờ / năm'], ['About 43 minutes a month.', 'Khoảng 43 phút mỗi tháng.']),
    figure(['99.99% availability', 'Tính sẵn sàng 99,99%'], ['52.6 min / year', '52,6 phút / năm'], ['About 4.4 minutes a month.', 'Khoảng 4,4 phút mỗi tháng.']),
    figure(['Two 99.9% services in series', 'Hai dịch vụ 99,9% nối tiếp'], ['99.8%', '99,8%'], ['0.999 × 0.999.', '0,999 × 0,999.']),
    figure(['Two 99.9% copies in parallel', 'Hai bản 99,9% song song'], ['99.9999%', '99,9999%'], ['1 − 0.001², if failures are independent.', '1 − 0,001², nếu sự cố độc lập với nhau.']),
  ],

  tradeoffs: [
    table(
      ['Failover styles', 'Các kiểu chuyển đổi dự phòng'],
      [['Aspect', 'Khía cạnh'], ['Active-passive', 'Active-passive'], ['Active-active', 'Active-active']],
      [
        [['Capacity use', 'Sử dụng công suất'], ['Standby sits idle', 'Bản dự phòng nằm chờ'], ['All copies serve traffic', 'Mọi bản đều phục vụ']],
        [['Recovery', 'Khôi phục'], ['Seconds to minutes to promote', 'Vài giây tới vài phút để nâng cấp'], ['Near-instant: traffic shifts away', 'Gần như tức thì: lưu lượng tự dạt sang']],
        [['Data conflicts', 'Xung đột dữ liệu'], ['None: one writer', 'Không có: chỉ một nơi ghi'], ['Possible if every copy accepts writes', 'Có thể xảy ra nếu bản nào cũng nhận ghi']],
        [['Complexity', 'Độ phức tạp'], ['Lower', 'Thấp hơn'], ['Higher', 'Cao hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Correlated failures: two copies in the same rack, zone or deployment fail together, so the parallel maths no longer holds.',
      'Failover that has never been tested and fails on the day it is needed.',
      'Retries from every client during an outage, which multiply the load on a struggling service.',
      'Health checks that are too shallow (the process is up but the database is not) or too deep (one slow dependency marks everything unhealthy).',
      'Forgetting the quiet dependencies: DNS, certificates, configuration services and the deploy pipeline itself.',
    ]],
    [[
      'Sự cố liên đới: hai bản nằm cùng giá máy, cùng vùng hay cùng đợt triển khai sẽ hỏng cùng nhau, khiến phép tính song song không còn đúng.',
      'Cơ chế chuyển đổi dự phòng chưa từng được thử, để rồi hỏng đúng hôm cần đến nó.',
      'Mọi client cùng thử lại trong lúc gián đoạn, nhân tải lên một dịch vụ vốn đang chật vật.',
      'Kiểm tra sức khỏe quá nông (tiến trình còn chạy nhưng cơ sở dữ liệu đã chết) hoặc quá sâu (một phụ thuộc chậm làm mọi thứ bị đánh dấu là hỏng).',
      'Quên những phụ thuộc thầm lặng: DNS, chứng chỉ, dịch vụ cấu hình và chính quy trình triển khai.',
    ]],
  ),

  related: ['load-balancer', 'replication', 'resilience', 'cap-theorem', 'observability'],
}

export default article
