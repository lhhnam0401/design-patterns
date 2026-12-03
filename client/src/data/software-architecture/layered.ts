import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Layered architecture is the oldest and most common way to organise an application. The code is split into horizontal layers, each with one kind of responsibility: a presentation layer that talks to users, a business layer that holds the rules, and a data layer that reads and writes storage. A request enters at the top and travels down; results travel back up.',
      'The defining rule is that a layer may only call the layer directly beneath it. The presentation layer never opens a database connection, and the data layer never decides whether a discount applies. That rule gives each layer one reason to change and lets a team find any piece of code by asking a simple question: is this about showing, deciding or storing?',
    ],
    [
      'Kiến trúc phân tầng là cách tổ chức ứng dụng lâu đời và phổ biến nhất. Mã nguồn được chia thành các tầng nằm ngang, mỗi tầng giữ một loại trách nhiệm: tầng giao diện nói chuyện với người dùng, tầng nghiệp vụ giữ các quy tắc, và tầng dữ liệu đọc ghi kho lưu trữ. Một yêu cầu đi vào từ tầng trên cùng rồi đi xuống; kết quả đi ngược lên.',
      'Quy tắc cốt lõi là một tầng chỉ được gọi tầng nằm ngay bên dưới nó. Tầng giao diện không bao giờ tự mở kết nối cơ sở dữ liệu, và tầng dữ liệu không bao giờ tự quyết có được giảm giá hay không. Quy tắc ấy cho mỗi tầng đúng một lý do để thay đổi, và giúp cả nhóm tìm ra bất kỳ đoạn mã nào chỉ bằng một câu hỏi đơn giản: đoạn này là để hiển thị, để quyết định hay để lưu trữ?',
    ],
  ),

  metaphor_explained: prose(
    [
      'A busy phở shop works the same way. Out front, the waiter greets diners, takes the order and brings the bowl: that is the presentation layer. In the kitchen, the cook decides how much noodle and beef go in, whether the broth is ready and what to say when the brisket has run out: that is the business layer. At the back, the storeroom keeps bones, noodles and herbs, and someone fetches what the cook asks for: that is the data layer.',
      'The waiter never walks into the storeroom to grab a bag of noodles, and the storeroom keeper never talks to diners. If the shop changes its supplier, only the back room notices. If it prints a new menu, the kitchen still cooks the same way.',
    ],
    [
      'Một quán phở đông khách cũng vận hành như vậy. Ở ngoài, người chạy bàn chào khách, ghi món rồi bưng bát ra: đó là tầng giao diện. Trong bếp, người nấu quyết định bao nhiêu bánh, bao nhiêu thịt, nồi nước dùng đã đạt chưa, và phải nói gì khi hết nạm: đó là tầng nghiệp vụ. Ở phía sau, kho giữ xương, bánh phở và rau thơm, và có người lấy đúng thứ người nấu cần: đó là tầng dữ liệu.',
      'Người chạy bàn không bao giờ tự vào kho lấy bao bánh phở, và người giữ kho không bao giờ ra nói chuyện với khách. Nếu quán đổi nhà cung cấp, chỉ gian phía sau biết chuyện. Nếu quán in thực đơn mới, trong bếp vẫn nấu đúng như cũ.',
    ],
  ),

  how_it_works: prose(
    [
      'Each layer exposes a small interface to the layer above. A controller in the presentation layer parses a request and calls an operation such as placeOrder on the business layer. The business layer checks its rules and asks the data layer for what it needs through functions such as findDish or saveOrder. The data layer turns those calls into queries.',
      'Layers can be strict, where each one may only call the next, or relaxed, where an upper layer may skip down past a layer that has nothing to add, for example a read-only screen that goes straight to a query. Many applications also add an application or service layer between presentation and business, which coordinates a use case without holding domain rules itself.',
      'Data crossing a boundary is usually converted: the presentation layer turns form fields into plain values, and the data layer turns rows into business objects. That conversion is what keeps a change in one layer from rippling into the others.',
    ],
    [
      'Mỗi tầng đưa ra một interface nhỏ cho tầng phía trên. Một controller ở tầng giao diện đọc yêu cầu rồi gọi một thao tác như placeOrder ở tầng nghiệp vụ. Tầng nghiệp vụ kiểm tra quy tắc và xin tầng dữ liệu những gì nó cần qua các hàm như findDish hay saveOrder. Tầng dữ liệu biến các lời gọi đó thành câu truy vấn.',
      'Các tầng có thể chặt, khi mỗi tầng chỉ được gọi tầng kế tiếp, hoặc nới lỏng, khi tầng trên được phép nhảy qua một tầng chẳng có gì để thêm, chẳng hạn một màn hình chỉ đọc đi thẳng tới câu truy vấn. Nhiều ứng dụng còn thêm một tầng ứng dụng (hay tầng dịch vụ) giữa giao diện và nghiệp vụ, chuyên điều phối một ca sử dụng mà không tự giữ quy tắc nghiệp vụ nào.',
      'Dữ liệu đi qua ranh giới thường được chuyển đổi: tầng giao diện biến các trường trong biểu mẫu thành giá trị thuần, còn tầng dữ liệu biến các dòng trong bảng thành đối tượng nghiệp vụ. Chính bước chuyển đổi đó giữ cho thay đổi ở một tầng không lan sang các tầng khác.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'diner', label: 'Diner', kind: 'client', x: 0, y: 0 },
        { id: 'ui', label: 'Order screen', kind: 'component', x: 1, y: 0, detail: ['presentation layer'] },
        { id: 'kitchen', label: 'Kitchen service', kind: 'domain', x: 1, y: 1, detail: ['business layer'] },
        { id: 'store', label: 'Pantry repository', kind: 'adapter', x: 1, y: 2, detail: ['data layer'] },
        { id: 'db', label: 'Shop DB', kind: 'database', x: 2, y: 2 },
      ],
      edges: [
        { from: 'diner', to: 'ui', kind: 'request', label: 'order' },
        { from: 'ui', to: 'kitchen', kind: 'request', label: 'placeOrder' },
        { from: 'kitchen', to: 'store', kind: 'request', label: 'findDish' },
        { from: 'store', to: 'db', kind: 'data' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Read the column from top to bottom. Every arrow points down, one layer at a time, and no arrow skips a layer or points back up. The database sits beside the lowest layer only, so swapping it touches nothing above the pantry repository. Notice also that the business layer depends on the data layer: that is the weakness hexagonal and clean architecture set out to fix.',
    ],
    [
      'Hãy đọc cột từ trên xuống dưới. Mọi mũi tên đều chỉ xuống, mỗi lần một tầng, và không mũi tên nào nhảy cóc hay chỉ ngược lên. Cơ sở dữ liệu chỉ nằm cạnh tầng thấp nhất, nên thay nó không chạm tới gì phía trên pantry repository. Cũng hãy để ý rằng tầng nghiệp vụ phụ thuộc vào tầng dữ liệu: đó chính là điểm yếu mà kiến trúc lục giác và clean architecture muốn khắc phục.',
    ],
  ),

  when_to_use: prose(
    [
      'Layering is a sensible default when:',
      [
        'the application is mostly forms, lists and records with moderate business rules;',
        'the team is new to the codebase and needs an obvious place for every kind of code;',
        'you want to separate user interface work from database work so that different people can own each.',
      ],
      'When the rules are rich and the technologies around them change often, consider turning the dependency around with hexagonal or clean architecture.',
    ],
    [
      'Phân tầng là lựa chọn mặc định hợp lý khi:',
      [
        'ứng dụng chủ yếu là biểu mẫu, danh sách và bản ghi, với quy tắc nghiệp vụ ở mức vừa phải;',
        'nhóm còn mới với mã nguồn và cần một chỗ hiển nhiên cho từng loại mã;',
        'bạn muốn tách việc làm giao diện khỏi việc làm cơ sở dữ liệu để mỗi người phụ trách một phần.',
      ],
      'Khi quy tắc phong phú và công nghệ xung quanh thay đổi thường xuyên, hãy cân nhắc đảo chiều phụ thuộc bằng kiến trúc lục giác hoặc clean architecture.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'The sinkhole: most requests pass through the business layer untouched, so every feature means editing three files that add nothing. Allow relaxed layers for plain reads.',
        'Logic leaking upward: a price calculation placed in a controller because it was quicker is invisible to the next screen that needs it.',
        'Logic leaking downward: stored procedures that decide business rules hide them from the business layer and its tests.',
        'Layers by technology, not purpose: a folder per framework type spreads one feature across the whole tree. Many teams split by feature first, then by layer inside each feature.',
      ],
    ],
    [
      [
        'Hố sụt: phần lớn yêu cầu đi xuyên qua tầng nghiệp vụ mà không được xử lý gì, nên mỗi tính năng lại phải sửa ba tệp chẳng thêm được gì. Hãy cho phép nới lỏng tầng với các thao tác chỉ đọc.',
        'Logic rò lên trên: một phép tính giá đặt trong controller vì làm vậy nhanh hơn sẽ vô hình với màn hình tiếp theo cũng cần nó.',
        'Logic rò xuống dưới: thủ tục lưu sẵn (stored procedure) tự quyết quy tắc nghiệp vụ sẽ giấu chúng khỏi tầng nghiệp vụ và các bài kiểm thử của tầng đó.',
        'Chia tầng theo công nghệ thay vì mục đích: mỗi loại kiểu của framework một thư mục sẽ rải một tính năng ra khắp cây thư mục. Nhiều nhóm chia theo tính năng trước, rồi mới chia tầng bên trong từng tính năng.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Strict and relaxed layering', 'Phân tầng chặt và phân tầng nới lỏng'],
      [['Aspect', 'Khía cạnh'], ['Strict', 'Chặt'], ['Relaxed', 'Nới lỏng']],
      [
        [['Who a layer may call', 'Một tầng được gọi ai'], ['Only the next layer down', 'Chỉ tầng ngay bên dưới'], ['Any layer below', 'Bất kỳ tầng nào bên dưới']],
        [['Isolation of change', 'Cô lập thay đổi'], ['High', 'Cao'], ['Lower: more callers per layer', 'Thấp hơn: mỗi tầng có nhiều bên gọi hơn']],
        [['Boilerplate', 'Mã lặp khuôn mẫu'], ['Pass-through methods', 'Nhiều hàm chỉ chuyển tiếp'], ['Less', 'Ít hơn']],
        [['Good for', 'Phù hợp với'], ['Rule-heavy writes', 'Thao tác ghi nhiều quy tắc'], ['Simple reads and reports', 'Thao tác đọc và báo cáo đơn giản']],
      ],
    ),
  ],

  related: ['hexagonal', 'clean-onion', 'mvc-mvp-mvvm', 'service-layer-dto', 'modular-monolith'],
  cross: [
    { track: 'design-principles', slug: 'separation-of-concerns' },
    { track: 'design-patterns', slug: 'facade' },
  ],
}

export default article
