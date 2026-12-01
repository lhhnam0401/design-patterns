import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/load-balancer.py?raw'
import typescript from './code/load-balancer.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A load balancer receives incoming requests and spreads them across a pool of servers, so that no single server is overwhelmed and a failed server stops receiving traffic. It gives clients one stable address while the servers behind it are added, removed and replaced.',
      'That makes it the piece that turns horizontal scaling into something users never notice: deploys, autoscaling and machine failures all happen behind it.',
    ],
    [
      'Bộ cân bằng tải (load balancer) nhận các yêu cầu đến và chia chúng cho một nhóm máy chủ, để không máy nào bị quá tải và máy hỏng thì không nhận thêm lưu lượng. Nó cho client một địa chỉ ổn định trong khi các máy chủ phía sau được thêm, bớt và thay thế.',
      'Nhờ vậy nó là mảnh ghép biến việc mở rộng theo chiều ngang thành điều người dùng không hề nhận ra: triển khai, tự động mở rộng và sự cố máy đều diễn ra phía sau nó.',
    ],
  ),

  how_it_works: prose(
    [
      'Load balancers work at one of two levels. A layer 4 balancer routes TCP or UDP connections by address and port without reading their content: very fast and protocol-neutral. A layer 7 balancer understands HTTP: it can route by host or path, end TLS, add headers, retry a failed request on another server and keep a user on one server with a cookie.',
      'The algorithm decides which server gets the next request:',
      [
        'Round robin takes turns. Simple and fair when servers and requests are alike.',
        'Weighted round robin gives bigger servers proportionally more turns.',
        'Least connections picks the server with the fewest requests in progress, which adapts when some requests are slow.',
        'Hashing a key, such as the user ID, sends the same key to the same server, which helps caches; consistent hashing keeps most keys in place when servers change.',
      ],
      'Health checks keep the pool honest. Active checks call an endpoint such as /health every few seconds; passive checks watch real traffic for errors. A server that fails is removed, and during a deploy a server is drained: it stops getting new requests but finishes the ones in progress. The load balancer itself must not be a single point of failure, so it runs as a redundant pair or as a managed service spread across zones.',
    ],
    [
      'Bộ cân bằng tải làm việc ở một trong hai tầng. Bộ cân bằng tầng 4 định tuyến kết nối TCP hoặc UDP theo địa chỉ và cổng mà không đọc nội dung: rất nhanh và không phụ thuộc giao thức. Bộ cân bằng tầng 7 hiểu HTTP: nó định tuyến được theo tên miền hoặc đường dẫn, kết thúc TLS, thêm tiêu đề, thử lại yêu cầu lỗi ở máy chủ khác và giữ một người dùng ở một máy chủ nhờ cookie.',
      'Thuật toán quyết định máy chủ nào nhận yêu cầu tiếp theo:',
      [
        'Lần lượt (round robin) chia theo vòng. Đơn giản và công bằng khi các máy chủ và yêu cầu giống nhau.',
        'Lần lượt có trọng số cho máy chủ mạnh hơn nhiều lượt hơn theo tỉ lệ.',
        'Ít kết nối nhất (least connections) chọn máy đang xử lý ít yêu cầu nhất, tự thích nghi khi có yêu cầu chậm.',
        'Băm theo khóa, như mã người dùng, gửi cùng một khóa tới cùng một máy chủ, có lợi cho cache; băm nhất quán giữ phần lớn khóa ở nguyên chỗ khi danh sách máy chủ thay đổi.',
      ],
      'Kiểm tra sức khỏe giữ cho nhóm máy chủ đáng tin. Kiểm tra chủ động gọi một địa chỉ như /health vài giây một lần; kiểm tra bị động theo dõi lỗi trên lưu lượng thật. Máy nào hỏng thì bị loại, và trong lúc triển khai, máy chủ được rút dần (drain): không nhận yêu cầu mới nhưng xử lý nốt các yêu cầu đang chạy. Bản thân bộ cân bằng tải không được là điểm lỗi đơn, nên nó chạy thành cặp dự phòng hoặc là dịch vụ có quản lý trải trên nhiều vùng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a busy river landing, an attendant stands at the steps and tells each arriving group which boat to board. Sometimes he simply takes turns, boat by boat: round robin. The big boat gets three groups for every one the small boats get: weighted. A boat still slowly loading a family with luggage gets no new passengers until it is ready: least connections. A boat with a cracked oar is waved off until it is repaired: the health check.',
      'The attendant never rows; he only decides. And if he falls ill, the landing grinds to a halt unless a second attendant steps in, which is why load balancers are deployed in pairs. The code sample replays this landing with all three rules.',
    ],
    [
      'Ở một bến đò đông khách, người điều đò đứng ở bậc lên xuống và chỉ cho mỗi tốp khách mới đến phải xuống đò nào. Có lúc ông chỉ chia lần lượt từng đò: đó là round robin. Con đò lớn nhận ba tốp trong khi đò nhỏ nhận một: đó là có trọng số. Con đò còn đang chậm chạp chất đồ cho một gia đình đông người thì chưa nhận khách mới cho tới khi xong: đó là ít kết nối nhất. Con đò bị nứt mái chèo thì được cho nghỉ tới khi sửa xong: đó là kiểm tra sức khỏe.',
      'Người điều đò không bao giờ chèo; ông chỉ quyết định. Và nếu ông ốm, cả bến sẽ ùn tắc trừ khi có người thứ hai thay, nên bộ cân bằng tải luôn được triển khai thành cặp. Đoạn mã mẫu tái hiện bến đò này với cả ba quy tắc.',
    ],
  ),

  architecture: prose(
    [
      'A layer 7 load balancer ends HTTPS and spreads requests over the web servers in a 3 : 1 ratio that matches their size. Web 3 is failing its health check, so it receives nothing until it recovers. Sessions live in a shared Redis instead of server memory, so any server can serve any user.',
    ],
    [
      'Một bộ cân bằng tải tầng 7 kết thúc HTTPS và chia yêu cầu cho các máy chủ web theo tỉ lệ 3 : 1 tương ứng với cấu hình của chúng. Web 3 đang trượt kiểm tra sức khỏe nên không nhận gì cho tới khi hồi phục. Phiên làm việc nằm trong Redis dùng chung thay vì bộ nhớ máy chủ, nên máy nào cũng phục vụ được mọi người dùng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'lb', label: 'L7 load balancer', kind: 'balancer', x: 1.2, y: 1, detail: ['TLS, health checks'] },
      { id: 'web1', label: 'Web 1', kind: 'service', x: 2.5, y: 0, detail: ['weight 3'] },
      { id: 'web2', label: 'Web 2', kind: 'service', x: 2.5, y: 1, detail: ['weight 1'] },
      { id: 'web3', label: 'Web 3', kind: 'service', x: 2.5, y: 2, detail: ['unhealthy, drained'] },
      { id: 'sessions', label: 'Session store', kind: 'cache', x: 3.8, y: 0.5 },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request', label: 'HTTPS' },
      { from: 'lb', to: 'web1', kind: 'request', label: '75%' },
      { from: 'lb', to: 'web2', kind: 'request', label: '25%' },
      { from: 'lb', to: 'web3', kind: 'request', label: 'health check fails' },
      { from: 'web1', to: 'sessions', kind: 'data' },
      { from: 'web2', to: 'sessions', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Any service that runs on more than one machine needs a load balancer in front. Choose the level and algorithm by the traffic:',
      [
        'layer 4 for raw TCP or UDP, very high throughput, or protocols the balancer does not understand;',
        'layer 7 for HTTP and gRPC, when routing by path, TLS termination or retries matter;',
        'least connections when request durations vary widely;',
        'key hashing when each server keeps a cache for its own share of users or items.',
      ],
    ],
    [
      'Mọi dịch vụ chạy trên nhiều hơn một máy đều cần bộ cân bằng tải phía trước. Hãy chọn tầng và thuật toán theo lưu lượng:',
      [
        'tầng 4 cho TCP hay UDP thuần, thông lượng rất cao, hoặc giao thức mà bộ cân bằng không hiểu;',
        'tầng 7 cho HTTP và gRPC, khi cần định tuyến theo đường dẫn, kết thúc TLS hay thử lại;',
        'ít kết nối nhất khi thời gian xử lý yêu cầu chênh lệch nhiều;',
        'băm theo khóa khi mỗi máy chủ giữ cache cho phần người dùng hoặc dữ liệu của riêng nó.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Balancing algorithms', 'Các thuật toán cân bằng'],
      [['Algorithm', 'Thuật toán'], ['Good at', 'Làm tốt'], ['Weak at', 'Làm kém']],
      [
        [['Round robin', 'Lần lượt'], ['Equal servers, short uniform requests', 'Máy chủ như nhau, yêu cầu ngắn và đều'], ['Ignores slow requests and unequal servers', 'Bỏ qua yêu cầu chậm và máy chủ không đều']],
        [['Weighted round robin', 'Lần lượt có trọng số'], ['Servers of different sizes', 'Máy chủ có cấu hình khác nhau'], ['Weights must be kept up to date by hand', 'Phải tự cập nhật trọng số']],
        [['Least connections', 'Ít kết nối nhất'], ['Requests of varying length', 'Yêu cầu dài ngắn khác nhau'], ['Needs connection counts; can pile onto a new empty server', 'Cần đếm kết nối; dễ dồn hết vào máy mới còn trống']],
        [['Key hashing', 'Băm theo khóa'], ['Cache locality, sticky users', 'Tận dụng cache, giữ người dùng cố định'], ['Hot keys overload one server', 'Khóa nóng làm quá tải một máy']],
      ],
    ),
    table(
      ['Layer 4 or layer 7', 'Tầng 4 hay tầng 7'],
      [['Aspect', 'Khía cạnh'], ['Layer 4', 'Tầng 4'], ['Layer 7', 'Tầng 7']],
      [
        [['Sees', 'Nhìn thấy'], ['Addresses and ports', 'Địa chỉ và cổng'], ['Full HTTP requests', 'Toàn bộ yêu cầu HTTP']],
        [['Speed', 'Tốc độ'], ['Highest', 'Cao nhất'], ['Lower: parses every request', 'Thấp hơn: phải đọc mọi yêu cầu']],
        [['Features', 'Tính năng'], ['Few', 'Ít'], ['Path routing, TLS, retries, header rules', 'Định tuyến theo đường dẫn, TLS, thử lại, quy tắc tiêu đề']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'A single load balancer instance, which becomes the one machine whose failure takes everything down.',
      'Sticky sessions used to hide state in server memory, so a restart logs users out and load stays uneven.',
      'Health checks that are too slow to notice a dead server, or so strict that a brief hiccup removes healthy ones.',
      'Deploys without connection draining, which cut off requests halfway through.',
      'Automatic retries of non-idempotent requests, which can charge a customer twice.',
    ]],
    [[
      'Chỉ một phiên bản bộ cân bằng tải, khiến nó thành cỗ máy duy nhất mà hỏng là kéo sập tất cả.',
      'Dùng phiên dính để giấu trạng thái trong bộ nhớ máy chủ, khiến người dùng bị đăng xuất mỗi lần khởi động lại và tải luôn lệch.',
      'Kiểm tra sức khỏe quá chậm nên không nhận ra máy đã chết, hoặc quá khắt khe nên một trục trặc thoáng qua cũng loại máy còn tốt.',
      'Triển khai mà không rút dần kết nối, cắt ngang những yêu cầu đang chạy dở.',
      'Tự động thử lại các yêu cầu không idempotent, có thể khiến khách hàng bị trừ tiền hai lần.',
    ]],
  ),

  related: ['scalability', 'api-gateway', 'consistent-hashing', 'availability', 'resilience'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
