import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A web page, a phone app, a smart TV and a partner integration all show the same orders and products, but they need them in very different shapes. The phone wants a small payload in one round trip over a slow network; the web dashboard wants rich detail and many filters; the TV wants large images and no forms at all. One general-purpose API ends up either bloated for everyone or full of client-specific parameters, and every client team waits on the API team.',
      'The Backends for Frontends (BFF) pattern gives each kind of client its own thin backend. The BFF calls the shared domain services, combines and trims their answers, and returns exactly what its screens need. It is owned by the team that builds the client, so that team can change its API in step with its user interface.',
    ],
    [
      'Trang web, ứng dụng điện thoại, TV thông minh và hệ thống của đối tác đều hiển thị cùng những đơn hàng và sản phẩm, nhưng mỗi bên cần dữ liệu theo hình dạng rất khác. Điện thoại muốn gói dữ liệu nhỏ trong một vòng khứ hồi qua mạng chậm; bảng điều khiển web muốn chi tiết phong phú và nhiều bộ lọc; TV muốn ảnh lớn và không có biểu mẫu nào. Một API đa năng duy nhất rốt cuộc hoặc cồng kềnh với mọi bên, hoặc đầy tham số riêng cho từng client, và đội client nào cũng phải chờ đội API.',
      'Mẫu Backend cho từng giao diện (BFF) cho mỗi loại client một backend mỏng riêng. BFF gọi các dịch vụ nghiệp vụ dùng chung, ghép và cắt gọn câu trả lời của chúng, rồi trả về đúng những gì màn hình của nó cần. Nó thuộc về đội xây client, nên đội đó có thể đổi API cùng nhịp với giao diện của mình.',
    ],
  ),

  how_it_works: prose(
    [
      'A BFF sits between one client type and the domain services:',
      [
        'Aggregation: one request from the phone, such as “home screen”, becomes parallel calls to profile, orders and recommendations, merged into a single response.',
        'Shaping: fields the client does not show are dropped, names are adapted, and images are resized links suited to the device.',
        'Client-specific concerns: session handling for the browser, push tokens for mobile, versioning for old app releases still in the wild.',
        'Protocol translation: the client may speak GraphQL or a compact JSON while the services speak gRPC.',
      ],
      'What a BFF must not hold is business rules. Pricing, stock checks and permissions belong in the domain services, or two BFFs will soon compute the same price differently. A useful test: if the same logic would be needed by a second client, it belongs below the BFF.',
      'An API gateway often sits in front of the BFFs and handles what is truly common: TLS, authentication, rate limits. Some teams replace several BFFs with one GraphQL layer, where each client writes its own queries; that removes the per-client code but moves the shaping into client queries and needs care with expensive requests.',
    ],
    [
      'BFF nằm giữa một loại client và các dịch vụ nghiệp vụ:',
      [
        'Gom dữ liệu: một yêu cầu từ điện thoại, như “màn hình chính”, trở thành các lời gọi song song tới hồ sơ, đơn hàng và gợi ý, rồi được ghép thành một câu trả lời duy nhất.',
        'Định hình: bỏ những trường client không hiển thị, đổi tên cho phù hợp, và đưa đường dẫn ảnh đã đổi cỡ hợp với thiết bị.',
        'Việc riêng của từng client: quản lý phiên cho trình duyệt, mã thông báo đẩy (push token) cho di động, quản lý phiên bản cho các bản ứng dụng cũ vẫn đang được dùng.',
        'Chuyển đổi giao thức: client có thể nói GraphQL hoặc một dạng JSON gọn, trong khi các dịch vụ nói gRPC.',
      ],
      'Thứ BFF không được giữ là quy tắc nghiệp vụ. Tính giá, kiểm tra tồn kho và phân quyền thuộc về các dịch vụ nghiệp vụ, nếu không hai BFF sẽ sớm tính cùng một giá theo hai cách khác nhau. Một phép thử hữu ích: nếu client thứ hai cũng cần cùng logic ấy, nó thuộc về tầng dưới BFF.',
      'Một API gateway thường đứng trước các BFF và lo những việc thật sự chung: TLS, xác thực, giới hạn tốc độ. Một số đội thay nhiều BFF bằng một lớp GraphQL duy nhất, nơi mỗi client tự viết truy vấn của mình; cách đó bỏ được mã riêng cho từng client nhưng dời việc định hình vào truy vấn phía client, và phải cẩn thận với những yêu cầu tốn kém.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a village feast, the same kitchen cooks for everyone: boiled chicken, sticky rice, spring rolls, bamboo-shoot soup. But the trays are not the same. The elders’ tray, served first on the upper mat, has the chicken head and the best cuts, plus rice wine. The children’s tray has soft, sweet things cut small, and no wine. Each tray is arranged by people who know who will sit at it.',
      'The kitchen is the set of domain services, cooking once for all. Each person arranging a tray is a BFF, choosing, cutting and arranging for one kind of guest. Nobody in the arranging corner changes the recipe: if the soup is too salty, that is fixed in the kitchen, exactly as business rules stay out of the BFF.',
    ],
    [
      'Ở bữa cỗ làng, cùng một bếp nấu cho tất cả: gà luộc, xôi, nem, canh măng. Nhưng các mâm không giống nhau. Mâm các cụ, dọn trước ở chiếu trên, có đầu gà và những miếng ngon nhất, kèm rượu. Mâm trẻ con có những món mềm, ngọt, cắt nhỏ, và không có rượu. Mỗi mâm do những người biết ai sẽ ngồi đó sắp.',
      'Gian bếp là tập dịch vụ nghiệp vụ, nấu một lần cho mọi người. Mỗi người sắp mâm là một BFF, chọn, cắt và bày cho một kiểu khách. Không ai ở góc sắp mâm sửa công thức nấu: canh mặn thì phải chữa trong bếp, cũng như quy tắc nghiệp vụ phải nằm ngoài BFF.',
    ],
  ),

  architecture: prose(
    [
      'Web and mobile clients each call their own BFF through a shared gateway that authenticates requests. The mobile BFF fans out to the catalogue, orders and recommendation services in parallel and returns one compact response; the web BFF returns richer pages and supports server-side rendering. Both rely on the same domain services and never on each other.',
    ],
    [
      'Client web và client di động mỗi bên gọi BFF của mình qua một gateway dùng chung làm nhiệm vụ xác thực. BFF di động gọi song song tới dịch vụ danh mục, đơn hàng và gợi ý rồi trả về một câu trả lời gọn; BFF web trả về các trang phong phú hơn và hỗ trợ dựng trang phía máy chủ. Cả hai dựa vào cùng các dịch vụ nghiệp vụ và không bao giờ gọi lẫn nhau.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'web', label: 'Web app', kind: 'client', x: 0, y: 0 },
      { id: 'mobile', label: 'Mobile app', kind: 'client', x: 0, y: 2 },
      { id: 'gw', label: 'API gateway', kind: 'gateway', x: 1, y: 1, detail: ['auth, rate limits'] },
      { id: 'webbff', label: 'Web BFF', kind: 'service', x: 2.2, y: 0, detail: ['rich pages'] },
      { id: 'mobff', label: 'Mobile BFF', kind: 'service', x: 2.2, y: 2, detail: ['one call per screen'] },
      { id: 'catalog', label: 'Catalogue', kind: 'service', x: 3.5, y: 0 },
      { id: 'orders', label: 'Orders', kind: 'service', x: 3.5, y: 1 },
      { id: 'recs', label: 'Recommendations', kind: 'service', x: 3.5, y: 2 },
    ],
    edges: [
      { from: 'web', to: 'gw', kind: 'request' },
      { from: 'mobile', to: 'gw', kind: 'request' },
      { from: 'gw', to: 'webbff', kind: 'request' },
      { from: 'gw', to: 'mobff', kind: 'request' },
      { from: 'webbff', to: 'catalog', kind: 'request' },
      { from: 'webbff', to: 'orders', kind: 'request' },
      { from: 'mobff', to: 'orders', kind: 'request' },
      { from: 'mobff', to: 'recs', kind: 'request' },
    ],
  },

  when_to_use: prose(
    [
      'Introduce BFFs when clients differ substantially in what they show and how they connect, when separate teams own the clients, and when a shared API has become a bottleneck of client-specific requests. Mobile apps gain the most, because they cannot afford many round trips and old versions must keep working for months.',
      'With a single client, or clients that show nearly the same data, a BFF is just another hop to deploy and monitor; one well-designed API is enough.',
    ],
    [
      'Hãy thêm BFF khi các client khác nhau đáng kể về thứ chúng hiển thị và cách chúng kết nối, khi các đội riêng biệt sở hữu các client, và khi một API dùng chung đã thành nút thắt vì đầy những yêu cầu riêng cho từng client. Ứng dụng di động được lợi nhiều nhất, vì không đủ sức trả giá cho nhiều vòng khứ hồi và các bản cũ phải tiếp tục chạy trong nhiều tháng.',
      'Với chỉ một client, hoặc các client hiển thị gần như cùng dữ liệu, BFF chỉ là thêm một chặng phải triển khai và giám sát; một API được thiết kế tốt là đủ.',
    ],
  ),

  tradeoffs: [
    table(
      ['Serving several kinds of client', 'Phục vụ nhiều loại client'],
      [['Approach', 'Cách làm'], ['Fit for each client', 'Mức hợp với từng client'], ['Duplication', 'Trùng lặp'], ['Who changes it', 'Ai thay đổi']],
      [
        [['One general API', 'Một API đa năng'], ['Compromise for all', 'Thỏa hiệp cho tất cả'], ['None', 'Không có'], ['The API team, for everyone', 'Đội API, cho mọi bên']],
        [['BFF per client type', 'Mỗi loại client một BFF'], ['Exact', 'Chính xác'], ['Some aggregation code repeated', 'Lặp lại một ít mã gom dữ liệu'], ['Each client team', 'Từng đội client']],
        [['Shared GraphQL layer', 'Một lớp GraphQL dùng chung'], ['Good, chosen per query', 'Tốt, chọn theo từng truy vấn'], ['Low', 'Thấp'], ['A schema team plus client queries', 'Đội lược đồ cùng truy vấn phía client']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Business rules creeping into BFFs, so web and mobile disagree on a price or a permission.',
        'One BFF per screen or per feature instead of per client type, which multiplies services with no benefit.',
        'BFFs calling each other, turning a thin layer into a tangled one.',
        'Sequential calls to services inside the BFF, adding up latency that parallel calls would avoid.',
      ],
    ],
    [
      [
        'Quy tắc nghiệp vụ lọt dần vào BFF, khiến web và di động lệch nhau về giá hay quyền truy cập.',
        'Mỗi màn hình hay mỗi tính năng một BFF thay vì mỗi loại client một BFF, nhân số dịch vụ lên mà chẳng được lợi gì.',
        'Các BFF gọi lẫn nhau, biến một lớp mỏng thành một mớ rối.',
        'Gọi các dịch vụ lần lượt bên trong BFF, cộng dồn độ trễ mà gọi song song lẽ ra đã tránh được.',
      ],
    ],
  ),

  related: ['api-gateway', 'api-styles', 'microservices', 'latency-throughput'],
  cross: [
    { track: 'design-patterns', slug: 'facade' },
    { track: 'design-patterns', slug: 'adapter' },
    { track: 'software-architecture', slug: 'service-layer-dto' },
  ],
}

export default article
