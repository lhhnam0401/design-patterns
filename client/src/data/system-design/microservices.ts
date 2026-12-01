import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A monolith is one application deployed as a single unit: every feature shares one codebase, one process and usually one database. Microservices split the system into small services, each owning one business capability and its own data, deployed independently and talking to each other over the network.',
      'Microservices let many teams work and release without waiting for each other, and let busy parts scale on their own. In exchange, every function call that crosses a service boundary becomes a network call that can be slow, fail or arrive twice, and the system needs far more operational tooling. Service discovery, the way services find each other, is one of the first problems that appears.',
    ],
    [
      'Monolith là một ứng dụng được triển khai thành một khối: mọi tính năng dùng chung một mã nguồn, một tiến trình và thường là một cơ sở dữ liệu. Microservices chia hệ thống thành những dịch vụ nhỏ, mỗi dịch vụ sở hữu một năng lực nghiệp vụ cùng dữ liệu riêng, được triển khai độc lập và nói chuyện với nhau qua mạng.',
      'Microservices cho phép nhiều đội làm việc và phát hành mà không phải chờ nhau, và cho phần bận rộn mở rộng riêng. Đổi lại, mỗi lời gọi hàm vượt qua ranh giới dịch vụ trở thành lời gọi mạng có thể chậm, lỗi hoặc tới hai lần, và hệ thống cần nhiều công cụ vận hành hơn hẳn. Khám phá dịch vụ (service discovery), cách các dịch vụ tìm thấy nhau, là một trong những bài toán xuất hiện đầu tiên.',
    ],
  ),

  how_it_works: prose(
    [
      'Good boundaries follow the business, not the technical layers: orders, payments and catalogue rather than “database service” and “UI service”. Each service owns its data, and no other service reads its tables directly; others ask through its API or react to its events. A shared database quietly re-couples everything.',
      'Services call each other synchronously, with HTTP or gRPC, when they need an answer now, and asynchronously, through events, when they only need to announce that something happened.',
      'Because instances come and go, a caller cannot hard-code addresses. Service discovery solves this:',
      [
        'Client-side discovery: services register in a registry such as Consul, and callers look up healthy instances and choose one.',
        'Server-side discovery: callers use a stable name, and a load balancer or the platform routes to a healthy instance; in Kubernetes, a Service and internal DNS do this.',
        'A service mesh adds a sidecar proxy next to each service to handle discovery, retries, encryption and metrics without changing the service code.',
      ],
      'A useful path is to start with a modular monolith, with clear internal modules, and extract a service only when a module needs its own team, release pace or scaling.',
    ],
    [
      'Ranh giới tốt đi theo nghiệp vụ, không theo tầng kỹ thuật: đơn hàng, thanh toán và danh mục chứ không phải “dịch vụ cơ sở dữ liệu” hay “dịch vụ giao diện”. Mỗi dịch vụ sở hữu dữ liệu của mình, và không dịch vụ nào khác đọc thẳng bảng của nó; các bên khác hỏi qua API của nó hoặc phản ứng với sự kiện nó phát ra. Một cơ sở dữ liệu dùng chung sẽ lặng lẽ buộc mọi thứ dính lại với nhau.',
      'Các dịch vụ gọi nhau đồng bộ, bằng HTTP hoặc gRPC, khi cần câu trả lời ngay, và bất đồng bộ, qua sự kiện, khi chỉ cần thông báo rằng có chuyện vừa xảy ra.',
      'Vì các phiên bản dịch vụ liên tục xuất hiện và biến mất, bên gọi không thể ghi cứng địa chỉ. Khám phá dịch vụ giải quyết điều đó:',
      [
        'Khám phá phía client: dịch vụ đăng ký vào một sổ đăng ký như Consul, rồi bên gọi tra các phiên bản còn khỏe và tự chọn một.',
        'Khám phá phía máy chủ: bên gọi dùng một tên cố định, còn bộ cân bằng tải hoặc nền tảng định tuyến tới một phiên bản còn khỏe; trong Kubernetes, Service và DNS nội bộ làm việc này.',
        'Service mesh đặt một proxy sidecar cạnh mỗi dịch vụ để lo khám phá, thử lại, mã hóa và chỉ số mà không phải sửa mã của dịch vụ.',
      ],
      'Một lộ trình hợp lý là bắt đầu bằng monolith có module rõ ràng, rồi chỉ tách một dịch vụ khi module ấy cần đội riêng, nhịp phát hành riêng hoặc cách mở rộng riêng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Old Hà Nội grew as the thirty-six streets, each long associated with one trade: silver on Hàng Bạc, sugar and sweets on Hàng Đường, paper goods on Hàng Mã. Each street is a service: it specialises in one thing, keeps its own stock and can expand or change without rebuilding the whole quarter. Visitors who do not know where to buy silver ask someone who knows the quarter, the role of service discovery.',
      'The same picture shows the costs. Buying everything for a wedding means walking down many streets, just as one request may need many service calls, and if one street is closed for the day, the shopping list cannot be finished: a cascading failure unless the other streets can cope without it.',
    ],
    [
      'Hà Nội xưa lớn lên thành ba mươi sáu phố phường, mỗi phố từ lâu gắn với một nghề: bạc ở Hàng Bạc, đường và mứt kẹo ở Hàng Đường, đồ giấy ở Hàng Mã. Mỗi phố là một dịch vụ: chuyên một thứ, giữ hàng của riêng mình và có thể mở rộng hay thay đổi mà không phải dựng lại cả khu phố. Khách không biết mua bạc ở đâu thì hỏi người thông thạo phố phường, đó là vai trò của khám phá dịch vụ.',
      'Cũng bức tranh ấy cho thấy cái giá. Sắm đủ đồ cưới nghĩa là phải đi qua nhiều phố, cũng như một yêu cầu có thể cần nhiều lời gọi dịch vụ, và nếu một phố đóng cửa hôm ấy thì danh sách mua sắm không thể hoàn thành: đó là sự cố dây chuyền, trừ khi các phố khác vẫn xoay xở được khi thiếu nó.',
    ],
  ),

  architecture: prose(
    [
      'Requests enter through the API gateway, which looks up healthy instances of the order service in the registry. The order service calls the payment service over gRPC when an order is paid. Each service has its own database, so the payments schema can change without touching orders, and each service is deployed on its own schedule.',
    ],
    [
      'Yêu cầu đi vào qua API gateway, nơi tra sổ đăng ký để tìm các phiên bản còn khỏe của dịch vụ đơn hàng. Dịch vụ đơn hàng gọi dịch vụ thanh toán qua gRPC khi đơn được trả tiền. Mỗi dịch vụ có cơ sở dữ liệu riêng, nên lược đồ thanh toán đổi được mà không đụng tới đơn hàng, và mỗi dịch vụ được triển khai theo lịch của riêng nó.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Clients', kind: 'client', x: 0, y: 1 },
      { id: 'gateway', label: 'API gateway', kind: 'gateway', x: 1.3, y: 1 },
      { id: 'registry', label: 'Service registry', kind: 'service', x: 1.3, y: 2.4, detail: ['healthy instances'] },
      { id: 'orders', label: 'Order service', kind: 'service', x: 2.7, y: 0.4 },
      { id: 'payments', label: 'Payment service', kind: 'service', x: 2.7, y: 1.8 },
      { id: 'ordersDb', label: 'Orders DB', kind: 'database', x: 4, y: 0.4 },
      { id: 'paymentsDb', label: 'Payments DB', kind: 'database', x: 4, y: 1.8 },
    ],
    edges: [
      { from: 'client', to: 'gateway', kind: 'request', label: 'HTTPS' },
      { from: 'gateway', to: 'registry', kind: 'data', label: 'where is orders?' },
      { from: 'gateway', to: 'orders', kind: 'request' },
      { from: 'orders', to: 'payments', kind: 'request', label: 'gRPC' },
      { from: 'orders', to: 'ordersDb', kind: 'data' },
      { from: 'payments', to: 'paymentsDb', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Microservices pay off when several teams work on one product and keep blocking each other’s releases, when parts of the system need very different scaling or technology, and when the organisation already has solid automation for testing, deployment and monitoring. A small team building a new product is usually faster with a well-structured monolith.',
    ],
    [
      'Microservices đáng giá khi nhiều đội cùng làm một sản phẩm và liên tục chặn đợt phát hành của nhau, khi các phần của hệ thống cần cách mở rộng hay công nghệ rất khác nhau, và khi tổ chức đã có tự động hóa vững chắc cho kiểm thử, triển khai và giám sát. Một đội nhỏ xây sản phẩm mới thường nhanh hơn với một monolith được cấu trúc tốt.',
    ],
  ),

  tradeoffs: [
    table(
      ['Monolith or microservices', 'Monolith hay microservices'],
      [['Aspect', 'Khía cạnh'], ['Monolith', 'Monolith'], ['Microservices', 'Microservices']],
      [
        [['Deployment', 'Triển khai'], ['Everything together', 'Tất cả cùng lúc'], ['Each service on its own', 'Từng dịch vụ riêng']],
        [['Calls between parts', 'Lời gọi giữa các phần'], ['In-process, fast and reliable', 'Trong tiến trình, nhanh và tin cậy'], ['Over the network, can fail', 'Qua mạng, có thể lỗi']],
        [['Data consistency', 'Nhất quán dữ liệu'], ['One database transaction', 'Một giao dịch cơ sở dữ liệu'], ['Sagas and events', 'Saga và sự kiện']],
        [['Operations', 'Vận hành'], ['One thing to run and watch', 'Chỉ một thứ để chạy và theo dõi'], ['Many services, tracing, discovery', 'Nhiều dịch vụ, truy vết, khám phá']],
      ],
    ),
    table(
      ['Service discovery approaches', 'Các cách khám phá dịch vụ'],
      [['Approach', 'Cách'], ['Who picks the instance', 'Ai chọn phiên bản'], ['Example', 'Ví dụ']],
      [
        [['Client-side', 'Phía client'], ['The caller, from a registry', 'Bên gọi, dựa vào sổ đăng ký'], ['Consul, Eureka', 'Consul, Eureka']],
        [['Server-side', 'Phía máy chủ'], ['A load balancer or the platform', 'Bộ cân bằng tải hoặc nền tảng'], ['Kubernetes Services, cloud load balancers', 'Kubernetes Service, bộ cân bằng tải đám mây']],
        [['Service mesh', 'Service mesh'], ['A sidecar proxy', 'Proxy sidecar'], ['Istio, Linkerd', 'Istio, Linkerd']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'A distributed monolith: services that must all be deployed together because they share models or databases.',
      'Several services reading and writing the same database tables.',
      'Services split so finely that one user action triggers a long chain of synchronous calls.',
      'Splitting before the domain is understood, then paying to move boundaries that were drawn in the wrong place.',
      'Launching dozens of services without distributed tracing, so nobody can see where a slow request spends its time.',
    ]],
    [[
      'Monolith phân tán: các dịch vụ buộc phải triển khai cùng nhau vì dùng chung mô hình hoặc cơ sở dữ liệu.',
      'Nhiều dịch vụ cùng đọc ghi những bảng của cùng một cơ sở dữ liệu.',
      'Chia dịch vụ quá vụn, khiến một thao tác của người dùng kích hoạt một chuỗi dài lời gọi đồng bộ.',
      'Tách dịch vụ trước khi hiểu nghiệp vụ, rồi tốn công dời những ranh giới đã vẽ sai chỗ.',
      'Chạy hàng chục dịch vụ mà không có truy vết phân tán, nên không ai thấy một yêu cầu chậm tiêu tốn thời gian ở đâu.',
    ]],
  ),

  related: ['api-gateway', 'observability', 'resilience', 'distributed-transactions', 'api-styles'],
}

export default article
