import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A service saves an order to its database and then publishes an “order placed” event so that billing, shipping and email can react. Those are two writes to two systems. If the service crashes between them, the order exists but nobody hears about it; if it publishes first and the database write fails, the world hears about an order that does not exist. Distributed transactions across a database and a broker are slow and often unsupported. This is the dual-write problem.',
      'The transactional outbox solves it by writing the event into an outbox table in the same local transaction as the data. Either both are committed or neither is. A separate relay then reads the outbox and publishes to the broker. Change data capture (CDC) is the most robust way to run that relay: it reads the database’s own replication log instead of polling a table.',
    ],
    [
      'Một dịch vụ lưu đơn hàng vào cơ sở dữ liệu của mình rồi phát sự kiện “đã đặt hàng” để các dịch vụ tính tiền, giao hàng và gửi email phản ứng. Đó là hai lần ghi vào hai hệ thống. Nếu dịch vụ sập giữa hai lần, đơn hàng có tồn tại nhưng không ai hay; nếu phát sự kiện trước rồi ghi cơ sở dữ liệu thất bại, cả thế giới nghe về một đơn hàng không hề có. Giao dịch phân tán giữa cơ sở dữ liệu và message broker thì chậm và thường không được hỗ trợ. Đây là bài toán ghi kép (dual write).',
      'Transactional outbox giải quyết bằng cách ghi sự kiện vào một bảng outbox trong cùng giao dịch cục bộ với dữ liệu. Hoặc cả hai được xác nhận, hoặc không cái nào. Sau đó một bộ chuyển tiếp riêng đọc outbox và phát sang broker. Thu thập thay đổi dữ liệu (CDC) là cách vững chắc nhất để chạy bộ chuyển tiếp đó: nó đọc chính log nhân bản của cơ sở dữ liệu thay vì liên tục hỏi một bảng.',
    ],
  ),

  how_it_works: prose(
    [
      'The write path becomes one ordinary transaction: insert the order row, insert an outbox row with the event type, the aggregate ID and a JSON payload, and commit.',
      'The relay has two common forms:',
      [
        'Polling publisher: a worker selects unsent outbox rows in order, publishes them, and marks them sent or deletes them. Simple, but it adds query load and some delay.',
        'Log-based CDC: a connector such as Debezium tails the database’s write-ahead log or binlog, sees each committed outbox insert, and publishes it. There is no polling, events appear in commit order, and the application does not change at all.',
      ],
      'Either way, delivery is at least once. The relay can crash after publishing but before recording that it did, so the event is sent again. Every event therefore carries a unique ID and consumers must be idempotent, for example by recording processed IDs. Ordering per aggregate is kept by using the aggregate ID as the broker’s partition key.',
      'CDC can also be used without an outbox, publishing raw row changes of business tables. That is handy for feeding search indexes or caches, but it exposes the internal schema to every consumer. The outbox table keeps the published event a deliberate contract, separate from how the service stores its data.',
    ],
    [
      'Luồng ghi trở thành một giao dịch bình thường: chèn dòng đơn hàng, chèn một dòng outbox gồm loại sự kiện, mã của tổng thể (aggregate) và nội dung JSON, rồi xác nhận.',
      'Bộ chuyển tiếp có hai dạng thường gặp:',
      [
        'Bộ phát theo kiểu hỏi vòng (polling): một tiến trình chọn các dòng outbox chưa gửi theo thứ tự, phát đi, rồi đánh dấu đã gửi hoặc xóa. Đơn giản, nhưng thêm tải truy vấn và có chút trễ.',
        'CDC dựa trên log: một bộ kết nối như Debezium đọc theo đuôi nhật ký ghi trước (write-ahead log) hoặc binlog của cơ sở dữ liệu, thấy từng lần chèn outbox đã xác nhận và phát nó đi. Không cần hỏi vòng, sự kiện xuất hiện theo thứ tự xác nhận, và ứng dụng không phải đổi gì cả.',
      ],
      'Dù cách nào, việc giao cũng là ít nhất một lần. Bộ chuyển tiếp có thể sập sau khi phát nhưng trước khi kịp ghi lại là đã phát, nên sự kiện bị gửi lại. Vì vậy mỗi sự kiện mang một mã duy nhất và bên nhận phải lũy đẳng, chẳng hạn bằng cách ghi lại các mã đã xử lý. Thứ tự theo từng tổng thể được giữ bằng cách dùng mã tổng thể làm khóa phân vùng của broker.',
      'CDC cũng có thể dùng không cần outbox, phát thẳng thay đổi từng dòng của các bảng nghiệp vụ. Cách đó tiện để nạp chỉ mục tìm kiếm hay cache, nhưng phơi lược đồ nội bộ ra cho mọi bên nhận. Bảng outbox giữ cho sự kiện được phát là một hợp đồng có chủ ý, tách khỏi cách dịch vụ lưu dữ liệu của mình.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the old days a household that needed to send word to relatives did not run to the post office mid-chore. Whoever wrote the letter dropped it into the box by the front gate, in the same moment as recording the matter in the family book. The postman came by on his round, emptied the box and carried the letters on.',
      'Writing the family book and dropping the letter in the same act is the single local transaction: the news and the record cannot get out of step. The box at the gate is the outbox table, and the postman’s round is the relay. If the postman is unsure whether he took a letter, he takes it again, so relatives must recognise a letter they have already read, which is the idempotent consumer.',
    ],
    [
      'Ngày xưa, nhà nào cần báo tin cho họ hàng cũng không bỏ dở việc chạy ra bưu điện. Người viết thư bỏ nó vào hòm thư ở cổng nhà, cùng lúc ghi chuyện đó vào sổ gia đình. Bác đưa thư đi vòng qua, lấy hết thư trong hòm và mang đi tiếp.',
      'Ghi sổ gia đình và bỏ thư vào hòm trong cùng một việc là giao dịch cục bộ duy nhất: tin báo đi và sổ sách không thể lệch nhau. Hòm thư ở cổng là bảng outbox, còn vòng đi của bác đưa thư là bộ chuyển tiếp. Nếu bác đưa thư không chắc mình đã lấy lá thư nào chưa, bác lấy lại, nên họ hàng phải nhận ra lá thư mình đã đọc rồi, đó là bên nhận lũy đẳng.',
    ],
  ),

  architecture: prose(
    [
      'The order service commits the order and its outbox row in one transaction. Debezium reads the database log, picks up outbox inserts and publishes them to a Kafka topic keyed by order ID. Billing and shipping consume the topic and keep a table of processed event IDs so a redelivered event changes nothing.',
    ],
    [
      'Dịch vụ đơn hàng xác nhận đơn hàng cùng dòng outbox của nó trong một giao dịch. Debezium đọc log của cơ sở dữ liệu, nhặt các lần chèn outbox và phát chúng vào một topic Kafka với khóa là mã đơn hàng. Dịch vụ tính tiền và giao hàng đọc topic đó và giữ một bảng các mã sự kiện đã xử lý, nên một sự kiện bị giao lại không làm thay đổi gì.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'api', label: 'Order service', kind: 'service', x: 0, y: 1 },
      { id: 'db', label: 'Orders DB', kind: 'database', x: 1.2, y: 1, detail: ['orders + outbox', 'one transaction'] },
      { id: 'cdc', label: 'Debezium', kind: 'service', x: 2.4, y: 1, detail: ['tails the WAL'] },
      { id: 'kafka', label: 'Kafka', kind: 'queue', x: 3.6, y: 1, detail: ['key: order ID'] },
      { id: 'billing', label: 'Billing', kind: 'service', x: 4.8, y: 0.2, detail: ['dedupe by event ID'] },
      { id: 'shipping', label: 'Shipping', kind: 'service', x: 4.8, y: 1.8 },
    ],
    edges: [
      { from: 'api', to: 'db', kind: 'data', label: 'COMMIT' },
      { from: 'db', to: 'cdc', kind: 'data', label: 'log' },
      { from: 'cdc', to: 'kafka', kind: 'async', label: 'publish' },
      { from: 'kafka', to: 'billing', kind: 'async' },
      { from: 'kafka', to: 'shipping', kind: 'async' },
    ],
  },

  when_to_use: prose(
    [
      'Use an outbox whenever a service must change its own data and tell others about it, and losing or inventing that message would cause harm: orders, payments, account changes, anything driving a saga. Prefer log-based CDC once volume is high or latency matters; a polling relay is a fine start.',
      'You do not need it if the event is merely a best-effort hint, such as a cache warm-up, or if the message broker is itself the system of record, as in event sourcing.',
    ],
    [
      'Dùng outbox mỗi khi một dịch vụ phải đổi dữ liệu của chính nó và báo cho các bên khác, và việc mất hay bịa ra thông điệp đó sẽ gây hại: đơn hàng, thanh toán, thay đổi tài khoản, mọi thứ điều khiển một saga. Ưu tiên CDC dựa trên log khi lưu lượng lớn hoặc độ trễ quan trọng; bộ chuyển tiếp hỏi vòng là khởi đầu tốt.',
      'Không cần tới nó nếu sự kiện chỉ là một gợi ý cố gắng hết sức, như làm nóng cache, hoặc nếu chính broker là nơi lưu dữ liệu gốc, như trong event sourcing.',
    ],
  ),

  tradeoffs: [
    table(
      ['Publishing an event after a write', 'Phát sự kiện sau một lần ghi'],
      [['Approach', 'Cách làm'], ['Guarantee', 'Bảo đảm'], ['Latency', 'Độ trễ'], ['Cost', 'Chi phí']],
      [
        [['Write, then publish', 'Ghi rồi phát'], ['Lost or phantom events on a crash', 'Mất hoặc sinh sự kiện ma khi sập'], ['Lowest', 'Thấp nhất'], ['None, until it breaks', 'Không có, cho tới khi hỏng']],
        [['Two-phase commit', 'Xác nhận hai pha'], ['Atomic', 'Nguyên tử'], ['High, blocking', 'Cao, phải chặn chờ'], ['Rarely supported by brokers', 'Ít broker hỗ trợ']],
        [['Outbox + polling', 'Outbox + hỏi vòng'], ['At least once', 'Ít nhất một lần'], ['Poll interval', 'Bằng chu kỳ hỏi'], ['Extra queries on the database', 'Thêm truy vấn vào cơ sở dữ liệu']],
        [['Outbox + log CDC', 'Outbox + CDC dựa trên log'], ['At least once, in commit order', 'Ít nhất một lần, theo thứ tự xác nhận'], ['Sub-second', 'Dưới một giây'], ['A connector to run', 'Phải vận hành một bộ kết nối']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Consumers that are not idempotent: the first relay restart sends some events twice and customers get two emails or two charges.',
        'Letting the outbox table grow forever; delete or archive sent rows on a schedule.',
        'Publishing raw table changes as the public contract, so renaming a column breaks every consumer.',
        'Losing per-order ordering by publishing without a partition key, so “cancelled” is processed before “placed”.',
      ],
    ],
    [
      [
        'Bên nhận không lũy đẳng: lần đầu bộ chuyển tiếp khởi động lại đã gửi đôi vài sự kiện, khách hàng nhận hai email hoặc bị trừ tiền hai lần.',
        'Để bảng outbox phình mãi; hãy xóa hoặc lưu trữ các dòng đã gửi theo lịch.',
        'Phát thay đổi thô của bảng như một hợp đồng công khai, khiến đổi tên một cột là làm hỏng mọi bên nhận.',
        'Mất thứ tự theo từng đơn hàng vì phát mà không có khóa phân vùng, khiến “đã hủy” được xử lý trước “đã đặt”.',
      ],
    ],
  ),

  related: ['distributed-transactions', 'idempotency', 'event-streaming', 'database-per-service', 'materialized-view'],
  cross: [
    { track: 'software-architecture', slug: 'domain-events' },
    { track: 'software-architecture', slug: 'event-driven' },
  ],
}

export default article
