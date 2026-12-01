import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'An event streaming platform such as Apache Kafka, Pulsar or Amazon Kinesis stores events in an append-only log. Producers add events to the end; nothing is changed or removed when it is read. Consumers keep track of their own position, the offset, and read forward at their own pace.',
      'The difference from a classic queue is that reading does not consume. Ten services can read the same stream independently, a new service can start from the beginning and replay months of history, and a buggy consumer can rewind and process events again after a fix.',
    ],
    [
      'Nền tảng luồng sự kiện (event streaming) như Apache Kafka, Pulsar hay Amazon Kinesis lưu sự kiện trong một log chỉ ghi nối. Producer thêm sự kiện vào cuối; không gì bị sửa hay xóa khi được đọc. Consumer tự theo dõi vị trí của mình, gọi là offset, và đọc tiếp theo nhịp riêng.',
      'Khác biệt so với hàng đợi cổ điển là đọc không làm mất thông điệp. Mười dịch vụ có thể đọc cùng một luồng một cách độc lập, một dịch vụ mới có thể bắt đầu từ đầu và phát lại lịch sử hàng tháng, và một consumer có lỗi có thể tua lại để xử lý lại sự kiện sau khi sửa.',
    ],
  ),

  how_it_works: prose(
    [
      'Events are grouped into topics, and each topic is split into partitions. An event’s key, such as the order ID, decides its partition, so all events for one order stay in order within one partition. There is no ordering across partitions, which is what lets the topic scale.',
      'Consumers that share a group divide the partitions among themselves; each partition is read by exactly one consumer in the group, so a topic with 12 partitions can be processed by up to 12 consumers in parallel. Different groups read the same partitions independently. Each partition is replicated to several brokers, and a producer can wait until a write is on all in-sync replicas before treating it as stored.',
      'Events are kept for a retention period, from days to forever. With log compaction, older events for a key are removed and only the latest is kept, turning the log into a durable table of current values.',
      'Streams enable several patterns: change data capture, where every database change becomes an event; event sourcing, where an entity’s state is rebuilt by replaying its events; and stream processing, where running aggregates and joins are computed as events arrive.',
    ],
    [
      'Sự kiện được gom thành các chủ đề (topic), và mỗi chủ đề được chia thành các phân vùng (partition). Khóa của sự kiện, như mã đơn hàng, quyết định nó vào phân vùng nào, nên mọi sự kiện của một đơn hàng giữ đúng thứ tự trong một phân vùng. Giữa các phân vùng thì không có thứ tự, và chính điều đó cho phép chủ đề mở rộng.',
      'Các consumer cùng một nhóm chia nhau các phân vùng; mỗi phân vùng chỉ do đúng một consumer trong nhóm đọc, nên một chủ đề có 12 phân vùng có thể được tối đa 12 consumer xử lý song song. Các nhóm khác nhau đọc cùng phân vùng một cách độc lập. Mỗi phân vùng được nhân bản lên nhiều broker, và producer có thể chờ tới khi lượt ghi nằm trên mọi bản sao đang đồng bộ rồi mới coi là đã lưu.',
      'Sự kiện được giữ trong một thời hạn lưu (retention), từ vài ngày tới mãi mãi. Với nén log (log compaction), các sự kiện cũ của một khóa bị bỏ và chỉ giữ sự kiện mới nhất, biến log thành một bảng bền vững chứa giá trị hiện tại.',
      'Luồng sự kiện mở ra nhiều mẫu thiết kế: ghi nhận thay đổi dữ liệu (change data capture), nơi mỗi thay đổi trong cơ sở dữ liệu thành một sự kiện; event sourcing, nơi trạng thái của một thực thể được dựng lại bằng cách phát lại các sự kiện của nó; và xử lý luồng, nơi các phép tổng hợp và phép nối được tính liên tục khi sự kiện tới.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the Temple of Literature in Hà Nội stand 82 stone steles carved with the names of doctoral laureates from examinations held between the fifteenth and eighteenth centuries. Each examination added a new stele; none was rewritten. That is an append-only, immutable log.',
      'Visitors read the steles in whatever order and at whatever pace suits them, and each remembers where they stopped: independent consumers with their own offsets. A historian can start from the very first stele and read everything again, which is replay. Reading a stele takes nothing away from the next visitor, the very property that separates a log from a queue.',
    ],
    [
      'Trong Văn Miếu ở Hà Nội có 82 tấm bia đá khắc tên các tiến sĩ đỗ trong những khoa thi từ thế kỷ XV tới thế kỷ XVIII. Mỗi khoa thi dựng thêm một tấm bia mới; không tấm nào bị khắc lại. Đó là một log chỉ ghi nối và bất biến.',
      'Khách tham quan đọc các tấm bia theo thứ tự và nhịp độ tùy ý, và mỗi người nhớ mình đã dừng ở đâu: đó là những consumer độc lập với offset riêng. Một nhà sử học có thể bắt đầu từ tấm bia đầu tiên và đọc lại tất cả, đó là phát lại (replay). Đọc một tấm bia không lấy đi gì của người tới sau, chính là tính chất phân biệt log với hàng đợi.',
    ],
  ),

  architecture: prose(
    [
      'The order and payment services append events to one topic with 12 partitions, keyed by order ID. Three consumer groups read it independently: the search indexer is nearly caught up, analytics lags a few minutes behind, and the fraud checker was just added and is still replaying last week’s events. None of them slows the others down.',
    ],
    [
      'Dịch vụ đơn hàng và thanh toán ghi nối sự kiện vào một chủ đề có 12 phân vùng, khóa theo mã đơn hàng. Ba nhóm consumer đọc độc lập: bộ đánh chỉ mục tìm kiếm gần như theo kịp, bộ phân tích chậm vài phút, còn bộ kiểm tra gian lận vừa được thêm vào và vẫn đang phát lại sự kiện của tuần trước. Không nhóm nào làm chậm nhóm khác.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'orders', label: 'Order service', kind: 'service', x: 0, y: 0.4 },
      { id: 'payments', label: 'Payment service', kind: 'service', x: 0, y: 1.6 },
      { id: 'log', label: 'orders topic', kind: 'queue', x: 1.4, y: 1, detail: ['12 partitions', 'kept 7 days'] },
      { id: 'search', label: 'Search indexer', kind: 'service', x: 2.8, y: 0, detail: ['up to date'] },
      { id: 'analytics', label: 'Analytics', kind: 'service', x: 2.8, y: 1, detail: ['3 min behind'] },
      { id: 'fraud', label: 'Fraud checker', kind: 'service', x: 2.8, y: 2, detail: ['replaying history'] },
    ],
    edges: [
      { from: 'orders', to: 'log', kind: 'async', label: 'append' },
      { from: 'payments', to: 'log', kind: 'async', label: 'append' },
      { from: 'log', to: 'search', kind: 'async' },
      { from: 'log', to: 'analytics', kind: 'async' },
      { from: 'log', to: 'fraud', kind: 'async' },
    ],
  },

  when_to_use: prose(
    [[
      'Many independent consumers need the same events, now or in the future.',
      'You need to replay history: rebuilding a search index, backfilling a new service, recovering from a bug.',
      'Data must flow continuously from databases into caches, search engines and analytics stores.',
      'Very high event volumes, such as clicks, telemetry and logs, must be absorbed and processed in order per key.',
    ]],
    [[
      'Nhiều consumer độc lập cần cùng những sự kiện, bây giờ hoặc về sau.',
      'Cần phát lại lịch sử: dựng lại chỉ mục tìm kiếm, nạp bù cho dịch vụ mới, khôi phục sau một lỗi.',
      'Dữ liệu phải chảy liên tục từ cơ sở dữ liệu sang cache, công cụ tìm kiếm và kho phân tích.',
      'Lượng sự kiện rất lớn, như lượt nhấp, dữ liệu đo đạc và log, cần được hứng và xử lý đúng thứ tự theo từng khóa.',
    ]],
  ),

  figures: [
    figure(['Storage for a week at 50 MB/s', 'Dung lượng một tuần với 50 MB/giây'], ['~30 TB', '~30 TB'], ['50 MB × 604,800 s; three replicas make it ~90 TB.', '50 MB × 604.800 giây; ba bản sao thành khoảng 90 TB.']),
    figure(['Parallel consumers in one group', 'Số consumer song song trong một nhóm'], ['≤ partitions', '≤ số phân vùng'], ['Extra consumers beyond that sit idle.', 'Consumer vượt quá số đó sẽ ngồi chơi.']),
  ],

  tradeoffs: [
    table(
      ['Queue or log', 'Hàng đợi hay log'],
      [['Aspect', 'Khía cạnh'], ['Message queue', 'Hàng đợi thông điệp'], ['Event log', 'Log sự kiện']],
      [
        [['After a message is read', 'Sau khi thông điệp được đọc'], ['Deleted', 'Bị xóa'], ['Kept until retention ends', 'Giữ tới hết thời hạn lưu']],
        [['Replay', 'Phát lại'], ['Not possible', 'Không thể'], ['Rewind to any offset', 'Tua về offset bất kỳ']],
        [['Ordering', 'Thứ tự'], ['Usually per queue or group', 'Thường theo hàng đợi hoặc nhóm'], ['Strict within a partition', 'Chặt chẽ trong một phân vùng']],
        [['Per-message routing and retries', 'Định tuyến và thử lại từng thông điệp'], ['Rich', 'Phong phú'], ['Basic; handled by consumers', 'Cơ bản; consumer tự lo']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Too few partitions: consumers in a group can never outnumber them, so throughput hits a ceiling.',
      'A skewed key, such as one huge customer, which piles events onto one hot partition.',
      'Committing the offset before processing, which loses events on a crash, or after, which replays some; design consumers to be idempotent.',
      'Changing event formats without a schema registry or compatibility rules, breaking every consumer at once.',
      'Expecting events from different partitions to arrive in the order they happened.',
    ]],
    [[
      'Quá ít phân vùng: số consumer trong một nhóm không bao giờ vượt được số phân vùng, nên thông lượng bị chặn trần.',
      'Khóa bị lệch, như một khách hàng khổng lồ, dồn sự kiện vào một phân vùng nóng.',
      'Ghi nhận offset trước khi xử lý thì mất sự kiện khi sập, sau khi xử lý thì phát lại một số sự kiện; hãy thiết kế consumer idempotent.',
      'Đổi định dạng sự kiện mà không có kho lược đồ (schema registry) hay quy tắc tương thích, làm mọi consumer hỏng cùng lúc.',
      'Kỳ vọng sự kiện từ các phân vùng khác nhau tới đúng thứ tự chúng đã xảy ra.',
    ]],
  ),

  related: ['message-queues', 'idempotency', 'replication', 'news-feed', 'observability'],
}

export default article
