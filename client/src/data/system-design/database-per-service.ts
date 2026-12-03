import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Microservices promise that each team can change and deploy its service on its own. A shared database quietly breaks that promise: when five services read the same orders table, nobody can rename a column, change an index or move to another storage engine without coordinating with four other teams, and one service’s heavy query slows them all.',
      'Database per service means each service owns its data privately. Other services may reach that data only through the owner’s API or through the events it publishes, never by connecting to its tables. The independence is real, but it creates new problems: queries that used to be a join now span services, reports need data from everywhere, and a business action touching two services can no longer be one ACID transaction.',
    ],
    [
      'Microservice hứa rằng mỗi đội có thể thay đổi và triển khai dịch vụ của mình một cách độc lập. Một cơ sở dữ liệu dùng chung âm thầm phá vỡ lời hứa đó: khi năm dịch vụ cùng đọc một bảng đơn hàng, không ai đổi được tên cột, đổi chỉ mục hay chuyển sang bộ máy lưu trữ khác mà không phải bàn với bốn đội kia, và truy vấn nặng của một dịch vụ làm chậm tất cả.',
      'Mỗi dịch vụ một cơ sở dữ liệu nghĩa là mỗi dịch vụ giữ riêng dữ liệu của mình. Dịch vụ khác chỉ được chạm tới dữ liệu đó qua API của chủ sở hữu hoặc qua các sự kiện nó phát ra, không bao giờ kết nối thẳng vào bảng. Sự độc lập là có thật, nhưng nó sinh ra những vấn đề mới: truy vấn trước đây chỉ là một phép join giờ trải qua nhiều dịch vụ, báo cáo cần dữ liệu từ khắp nơi, và một nghiệp vụ chạm tới hai dịch vụ không còn là một giao dịch ACID được nữa.',
    ],
  ),

  how_it_works: prose(
    [
      'Ownership can be enforced at several strengths: separate tables with private credentials on a shared server, a separate schema, or a separate database server. Each service may also pick the store that fits it, such as PostgreSQL for orders, Redis for sessions or Elasticsearch for search, which is sometimes called polyglot persistence.',
      'The problems that follow have well-known answers:',
      [
        'Cross-service queries: call the owner’s API and combine results (API composition), or keep a local read-only copy of the fields you need, updated from the owner’s events.',
        'Reports and analytics: stream every service’s changes into a data warehouse and join there, away from the operational databases.',
        'Business transactions: replace one ACID transaction with a saga, a sequence of local transactions each publishing an event, with compensating actions to undo earlier steps when a later one fails.',
        'Reliable events: publish them with a transactional outbox, so data and event never disagree.',
      ],
      'The real design work is drawing the boundaries. Data that is always changed together and must stay strictly consistent, such as an order and its lines, belongs in one service. If two services constantly need each other’s data in the same request, the boundary is probably in the wrong place.',
    ],
    [
      'Quyền sở hữu có thể được áp đặt ở nhiều mức: các bảng riêng với thông tin đăng nhập riêng trên một máy chủ dùng chung, một schema riêng, hoặc một máy chủ cơ sở dữ liệu riêng. Mỗi dịch vụ cũng có thể chọn kho phù hợp với mình, như PostgreSQL cho đơn hàng, Redis cho phiên đăng nhập hay Elasticsearch cho tìm kiếm, đôi khi được gọi là lưu trữ đa dạng (polyglot persistence).',
      'Những vấn đề kéo theo đều đã có lời giải quen thuộc:',
      [
        'Truy vấn liên dịch vụ: gọi API của chủ sở hữu rồi ghép kết quả (API composition), hoặc giữ tại chỗ một bản sao chỉ đọc của những trường mình cần, cập nhật từ sự kiện của chủ sở hữu.',
        'Báo cáo và phân tích: đẩy thay đổi của mọi dịch vụ vào một kho dữ liệu phân tích (data warehouse) và join ở đó, tách khỏi các cơ sở dữ liệu vận hành.',
        'Giao dịch nghiệp vụ: thay một giao dịch ACID bằng một saga, chuỗi các giao dịch cục bộ mà mỗi bước phát một sự kiện, kèm các hành động bù trừ để hoàn tác bước trước khi bước sau thất bại.',
        'Sự kiện tin cậy: phát chúng qua transactional outbox, để dữ liệu và sự kiện không bao giờ lệch nhau.',
      ],
      'Phần thiết kế thật sự là vẽ ranh giới. Dữ liệu luôn được đổi cùng nhau và phải nhất quán chặt chẽ, như một đơn hàng và các dòng hàng của nó, thuộc về một dịch vụ. Nếu hai dịch vụ liên tục cần dữ liệu của nhau trong cùng một yêu cầu, có lẽ ranh giới đã đặt sai chỗ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the old village, many families shared one well. It was cheap, but everyone had to agree on when to clean it, a quarrel at the well became a quarrel for the whole lane, and one careless household could spoil the water for all. As families prospered, each dug its own well in its yard. Now a family could deepen, cover or move its well without asking anyone.',
      'Each well is a service’s database. When a neighbour needs water, he asks at the gate rather than climbing over the wall, just as other services go through the owner’s API. And the village still needs to know how much water there is in total for the dry season, so the headman collects reports from every household: the data warehouse.',
    ],
    [
      'Ở làng xưa, nhiều nhà dùng chung một giếng. Rẻ, nhưng cả xóm phải thống nhất lúc nào thau giếng, một vụ cãi nhau ở giếng thành chuyện của cả ngõ, và một nhà bất cẩn có thể làm hỏng nước của mọi người. Khi khá giả hơn, mỗi nhà đào một giếng riêng trong sân. Giờ mỗi nhà có thể đào sâu, đậy nắp hay dời giếng mà không phải hỏi ai.',
      'Mỗi cái giếng là cơ sở dữ liệu của một dịch vụ. Khi hàng xóm cần nước, họ hỏi ở cổng chứ không trèo qua tường, cũng như các dịch vụ khác phải đi qua API của chủ sở hữu. Và làng vẫn cần biết tổng cộng có bao nhiêu nước cho mùa khô, nên trưởng thôn thu báo cáo từ mọi nhà: đó là kho dữ liệu phân tích.',
    ],
  ),

  architecture: prose(
    [
      'Orders, payments and catalogue each own a database that only they can reach. Orders calls the catalogue API for product details and publishes events that payments consumes to run its part of the checkout saga. Every service also streams its changes to a warehouse, where analysts join across services without touching production databases.',
    ],
    [
      'Dịch vụ đơn hàng, thanh toán và danh mục mỗi bên sở hữu một cơ sở dữ liệu mà chỉ mình truy cập được. Dịch vụ đơn hàng gọi API danh mục để lấy chi tiết sản phẩm và phát sự kiện để dịch vụ thanh toán đọc và chạy phần của nó trong saga đặt hàng. Mọi dịch vụ cũng đẩy thay đổi của mình sang kho dữ liệu phân tích, nơi nhà phân tích join dữ liệu giữa các dịch vụ mà không chạm vào cơ sở dữ liệu vận hành.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'catalog', label: 'Catalogue', kind: 'service', x: 0, y: 0 },
      { id: 'catdb', label: 'Catalogue DB', kind: 'database', x: 0, y: 1.3, detail: ['Elasticsearch'] },
      { id: 'orders', label: 'Orders', kind: 'service', x: 1.4, y: 0 },
      { id: 'orddb', label: 'Orders DB', kind: 'database', x: 1.4, y: 1.3, detail: ['PostgreSQL'] },
      { id: 'events', label: 'Order events', kind: 'queue', x: 2.8, y: 0 },
      { id: 'payments', label: 'Payments', kind: 'service', x: 4.2, y: 0 },
      { id: 'paydb', label: 'Payments DB', kind: 'database', x: 4.2, y: 1.3 },
      { id: 'dw', label: 'Data warehouse', kind: 'storage', x: 2.8, y: 2.6, detail: ['cross-service joins'] },
    ],
    edges: [
      { from: 'orders', to: 'catalog', kind: 'request', label: 'API' },
      { from: 'catalog', to: 'catdb', kind: 'data' },
      { from: 'orders', to: 'orddb', kind: 'data' },
      { from: 'orders', to: 'events', kind: 'async' },
      { from: 'events', to: 'payments', kind: 'async' },
      { from: 'payments', to: 'paydb', kind: 'data' },
      { from: 'orddb', to: 'dw', kind: 'replicates' },
      { from: 'paydb', to: 'dw', kind: 'replicates' },
    ],
  },

  when_to_use: prose(
    [
      'Adopt database per service when teams truly deploy independently, when services have different load or storage needs, and when you are prepared for eventual consistency between services. It is the default for a mature microservice system.',
      'If you are splitting a monolith, a shared database with clearly separated schemas and no cross-schema queries is a reasonable halfway step. If most operations need strong consistency across what would be several services, keep them as one service, or as a modular monolith, instead.',
    ],
    [
      'Áp dụng mỗi dịch vụ một cơ sở dữ liệu khi các đội thật sự triển khai độc lập, khi các dịch vụ có nhu cầu tải hay lưu trữ khác nhau, và khi bạn đã sẵn sàng với tính nhất quán cuối cùng giữa các dịch vụ. Đó là mặc định cho một hệ thống microservice trưởng thành.',
      'Nếu đang tách một monolith, một cơ sở dữ liệu dùng chung với các schema tách bạch và không có truy vấn chéo schema là bước nửa đường hợp lý. Nếu phần lớn thao tác cần nhất quán chặt chẽ trên những thứ lẽ ra là nhiều dịch vụ, hãy giữ chúng là một dịch vụ, hoặc một modular monolith.',
    ],
  ),

  tradeoffs: [
    table(
      ['Shared database or one per service', 'Cơ sở dữ liệu dùng chung hay mỗi dịch vụ một cái'],
      [['Aspect', 'Khía cạnh'], ['Shared database', 'Dùng chung'], ['Database per service', 'Mỗi dịch vụ một cái']],
      [
        [['Schema changes', 'Đổi lược đồ'], ['Coordinated across teams', 'Phải phối hợp giữa các đội'], ['Owner decides alone', 'Chủ sở hữu tự quyết']],
        [['Cross-entity queries', 'Truy vấn nhiều thực thể'], ['A SQL join', 'Một phép join SQL'], ['API composition or local copies', 'Ghép qua API hoặc bản sao tại chỗ']],
        [['Transactions', 'Giao dịch'], ['ACID across everything', 'ACID trên mọi thứ'], ['Sagas between services', 'Saga giữa các dịch vụ']],
        [['Failure isolation', 'Cô lập sự cố'], ['One slow query hurts all', 'Một truy vấn chậm làm hại tất cả'], ['Contained to one service', 'Gói gọn trong một dịch vụ']],
        [['Operations', 'Vận hành'], ['One database to run', 'Chỉ một cơ sở dữ liệu'], ['Many, possibly of different kinds', 'Nhiều cái, có thể khác loại']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Letting a reporting job or a “temporary” script read another service’s tables directly; soon the schema is frozen again.',
        'Splitting data that must change atomically into two services and then trying to glue it with distributed locks.',
        'Long chains of synchronous API calls to assemble one page, so the slowest service sets everyone’s latency.',
        'Copying another service’s data without a way to rebuild it, so local copies drift and nobody notices.',
      ],
    ],
    [
      [
        'Để một tác vụ báo cáo hay một đoạn script “tạm thời” đọc thẳng bảng của dịch vụ khác; chẳng bao lâu lược đồ lại bị đóng băng.',
        'Tách dữ liệu phải thay đổi nguyên tử sang hai dịch vụ rồi cố dán chúng lại bằng khóa phân tán.',
        'Những chuỗi dài lời gọi API đồng bộ để dựng một trang, khiến dịch vụ chậm nhất quyết định độ trễ của tất cả.',
        'Sao chép dữ liệu của dịch vụ khác mà không có cách dựng lại, khiến các bản sao tại chỗ lệch dần mà không ai hay.',
      ],
    ],
  ),

  related: ['microservices', 'distributed-transactions', 'outbox-cdc', 'materialized-view', 'sql-vs-nosql'],
  cross: [
    { track: 'software-architecture', slug: 'bounded-context' },
    { track: 'software-architecture', slug: 'aggregate' },
  ],
}

export default article
