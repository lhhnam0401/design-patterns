import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'An API style is the shape of the conversation between a client and a service. REST models the system as resources addressed by URLs and manipulated with HTTP methods. RPC, most often gRPC today, models it as functions to call. GraphQL lets the client describe exactly the data it wants in one query. WebSockets and server-sent events keep a connection open so the server can push updates as they happen.',
      'None is best everywhere. Most real systems mix them: REST or GraphQL at the public edge, RPC between internal services, and a push channel for live updates.',
    ],
    [
      'Kiểu API là hình dạng của cuộc trò chuyện giữa client và dịch vụ. REST mô tả hệ thống như các tài nguyên có địa chỉ URL, được thao tác bằng các phương thức HTTP. RPC, ngày nay thường là gRPC, mô tả nó như các hàm để gọi. GraphQL cho client mô tả chính xác dữ liệu mình cần trong một truy vấn. WebSocket và server-sent events giữ kết nối mở để máy chủ đẩy cập nhật ngay khi có.',
      'Không kiểu nào tốt nhất ở mọi nơi. Phần lớn hệ thống thật trộn chúng: REST hoặc GraphQL ở rìa công khai, RPC giữa các dịch vụ nội bộ, và một kênh đẩy cho cập nhật trực tiếp.',
    ],
  ),

  how_it_works: prose(
    [
      'REST uses the web’s own vocabulary: GET /orders/42 reads an order, POST /orders creates one, and standard status codes report the outcome. Responses to GET can be cached by browsers and CDNs. The cost is fixed response shapes: a screen may need several calls, or receive far more data than it shows.',
      'gRPC defines services and messages in a schema file, generates client and server code in many languages, and sends compact binary messages over HTTP/2, including streams in both directions. It is fast and strictly typed, which suits service-to-service calls, but browsers cannot call it directly without a proxy.',
      'GraphQL exposes one endpoint and a typed schema. The client sends a query naming the fields it needs across related objects and gets exactly that shape back in one round trip. The server must guard against expensive queries and cannot rely on simple HTTP caching.',
      'WebSockets upgrade an HTTP connection into a long-lived two-way channel, ideal for chat, live dashboards and multiplayer games. Server-sent events are a simpler one-way stream from server to browser. Both keep state on the server for every connected client, which changes how you scale.',
    ],
    [
      'REST dùng chính từ vựng của web: GET /orders/42 đọc một đơn hàng, POST /orders tạo đơn mới, và các mã trạng thái chuẩn báo kết quả. Phản hồi của GET có thể được trình duyệt và CDN lưu cache. Cái giá là hình dạng phản hồi cố định: một màn hình có thể cần nhiều lời gọi, hoặc nhận nhiều dữ liệu hơn hẳn thứ nó hiển thị.',
      'gRPC định nghĩa dịch vụ và thông điệp trong một tệp lược đồ, sinh mã client và máy chủ cho nhiều ngôn ngữ, rồi gửi thông điệp nhị phân gọn nhẹ trên HTTP/2, kể cả luồng hai chiều. Nó nhanh và chặt chẽ về kiểu, hợp với lời gọi giữa các dịch vụ, nhưng trình duyệt không gọi trực tiếp được nếu không có proxy.',
      'GraphQL đưa ra một điểm truy cập duy nhất cùng lược đồ có kiểu. Client gửi một truy vấn liệt kê các trường cần lấy trên các đối tượng liên quan và nhận đúng hình dạng đó trong một vòng khứ hồi. Máy chủ phải tự chặn các truy vấn quá tốn kém và không thể dựa vào cache HTTP đơn giản.',
      'WebSocket nâng một kết nối HTTP thành kênh hai chiều sống lâu, lý tưởng cho chat, bảng điều khiển trực tiếp và trò chơi nhiều người. Server-sent events là luồng một chiều đơn giản hơn từ máy chủ tới trình duyệt. Cả hai đều giữ trạng thái trên máy chủ cho từng client đang kết nối, điều làm thay đổi cách mở rộng hệ thống.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A restaurant with a printed menu works like REST: every dish has a fixed name and portion, ordering is simple, and the kitchen can prepare popular dishes in advance, which is HTTP caching. A cơm bình dân counter works like GraphQL: you point at exactly the dishes you want and get them on one plate in one trip, with nothing wasted, but nothing can be plated ahead and a greedy order can hold up the line.',
      'Regulars who phone the kitchen and say “two of number 14” are using RPC: fastest of all between people who share the same code book. And keeping a table while the waiter brings each dish the moment it is ready is the WebSocket: comfortable for a long meal, but every occupied table takes space in the restaurant.',
    ],
    [
      'Nhà hàng có thực đơn in sẵn giống REST: mỗi món có tên và khẩu phần cố định, gọi món đơn giản, và bếp có thể nấu sẵn những món được gọi nhiều, đó là cache HTTP. Quầy cơm bình dân giống GraphQL: bạn chỉ đúng những món mình muốn và nhận tất cả trên một đĩa trong một lần, không thừa gì, nhưng không thể bày sẵn từ trước và một người gọi quá nhiều có thể làm cả hàng phải chờ.',
      'Khách quen gọi điện vào bếp nói “hai suất số 14” là đang dùng RPC: nhanh nhất giữa những người dùng chung một cuốn sổ mã. Còn giữ bàn trong lúc người phục vụ mang từng món ra ngay khi vừa xong là WebSocket: thoải mái cho bữa ăn dài, nhưng mỗi bàn có khách đều chiếm chỗ trong quán.',
    ],
  ),

  architecture: prose(
    [
      'The website reads orders through a REST API, while the mobile app sends one GraphQL query that gathers what its screen needs. Both translate requests into gRPC calls to the order service. Status changes flow the other way: the order service publishes events, and a WebSocket gateway pushes them to the live tracking screen.',
    ],
    [
      'Trang web đọc đơn hàng qua một API REST, còn ứng dụng di động gửi một truy vấn GraphQL gom mọi thứ màn hình cần. Cả hai chuyển yêu cầu thành lời gọi gRPC tới dịch vụ đơn hàng. Thay đổi trạng thái đi theo chiều ngược lại: dịch vụ đơn hàng phát sự kiện, và một gateway WebSocket đẩy chúng tới màn hình theo dõi trực tiếp.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'web', label: 'Website', kind: 'client', x: 0, y: 0 },
      { id: 'mobile', label: 'Mobile app', kind: 'client', x: 0, y: 1 },
      { id: 'tracker', label: 'Live tracking', kind: 'client', x: 0, y: 2 },
      { id: 'rest', label: 'REST API', kind: 'service', x: 1.4, y: 0 },
      { id: 'graphql', label: 'GraphQL server', kind: 'service', x: 1.4, y: 1 },
      { id: 'ws', label: 'WebSocket gateway', kind: 'gateway', x: 1.4, y: 2 },
      { id: 'orders', label: 'Order service', kind: 'service', x: 2.8, y: 1 },
    ],
    edges: [
      { from: 'web', to: 'rest', kind: 'request', label: 'GET /orders/42' },
      { from: 'mobile', to: 'graphql', kind: 'request', label: 'POST /graphql' },
      { from: 'tracker', to: 'ws', kind: 'data', label: 'WebSocket' },
      { from: 'rest', to: 'orders', kind: 'request', label: 'gRPC' },
      { from: 'graphql', to: 'orders', kind: 'request', label: 'gRPC' },
      { from: 'orders', to: 'ws', kind: 'async', label: 'status events' },
    ],
  },

  when_to_use: prose(
    [[
      'REST for public APIs, simple CRUD and anything that benefits from HTTP caching.',
      'gRPC for internal service-to-service calls where speed and strict contracts matter.',
      'GraphQL when many client screens need different slices of richly connected data.',
      'WebSockets or server-sent events when the server must push updates: chat, live scores, collaborative editing.',
      'Webhooks when another company’s system should be told about an event as it happens.',
    ]],
    [[
      'REST cho API công khai, các thao tác CRUD đơn giản và mọi thứ được lợi từ cache HTTP.',
      'gRPC cho lời gọi nội bộ giữa các dịch vụ, nơi tốc độ và hợp đồng chặt chẽ là quan trọng.',
      'GraphQL khi nhiều màn hình client cần những lát cắt khác nhau của dữ liệu liên kết phức tạp.',
      'WebSocket hoặc server-sent events khi máy chủ phải đẩy cập nhật: chat, tỉ số trực tiếp, chỉnh sửa cộng tác.',
      'Webhook khi hệ thống của một công ty khác cần được báo về một sự kiện ngay lúc nó xảy ra.',
    ]],
  ),

  tradeoffs: [
    table(
      ['API styles compared', 'So sánh các kiểu API'],
      [['Style', 'Kiểu'], ['Strengths', 'Điểm mạnh'], ['Weaknesses', 'Điểm yếu']],
      [
        [['REST', 'REST'], ['Simple, cacheable, understood everywhere', 'Đơn giản, cache được, ai cũng hiểu'], ['Over- or under-fetching; many round trips', 'Lấy thừa hoặc thiếu dữ liệu; nhiều vòng khứ hồi']],
        [['gRPC', 'gRPC'], ['Fast binary messages, generated typed clients, streaming', 'Thông điệp nhị phân nhanh, client có kiểu tự sinh, hỗ trợ luồng'], ['Needs a proxy for browsers; harder to inspect', 'Cần proxy cho trình duyệt; khó quan sát hơn']],
        [['GraphQL', 'GraphQL'], ['Exactly the data a screen needs, one round trip', 'Đúng dữ liệu màn hình cần, một vòng khứ hồi'], ['Query cost control, caching and server complexity', 'Khó kiểm soát chi phí truy vấn, cache và độ phức tạp máy chủ']],
        [['WebSocket', 'WebSocket'], ['Real-time two-way updates', 'Cập nhật hai chiều theo thời gian thực'], ['Stateful connections to scale and reconnect', 'Kết nối có trạng thái, khó mở rộng và kết nối lại']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Chatty APIs that make a screen call ten endpoints in sequence, each adding a round trip.',
      'GraphQL servers with no limit on query depth or cost, so one query can fetch the whole database.',
      'Breaking changes shipped without a version or a deprecation period.',
      'GET requests that change data, which crawlers, caches and prefetching browsers will trigger by accident.',
      'Opening WebSockets for data that changes once an hour, paying for idle connections that polling would serve fine.',
    ]],
    [[
      'API “lắm lời”, buộc một màn hình gọi tuần tự mười điểm truy cập, mỗi lần thêm một vòng khứ hồi.',
      'Máy chủ GraphQL không giới hạn độ sâu hay chi phí truy vấn, để một truy vấn kéo về cả cơ sở dữ liệu.',
      'Phát hành thay đổi phá vỡ tương thích mà không có phiên bản hay thời gian chuyển tiếp.',
      'Yêu cầu GET làm thay đổi dữ liệu, thứ mà trình thu thập web, cache và trình duyệt tải trước sẽ vô tình kích hoạt.',
      'Mở WebSocket cho dữ liệu mỗi giờ mới đổi một lần, trả tiền cho những kết nối nhàn rỗi mà việc hỏi định kỳ đã đủ phục vụ.',
    ]],
  ),

  related: ['network-protocols', 'api-gateway', 'chat', 'microservices', 'idempotency'],
}

export default article
