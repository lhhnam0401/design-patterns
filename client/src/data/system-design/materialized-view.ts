import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Some questions are expensive to answer from the data as it is stored: total sales per shop per day, a customer’s order history with product names from another service, the number of unread messages in every conversation. Computing them on every request means joins and aggregations over millions of rows, or calls to several services, while the user waits.',
      'A materialized view computes the answer in advance, stores it in a shape that matches the question, and keeps it up to date as the source data changes. Reading becomes a single lookup. The cost moves to the write side and to storage, and the view may lag slightly behind the source.',
    ],
    [
      'Có những câu hỏi rất tốn kém nếu trả lời trực tiếp từ dữ liệu theo cách nó đang được lưu: tổng doanh số của từng cửa hàng mỗi ngày, lịch sử đơn hàng của một khách kèm tên sản phẩm lấy từ dịch vụ khác, số tin chưa đọc trong mọi cuộc trò chuyện. Tính chúng ở mỗi yêu cầu nghĩa là join và tổng hợp trên hàng triệu dòng, hoặc gọi tới nhiều dịch vụ, trong khi người dùng phải chờ.',
      'Khung nhìn tính sẵn (materialized view) tính câu trả lời từ trước, lưu nó theo đúng hình dạng của câu hỏi, và giữ nó luôn cập nhật khi dữ liệu gốc thay đổi. Việc đọc chỉ còn là một phép tra. Chi phí dời sang phía ghi và sang dung lượng lưu trữ, và khung nhìn có thể trễ hơn dữ liệu gốc một chút.',
    ],
  ),

  how_it_works: prose(
    [
      'There are three ways to keep a view current:',
      [
        'Full refresh: rerun the whole query on a schedule, as REFRESH MATERIALIZED VIEW does in PostgreSQL. Simple and always correct after the refresh, but stale in between and costly for large data.',
        'Incremental maintenance inside the database: some databases update the view as part of each write. Fresh, but every write pays for it.',
        'Event-driven projection: a separate process consumes change events from one or more sources, from an outbox, CDC or an event store, and applies each one to the view, for example adding an order’s amount to that shop’s daily total.',
      ],
      'The event-driven form is the workhorse of microservices and CQRS. The read side can live in whatever store suits it: a key-value table keyed by customer, a search index, a Redis hash of counters. Several views can be built from the same events, one per screen or report.',
      'Projections must handle redelivered and out-of-order events. Recording the last processed event offset per partition, and making each update idempotent, keeps the view correct. Because the view is derived, it can always be thrown away and rebuilt by replaying the events from the beginning, which is also how a new view or a fixed bug is rolled out.',
    ],
    [
      'Có ba cách giữ khung nhìn luôn mới:',
      [
        'Làm mới toàn bộ: chạy lại cả truy vấn theo lịch, như lệnh REFRESH MATERIALIZED VIEW của PostgreSQL. Đơn giản và luôn đúng ngay sau khi làm mới, nhưng cũ đi ở giữa các lần và tốn kém với dữ liệu lớn.',
        'Cập nhật tăng dần bên trong cơ sở dữ liệu: một số cơ sở dữ liệu cập nhật khung nhìn như một phần của mỗi lần ghi. Luôn mới, nhưng lần ghi nào cũng phải trả giá.',
        'Phép chiếu theo sự kiện (projection): một tiến trình riêng đọc các sự kiện thay đổi từ một hoặc nhiều nguồn, qua outbox, CDC hay kho sự kiện, và áp từng sự kiện vào khung nhìn, chẳng hạn cộng số tiền của một đơn hàng vào tổng trong ngày của cửa hàng đó.',
      ],
      'Dạng theo sự kiện là con ngựa thồ của microservice và CQRS. Phía đọc có thể nằm trong bất kỳ kho nào hợp với nó: một bảng key-value theo mã khách hàng, một chỉ mục tìm kiếm, một hash Redis chứa các bộ đếm. Nhiều khung nhìn có thể được dựng từ cùng các sự kiện, mỗi màn hình hay mỗi báo cáo một cái.',
      'Phép chiếu phải xử lý được sự kiện bị giao lại và đến sai thứ tự. Ghi lại vị trí sự kiện cuối cùng đã xử lý cho từng phân vùng, và làm cho mỗi lần cập nhật lũy đẳng, sẽ giữ khung nhìn đúng. Vì khung nhìn là dữ liệu dẫn xuất, nó luôn có thể bị bỏ đi và dựng lại bằng cách đọc lại sự kiện từ đầu, đó cũng là cách triển khai một khung nhìn mới hay một bản sửa lỗi.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Working out the lunar date of a solar day, or which days are auspicious for a wedding, takes real calculation from the cycles of the moon and the sixty-year stems and branches. Nobody does it each morning. Instead, the perpetual almanac, lịch vạn niên, has done it in advance for every day of every year, and a family simply turns to that day.',
      'The almanac is a materialized view: computed once from the source rules, laid out in exactly the shape people ask about, and read in a moment. If scholars correct an error in the calculation, a new edition is printed, which is a rebuild. And a cheaply printed almanac may lag behind an official change of calendar for a while, the view’s staleness.',
    ],
    [
      'Tính ngày âm lịch của một ngày dương, hay ngày nào tốt để cưới hỏi, đòi hỏi phép tính thật sự từ chu kỳ mặt trăng và vòng can chi sáu mươi năm. Không ai làm việc đó mỗi sáng. Thay vào đó, cuốn lịch vạn niên đã tính sẵn cho mọi ngày của mọi năm, và mỗi nhà chỉ việc giở đúng trang.',
      'Lịch vạn niên là một khung nhìn tính sẵn: được tính một lần từ các quy tắc gốc, trình bày đúng theo hình dạng mà người ta hỏi, và tra trong chốc lát. Nếu các nhà nghiên cứu sửa một lỗi trong phép tính, người ta in một ấn bản mới, đó là dựng lại. Và một cuốn lịch in vội có thể chậm hơn một lần điều chỉnh lịch chính thức một thời gian, đó là độ trễ của khung nhìn.',
    ],
  ),

  architecture: prose(
    [
      'The orders and catalogue services publish change events to Kafka. A projector consumes both streams and maintains two views: a customer order-history table that already includes product names and images, and a per-shop daily sales table. The history API and the merchant dashboard read only these views; neither ever calls the source services on the read path.',
    ],
    [
      'Dịch vụ đơn hàng và danh mục phát sự kiện thay đổi vào Kafka. Một bộ chiếu đọc cả hai luồng và duy trì hai khung nhìn: một bảng lịch sử đơn hàng của khách đã có sẵn tên và ảnh sản phẩm, và một bảng doanh số theo ngày của từng cửa hàng. API lịch sử đơn hàng và bảng điều khiển cho người bán chỉ đọc hai khung nhìn này; không bên nào gọi tới dịch vụ gốc trên luồng đọc.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'orders', label: 'Orders', kind: 'service', x: 0, y: 0 },
      { id: 'catalog', label: 'Catalogue', kind: 'service', x: 0, y: 1.6 },
      { id: 'kafka', label: 'Change events', kind: 'queue', x: 1.2, y: 0.8 },
      { id: 'proj', label: 'Projector', kind: 'service', x: 2.4, y: 0.8, detail: ['idempotent updates'] },
      { id: 'history', label: 'Order history view', kind: 'database', x: 3.7, y: 0, detail: ['by customer'] },
      { id: 'sales', label: 'Daily sales view', kind: 'database', x: 3.7, y: 1.6, detail: ['by shop and day'] },
      { id: 'api', label: 'Read API', kind: 'service', x: 5, y: 0.8 },
    ],
    edges: [
      { from: 'orders', to: 'kafka', kind: 'async' },
      { from: 'catalog', to: 'kafka', kind: 'async' },
      { from: 'kafka', to: 'proj', kind: 'async' },
      { from: 'proj', to: 'history', kind: 'data' },
      { from: 'proj', to: 'sales', kind: 'data' },
      { from: 'api', to: 'history', kind: 'data' },
      { from: 'api', to: 'sales', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Build a materialized view when the same expensive query is read far more often than its sources change, when an answer needs data from several services, or when the read shape is very different from the write shape, such as a dashboard over transactional rows. Choose the refresh method by how stale the answer may be: hours for a report, seconds for a feed.',
      'Skip it when reads are rare, when the data changes faster than it is read, or when every read must reflect the latest write; then query the source, perhaps with a good index.',
    ],
    [
      'Dựng khung nhìn tính sẵn khi cùng một truy vấn tốn kém được đọc nhiều hơn hẳn so với số lần nguồn thay đổi, khi câu trả lời cần dữ liệu từ nhiều dịch vụ, hoặc khi hình dạng đọc khác xa hình dạng ghi, như bảng điều khiển dựng trên các dòng giao dịch. Chọn cách làm mới theo mức cũ chấp nhận được: vài giờ cho báo cáo, vài giây cho bảng tin.',
      'Bỏ qua khi lượt đọc hiếm, khi dữ liệu đổi nhanh hơn được đọc, hoặc khi mọi lần đọc phải phản ánh lần ghi mới nhất; khi đó hãy truy vấn thẳng nguồn, có lẽ kèm một chỉ mục tốt.',
    ],
  ),

  figures: [
    figure(['Typical projection lag', 'Độ trễ thường gặp của phép chiếu'], ['< 1 s', '< 1 giây'], ['Event publish plus one consumer update.', 'Thời gian phát sự kiện cộng một lần cập nhật của bên đọc.']),
  ],

  tradeoffs: [
    table(
      ['Keeping a view current', 'Giữ khung nhìn luôn mới'],
      [['Method', 'Cách làm'], ['Freshness', 'Độ mới'], ['Write cost', 'Chi phí ghi'], ['Spans services', 'Trải nhiều dịch vụ']],
      [
        [['Query on every read', 'Truy vấn ở mỗi lần đọc'], ['Exact', 'Chính xác'], ['None', 'Không có'], ['Only by calling them all', 'Chỉ khi gọi tất cả']],
        [['Scheduled full refresh', 'Làm mới toàn bộ theo lịch'], ['Stale between runs', 'Cũ giữa các lần chạy'], ['None, but heavy refreshes', 'Không có, nhưng lần làm mới nặng'], ['No', 'Không']],
        [['Incremental in the database', 'Tăng dần trong cơ sở dữ liệu'], ['Immediate', 'Tức thì'], ['Every write pays', 'Lần ghi nào cũng trả giá'], ['No', 'Không']],
        [['Event-driven projection', 'Phép chiếu theo sự kiện'], ['Seconds behind', 'Trễ vài giây'], ['Asynchronous', 'Bất đồng bộ'], ['Yes', 'Có']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Treating the view as the source of truth and writing to it directly, so it can no longer be rebuilt from events.',
        'Non-idempotent projections, such as “add the amount”, that double-count when an event is redelivered.',
        'Users reading their own write from a view that has not caught up yet; show the fresh value from the write response, or read the source for that user briefly.',
        'No plan for rebuilding: replaying years of events can take days, so keep snapshots or build the new view beside the old one.',
      ],
    ],
    [
      [
        'Coi khung nhìn là nguồn dữ liệu gốc và ghi thẳng vào nó, khiến không thể dựng lại nó từ sự kiện được nữa.',
        'Phép chiếu không lũy đẳng, như “cộng thêm số tiền”, đếm đôi khi một sự kiện bị giao lại.',
        'Người dùng đọc lần ghi của chính mình từ một khung nhìn chưa kịp cập nhật; hãy hiển thị giá trị mới từ câu trả lời của lần ghi, hoặc đọc nguồn cho người dùng đó trong chốc lát.',
        'Không có kế hoạch dựng lại: đọc lại sự kiện của nhiều năm có thể mất nhiều ngày, nên hãy giữ ảnh chụp hoặc dựng khung nhìn mới song song với cái cũ.',
      ],
    ],
  ),

  related: ['caching', 'database-per-service', 'outbox-cdc', 'event-streaming', 'indexing'],
  cross: [
    { track: 'software-architecture', slug: 'cqrs' },
    { track: 'software-architecture', slug: 'event-sourcing' },
  ],
}

export default article
