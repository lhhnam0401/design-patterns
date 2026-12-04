import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/hexagonal.py?raw'
import typescript from './code/hexagonal.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Hexagonal architecture, also called ports and adapters, was described by Alistair Cockburn in 2005. It puts the business rules at the centre of the application and lets the outside world reach them only through ports: interfaces that the core defines in its own vocabulary. Databases, web frameworks, message queues and test scripts all sit outside, connected by adapters that translate between a port and one particular technology.',
      'The six sides of the hexagon mean nothing in themselves; the shape only leaves room to draw several ports. What matters is the direction of dependency. The core depends on nothing outside it. Adapters depend on the core\'s ports. So the business rules can be run, tested and reasoned about without a database, a web server or a network.',
    ],
    [
      'Kiến trúc lục giác, còn gọi là ports và adapters, được Alistair Cockburn mô tả năm 2005. Kiến trúc này đặt quy tắc nghiệp vụ ở trung tâm ứng dụng và chỉ cho thế giới bên ngoài chạm tới chúng qua các cổng (port): những interface do phần lõi tự định nghĩa bằng từ ngữ của chính nó. Cơ sở dữ liệu, framework web, hàng đợi tin nhắn và cả kịch bản kiểm thử đều nằm bên ngoài, nối vào bằng các adapter chuyển đổi giữa một cổng và một công nghệ cụ thể.',
      'Sáu cạnh của hình lục giác tự chúng không mang ý nghĩa gì; hình dạng ấy chỉ để có chỗ vẽ nhiều cổng. Điều quan trọng là chiều phụ thuộc. Phần lõi không phụ thuộc vào thứ gì bên ngoài. Adapter phụ thuộc vào cổng của phần lõi. Nhờ vậy quy tắc nghiệp vụ có thể chạy, kiểm thử và suy xét mà không cần cơ sở dữ liệu, máy chủ web hay mạng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At the Cái Răng floating market, the trading itself happens on the water: wholesalers agree prices, weigh fruit and load it, by rules every trader knows. Around the market are landing stages. A sampan, a motorboat, or a lorry that reached the riverbank by road can all dock at a landing stage, as long as they hand goods over the way the stage expects.',
      'The trading is the core. Each landing stage is a port: it fixes how goods arrive and leave, without caring what brought them. Each kind of boat or vehicle is an adapter. When a new road opens and lorries start coming, the market builds a stage for them, and the way prices are agreed does not change at all.',
    ],
    [
      'Ở chợ nổi Cái Răng, việc mua bán diễn ra ngay trên mặt nước: thương lái thỏa thuận giá, cân trái cây rồi chất hàng, theo những lệ mà ai trong chợ cũng biết. Quanh chợ là các bến ghe. Xuồng ba lá, ghe máy, hay xe tải theo đường bộ ra tới bờ sông đều có thể cập một bến, miễn là giao nhận hàng theo đúng cách bến ấy quy định.',
      'Việc mua bán là phần lõi. Mỗi bến là một cổng: bến định ra cách hàng vào và ra, không cần biết thứ gì chở hàng tới. Mỗi loại ghe hay xe là một adapter. Khi có con đường mới và xe tải bắt đầu tới, chợ dựng thêm một bến cho xe, còn cách thỏa thuận giá thì không hề thay đổi.',
    ],
  ),

  how_it_works: prose(
    [
      'Ports come in two kinds. Driving ports (also called primary or inbound ports) are what the outside world can ask the application to do, such as placing an order. Driven ports (secondary or outbound) are what the application needs from the outside world, such as checking stock or sending a message. The core owns both kinds of interface.',
      'Adapters come in the same two kinds. A driving adapter, such as an HTTP controller, a command-line parser or a test, turns an outside event into a call on a driving port. A driven adapter, such as a SQL repository or an SMS client, implements a driven port with real technology.',
      'At start-up, a small piece of wiring code, often called the composition root, builds the adapters and hands them to the core. That is the only place where the core and the technologies meet. In the code below, OrderDesk is the core, Stock and Notifier are driven ports, TextOrderAdapter is a driving adapter, and the notifier is swapped from a horn to SMS without touching OrderDesk.',
    ],
    [
      'Cổng có hai loại. Cổng chủ động (driving port, còn gọi là cổng sơ cấp hay cổng vào) là những gì thế giới bên ngoài có thể yêu cầu ứng dụng làm, chẳng hạn đặt một đơn hàng. Cổng bị động (driven port, còn gọi là cổng thứ cấp hay cổng ra) là những gì ứng dụng cần từ bên ngoài, chẳng hạn kiểm tra hàng tồn hay gửi một tin nhắn. Phần lõi sở hữu cả hai loại interface.',
      'Adapter cũng chia thành hai loại như vậy. Adapter chủ động, như một controller HTTP, một bộ phân tích dòng lệnh hay một bài kiểm thử, biến một sự kiện bên ngoài thành lời gọi vào cổng chủ động. Adapter bị động, như một repository SQL hay một client SMS, hiện thực một cổng bị động bằng công nghệ thật.',
      'Khi khởi động, một đoạn mã nhỏ để lắp ráp, thường gọi là composition root, tạo các adapter rồi trao chúng cho phần lõi. Đó là nơi duy nhất phần lõi gặp các công nghệ. Trong đoạn mã bên dưới, OrderDesk là phần lõi, Stock và Notifier là cổng bị động, TextOrderAdapter là adapter chủ động, và bộ báo tin được đổi từ tiếng còi sang SMS mà không chạm tới OrderDesk.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'buyers', label: 'Buyers', kind: 'client', x: 0, y: 1 },
        { id: 'text', label: 'TextOrderAdapter', kind: 'adapter', x: 1, y: 1, detail: ['driving'] },
        { id: 'desk', label: 'OrderDesk', kind: 'domain', x: 2, y: 1, detail: ['market rules'] },
        { id: 'stock', label: 'Stock', kind: 'port', x: 3, y: 0 },
        { id: 'notifier', label: 'Notifier', kind: 'port', x: 3, y: 2 },
        { id: 'sqlstock', label: 'SQL stock', kind: 'adapter', x: 4, y: 0, detail: ['driven'] },
        { id: 'db', label: 'Warehouse DB', kind: 'database', x: 5, y: 0 },
        { id: 'sms', label: 'SmsNotifier', kind: 'adapter', x: 4, y: 2, detail: ['driven'] },
        { id: 'gateway', label: 'SMS gateway', kind: 'external', x: 5, y: 2 },
      ],
      edges: [
        { from: 'buyers', to: 'text', kind: 'request', label: 'order text' },
        { from: 'text', to: 'desk', kind: 'request', label: 'placeOrder' },
        { from: 'desk', to: 'stock', kind: 'request' },
        { from: 'desk', to: 'notifier', kind: 'request' },
        { from: 'sqlstock', to: 'stock', kind: 'request', label: 'implements' },
        { from: 'sqlstock', to: 'db', kind: 'data' },
        { from: 'sms', to: 'notifier', kind: 'request', label: 'implements' },
        { from: 'sms', to: 'gateway', kind: 'async' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Read the diagram from the centre. OrderDesk holds the rules and calls only the two ports beside it. Every arrow from an adapter on the right points back at a port, never the other way: the adapters know the core, the core does not know them. Replace the SQL stock with the in-memory one used in the code, and nothing to the left of the ports changes.',
    ],
    [
      'Hãy đọc sơ đồ từ trung tâm. OrderDesk giữ các quy tắc và chỉ gọi hai cổng bên cạnh nó. Mọi mũi tên từ adapter bên phải đều chỉ ngược về một cổng, không bao giờ theo chiều ngược lại: adapter biết phần lõi, còn phần lõi không biết adapter. Thay kho SQL bằng kho trong bộ nhớ như trong đoạn mã, thì không có gì bên trái các cổng phải thay đổi.',
    ],
  ),

  when_to_use: prose(
    [
      'Use hexagonal architecture when:',
      [
        'the business rules are the valuable, long-lived part and the technologies around them will change;',
        'you want fast tests of the rules with no database or network;',
        'the same core must be driven in several ways, such as a web API, a batch job and a message consumer.',
      ],
      'For a thin application that mostly moves data between a form and a table, the extra interfaces cost more than they return.',
    ],
    [
      'Nên dùng kiến trúc lục giác khi:',
      [
        'quy tắc nghiệp vụ là phần giá trị, sống lâu, còn công nghệ xung quanh sẽ thay đổi;',
        'bạn muốn kiểm thử quy tắc thật nhanh, không cần cơ sở dữ liệu hay mạng;',
        'cùng một phần lõi phải được gọi theo nhiều cách, như API web, tác vụ chạy theo lô và bộ tiêu thụ tin nhắn.',
      ],
      'Với một ứng dụng mỏng chủ yếu chuyển dữ liệu từ biểu mẫu vào bảng, các interface thêm vào tốn nhiều hơn những gì chúng mang lại.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Ports shaped like the technology: a port named saveRow or publishToKafka lets the database leak into the core. Name ports after what the core needs.',
        'Framework types in the core: an HTTP request or an ORM entity passed inward ties the core back to the framework. Convert at the adapter.',
        'One port per table: dozens of tiny ports make the core read like a database schema. Group by business capability.',
        'Logic in adapters: validation or pricing that drifts into a controller is lost when the controller is replaced.',
      ],
    ],
    [
      [
        'Cổng mang hình dạng công nghệ: một cổng tên saveRow hay publishToKafka để cơ sở dữ liệu rò vào phần lõi. Hãy đặt tên cổng theo điều phần lõi cần.',
        'Kiểu dữ liệu của framework trong phần lõi: truyền một HTTP request hay một entity của ORM vào trong sẽ trói phần lõi lại với framework. Hãy chuyển đổi ngay tại adapter.',
        'Mỗi bảng một cổng: hàng chục cổng nhỏ khiến phần lõi đọc như một lược đồ cơ sở dữ liệu. Hãy gom theo năng lực nghiệp vụ.',
        'Logic nằm trong adapter: phần kiểm tra hợp lệ hay tính giá trôi vào controller sẽ mất theo khi controller bị thay.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Hexagonal compared with a plain layered design', 'So sánh kiến trúc lục giác với kiến trúc phân tầng thông thường'],
      [['Aspect', 'Khía cạnh'], ['Layered', 'Phân tầng'], ['Hexagonal', 'Lục giác']],
      [
        [['Direction of dependency', 'Chiều phụ thuộc'], ['Business layer depends on data layer', 'Tầng nghiệp vụ phụ thuộc tầng dữ liệu'], ['Everything depends on the core', 'Mọi thứ phụ thuộc vào phần lõi']],
        [['Testing the rules', 'Kiểm thử quy tắc'], ['Usually needs a database', 'Thường cần cơ sở dữ liệu'], ['In memory, through ports', 'Trong bộ nhớ, qua các cổng']],
        [['Number of types', 'Số lượng kiểu'], ['Fewer', 'Ít hơn'], ['An interface per port', 'Mỗi cổng một interface']],
        [['Swapping a technology', 'Thay một công nghệ'], ['Edits reach the business layer', 'Phải sửa lan tới tầng nghiệp vụ'], ['A new adapter only', 'Chỉ cần một adapter mới']],
      ],
    ),
  ],

  related: ['clean-onion', 'layered', 'repository', 'context-mapping'],
  cross: [
    { track: 'design-principles', slug: 'dependency-inversion' },
    { track: 'design-patterns', slug: 'adapter' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
