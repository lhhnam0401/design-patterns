import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Authentication answers “who are you?” and authorization answers “what are you allowed to do?”. They are different checks made at different times: a user proves who they are once at login, but every request must then be checked against what that user may do with that particular resource.',
      'Around them sit the other basics of system security: encrypting data in transit and at rest, keeping secrets out of code, giving every person and service only the access it needs, and recording who did what.',
    ],
    [
      'Xác thực (authentication) trả lời câu hỏi “bạn là ai?” còn phân quyền (authorization) trả lời “bạn được phép làm gì?”. Đó là hai lần kiểm tra khác nhau, diễn ra vào những lúc khác nhau: người dùng chứng minh mình là ai một lần khi đăng nhập, nhưng sau đó mọi yêu cầu đều phải được kiểm tra xem người đó được làm gì với chính tài nguyên ấy.',
      'Xung quanh chúng là những điều cơ bản khác của bảo mật hệ thống: mã hóa dữ liệu khi truyền và khi lưu, để bí mật ngoài mã nguồn, chỉ cấp cho mỗi người và mỗi dịch vụ đúng quyền nó cần, và ghi lại ai đã làm gì.',
    ],
  ),

  how_it_works: prose(
    [
      'Authentication starts with credentials. Passwords are never stored, only slow salted hashes made with bcrypt or Argon2, and a second factor such as an authenticator app stops most stolen-password attacks. After login, the user is identified on each request in one of two ways:',
      [
        'A session: the server stores the session and gives the browser a random ID in an httpOnly cookie. Easy to revoke, but every request looks the session up.',
        'A token, often a signed JWT that carries the user’s ID and claims. Any service can verify the signature without a lookup, which suits distributed systems, but a token cannot be revoked before it expires, so access tokens are kept short-lived and renewed with a refresh token.',
      ],
      'OAuth 2.0 lets a user grant an application limited access without sharing a password, and OpenID Connect adds a standard way to learn who the user is. Most systems delegate login to an identity provider that speaks these protocols.',
      'Authorization is checked by the service that owns the data, on every request. Role-based access control assigns permissions to roles; attribute-based control decides from attributes of the user, the resource and the context. Either way, also check ownership: being logged in does not entitle a user to read order 1042 just because they can guess its number.',
      'Between services, mutual TLS proves the identity of both ends and encrypts the traffic. Database passwords and API keys live in a secrets manager and are fetched at run time.',
    ],
    [
      'Xác thực bắt đầu từ thông tin đăng nhập. Mật khẩu không bao giờ được lưu, chỉ lưu giá trị băm có muối và cố ý chậm, tạo bằng bcrypt hay Argon2, còn yếu tố thứ hai như ứng dụng sinh mã chặn được phần lớn các vụ dùng mật khẩu bị đánh cắp. Sau khi đăng nhập, người dùng được nhận diện ở mỗi yêu cầu theo một trong hai cách:',
      [
        'Phiên (session): máy chủ lưu phiên và đưa cho trình duyệt một mã ngẫu nhiên trong cookie httpOnly. Dễ thu hồi, nhưng mỗi yêu cầu đều phải tra phiên.',
        'Token, thường là JWT có chữ ký, mang mã người dùng và các thuộc tính. Dịch vụ nào cũng kiểm tra được chữ ký mà không cần tra cứu, hợp với hệ thống phân tán, nhưng không thể thu hồi token trước khi nó hết hạn, nên access token được giữ ngắn hạn và gia hạn bằng refresh token.',
      ],
      'OAuth 2.0 cho người dùng cấp cho một ứng dụng quyền truy cập giới hạn mà không phải chia sẻ mật khẩu, còn OpenID Connect bổ sung cách chuẩn để biết người dùng là ai. Phần lớn hệ thống giao việc đăng nhập cho một nhà cung cấp danh tính nói các giao thức này.',
      'Phân quyền được kiểm tra bởi dịch vụ sở hữu dữ liệu, ở mọi yêu cầu. Phân quyền theo vai trò (RBAC) gán quyền cho vai trò; phân quyền theo thuộc tính (ABAC) quyết định dựa trên thuộc tính của người dùng, tài nguyên và ngữ cảnh. Dù theo cách nào, cũng phải kiểm tra quyền sở hữu: đã đăng nhập không có nghĩa là được đọc đơn hàng 1042 chỉ vì đoán được số của nó.',
      'Giữa các dịch vụ, TLS hai chiều (mutual TLS) chứng minh danh tính của cả hai đầu và mã hóa lưu lượng. Mật khẩu cơ sở dữ liệu và khóa API nằm trong trình quản lý bí mật và được lấy ra lúc chạy.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A royal decree carried the imperial seal, the ấn. The seal proved the decree truly came from the court: anyone could recognise it, but only the court could make it. That is a signed token, verifiable by every service, issued only by the identity provider.',
      'Officials also carried thẻ bài, tablets showing their rank, which decided which gates and halls they could enter. Each guard checked the tablet at his own gate rather than trusting that someone else had checked it at the outer wall: authorization is verified at every service, for every request. And a tablet stripped from a dismissed official, like a short-lived token, stopped opening doors.',
    ],
    [
      'Chiếu chỉ của nhà vua mang ấn tín. Con ấn chứng minh chiếu chỉ thật sự ban ra từ triều đình: ai cũng nhận ra được, nhưng chỉ triều đình mới đóng được. Đó là một token có chữ ký, dịch vụ nào cũng kiểm tra được, chỉ nhà cung cấp danh tính mới cấp được.',
      'Quan lại còn đeo thẻ bài ghi phẩm hàm, quyết định họ được qua những cổng nào, vào những điện nào. Mỗi người lính gác kiểm tra thẻ bài ở chính cổng của mình chứ không tin rằng ai đó đã kiểm tra ở vòng thành ngoài: phân quyền được xác minh ở mọi dịch vụ, cho mọi yêu cầu. Và tấm thẻ bài bị thu lại khi viên quan bị cách chức, giống một token ngắn hạn, không còn mở được cửa nào nữa.',
    ],
  ),

  architecture: prose(
    [
      'The browser logs in at the identity provider, with a second factor, and receives a short-lived token. Each API request carries it; the gateway verifies the signature and expiry, and the order service checks that this user may act on this order. Services talk over mutual TLS, fetch database credentials from a secrets manager, and the database encrypts data at rest.',
    ],
    [
      'Trình duyệt đăng nhập ở nhà cung cấp danh tính, kèm yếu tố thứ hai, và nhận về một token ngắn hạn. Mỗi yêu cầu API mang theo token đó; gateway kiểm tra chữ ký và hạn dùng, còn dịch vụ đơn hàng kiểm tra người dùng này có được thao tác trên đơn hàng này không. Các dịch vụ nói chuyện qua TLS hai chiều, lấy thông tin đăng nhập cơ sở dữ liệu từ trình quản lý bí mật, và cơ sở dữ liệu mã hóa dữ liệu khi lưu.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'browser', label: 'Browser', kind: 'client', x: 0, y: 1 },
      { id: 'idp', label: 'Identity provider', kind: 'external', x: 1.4, y: 0, detail: ['OIDC + MFA'] },
      { id: 'gateway', label: 'API gateway', kind: 'gateway', x: 1.4, y: 1, detail: ['verifies token'] },
      { id: 'orders', label: 'Order service', kind: 'service', x: 2.8, y: 1, detail: ['checks ownership'] },
      { id: 'secrets', label: 'Secrets manager', kind: 'service', x: 2.8, y: 0 },
      { id: 'db', label: 'Orders DB', kind: 'database', x: 4.2, y: 1, detail: ['encrypted at rest'] },
    ],
    edges: [
      { from: 'browser', to: 'idp', kind: 'request', label: '1. log in' },
      { from: 'browser', to: 'gateway', kind: 'request', label: '2. Bearer token' },
      { from: 'gateway', to: 'orders', kind: 'request', label: '3. mTLS' },
      { from: 'orders', to: 'secrets', kind: 'request', label: 'DB credentials' },
      { from: 'orders', to: 'db', kind: 'data', label: 'TLS' },
    ],
  },

  when_to_use: prose(
    [[
      'Encrypt every connection with TLS, including those inside your own network.',
      'Delegate login to a proven identity provider instead of building password handling yourself.',
      'Check authorization in the service that owns the data, on every request, including ownership of the specific record.',
      'Keep secrets in a secrets manager, rotate them, and give each service its own credentials with the least privilege it needs.',
      'Keep an audit log of sensitive actions such as payments, permission changes and data exports.',
    ]],
    [[
      'Mã hóa mọi kết nối bằng TLS, kể cả những kết nối bên trong mạng của chính bạn.',
      'Giao việc đăng nhập cho một nhà cung cấp danh tính đã được kiểm chứng thay vì tự xử lý mật khẩu.',
      'Kiểm tra phân quyền ở dịch vụ sở hữu dữ liệu, ở mọi yêu cầu, kể cả quyền sở hữu với từng bản ghi cụ thể.',
      'Giữ bí mật trong trình quản lý bí mật, xoay vòng chúng, và cấp cho mỗi dịch vụ thông tin đăng nhập riêng với quyền tối thiểu nó cần.',
      'Giữ nhật ký kiểm toán cho những thao tác nhạy cảm như thanh toán, thay đổi quyền và xuất dữ liệu.',
    ]],
  ),

  tradeoffs: [
    table(
      ['Sessions or tokens', 'Phiên hay token'],
      [['Aspect', 'Khía cạnh'], ['Server-side session', 'Phiên lưu ở máy chủ'], ['Signed token (JWT)', 'Token có chữ ký (JWT)']],
      [
        [['Verification', 'Kiểm tra'], ['Look up the session store', 'Tra kho phiên'], ['Check the signature locally', 'Kiểm chữ ký tại chỗ']],
        [['Revocation', 'Thu hồi'], ['Immediate: delete the session', 'Tức thì: xóa phiên'], ['Only at expiry, unless a deny list is kept', 'Chỉ khi hết hạn, trừ khi giữ danh sách chặn']],
        [['Fits', 'Phù hợp'], ['One web application', 'Một ứng dụng web'], ['Many services and APIs', 'Nhiều dịch vụ và API']],
      ],
    ),
    table(
      ['Authorization models', 'Các mô hình phân quyền'],
      [['Model', 'Mô hình'], ['Decides by', 'Quyết định dựa trên'], ['Good for', 'Hợp với']],
      [
        [['Role-based (RBAC)', 'Theo vai trò (RBAC)'], ['The user’s roles', 'Vai trò của người dùng'], ['Clear job functions: admin, editor, viewer', 'Chức năng rõ ràng: quản trị, biên tập, người xem']],
        [['Attribute-based (ABAC)', 'Theo thuộc tính (ABAC)'], ['Attributes of user, resource and context', 'Thuộc tính của người dùng, tài nguyên và ngữ cảnh'], ['Fine rules such as “own region, office hours”', 'Quy tắc chi tiết như “đúng khu vực, trong giờ làm việc”']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Checking that a user is logged in but not that the record belongs to them, so changing an ID in the URL exposes other people’s data.',
      'Long-lived tokens with no way to revoke them after a password change or a stolen device.',
      'Keeping tokens in browser storage readable by scripts, where any cross-site scripting bug can steal them.',
      'Secrets committed to a repository, where they live forever in its history.',
      'Writing your own cryptography or password hashing instead of using well-reviewed libraries.',
    ]],
    [[
      'Chỉ kiểm tra người dùng đã đăng nhập mà không kiểm tra bản ghi có thuộc về họ không, để chỉ cần đổi một mã trong URL là lộ dữ liệu của người khác.',
      'Token sống lâu mà không có cách thu hồi sau khi đổi mật khẩu hay mất thiết bị.',
      'Giữ token trong vùng lưu trữ trình duyệt mà mã script đọc được, nơi bất kỳ lỗi cross-site scripting nào cũng có thể đánh cắp nó.',
      'Đưa bí mật vào kho mã nguồn, nơi chúng tồn tại mãi trong lịch sử.',
      'Tự viết mã hóa hay hàm băm mật khẩu thay vì dùng thư viện đã được kiểm duyệt kỹ.',
    ]],
  ),

  related: ['api-gateway', 'rate-limiting', 'microservices', 'observability', 'payment-system'],
}

export default article
