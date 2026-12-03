import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/aggregate.py?raw'
import typescript from './code/aggregate.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'An aggregate is a cluster of domain objects that is treated as a single unit whenever data changes. One entity in the cluster is the aggregate root. Code outside the aggregate may hold a reference to the root only, and every change to anything inside goes through the root\'s methods. The root is responsible for the invariants: the rules that must be true for the whole cluster after every change.',
      'Aggregates answer two questions that every domain model runs into. Where do the rules that span several objects live? In the root. And what must be saved together, in one transaction? Exactly one aggregate. That second answer also sets the limits of strong consistency: inside an aggregate everything is consistent at once; between aggregates, consistency is eventual and is reached through domain events.',
    ],
    [
      'Aggregate là một cụm đối tượng nghiệp vụ được đối xử như một khối duy nhất mỗi khi dữ liệu thay đổi. Một entity trong cụm là gốc của aggregate (aggregate root). Mã bên ngoài aggregate chỉ được giữ tham chiếu tới gốc, và mọi thay đổi đối với bất cứ thứ gì bên trong đều phải đi qua các phương thức của gốc. Gốc chịu trách nhiệm cho các bất biến: những quy tắc phải đúng cho cả cụm sau mỗi lần thay đổi.',
      'Aggregate trả lời hai câu hỏi mà mô hình nghiệp vụ nào cũng gặp. Các quy tắc trải trên nhiều đối tượng sống ở đâu? Ở gốc. Và cái gì phải được lưu cùng nhau, trong một giao dịch? Đúng một aggregate. Câu trả lời thứ hai cũng định ra giới hạn của nhất quán mạnh: bên trong một aggregate mọi thứ nhất quán ngay lập tức; giữa các aggregate, sự nhất quán là sau cùng và đạt được qua domain event.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a village feast, food is served on trays, mâm cỗ, each for a group of guests. A tray is planned as a whole: a set number of dishes within a budget, boiled chicken, sticky rice, spring rolls, soup. Guests do not walk up and take one plate of chicken to another table, and the kitchen does not add a dish to a tray that has already been carried out. When the meal ends, the whole tray is cleared at once.',
      'The tray is the aggregate and the tray itself is its root. The dishes are the objects inside: they exist only as part of a tray. The rules, at least four dishes, within the budget, nothing added after serving, belong to the tray, not to any single dish. And the kitchen keeps track of trays, never of loose plates.',
    ],
    [
      'Ở một bữa cỗ làng, thức ăn được dọn theo mâm, mỗi mâm cho một nhóm khách. Một mâm được tính toán trọn vẹn: một số món nhất định trong một mức tiền, gà luộc, xôi, nem, canh măng. Khách không đứng dậy bưng một đĩa gà sang mâm khác, và nhà bếp không thêm món vào mâm đã bưng ra. Khi bữa cỗ kết thúc, cả mâm được dọn đi một lượt.',
      'Mâm cỗ là aggregate và chính cái mâm là gốc. Các đĩa thức ăn là những đối tượng bên trong: chúng chỉ tồn tại như một phần của mâm. Các quy tắc, ít nhất bốn món, không vượt mức tiền, không thêm món sau khi đã dọn ra, thuộc về mâm chứ không thuộc về riêng đĩa nào. Và nhà bếp theo dõi từng mâm, không bao giờ theo dõi từng đĩa lẻ.',
    ],
  ),

  how_it_works: prose(
    [
      'The root exposes intention-revealing methods such as addDish and serve. Each method checks the invariants before changing anything, and refuses the change if it would break them. Inner objects are either immutable, like Dish in the code below, or never handed out, so outside code cannot bypass the root. The dishes property returns a copy for the same reason.',
      'A repository loads and saves whole aggregates: there is a TrayRepository, but no DishRepository. One transaction changes one aggregate. If a business operation must change two aggregates, the first records a domain event and the second reacts to it, accepting a short delay.',
      'Aggregates refer to each other by identifier, not by object reference. An order holds a customerId, not a Customer, so loading an order does not pull in the customer and every other object reachable from it.',
    ],
    [
      'Gốc đưa ra những phương thức nói rõ ý định như addDish và serve. Mỗi phương thức kiểm tra các bất biến trước khi thay đổi bất cứ thứ gì, và từ chối nếu thay đổi đó sẽ phá vỡ chúng. Các đối tượng bên trong hoặc là bất biến, như Dish trong đoạn mã dưới đây, hoặc không bao giờ được trao ra ngoài, nên mã bên ngoài không thể đi vòng qua gốc. Thuộc tính dishes trả về một bản sao cũng vì lý do đó.',
      'Một repository nạp và lưu nguyên aggregate: có TrayRepository, nhưng không có DishRepository. Một giao dịch thay đổi một aggregate. Nếu một thao tác nghiệp vụ phải thay đổi hai aggregate, aggregate thứ nhất ghi lại một domain event và aggregate thứ hai phản ứng với nó, chấp nhận một độ trễ ngắn.',
      'Các aggregate tham chiếu nhau bằng mã định danh, không phải bằng tham chiếu đối tượng. Một đơn hàng giữ customerId chứ không giữ một Customer, nên nạp một đơn hàng không kéo theo khách hàng và mọi đối tượng khác có thể với tới từ đó.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
        { id: 'repo', label: 'TrayRepository', kind: 'class', x: 0, y: 2, methods: ['+ get(trayId): FeastTray', '+ save(tray)'], role: 'Repository' },
        { id: 'tray', label: 'FeastTray', kind: 'class', x: 2, y: 0, methods: ['+ budget: int', '+ addDish(name, price)', '+ serve()', '+ total(): int'], role: 'Aggregate root' },
        { id: 'dish', label: 'Dish', kind: 'class', x: 2, y: 2, methods: ['+ name: string', '+ price: int'], role: 'Inside the aggregate' },
      ],
      edges: [
        { from: 'client', to: 'tray', kind: 'associates', label: 'only via root' },
        { from: 'client', to: 'repo', kind: 'associates' },
        { from: 'repo', to: 'tray', kind: 'depends', label: 'whole trays' },
        { from: 'tray', to: 'dish', kind: 'composes', label: '4..*' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The client has arrows to the root and to the repository, and none to Dish. The composition diamond says dishes live and die with their tray. The repository deals in whole FeastTray objects. If you find yourself wanting an arrow from the client straight to Dish, the rule it would bypass, the budget, would no longer be guaranteed.',
    ],
    [
      'Client có mũi tên tới gốc và tới repository, không có mũi tên nào tới Dish. Hình thoi đặc của quan hệ hợp thành cho biết các món sống và mất cùng mâm của chúng. Repository chỉ làm việc với nguyên đối tượng FeastTray. Nếu bạn thấy mình muốn vẽ một mũi tên từ client thẳng tới Dish, thì quy tắc mà mũi tên đó đi vòng qua, mức tiền, sẽ không còn được bảo đảm.',
    ],
  ),

  when_to_use: prose(
    [
      'Design aggregates whenever a domain model has rules that span several objects. Draw the boundary by asking:',
      [
        'which rules must be true immediately after every change, not just eventually;',
        'which objects make no sense on their own, outside their parent;',
        'what is the smallest cluster two users could edit at the same time without conflict.',
      ],
      'Prefer small aggregates: often just one entity and a few value objects.',
    ],
    [
      'Hãy thiết kế aggregate bất cứ khi nào mô hình nghiệp vụ có quy tắc trải trên nhiều đối tượng. Vạch ranh giới bằng cách tự hỏi:',
      [
        'những quy tắc nào phải đúng ngay sau mỗi lần thay đổi, chứ không chỉ đúng sau cùng;',
        'những đối tượng nào chẳng có nghĩa gì nếu đứng riêng, tách khỏi đối tượng cha;',
        'cụm nhỏ nhất mà hai người dùng có thể sửa cùng lúc mà không xung đột là gì.',
      ],
      'Hãy ưu tiên aggregate nhỏ: thường chỉ một entity và vài value object.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Huge aggregates: a Village aggregate holding every household means every edit locks the whole village and loads thousands of objects.',
        'Reaching inside: code that does tray.dishes.append(...) bypasses every rule. Return copies or read-only views.',
        'Changing two aggregates in one transaction: it works until they move to different databases. Use domain events between them.',
        'Rules in services instead of the root: if the budget is checked in a service, any other caller can forget to check it.',
      ],
    ],
    [
      [
        'Aggregate khổng lồ: một aggregate Village chứa mọi hộ gia đình nghĩa là mỗi lần sửa lại khóa cả làng và nạp hàng nghìn đối tượng.',
        'Thò tay vào trong: mã viết tray.dishes.append(...) đi vòng qua mọi quy tắc. Hãy trả về bản sao hoặc cách xem chỉ đọc.',
        'Thay đổi hai aggregate trong một giao dịch: nó chạy được cho tới ngày hai aggregate chuyển sang hai cơ sở dữ liệu khác nhau. Hãy dùng domain event giữa chúng.',
        'Quy tắc nằm trong service thay vì ở gốc: nếu mức tiền được kiểm tra trong một service, bất kỳ bên gọi nào khác cũng có thể quên kiểm tra.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Sizing an aggregate', 'Chọn kích thước cho aggregate'],
      [['Aspect', 'Khía cạnh'], ['Small aggregate', 'Aggregate nhỏ'], ['Large aggregate', 'Aggregate lớn']],
      [
        [['Rules enforced at once', 'Quy tắc được bảo đảm tức thì'], ['Fewer', 'Ít hơn'], ['More', 'Nhiều hơn']],
        [['Concurrent edits', 'Sửa đồng thời'], ['Rarely conflict', 'Hiếm khi xung đột'], ['Often conflict', 'Thường xuyên xung đột']],
        [['Loading cost', 'Chi phí nạp'], ['Low', 'Thấp'], ['High', 'Cao']],
        [['Cross-object rules', 'Quy tắc giữa các đối tượng'], ['Via events, eventually', 'Qua sự kiện, sau cùng'], ['Inside the root', 'Bên trong gốc']],
      ],
    ),
  ],

  related: ['entity-value-object', 'repository', 'domain-events', 'unit-of-work', 'bounded-context'],
  cross: [
    { track: 'design-principles', slug: 'law-of-demeter' },
    { track: 'design-patterns', slug: 'composite' },
    { track: 'system-design', slug: 'transactions-isolation' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
