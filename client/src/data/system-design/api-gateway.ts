import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A reverse proxy is a server that stands in front of other servers and receives requests on their behalf. Clients talk only to the proxy, which forwards each request inward and returns the answer. A forward proxy is the mirror image: it acts for clients, such as a company proxy that all employees’ traffic leaves through.',
      'An API gateway is a reverse proxy specialised for APIs. It is the single front door to many backend services, and it takes on the jobs every service would otherwise repeat: TLS, authentication, rate limiting, routing, logging and sometimes combining several backend calls into one response.',
    ],
    [
      'Reverse proxy là máy chủ đứng trước các máy chủ khác và nhận yêu cầu thay cho chúng. Client chỉ nói chuyện với proxy, proxy chuyển từng yêu cầu vào trong rồi trả kết quả ra. Forward proxy thì ngược lại: nó đại diện cho client, như proxy của một công ty mà mọi lưu lượng của nhân viên đều đi qua để ra ngoài.',
      'API gateway là một reverse proxy chuyên cho API. Nó là cửa ngõ duy nhất dẫn vào nhiều dịch vụ phía sau, và gánh những việc mà dịch vụ nào cũng phải lặp lại nếu không có nó: TLS, xác thực, giới hạn tốc độ, định tuyến, ghi log và đôi khi gộp nhiều lời gọi phía sau thành một phản hồi.',
    ],
  ),

  how_it_works: prose(
    [
      'For each request the gateway runs a short pipeline:',
      [
        'end TLS and check the request is well formed;',
        'authenticate the caller, usually by validating a token from an identity provider;',
        'apply rate limits and quotas per client or API key;',
        'route by host, path or version to the right service, through its load balancer;',
        'optionally cache the response, translate between protocols or merge several responses;',
        'record logs, metrics and a trace ID that follows the request inward.',
      ],
      'A variant is the backend for frontend (BFF): one gateway per client type, so the mobile app and the website each get an API shaped for their screens.',
      'The gateway handles north-south traffic, between the outside world and the system. Calls between internal services, east-west traffic, are better handled by a service mesh or by the services themselves.',
    ],
    [
      'Với mỗi yêu cầu, gateway chạy một chuỗi bước ngắn:',
      [
        'kết thúc TLS và kiểm tra yêu cầu có đúng định dạng;',
        'xác thực bên gọi, thường bằng cách kiểm tra token do một nhà cung cấp danh tính cấp;',
        'áp giới hạn tốc độ và hạn mức theo từng client hoặc khóa API;',
        'định tuyến theo tên miền, đường dẫn hoặc phiên bản tới đúng dịch vụ, qua bộ cân bằng tải của dịch vụ đó;',
        'tùy chọn lưu cache phản hồi, chuyển đổi giữa các giao thức hoặc gộp nhiều phản hồi;',
        'ghi log, chỉ số và một mã truy vết (trace ID) đi theo yêu cầu vào bên trong.',
      ],
      'Một biến thể là backend for frontend (BFF): mỗi loại client có một gateway riêng, để ứng dụng di động và trang web đều nhận được API vừa khít với màn hình của mình.',
      'Gateway xử lý lưu lượng bắc–nam, giữa thế giới bên ngoài và hệ thống. Lời gọi giữa các dịch vụ nội bộ, lưu lượng đông–tây, nên để service mesh hoặc chính các dịch vụ lo.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A traditional Vietnamese village was entered through its gate, and in the past watchmen kept guard there. Every visitor passed one place: the watchman asked who they were and on what business, turned away troublemakers, pointed guests towards the right household and kept an eye on who came and went. The families inside did not each have to guard their own door against strangers.',
      'That is the gateway: one entrance, identity checked once, routing to the right service, a record of every visit. The analogy also shows the limits. A slow watchman holds up everyone queuing at the gate, and the gate is no place to settle a land dispute between families: business logic belongs inside the services.',
    ],
    [
      'Làng Việt xưa có cổng làng, và ngày trước có tuần đinh canh gác ở đó. Khách nào vào làng cũng đi qua một chỗ: người tuần đinh hỏi là ai, đến có việc gì, chặn kẻ gây rối, chỉ khách tới đúng nhà và để mắt tới người ra kẻ vào. Các gia đình bên trong không phải ai cũng tự canh cửa nhà mình trước người lạ.',
      'Đó chính là gateway: một lối vào, danh tính được kiểm một lần, đường đi tới đúng dịch vụ, và sổ ghi mọi lượt ghé thăm. Phép so sánh cũng cho thấy giới hạn. Người canh chậm chạp làm cả hàng người ở cổng phải chờ, và cổng làng không phải nơi phân xử tranh chấp đất đai giữa các nhà: logic nghiệp vụ thuộc về bên trong các dịch vụ.',
    ],
  ),

  architecture: prose(
    [
      'Mobile and web clients both call the gateway. It checks each token with the identity provider (and caches the result), applies rate limits, then routes /orders, /users and /search to separate services. None of those services needs to know about TLS certificates, tokens or quotas.',
    ],
    [
      'Cả client di động lẫn web đều gọi gateway. Gateway kiểm tra từng token với nhà cung cấp danh tính (và lưu cache kết quả), áp giới hạn tốc độ, rồi định tuyến /orders, /users và /search tới các dịch vụ riêng. Không dịch vụ nào phải bận tâm tới chứng chỉ TLS, token hay hạn mức.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'mobile', label: 'Mobile app', kind: 'client', x: 0, y: 0.4 },
      { id: 'web', label: 'Website', kind: 'client', x: 0, y: 1.6 },
      { id: 'gateway', label: 'API gateway', kind: 'gateway', x: 1.3, y: 1, detail: ['TLS, auth, limits'] },
      { id: 'idp', label: 'Identity provider', kind: 'external', x: 1.3, y: 2.4 },
      { id: 'orders', label: 'Orders service', kind: 'service', x: 2.8, y: 0 },
      { id: 'users', label: 'Users service', kind: 'service', x: 2.8, y: 1 },
      { id: 'search', label: 'Search service', kind: 'service', x: 2.8, y: 2 },
    ],
    edges: [
      { from: 'mobile', to: 'gateway', kind: 'request' },
      { from: 'web', to: 'gateway', kind: 'request' },
      { from: 'gateway', to: 'idp', kind: 'request', label: 'verify token' },
      { from: 'gateway', to: 'orders', kind: 'request', label: '/orders' },
      { from: 'gateway', to: 'users', kind: 'request', label: '/users' },
      { from: 'gateway', to: 'search', kind: 'request', label: '/search' },
    ],
  },

  when_to_use: prose(
    [
      'A gateway pays for itself when:',
      [
        'several services sit behind one public API;',
        'many kinds of clients need authentication, limits and logging done the same way;',
        'mobile clients on slow networks benefit from one call that gathers data from several services;',
        'you publish an API to outside developers and need keys, quotas and versioning.',
      ],
      'A single service behind a load balancer rarely needs one.',
    ],
    [
      'Gateway đáng đồng tiền khi:',
      [
        'nhiều dịch vụ đứng sau một API công khai;',
        'nhiều loại client cần xác thực, giới hạn và ghi log theo cùng một cách;',
        'client di động trên mạng chậm được lợi khi một lời gọi lấy dữ liệu từ nhiều dịch vụ;',
        'bạn công bố API cho nhà phát triển bên ngoài và cần khóa, hạn mức và quản lý phiên bản.',
      ],
      'Một dịch vụ đơn lẻ sau bộ cân bằng tải hiếm khi cần tới nó.',
    ],
  ),

  tradeoffs: [
    table(
      ['Gateway, load balancer or service mesh', 'Gateway, bộ cân bằng tải hay service mesh'],
      [['Component', 'Thành phần'], ['Main job', 'Việc chính'], ['Traffic', 'Lưu lượng']],
      [
        [['Load balancer', 'Bộ cân bằng tải'], ['Spread load across copies of one service', 'Chia tải cho các bản của một dịch vụ'], ['Into one service', 'Vào một dịch vụ']],
        [['API gateway', 'API gateway'], ['One front door with shared policies', 'Một cửa ngõ với chính sách dùng chung'], ['From outside into the system', 'Từ bên ngoài vào hệ thống']],
        [['Service mesh', 'Service mesh'], ['Secure, observable calls between services', 'Lời gọi an toàn, quan sát được giữa các dịch vụ'], ['Between internal services', 'Giữa các dịch vụ nội bộ']],
      ],
    ),
    table(
      ['Centralising cross-cutting concerns', 'Gom các mối quan tâm chung về một chỗ'],
      [['Aspect', 'Khía cạnh'], ['With a gateway', 'Có gateway'], ['Without', 'Không có']],
      [
        [['Consistency', 'Tính đồng nhất'], ['One implementation of auth and limits', 'Xác thực và giới hạn chỉ cài một lần'], ['Every team re-implements them', 'Đội nào cũng tự cài lại']],
        [['Latency', 'Độ trễ'], ['One extra hop', 'Thêm một chặng'], ['Direct calls', 'Gọi trực tiếp']],
        [['Failure impact', 'Ảnh hưởng khi hỏng'], ['A gateway outage stops all traffic', 'Gateway hỏng là mọi lưu lượng dừng'], ['Failures stay inside one service', 'Sự cố nằm gọn trong một dịch vụ']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Putting business logic in the gateway, which turns it into a second, shared application that every team must change.',
      'Running it as a single instance; it needs the same redundancy and autoscaling as any critical service.',
      'Timeouts at the gateway shorter than those of the services behind it, so requests are abandoned while the work continues.',
      'One gateway configuration owned by a single team, which becomes a queue for every other team’s releases.',
      'Passing internal error messages and stack traces straight through to public clients.',
    ]],
    [[
      'Đặt logic nghiệp vụ vào gateway, biến nó thành một ứng dụng dùng chung thứ hai mà đội nào cũng phải sửa.',
      'Chạy nó với chỉ một phiên bản; gateway cần dự phòng và tự động mở rộng như mọi dịch vụ quan trọng khác.',
      'Đặt thời gian chờ ở gateway ngắn hơn ở các dịch vụ phía sau, khiến yêu cầu bị bỏ dở trong khi công việc vẫn tiếp tục chạy.',
      'Một tệp cấu hình gateway do một đội nắm giữ, biến thành hàng đợi cho mọi đợt phát hành của các đội khác.',
      'Chuyển thẳng thông báo lỗi nội bộ và stack trace ra cho client bên ngoài.',
    ]],
  ),

  related: ['load-balancer', 'rate-limiting', 'security', 'microservices', 'api-styles'],
}

export default article
