import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/rate-limiting.py?raw'
import typescript from './code/rate-limiting.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Rate limiting caps how many requests a client, such as a user, an API key or an IP address, may make in a period of time. It protects a service from abuse and from honest mistakes like a buggy retry loop, keeps one heavy customer from starving everyone else, and puts a ceiling on cost.',
      'A request over the limit is rejected immediately, usually with HTTP status 429 Too Many Requests and a Retry-After header that tells the client when to try again.',
    ],
    [
      'Giới hạn tốc độ (rate limiting) đặt trần cho số yêu cầu mà một client, như một người dùng, một khóa API hay một địa chỉ IP, được gửi trong một khoảng thời gian. Nó bảo vệ dịch vụ khỏi lạm dụng và khỏi cả những lỗi vô ý như một vòng lặp thử lại bị lỗi, không để một khách hàng dùng nhiều làm những người khác bị bỏ đói, và đặt trần cho chi phí.',
      'Yêu cầu vượt giới hạn bị từ chối ngay, thường kèm mã trạng thái HTTP 429 Too Many Requests và tiêu đề Retry-After cho client biết khi nào được thử lại.',
    ],
  ),

  how_it_works: prose(
    [
      'Several algorithms are common:',
      [
        'Fixed window: count requests per calendar minute. Simple, but a client can send a full minute’s quota at 12:00:59 and another at 12:01:00, twice the limit in two seconds.',
        'Sliding window log: keep the timestamp of every request and count those in the last minute. Exact, but memory grows with traffic.',
        'Sliding window counter: blend the current and previous window’s counts by how far into the window we are. A cheap, close approximation.',
        'Token bucket: a bucket holds up to N tokens and refills at a steady rate; each request takes one. Short bursts up to N pass, while the long-run average is held to the refill rate.',
        'Leaky bucket: requests join a queue that drains at a fixed rate, smoothing bursts into a steady stream at the cost of delay.',
      ],
      'With many gateway instances, the counts must be shared, typically in Redis with an atomic increment and an expiry, or a short script that checks and updates in one step. Each response should say where the client stands, with headers for the limit, the remaining requests and the reset time.',
    ],
    [
      'Có vài thuật toán thường gặp:',
      [
        'Cửa sổ cố định (fixed window): đếm yêu cầu theo từng phút trên đồng hồ. Đơn giản, nhưng client có thể gửi trọn hạn mức một phút lúc 12:00:59 và thêm một lần nữa lúc 12:01:00, gấp đôi giới hạn trong hai giây.',
        'Nhật ký cửa sổ trượt (sliding window log): lưu thời điểm của mọi yêu cầu và đếm những yêu cầu trong một phút vừa qua. Chính xác, nhưng bộ nhớ tăng theo lưu lượng.',
        'Bộ đếm cửa sổ trượt (sliding window counter): trộn số đếm của cửa sổ hiện tại và cửa sổ trước theo tỉ lệ thời gian đã trôi. Gần đúng mà rẻ.',
        'Thùng token (token bucket): thùng chứa tối đa N token và được nạp lại đều đặn; mỗi yêu cầu lấy một token. Những đợt dồn ngắn tới N yêu cầu vẫn qua được, còn mức trung bình dài hạn bị giữ ở tốc độ nạp.',
        'Thùng rò (leaky bucket): yêu cầu vào một hàng đợi chảy ra với tốc độ cố định, san phẳng các đợt dồn thành dòng đều, đổi lại phải chờ.',
      ],
      'Khi có nhiều phiên bản gateway, số đếm phải được dùng chung, thường đặt trong Redis với phép tăng nguyên tử kèm thời hạn, hoặc một đoạn script kiểm tra và cập nhật trong một bước. Mỗi phản hồi nên cho client biết mình đang ở đâu, qua các tiêu đề về giới hạn, số yêu cầu còn lại và thời điểm đặt lại.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The old gates of Thăng Long, the cửa ô, controlled who entered the capital. Picture a gatekeeper holding a few passes. Each cart that enters takes a pass, and new passes come back to him at a steady rhythm. A handful of carts arriving together can all go through while passes remain: a burst. A long column has to wait for passes to return, so on average carts enter no faster than the rhythm allows.',
      'That is the token bucket exactly: the number of passes is the capacity, the rhythm is the refill rate and a cart turned away is a 429. The code sample lets twelve carts arrive at the gate and shows which ones pass.',
    ],
    [
      'Các cửa ô của Thăng Long xưa kiểm soát việc ra vào kinh thành. Hãy hình dung người gác cửa cầm vài tấm thẻ. Mỗi xe đi qua lấy một thẻ, và thẻ mới trở về tay ông theo một nhịp đều. Vài chiếc xe tới cùng lúc vẫn qua hết nếu còn thẻ: đó là đợt dồn (burst). Một đoàn xe dài thì phải chờ thẻ trở về, nên tính trung bình xe không thể vào nhanh hơn nhịp ấy.',
      'Đó đúng là thùng token: số thẻ là sức chứa, nhịp trả thẻ là tốc độ nạp, còn chiếc xe bị chặn lại là mã 429. Đoạn mã mẫu cho mười hai chiếc xe tới cửa ô và cho thấy xe nào được qua.',
    ],
  ),

  architecture: prose(
    [
      'The limiter runs inside the gateway. For each request it looks up the bucket for that API key in Redis, shared by every gateway instance, and either forwards the request to the API or answers 429 at once. Rejected requests never reach the services or the database.',
    ],
    [
      'Bộ giới hạn chạy bên trong gateway. Với mỗi yêu cầu, nó tra thùng token của khóa API đó trong Redis, nơi mọi phiên bản gateway dùng chung, rồi hoặc chuyển yêu cầu tới API, hoặc trả 429 ngay lập tức. Yêu cầu bị từ chối không bao giờ chạm tới dịch vụ hay cơ sở dữ liệu.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'clients', label: 'API clients', kind: 'client', x: 0, y: 1 },
      { id: 'gateway', label: 'Gateway + limiter', kind: 'gateway', x: 1.3, y: 1, detail: ['token bucket per key'] },
      { id: 'redis', label: 'Redis', kind: 'cache', x: 1.3, y: 0, detail: ['shared counters'] },
      { id: 'api', label: 'API service', kind: 'service', x: 2.6, y: 1 },
      { id: 'db', label: 'Database', kind: 'database', x: 3.8, y: 1 },
    ],
    edges: [
      { from: 'clients', to: 'gateway', kind: 'request' },
      { from: 'gateway', to: 'clients', kind: 'response', label: '429 + Retry-After' },
      { from: 'gateway', to: 'redis', kind: 'data', label: 'take a token' },
      { from: 'gateway', to: 'api', kind: 'request', label: 'allowed' },
      { from: 'api', to: 'db', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Rate-limit every public endpoint, and especially:',
      [
        'login, sign-up and password reset, to slow down guessing attacks;',
        'expensive operations such as search, exports and report generation;',
        'paid or shared APIs, where each customer has a quota;',
        'calls to third-party services that limit you in turn.',
      ],
    ],
    [
      'Hãy giới hạn tốc độ ở mọi điểm truy cập công khai, đặc biệt là:',
      [
        'đăng nhập, đăng ký và đặt lại mật khẩu, để làm chậm các cuộc tấn công dò mật khẩu;',
        'những thao tác tốn kém như tìm kiếm, xuất dữ liệu và tạo báo cáo;',
        'API trả phí hoặc dùng chung, nơi mỗi khách hàng có một hạn mức;',
        'lời gọi sang dịch vụ bên thứ ba vốn cũng giới hạn bạn.',
      ],
    ],
  ),

  figures: [
    figure(['Worst case for a fixed window', 'Trường hợp xấu nhất của cửa sổ cố định'], ['2 × the limit', '2 × giới hạn'], ['A full quota on each side of a window boundary.', 'Trọn hạn mức ở hai bên ranh giới cửa sổ.']),
    figure(['State per key for a token bucket', 'Trạng thái mỗi khóa của thùng token'], ['2 numbers', '2 con số'], ['Tokens left and the time they were last updated.', 'Số token còn lại và thời điểm cập nhật cuối.']),
  ],

  tradeoffs: [
    table(
      ['Rate-limiting algorithms', 'Các thuật toán giới hạn tốc độ'],
      [['Algorithm', 'Thuật toán'], ['Bursts', 'Đợt dồn'], ['Accuracy', 'Độ chính xác'], ['Memory per key', 'Bộ nhớ mỗi khóa']],
      [
        [['Fixed window', 'Cửa sổ cố định'], ['Up to 2× at boundaries', 'Tới 2 lần ở ranh giới'], ['Rough', 'Thô'], ['One counter', 'Một bộ đếm']],
        [['Sliding window log', 'Nhật ký cửa sổ trượt'], ['None beyond the limit', 'Không vượt giới hạn'], ['Exact', 'Chính xác'], ['One entry per request', 'Một mục cho mỗi yêu cầu']],
        [['Sliding window counter', 'Bộ đếm cửa sổ trượt'], ['Small', 'Nhỏ'], ['Close approximation', 'Gần đúng'], ['Two counters', 'Hai bộ đếm']],
        [['Token bucket', 'Thùng token'], ['Allowed up to capacity', 'Cho phép tới sức chứa'], ['Exact for the average rate', 'Chính xác với tốc độ trung bình'], ['Two numbers', 'Hai con số']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Limiting by IP address alone: a whole office or mobile network can share one address, while an attacker rotates through thousands.',
      'Read-then-write counter updates across instances, which let concurrent requests slip past the limit.',
      'Not deciding what happens when the shared store is down: failing open lets everything through, failing closed blocks everyone.',
      'Answering 429 without Retry-After, so clients retry at once and make the flood worse.',
      'Limiting only at the edge, so internal callers can still overwhelm a service.',
    ]],
    [[
      'Chỉ giới hạn theo địa chỉ IP: cả một văn phòng hay mạng di động có thể dùng chung một địa chỉ, trong khi kẻ tấn công xoay vòng qua hàng nghìn địa chỉ.',
      'Cập nhật bộ đếm theo kiểu đọc rồi mới ghi giữa nhiều phiên bản, để các yêu cầu đồng thời lọt qua giới hạn.',
      'Không quyết định trước điều gì xảy ra khi kho dữ liệu dùng chung bị sập: mở cửa thì cho tất cả đi qua, đóng cửa thì chặn tất cả mọi người.',
      'Trả 429 mà không có Retry-After, khiến client thử lại ngay và làm cơn lũ tệ hơn.',
      'Chỉ giới hạn ở rìa hệ thống, để các bên gọi nội bộ vẫn có thể làm quá tải một dịch vụ.',
    ]],
  ),

  related: ['api-gateway', 'load-balancer', 'resilience', 'security', 'url-shortener'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
