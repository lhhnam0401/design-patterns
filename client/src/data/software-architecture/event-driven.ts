import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'In an event-driven architecture, components communicate by announcing facts rather than by giving orders. When something happens, an order is placed, a payment fails, a parcel is delivered, the component responsible publishes an event describing it. Any other component interested in that fact subscribes and reacts in its own way. The publisher does not know who is listening, how many listeners there are, or what they will do.',
      'This turns the usual call graph inside out. Instead of the order service calling the warehouse, the invoicing service and the email service in turn, it simply says "order placed" and returns. Each of the others decides for itself what that means. Adding a new reaction, such as loyalty points, needs no change to the order service at all.',
    ],
    [
      'Trong kiến trúc hướng sự kiện, các thành phần giao tiếp bằng cách thông báo sự việc thay vì ra lệnh. Khi có điều gì xảy ra, như một đơn hàng được đặt, một lần thanh toán thất bại, một kiện hàng được giao, thành phần chịu trách nhiệm sẽ phát ra một sự kiện mô tả điều đó. Bất kỳ thành phần nào quan tâm tới sự việc ấy sẽ đăng ký nhận và phản ứng theo cách riêng của mình. Bên phát không biết ai đang lắng nghe, có bao nhiêu người nghe, hay họ sẽ làm gì.',
      'Cách này lộn trái sơ đồ lời gọi quen thuộc. Thay vì dịch vụ đơn hàng lần lượt gọi kho, gọi dịch vụ hóa đơn rồi gọi dịch vụ email, nó chỉ cần nói "đơn hàng đã được đặt" rồi trả về. Mỗi bên còn lại tự quyết định điều đó có nghĩa là gì với mình. Thêm một phản ứng mới, chẳng hạn tích điểm khách hàng thân thiết, không cần sửa gì ở dịch vụ đơn hàng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'On the morning of a village festival, the great drum at the communal house sounds. Nobody runs from house to house telling each family what to do. The family in charge of the palanquin brings out the carrying poles, the women of the lower hamlet start cooking sticky rice, the young men gather for the wrestling ring, and the elders put on their ceremonial robes.',
      'The drum is the event: it states one fact, the festival has begun. The drummer is the publisher and does not need a list of who does what. Each household is a subscriber that knows its own task. A new hamlet joining the festival just learns what the drum means for it; the drummer does not change his beat.',
    ],
    [
      'Sáng ngày hội làng, tiếng trống cái ở đình vang lên. Chẳng ai phải chạy từng nhà dặn mỗi gia đình phải làm gì. Nhà được giao rước kiệu mang đòn khiêng ra, các bà các chị xóm dưới bắt đầu đồ xôi, trai làng tụ lại ở sới vật, còn các cụ thì khoác áo tế.',
      'Tiếng trống là sự kiện: nó nói lên đúng một sự việc, hội đã bắt đầu. Người đánh trống là bên phát và không cần danh sách ai làm việc gì. Mỗi nhà là một bên đăng ký nhận, tự biết việc của nhà mình. Một xóm mới góp hội chỉ cần học tiếng trống có nghĩa gì với mình; người đánh trống không phải đổi nhịp.',
    ],
  ),

  how_it_works: prose(
    [
      'An event is a small, immutable record named in the past tense, such as OrderPlaced, with the data a listener is likely to need and a time stamp. Producers publish events to a channel: an in-memory bus inside one process, or a broker such as a message queue or event log between processes. Consumers subscribe to the event types they care about and process them, usually asynchronously.',
      'Two styles are common. In the broker or choreography style, each consumer reacts and may publish further events, and the overall workflow emerges from those reactions. In the mediator or orchestration style, a coordinator listens for events and decides the next step explicitly, which makes long workflows easier to follow.',
      'Events also differ in what they carry. A thin notification says only that order 42 was placed, and listeners call back for details. Event-carried state transfer includes the details, so listeners can keep their own copy without calling back.',
    ],
    [
      'Một sự kiện là một bản ghi nhỏ, bất biến, được đặt tên ở thì quá khứ, chẳng hạn OrderPlaced, kèm dữ liệu mà bên nghe nhiều khả năng sẽ cần và một mốc thời gian. Bên sản xuất phát sự kiện vào một kênh: một bus trong bộ nhớ nếu trong cùng tiến trình, hoặc một broker như hàng đợi tin nhắn hay nhật ký sự kiện nếu giữa các tiến trình. Bên tiêu thụ đăng ký những loại sự kiện mình quan tâm và xử lý chúng, thường là bất đồng bộ.',
      'Có hai phong cách phổ biến. Với phong cách broker, hay biên đạo (choreography), mỗi bên tiêu thụ tự phản ứng và có thể phát thêm sự kiện, và toàn bộ luồng công việc hình thành từ chuỗi phản ứng ấy. Với phong cách mediator, hay điều phối (orchestration), một bộ điều phối lắng nghe sự kiện và quyết định bước tiếp theo một cách tường minh, giúp các luồng công việc dài dễ theo dõi hơn.',
      'Sự kiện cũng khác nhau ở những gì chúng mang theo. Một thông báo mỏng chỉ nói đơn hàng số 42 đã được đặt, và bên nghe phải gọi lại để lấy chi tiết. Kiểu chuyển trạng thái theo sự kiện (event-carried state transfer) mang luôn chi tiết, để bên nghe tự giữ một bản sao mà không cần gọi lại.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'shopper', label: 'Shopper', kind: 'client', x: 0, y: 1 },
        { id: 'orders', label: 'Orders', kind: 'service', x: 1, y: 1, detail: ['publisher'] },
        { id: 'bus', label: 'Event channel', kind: 'queue', x: 2, y: 1, detail: ['OrderPlaced'] },
        { id: 'stock', label: 'Warehouse', kind: 'service', x: 3, y: 0 },
        { id: 'invoice', label: 'Invoicing', kind: 'service', x: 3, y: 1 },
        { id: 'loyalty', label: 'Loyalty points', kind: 'service', x: 3, y: 2, detail: ['added later'] },
      ],
      edges: [
        { from: 'shopper', to: 'orders', kind: 'request', label: 'place order' },
        { from: 'orders', to: 'bus', kind: 'async', label: 'publish' },
        { from: 'bus', to: 'stock', kind: 'async' },
        { from: 'bus', to: 'invoice', kind: 'async' },
        { from: 'bus', to: 'loyalty', kind: 'async' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Orders has exactly one outgoing arrow, to the channel. The fan-out on the right is invisible to it. Loyalty points was added after the rest and required no change on the left of the channel. The cost of that freedom is that nobody on this diagram can tell you, by reading code, everything that happens when an order is placed.',
    ],
    [
      'Orders có đúng một mũi tên đi ra, tới kênh sự kiện. Việc tỏa ra nhiều nhánh ở bên phải là vô hình với nó. Loyalty points được thêm vào sau cùng và không đòi hỏi thay đổi nào ở bên trái kênh. Cái giá của sự tự do đó là không ai trên sơ đồ này có thể chỉ cần đọc mã mà kể ra mọi điều xảy ra khi một đơn hàng được đặt.',
    ],
  ),

  when_to_use: prose(
    [
      'Event-driven design fits when:',
      [
        'one fact triggers several independent reactions owned by different teams;',
        'producers must stay fast and available even when a consumer is slow or down;',
        'new reactions are added often and you do not want to redeploy the producer each time.',
      ],
      'For a single request that needs an immediate, combined answer, a direct call is simpler and easier to reason about.',
    ],
    [
      'Thiết kế hướng sự kiện phù hợp khi:',
      [
        'một sự việc kích hoạt nhiều phản ứng độc lập do các nhóm khác nhau sở hữu;',
        'bên sản xuất phải luôn nhanh và sẵn sàng ngay cả khi một bên tiêu thụ chậm hoặc đang hỏng;',
        'các phản ứng mới được thêm vào thường xuyên và bạn không muốn triển khai lại bên sản xuất mỗi lần như vậy.',
      ],
      'Với một yêu cầu đơn lẻ cần câu trả lời tổng hợp ngay lập tức, một lời gọi trực tiếp đơn giản và dễ suy luận hơn.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Commands disguised as events: an event named SendInvoiceEmail is an order to one specific listener. Name events after what happened.',
        'Invisible workflows: when a process spans five reactions, document it or use an orchestrator, and trace events with a shared correlation identifier.',
        'Ordering and duplicates: brokers may redeliver or reorder events. Make consumers idempotent and do not assume a global order.',
        'Losing events on crash: saving to the database and publishing are two steps. Use an outbox so an event is published if and only if the change was saved.',
      ],
    ],
    [
      [
        'Mệnh lệnh đội lốt sự kiện: một sự kiện tên SendInvoiceEmail thực chất là lệnh cho một bên nghe cụ thể. Hãy đặt tên sự kiện theo điều đã xảy ra.',
        'Luồng công việc vô hình: khi một quy trình trải qua năm phản ứng, hãy ghi chép nó lại hoặc dùng một bộ điều phối, và lần theo sự kiện bằng một mã tương quan (correlation id) dùng chung.',
        'Thứ tự và bản trùng: broker có thể gửi lại hoặc đảo thứ tự sự kiện. Hãy làm cho bên tiêu thụ có tính lũy đẳng và đừng giả định có một thứ tự toàn cục.',
        'Mất sự kiện khi sập: lưu vào cơ sở dữ liệu và phát sự kiện là hai bước. Hãy dùng outbox để sự kiện được phát khi và chỉ khi thay đổi đã được lưu.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Direct calls compared with events', 'So sánh lời gọi trực tiếp với sự kiện'],
      [['Aspect', 'Khía cạnh'], ['Direct calls', 'Lời gọi trực tiếp'], ['Events', 'Sự kiện']],
      [
        [['Coupling', 'Mức ràng buộc'], ['Caller knows every callee', 'Bên gọi biết mọi bên được gọi'], ['Publisher knows no one', 'Bên phát không biết ai']],
        [['Adding a reaction', 'Thêm một phản ứng'], ['Edit the caller', 'Sửa bên gọi'], ['Add a subscriber', 'Thêm một bên đăng ký']],
        [['Consistency', 'Tính nhất quán'], ['Immediate', 'Tức thì'], ['Eventual', 'Nhất quán sau cùng']],
        [['Following the flow', 'Theo dõi luồng xử lý'], ['Read the code', 'Đọc mã'], ['Needs tracing and docs', 'Cần truy vết và tài liệu']],
      ],
    ),
  ],

  related: ['domain-events', 'event-sourcing', 'cqrs', 'modular-monolith', 'pipes-and-filters'],
  cross: [
    { track: 'design-patterns', slug: 'observer' },
    { track: 'system-design', slug: 'message-queues' },
    { track: 'system-design', slug: 'outbox-cdc' },
    { track: 'system-design', slug: 'idempotency' },
  ],
}

export default article
