import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'The Domain Name System (DNS) turns names people can remember, such as shop.example.vn, into the IP addresses machines connect to. It is the first step of almost every request on the internet, and it works because no single server knows every name: the work is split across a hierarchy and cached at every level.',
      'For system designers DNS is also a tool. Because it decides which address a user receives, it can send users to the nearest region, shift traffic gradually to a new deployment, or move everyone away from a region that has failed.',
    ],
    [
      'Hệ thống tên miền (DNS) biến những cái tên con người nhớ được, như shop.example.vn, thành địa chỉ IP mà máy tính dùng để kết nối. Đây là bước đầu tiên của gần như mọi yêu cầu trên internet, và nó vận hành được vì không máy chủ nào phải biết mọi tên miền: công việc được chia theo một hệ thống phân cấp và được lưu đệm ở mọi tầng.',
      'Với người thiết kế hệ thống, DNS còn là một công cụ. Vì nó quyết định người dùng nhận địa chỉ nào, nó có thể đưa người dùng tới khu vực gần nhất, chuyển dần lưu lượng sang bản triển khai mới, hoặc đưa mọi người rời khỏi một khu vực đang gặp sự cố.',
    ],
  ),

  how_it_works: prose(
    [
      'A lookup for shop.example.vn goes through several servers:',
      [
        'The device asks a recursive resolver, usually run by the internet provider or a public service.',
        'If the answer is not cached, the resolver asks a root server, which points it to the servers for .vn.',
        'The .vn servers point it to the authoritative servers for example.vn.',
        'The authoritative server returns the record, for example an A record with an IPv4 address.',
      ],
      'Every answer carries a time-to-live (TTL). The resolver, the operating system and the browser all keep the answer until the TTL runs out, so popular names are almost always answered from a nearby cache.',
      'Common record types are A and AAAA for addresses, CNAME for an alias to another name, MX for mail servers, NS for delegating a zone and TXT for verification and policies. Authoritative providers can also answer differently depending on where the question comes from (geo or latency routing), split answers by weight, or drop an address whose health check fails.',
    ],
    [
      'Một lần tra cứu shop.example.vn đi qua nhiều máy chủ:',
      [
        'Thiết bị hỏi một máy phân giải đệ quy (recursive resolver), thường do nhà mạng hoặc một dịch vụ công cộng vận hành.',
        'Nếu chưa có câu trả lời trong cache, máy phân giải hỏi máy chủ gốc (root), nơi chỉ sang các máy chủ của đuôi .vn.',
        'Máy chủ .vn chỉ tiếp sang máy chủ có thẩm quyền (authoritative) của example.vn.',
        'Máy chủ có thẩm quyền trả về bản ghi, chẳng hạn bản ghi A chứa một địa chỉ IPv4.',
      ],
      'Mỗi câu trả lời kèm thời gian sống (TTL). Máy phân giải, hệ điều hành và trình duyệt đều giữ câu trả lời cho tới khi hết TTL, nên những tên miền phổ biến gần như luôn được trả lời từ một cache ở gần.',
      'Các loại bản ghi thường gặp là A và AAAA cho địa chỉ, CNAME cho bí danh trỏ sang tên khác, MX cho máy chủ thư, NS để ủy quyền một vùng và TXT cho xác minh và chính sách. Nhà cung cấp DNS có thẩm quyền còn có thể trả lời khác nhau tùy nơi gửi câu hỏi (định tuyến theo vị trí hoặc độ trễ), chia câu trả lời theo trọng số, hoặc bỏ một địa chỉ khi kiểm tra sức khỏe thất bại.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the countryside, a visitor looking for Mr Hai’s house does not need a map of the whole country. They ask at the province, which sends them to the right district; the district names the commune; in the commune someone knows the hamlet; and in the hamlet any neighbour can point to the gate. Nobody along the way knows every house, but each knows who to ask next. That is delegation: root, top-level domain, then the domain’s own servers.',
      'Neighbours also remember the directions they gave recently, which is caching. When Mr Hai moves, people keep sending visitors to the old house until they hear the news: a long TTL is exactly that delay.',
    ],
    [
      'Ở quê, người khách đi tìm nhà ông Hai không cần bản đồ cả nước. Họ hỏi ở tỉnh, tỉnh chỉ xuống đúng huyện; huyện cho biết xã; ở xã có người biết thôn; còn trong thôn thì hàng xóm nào cũng chỉ được tới cổng. Không ai trên đường biết hết mọi nhà, nhưng ai cũng biết phải hỏi tiếp ai. Đó là sự ủy quyền: máy chủ gốc, rồi tên miền cấp cao nhất, rồi máy chủ riêng của tên miền.',
      'Hàng xóm cũng nhớ đường mình vừa chỉ, đó là cache. Khi ông Hai chuyển nhà, người ta vẫn chỉ khách tới nhà cũ cho tới khi nghe tin: TTL dài chính là độ trễ ấy.',
    ],
  ),

  architecture: prose(
    [
      'The browser asks its resolver once. On a cold cache the resolver walks the hierarchy in three questions; the answer is then cached for its TTL. Only after that does the browser open a connection to the web server at the address it received.',
    ],
    [
      'Trình duyệt chỉ hỏi máy phân giải một lần. Khi cache còn trống, máy phân giải đi qua hệ thống phân cấp bằng ba câu hỏi; câu trả lời sau đó được giữ trong suốt TTL. Chỉ khi ấy trình duyệt mới mở kết nối tới máy chủ web theo địa chỉ vừa nhận.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'browser', label: 'Browser', kind: 'client', x: 0, y: 1 },
      { id: 'resolver', label: 'Recursive resolver', kind: 'service', x: 1.3, y: 1, detail: ['caches by TTL'] },
      { id: 'root', label: 'Root servers', kind: 'external', x: 2.8, y: 0 },
      { id: 'tld', label: '.vn servers', kind: 'external', x: 2.8, y: 1 },
      { id: 'auth', label: 'example.vn servers', kind: 'external', x: 2.8, y: 2, detail: ['authoritative'] },
      { id: 'web', label: 'Web server', kind: 'service', x: 0, y: 2.4, detail: ['203.0.113.7'] },
    ],
    edges: [
      { from: 'browser', to: 'resolver', kind: 'request', label: 'shop.example.vn?' },
      { from: 'resolver', to: 'root', kind: 'request', label: '1. who has .vn?' },
      { from: 'resolver', to: 'tld', kind: 'request', label: '2. example.vn?' },
      { from: 'resolver', to: 'auth', kind: 'request', label: '3. shop?' },
      { from: 'browser', to: 'web', kind: 'request', label: 'connect' },
    ],
  },

  when_to_use: prose(
    [
      'Beyond plain name lookup, DNS is the right tool for coarse traffic control:',
      [
        'sending users to the nearest region with geo or latency routing;',
        'moving a share of traffic to a new stack with weighted records;',
        'failing over between regions when health checks fail;',
        'finding services inside a private network.',
      ],
      'It is the wrong tool for anything that must change within seconds, because clients cache answers and some ignore short TTLs.',
    ],
    [
      'Ngoài việc tra tên, DNS là công cụ phù hợp để điều phối lưu lượng ở mức thô:',
      [
        'đưa người dùng tới khu vực gần nhất bằng định tuyến theo vị trí hoặc độ trễ;',
        'chuyển một phần lưu lượng sang hệ thống mới bằng bản ghi có trọng số;',
        'chuyển đổi dự phòng giữa các khu vực khi kiểm tra sức khỏe thất bại;',
        'tìm dịch vụ bên trong một mạng riêng.',
      ],
      'Nó không hợp với những gì phải đổi trong vài giây, vì client lưu câu trả lời và một số client bỏ qua TTL ngắn.',
    ],
  ),

  figures: [
    figure(['Lookup from a local cache', 'Tra cứu từ cache cục bộ'], ['< 1 ms', '< 1 ms']),
    figure(['Cold lookup through the hierarchy', 'Tra cứu từ đầu qua hệ thống phân cấp'], ['tens of ms', 'vài chục ms'], ['Several round trips; worse from far away.', 'Nhiều vòng khứ hồi; càng xa càng chậm.']),
  ],

  tradeoffs: [
    table(
      ['Choosing a TTL', 'Chọn TTL'],
      [['TTL', 'TTL'], ['Benefit', 'Lợi ích'], ['Cost', 'Cái giá']],
      [
        [['Short (30–60 s)', 'Ngắn (30–60 giây)'], ['Changes and failovers take effect quickly', 'Thay đổi và chuyển đổi dự phòng có hiệu lực nhanh'], ['More queries and slightly slower first visits', 'Nhiều truy vấn hơn và lượt truy cập đầu chậm hơn một chút']],
        [['Long (hours to a day)', 'Dài (vài giờ tới một ngày)'], ['Fewer lookups, resilient to DNS provider outages', 'Ít tra cứu hơn, chịu được sự cố của nhà cung cấp DNS'], ['Old answers linger long after a change', 'Câu trả lời cũ còn tồn tại rất lâu sau khi đổi']],
      ],
    ),
    table(
      ['Routing policies', 'Các chính sách định tuyến'],
      [['Policy', 'Chính sách'], ['Answer depends on', 'Câu trả lời phụ thuộc vào'], ['Typical use', 'Cách dùng thường gặp']],
      [
        [['Simple', 'Đơn giản'], ['Nothing: same answer for all', 'Không gì cả: ai cũng nhận như nhau'], ['A single site', 'Một địa điểm duy nhất']],
        [['Weighted', 'Theo trọng số'], ['A configured split', 'Tỉ lệ đã cấu hình'], ['Gradual migrations', 'Chuyển đổi từ từ']],
        [['Geo or latency', 'Theo vị trí hoặc độ trễ'], ['Where the question comes from', 'Nơi gửi câu hỏi'], ['Multi-region services', 'Dịch vụ nhiều khu vực']],
        [['Failover', 'Dự phòng'], ['Health checks', 'Kết quả kiểm tra sức khỏe'], ['Disaster recovery', 'Khôi phục sau thảm họa']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Changing a record that has a one-day TTL and expecting users to move at once. Lower the TTL days before a planned migration.',
      'Clients that cache answers forever, such as some long-running processes, which never notice a failover.',
      'Using a single DNS provider, which makes it a single point of failure for every service behind it.',
      'Expecting a CNAME at the bare domain (example.vn); the standard forbids it, so providers offer alias records instead.',
      'Forgetting negative caching: a “no such name” answer is cached too, so a record created a moment too late stays invisible for a while.',
    ]],
    [[
      'Đổi một bản ghi có TTL một ngày và mong người dùng chuyển sang ngay. Hãy hạ TTL vài ngày trước một đợt chuyển đổi đã lên kế hoạch.',
      'Những client lưu câu trả lời mãi mãi, như một số tiến trình chạy lâu, nên không bao giờ nhận ra việc chuyển đổi dự phòng.',
      'Chỉ dùng một nhà cung cấp DNS, khiến nó thành điểm lỗi đơn cho mọi dịch vụ phía sau.',
      'Mong đặt CNAME ở tên miền gốc (example.vn); tiêu chuẩn không cho phép, nên các nhà cung cấp đưa ra bản ghi alias thay thế.',
      'Quên cache phủ định: câu trả lời “không có tên này” cũng được lưu, nên một bản ghi tạo muộn một chút sẽ vô hình trong một thời gian.',
    ]],
  ),

  related: ['cdn', 'load-balancer', 'availability', 'caching'],
}

export default article
