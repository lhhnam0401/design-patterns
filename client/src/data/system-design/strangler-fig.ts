import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Rewriting a large legacy system from scratch is one of the riskiest projects in software. The old system keeps changing while the new one is built, the new one cannot be tested against real traffic until the very end, and the switch-over day is a single giant bet. Many such rewrites are abandoned after years of work.',
      'The strangler fig pattern replaces the old system gradually instead. A routing layer is placed in front of it. One capability at a time is rebuilt as a new service, and the router starts sending that capability’s requests to the new code. The old system shrinks slice by slice until nothing is routed to it, and then it is switched off. At every step the whole system is in production and working.',
    ],
    [
      'Viết lại từ đầu một hệ thống cũ lớn là một trong những dự án rủi ro nhất trong phần mềm. Hệ thống cũ vẫn thay đổi trong lúc hệ thống mới đang được xây, hệ thống mới không thể kiểm thử với lưu lượng thật cho tới tận cuối, và ngày chuyển đổi là một ván cược khổng lồ duy nhất. Nhiều dự án viết lại như vậy bị bỏ dở sau nhiều năm làm.',
      'Mẫu strangler fig thay dần hệ thống cũ. Một lớp định tuyến được đặt trước nó. Mỗi lần một chức năng được xây lại thành một dịch vụ mới, và bộ định tuyến bắt đầu gửi các yêu cầu của chức năng đó tới mã mới. Hệ thống cũ teo dần từng lát cho tới khi không còn gì được chuyển tới nó, rồi nó được tắt hẳn. Ở mọi bước, toàn bộ hệ thống đều đang chạy thật và hoạt động tốt.',
    ],
  ),

  how_it_works: prose(
    [
      'The migration repeats one loop:',
      [
        'Intercept: put a proxy or API gateway in front of the legacy system so every request passes through a point you control. At first it forwards everything unchanged.',
        'Choose a slice: pick a capability with clear edges and real value, such as product search or invoice download, ideally one that changes often.',
        'Rebuild and route: implement it as a new service and change the routing rule for its paths. Start with a small share of users or a shadow mode where both answer and the results are compared.',
        'Retire: once the new path has carried all traffic for a while, delete the corresponding legacy code.',
      ],
      'Data is the hard part. The new service needs data the legacy database owns. Common answers are to let the new service read the old database for a while, to keep the two in sync with change data capture, or to make the new service the owner and push changes back to the old database until the old readers are gone. An anti-corruption layer translates between the old model and the new one so the legacy concepts do not leak into the new code.',
      'Events help too. If the legacy system can publish what happens, new services can be built beside it without touching its code at all.',
    ],
    [
      'Cuộc chuyển đổi lặp lại một vòng:',
      [
        'Chặn: đặt một proxy hoặc API gateway trước hệ thống cũ để mọi yêu cầu đều đi qua một điểm do mình kiểm soát. Ban đầu nó chuyển tiếp mọi thứ nguyên vẹn.',
        'Chọn một lát: chọn một chức năng có ranh giới rõ và giá trị thật, như tìm sản phẩm hay tải hóa đơn, tốt nhất là chức năng hay thay đổi.',
        'Xây lại và định tuyến: hiện thực nó thành một dịch vụ mới rồi đổi quy tắc định tuyến cho các đường dẫn của nó. Bắt đầu với một phần nhỏ người dùng, hoặc chế độ chạy bóng (shadow) trong đó cả hai cùng trả lời và kết quả được so với nhau.',
        'Gỡ bỏ: khi đường mới đã gánh toàn bộ lưu lượng một thời gian, xóa phần mã cũ tương ứng.',
      ],
      'Dữ liệu là phần khó. Dịch vụ mới cần dữ liệu do cơ sở dữ liệu cũ nắm giữ. Các cách thường gặp là cho dịch vụ mới đọc tạm cơ sở dữ liệu cũ, giữ hai bên đồng bộ bằng thu thập thay đổi dữ liệu (CDC), hoặc để dịch vụ mới làm chủ dữ liệu và đẩy thay đổi ngược về cơ sở dữ liệu cũ cho tới khi những nơi đọc cũ không còn. Một lớp chống hư hỏng (anti-corruption layer) dịch qua lại giữa mô hình cũ và mô hình mới để các khái niệm cũ không rò rỉ vào mã mới.',
      'Sự kiện cũng giúp ích. Nếu hệ thống cũ phát ra được những gì đang xảy ra, các dịch vụ mới có thể được xây bên cạnh mà không cần đụng tới mã của nó.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At the entrance of many northern villages stands an old brick gate with a banyan tree beside it. Over decades the banyan’s aerial roots wrap the gate, find the ground, and thicken into trunks of their own. One day the old bricks crumble, and the gate is still there, now held up entirely by the tree. Nobody ever closed the gate to rebuild it; villagers walked through it every day.',
      'The gate is the legacy system and each new root is a new service taking over one load. The tree grows only where it can grip firmly, as the migration picks slices with clear edges. And the gate is never closed: traffic keeps flowing while the structure underneath is replaced.',
    ],
    [
      'Ở lối vào nhiều làng miền Bắc có cổng làng xây gạch cũ với một cây đa bên cạnh. Qua nhiều chục năm, rễ phụ của cây đa quấn quanh cổng, bám xuống đất rồi to dần thành những thân cây riêng. Một ngày lớp gạch cũ mục ra, cổng vẫn còn đó, giờ được cây đa đỡ hoàn toàn. Không ai từng đóng cổng lại để xây lại; dân làng vẫn đi qua nó mỗi ngày.',
      'Cổng làng là hệ thống cũ, mỗi rễ mới là một dịch vụ mới đỡ lấy một phần tải. Cây chỉ mọc ở chỗ bám chắc được, như cuộc chuyển đổi chọn những lát có ranh giới rõ. Và cổng không bao giờ bị đóng: lưu lượng vẫn chảy qua trong khi phần kết cấu bên dưới được thay thế.',
    ],
  ),

  architecture: prose(
    [
      'All requests reach a routing facade. Paths already migrated, such as search and invoices, go to new services with their own databases; everything else still goes to the monolith. A change-data-capture stream copies relevant changes out of the legacy database so the new services stay current while both worlds coexist.',
    ],
    [
      'Mọi yêu cầu đi tới một lớp định tuyến mặt tiền. Những đường dẫn đã chuyển, như tìm kiếm và hóa đơn, đi tới các dịch vụ mới có cơ sở dữ liệu riêng; mọi thứ khác vẫn đi tới khối nguyên khối (monolith). Một luồng thu thập thay đổi dữ liệu sao chép những thay đổi liên quan ra khỏi cơ sở dữ liệu cũ, để các dịch vụ mới luôn cập nhật trong lúc hai thế giới cùng tồn tại.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'facade', label: 'Routing facade', kind: 'gateway', x: 1, y: 1, detail: ['per-path rules'] },
      { id: 'search', label: 'Search service', kind: 'service', x: 2.2, y: 0, detail: ['new'] },
      { id: 'legacy', label: 'Legacy monolith', kind: 'service', x: 2.2, y: 1.8, detail: ['shrinking'] },
      { id: 'olddb', label: 'Legacy DB', kind: 'database', x: 3.5, y: 1.8 },
      { id: 'cdc', label: 'CDC stream', kind: 'queue', x: 3.5, y: 0.6 },
      { id: 'newdb', label: 'Search index', kind: 'database', x: 4.7, y: 0 },
    ],
    edges: [
      { from: 'users', to: 'facade', kind: 'request' },
      { from: 'facade', to: 'search', kind: 'request', label: '/search' },
      { from: 'facade', to: 'legacy', kind: 'request', label: 'everything else' },
      { from: 'legacy', to: 'olddb', kind: 'data' },
      { from: 'olddb', to: 'cdc', kind: 'async', label: 'changes' },
      { from: 'cdc', to: 'newdb', kind: 'async' },
      { from: 'search', to: 'newdb', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Use the strangler fig when a legacy system is too large or too important to replace in one step, when it must keep running during the migration, and when its requests can be intercepted and routed by path, message type or customer. It also works inside a single codebase, with a module boundary playing the role of the router.',
      'It is a poor fit for a small system that can simply be rewritten in weeks, or when requests cannot be split: for example a batch program that does everything in one run.',
    ],
    [
      'Dùng strangler fig khi hệ thống cũ quá lớn hoặc quá quan trọng để thay trong một bước, khi nó phải tiếp tục chạy trong lúc chuyển đổi, và khi yêu cầu tới nó có thể bị chặn và định tuyến theo đường dẫn, loại thông điệp hay khách hàng. Nó cũng dùng được bên trong một codebase duy nhất, khi ranh giới mô-đun đóng vai bộ định tuyến.',
      'Nó không hợp với một hệ thống nhỏ có thể viết lại trong vài tuần, hoặc khi yêu cầu không chia ra được: chẳng hạn một chương trình theo lô làm mọi thứ trong một lần chạy.',
    ],
  ),

  tradeoffs: [
    table(
      ['Replacing a legacy system', 'Thay thế một hệ thống cũ'],
      [['Approach', 'Cách làm'], ['Risk', 'Rủi ro'], ['Time to first value', 'Thời gian tới giá trị đầu tiên'], ['Cost', 'Chi phí']],
      [
        [['Big-bang rewrite', 'Viết lại một lần'], ['Very high, one cut-over', 'Rất cao, một lần chuyển đổi'], ['At the very end', 'Ở tận cuối'], ['Two systems maintained for years', 'Duy trì hai hệ thống trong nhiều năm']],
        [['Strangler fig', 'Strangler fig'], ['Low, one slice at a time', 'Thấp, từng lát một'], ['After the first slice', 'Sau lát đầu tiên'], ['Routing and data sync during the migration', 'Định tuyến và đồng bộ dữ liệu trong lúc chuyển']],
        [['Leave it alone', 'Để nguyên'], ['Grows slowly', 'Tăng dần'], ['None', 'Không có'], ['Ever slower changes', 'Thay đổi ngày càng chậm']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Never finishing: the last, hardest slices stay in the monolith forever and the team now runs two systems. Plan and fund the retirement, not just the first wins.',
        'Starting with the most tangled capability, so the first slice takes a year and the effort loses support.',
        'Sharing the legacy database for good, so the new services inherit the old schema and cannot change independently.',
        'Skipping the comparison phase: run old and new side by side on real requests before switching, and compare the answers.',
      ],
    ],
    [
      [
        'Không bao giờ xong: những lát cuối, khó nhất, nằm lại trong monolith mãi mãi và đội ngũ giờ phải vận hành hai hệ thống. Hãy lên kế hoạch và cấp kinh phí cho việc gỡ bỏ, không chỉ cho những thắng lợi đầu tiên.',
        'Bắt đầu bằng chức năng rối rắm nhất, khiến lát đầu tiên mất một năm và dự án mất dần sự ủng hộ.',
        'Dùng chung cơ sở dữ liệu cũ vĩnh viễn, khiến dịch vụ mới thừa hưởng lược đồ cũ và không thể thay đổi độc lập.',
        'Bỏ qua giai đoạn so sánh: hãy chạy song song bản cũ và bản mới trên yêu cầu thật trước khi chuyển, và so các câu trả lời.',
      ],
    ],
  ),

  related: ['microservices', 'api-gateway', 'outbox-cdc', 'database-per-service', 'deployment-strategies'],
  cross: [
    { track: 'software-architecture', slug: 'modular-monolith' },
    { track: 'software-architecture', slug: 'context-mapping' },
    { track: 'design-patterns', slug: 'facade' },
  ],
}

export default article
