import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/unit-of-work.py?raw'
import typescript from './code/unit-of-work.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A unit of work keeps track of every object that a business operation creates, changes or removes, and when the operation is finished, writes all of those changes to the database in a single transaction. Martin Fowler catalogued the pattern in 2002, and it is the engine inside most object–relational mappers: the session in SQLAlchemy and Hibernate and the DbContext in Entity Framework are units of work.',
      'Without it, business code either writes to the database after every small change, which is slow and leaves half-finished work behind when something fails, or it has to remember by hand what it changed and in which order to save it. The unit of work takes over that bookkeeping, so business code can just change objects and say "commit" at the end.',
    ],
    [
      'Unit of Work theo dõi mọi đối tượng mà một thao tác nghiệp vụ tạo ra, thay đổi hay xóa đi, và khi thao tác kết thúc, ghi tất cả những thay đổi đó xuống cơ sở dữ liệu trong một giao dịch duy nhất. Martin Fowler đưa mẫu này vào danh mục năm 2002, và nó là bộ máy bên trong hầu hết các ORM: session trong SQLAlchemy và Hibernate, DbContext trong Entity Framework đều là unit of work.',
      'Không có nó, mã nghiệp vụ hoặc ghi xuống cơ sở dữ liệu sau mỗi thay đổi nhỏ, vừa chậm vừa để lại công việc dở dang khi có gì đó hỏng, hoặc phải tự nhớ mình đã đổi những gì và phải lưu theo thứ tự nào. Unit of work nhận lấy việc sổ sách đó, để mã nghiệp vụ chỉ việc thay đổi đối tượng rồi nói "commit" ở cuối.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a supermarket, or at a market stall where the seller keeps a running tab, you do not pay for each item as you pick it up. You fill the basket, change your mind, put the fish back, take two packets of rice instead of one, and pay once at the counter. If your card is declined, nothing has been bought, and the shelves are as they were.',
      'The basket is the unit of work. Picking an item registers a change; putting it back cancels it. Taking the same rice twice still leaves one line on the receipt with the total quantity. The checkout is the commit: every purchase goes through together, or none does. The cashier also notices if you pick up the same product from two shelves and treats it as one item, just as the unit of work keeps one object per database row.',
    ],
    [
      'Ở siêu thị, hay ở một sạp chợ quen nơi người bán ghi sổ cho khách, bạn không trả tiền từng món ngay khi nhặt lên. Bạn bỏ đầy giỏ, đổi ý, trả con cá lại chỗ cũ, lấy hai gói gạo thay vì một, rồi tính tiền một lần ở quầy. Nếu thẻ bị từ chối, chẳng có gì được mua, và các kệ hàng vẫn y như cũ.',
      'Chiếc giỏ là unit of work. Nhặt một món là ghi nhận một thay đổi; trả lại là hủy nó. Lấy gạo hai lần vẫn chỉ ra một dòng trên hóa đơn với tổng số lượng. Quầy thu ngân là bước commit: mọi món cùng được tính, hoặc không món nào cả. Người thu ngân cũng nhận ra nếu bạn lấy cùng một mặt hàng ở hai kệ và tính nó là một món, cũng như unit of work chỉ giữ một đối tượng cho mỗi dòng trong cơ sở dữ liệu.',
    ],
  ),

  how_it_works: prose(
    [
      'The unit of work keeps three lists: new objects to insert, dirty objects to update and removed objects to delete. Business code registers objects in those lists, explicitly as in the code below, or implicitly when the unit of work compares each loaded object with a snapshot taken at load time.',
      'Loading also goes through the unit of work. It keeps an identity map, so asking twice for the rice returns the same object, and the second sale sees the quantity left by the first. An object changed twice is still updated once.',
      'On commit, the unit of work opens a transaction, issues inserts, updates and deletes in an order that respects foreign keys, and commits. If the business operation throws before commit, the lists are simply discarded and the database never saw a thing. A unit of work usually lives for one request or one use case, and repositories inside that use case share it.',
    ],
    [
      'Unit of work giữ ba danh sách: đối tượng mới cần insert, đối tượng bẩn (đã sửa) cần update, và đối tượng đã xóa cần delete. Mã nghiệp vụ ghi nhận đối tượng vào các danh sách đó, hoặc tường minh như trong đoạn mã dưới đây, hoặc ngầm định khi unit of work so sánh từng đối tượng đã nạp với bản chụp lấy lúc nạp.',
      'Việc nạp cũng đi qua unit of work. Nó giữ một identity map, nên hỏi gạo hai lần sẽ nhận về cùng một đối tượng, và lần bán thứ hai thấy đúng số lượng mà lần bán đầu để lại. Một đối tượng bị sửa hai lần vẫn chỉ được update một lần.',
      'Khi commit, unit of work mở một giao dịch, phát các lệnh insert, update và delete theo thứ tự tôn trọng khóa ngoại, rồi commit. Nếu thao tác nghiệp vụ ném lỗi trước khi commit, các danh sách đơn giản là bị bỏ đi và cơ sở dữ liệu chẳng hề thấy gì. Một unit of work thường sống trong một yêu cầu hay một ca sử dụng, và các repository trong ca sử dụng đó dùng chung nó.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
        { id: 'uow', label: 'UnitOfWork', kind: 'class', x: 1, y: 0, methods: ['+ get(sku): StockItem', '+ registerNew(record)', '+ registerDirty(item)', '+ commit()'], role: 'Unit of work' },
        { id: 'db', label: 'Database', kind: 'class', x: 3, y: 0, methods: ['+ load(sku): StockItem', '+ execute(statements)'], role: 'Storage' },
        { id: 'item', label: 'StockItem', kind: 'class', x: 1, y: 2, methods: ['+ quantity: int'], role: 'Entity' },
        { id: 'sale', label: 'Sale', kind: 'class', x: 3, y: 2, methods: ['+ quantity: int'], role: 'Entity' },
      ],
      edges: [
        { from: 'client', to: 'uow', kind: 'associates' },
        { from: 'uow', to: 'db', kind: 'associates', label: 'one transaction' },
        { from: 'uow', to: 'item', kind: 'aggregates', label: 'tracks' },
        { from: 'uow', to: 'sale', kind: 'aggregates', label: 'tracks' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The client never calls the database. It asks the unit of work for objects, changes them and registers them, and the unit of work alone talks to storage, exactly once per operation, through execute. The open diamonds show that the unit of work tracks entities without owning them: once committed or discarded, it lets them go. In the code, UnitOfWork tracks a StockItem and a new Sale, and only it calls the Database.',
    ],
    [
      'Client không bao giờ gọi cơ sở dữ liệu. Nó xin đối tượng từ unit of work, thay đổi chúng rồi ghi nhận lại, và chỉ riêng unit of work làm việc với kho lưu trữ, đúng một lần cho mỗi thao tác, qua execute. Hình thoi rỗng cho thấy unit of work theo dõi entity mà không sở hữu chúng: một khi đã commit hoặc bỏ đi, nó buông chúng ra. Trong đoạn mã, UnitOfWork theo dõi một StockItem và một Sale mới, và chỉ nó gọi tới Database.',
    ],
  ),

  when_to_use: prose(
    [
      'Use a unit of work when:',
      [
        'one business operation changes several objects that must be saved together or not at all;',
        'you use repositories and need them to share one transaction;',
        'round trips to the database are expensive and you want to batch writes.',
      ],
      'If you use a full ORM, you already have one; the main design decision is where its scope begins and ends, usually around one use case.',
    ],
    [
      'Hãy dùng unit of work khi:',
      [
        'một thao tác nghiệp vụ thay đổi nhiều đối tượng phải được lưu cùng nhau hoặc không lưu gì cả;',
        'bạn dùng repository và cần chúng dùng chung một giao dịch;',
        'mỗi lượt đi về cơ sở dữ liệu đều tốn kém và bạn muốn gom các lệnh ghi lại.',
      ],
      'Nếu bạn dùng một ORM đầy đủ, bạn đã có sẵn một unit of work; quyết định thiết kế chính là phạm vi của nó bắt đầu và kết thúc ở đâu, thường là quanh một ca sử dụng.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'A unit of work that lives too long: kept open across many requests, it holds stale objects and grows without bound.',
        'Committing in the middle: repositories that call commit themselves break the all-or-nothing promise.',
        'Forgetting to register: with explicit registration, a change that was never registered is silently lost. Prefer automatic change tracking when available.',
        'Side effects before commit: sending an email inside the operation means it goes out even if the commit later fails. Raise a domain event and act on it after commit.',
      ],
    ],
    [
      [
        'Unit of work sống quá lâu: để mở xuyên qua nhiều yêu cầu, nó giữ các đối tượng cũ và phình to không giới hạn.',
        'Commit giữa chừng: repository tự gọi commit sẽ phá vỡ lời hứa hoặc tất cả hoặc không có gì.',
        'Quên ghi nhận: với kiểu ghi nhận tường minh, một thay đổi chưa từng được ghi nhận sẽ lặng lẽ biến mất. Hãy ưu tiên theo dõi thay đổi tự động khi có thể.',
        'Tác dụng phụ trước khi commit: gửi email ngay trong thao tác nghĩa là email vẫn đi dù sau đó commit thất bại. Hãy phát một domain event và xử lý nó sau khi commit.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Saving immediately compared with a unit of work', 'So sánh lưu ngay với unit of work'],
      [['Aspect', 'Khía cạnh'], ['Save after each change', 'Lưu sau mỗi thay đổi'], ['Unit of work', 'Unit of work']],
      [
        [['Failure halfway', 'Hỏng giữa chừng'], ['Partial writes', 'Ghi dở dang'], ['Nothing written', 'Không ghi gì cả']],
        [['Database round trips', 'Số lượt đi về cơ sở dữ liệu'], ['One per change', 'Mỗi thay đổi một lượt'], ['One batch per operation', 'Một lô cho mỗi thao tác']],
        [['Business code', 'Mã nghiệp vụ'], ['Mixed with saving', 'Lẫn với việc lưu'], ['Only changes objects', 'Chỉ thay đổi đối tượng']],
        [['Memory', 'Bộ nhớ'], ['Little', 'Ít'], ['Holds tracked objects', 'Giữ các đối tượng được theo dõi']],
      ],
    ),
  ],

  related: ['repository', 'data-mapper-active-record', 'aggregate', 'service-layer-dto'],
  cross: [
    { track: 'system-design', slug: 'transactions-isolation' },
    { track: 'design-patterns', slug: 'command' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
