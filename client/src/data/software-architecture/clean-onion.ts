import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Onion architecture, named by Jeffrey Palermo in 2008, and Clean Architecture, described by Robert C. Martin in 2012, draw an application as concentric rings. Business entities sit at the core. Around them are the application\'s use cases. Further out are adapters such as controllers, presenters and repositories, and on the outermost ring live frameworks, databases and devices.',
      'Both share one rule, which Martin calls the dependency rule: source code dependencies may only point inward. Nothing in an inner ring may name anything in an outer ring, not a class, not a function, not a data format. The result is close to hexagonal architecture, but with the inside split into more than one ring, so that enterprise rules and application workflows are kept apart as well.',
    ],
    [
      'Onion Architecture, được Jeffrey Palermo đặt tên năm 2008, và Clean Architecture, được Robert C. Martin mô tả năm 2012, đều vẽ ứng dụng thành các vòng đồng tâm. Thực thể nghiệp vụ nằm ở lõi. Bao quanh chúng là các ca sử dụng (use case) của ứng dụng. Xa hơn là các adapter như controller, presenter và repository, còn vòng ngoài cùng là framework, cơ sở dữ liệu và thiết bị.',
      'Cả hai cùng chung một quy tắc mà Martin gọi là quy tắc phụ thuộc: phụ thuộc trong mã nguồn chỉ được hướng vào trong. Không thứ gì ở vòng trong được gọi tên bất kỳ thứ gì ở vòng ngoài, dù là một lớp, một hàm hay một định dạng dữ liệu. Kết quả rất gần với kiến trúc lục giác, nhưng phần bên trong được chia thành nhiều vòng, để quy tắc của doanh nghiệp và luồng công việc của ứng dụng cũng được tách riêng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Cổ Loa citadel, built by King An Dương Vương, is remembered for its spiral of ramparts: an outer wall, a middle wall and an inner citadel where the king kept what mattered most. Traders and soldiers came and went through the outer gates, but nobody in the inner citadel had to know which merchant was at the outer wall today.',
      'The inner citadel is the entities: the rules of the realm that do not change with each visitor. The middle ring is the use cases: the orders given from the inner citadel to run the day. The outer wall is the adapters and frameworks. Messengers walk inward carrying requests in the language of the court, and the court never walks out to learn each merchant\'s dialect.',
    ],
    [
      'Thành Cổ Loa do An Dương Vương xây được nhớ tới với những vòng thành xoáy ốc: thành ngoại, thành trung và thành nội, nơi nhà vua giữ những gì quý giá nhất. Thương nhân và binh lính ra vào qua các cổng ngoài, nhưng chẳng ai trong thành nội cần biết hôm nay người buôn nào đang đứng ở thành ngoại.',
      'Thành nội là các thực thể: luật lệ của đất nước không đổi theo từng người khách. Vòng giữa là các ca sử dụng: những mệnh lệnh từ thành nội truyền ra để điều hành mỗi ngày. Thành ngoại là adapter và framework. Người đưa tin đi vào trong, mang yêu cầu bằng ngôn ngữ của triều đình, còn triều đình không bao giờ phải đi ra ngoài học tiếng địa phương của từng thương nhân.',
    ],
  ),

  how_it_works: prose(
    [
      'Entities hold rules true for the whole business, such as how a loan accrues interest. Use cases, also called interactors, hold rules for this application: approve a loan, which loads entities, applies them and saves the result. A use case defines the input it accepts, the output it produces, and the gateways it needs, all as plain types in its own ring.',
      'Controllers in the adapter ring turn a web request into a use case input. Presenters turn the use case output into a view model. Gateways such as repositories implement the interfaces the use case declared. The outer ring holds the framework, the web server and the database driver, and the composition root that wires them together.',
      'When control must flow outward, from a use case to a database, dependency inversion keeps the source code pointing inward: the use case calls an interface it owns, and the outer ring supplies the implementation.',
    ],
    [
      'Thực thể giữ những quy tắc đúng cho toàn bộ doanh nghiệp, chẳng hạn cách một khoản vay tính lãi. Ca sử dụng, còn gọi là interactor, giữ quy tắc riêng của ứng dụng này: duyệt một khoản vay, tức là nạp các thực thể, áp dụng quy tắc rồi lưu kết quả. Một ca sử dụng định ra dữ liệu vào nó nhận, dữ liệu ra nó trả, và các cổng (gateway) nó cần, tất cả đều là kiểu dữ liệu thuần nằm ngay trong vòng của nó.',
      'Controller ở vòng adapter biến một yêu cầu web thành dữ liệu vào cho ca sử dụng. Presenter biến dữ liệu ra của ca sử dụng thành view model. Các gateway như repository hiện thực những interface mà ca sử dụng đã khai báo. Vòng ngoài cùng giữ framework, máy chủ web và trình điều khiển cơ sở dữ liệu, cùng composition root lắp ráp tất cả lại.',
      'Khi luồng điều khiển phải đi ra ngoài, từ ca sử dụng tới cơ sở dữ liệu, nguyên lý đảo ngược phụ thuộc giữ cho mã nguồn vẫn hướng vào trong: ca sử dụng gọi một interface do chính nó sở hữu, và vòng ngoài cung cấp phần hiện thực.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'web', label: 'Web framework', kind: 'external', x: 0, y: 0, detail: ['outer ring'] },
        { id: 'controller', label: 'LoanController', kind: 'adapter', x: 1, y: 0 },
        { id: 'usecase', label: 'ApproveLoan', kind: 'component', x: 2, y: 0, detail: ['use case ring'] },
        { id: 'entity', label: 'Loan', kind: 'domain', x: 3, y: 0, detail: ['entity ring'] },
        { id: 'gateway', label: 'LoanGateway', kind: 'port', x: 2, y: 1, detail: ['owned by use case'] },
        { id: 'sql', label: 'SqlLoanGateway', kind: 'adapter', x: 1, y: 1 },
        { id: 'db', label: 'Loans DB', kind: 'database', x: 0, y: 1 },
      ],
      edges: [
        { from: 'web', to: 'controller', kind: 'request' },
        { from: 'controller', to: 'usecase', kind: 'request', label: 'input' },
        { from: 'usecase', to: 'entity', kind: 'request' },
        { from: 'usecase', to: 'gateway', kind: 'request' },
        { from: 'sql', to: 'gateway', kind: 'request', label: 'implements' },
        { from: 'sql', to: 'db', kind: 'data' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Rings are drawn here as columns: the further right, the further in. Every source arrow points right, toward the core, including the one from SqlLoanGateway, which implements an interface the use case owns. Loan has no outgoing arrow at all. You could delete the whole left half of the diagram and the two right-hand columns would still compile.',
    ],
    [
      'Ở đây các vòng được vẽ thành các cột: càng sang phải là càng vào trong. Mọi mũi tên phụ thuộc đều chỉ sang phải, về phía lõi, kể cả mũi tên từ SqlLoanGateway, vì nó hiện thực một interface do ca sử dụng sở hữu. Loan không có mũi tên đi ra nào cả. Bạn có thể xóa toàn bộ nửa trái của sơ đồ mà hai cột bên phải vẫn biên dịch được.',
    ],
  ),

  when_to_use: prose(
    [
      'Clean or onion architecture pays off when:',
      [
        'the business rules are complex and expected to outlive the current framework;',
        'several applications, such as a web app and a back-office tool, share the same enterprise entities;',
        'you want use cases to be readable as a list of what the system does, separate from how it is delivered.',
      ],
      'For a small service or a prototype, the rings multiply files without protecting much; a layered or hexagonal design is lighter.',
    ],
    [
      'Clean Architecture hay Onion Architecture đáng công khi:',
      [
        'quy tắc nghiệp vụ phức tạp và được kỳ vọng sống lâu hơn framework hiện tại;',
        'nhiều ứng dụng, như một ứng dụng web và một công cụ quản trị nội bộ, dùng chung các thực thể của doanh nghiệp;',
        'bạn muốn đọc các ca sử dụng như một danh sách những gì hệ thống làm được, tách khỏi cách hệ thống được đưa tới người dùng.',
      ],
      'Với một dịch vụ nhỏ hay một bản mẫu, các vòng làm số tệp tăng vọt mà chẳng bảo vệ được bao nhiêu; thiết kế phân tầng hoặc lục giác nhẹ nhàng hơn.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Mapping fatigue: a request model, an input, an entity, an output and a view model for a field that never changes. Merge types where they truly match.',
        'Annotated entities: ORM or JSON annotations on core classes are a dependency on the outer ring in disguise.',
        'Anaemic core: entities reduced to getters while every rule lives in use cases. Rules true for the whole business belong in the entities.',
        'Folder theatre: rings named in the folder tree but not enforced. Add an architecture test or module boundaries that fail the build when an inner ring imports an outer one.',
      ],
    ],
    [
      [
        'Mệt mỏi vì ánh xạ: một request model, một input, một entity, một output và một view model chỉ cho một trường không bao giờ đổi. Hãy gộp các kiểu khi chúng thật sự trùng nhau.',
        'Thực thể gắn chú thích: chú thích ORM hay JSON trên các lớp ở lõi thực chất là một phụ thuộc trá hình vào vòng ngoài.',
        'Lõi thiếu máu: thực thể chỉ còn các hàm lấy giá trị, còn mọi quy tắc nằm trong ca sử dụng. Quy tắc đúng cho toàn doanh nghiệp phải thuộc về thực thể.',
        'Thư mục làm cảnh: các vòng có tên trong cây thư mục nhưng không được cưỡng chế. Hãy thêm một bài kiểm thử kiến trúc hoặc ranh giới module làm hỏng bản dựng khi vòng trong nhập (import) thứ gì của vòng ngoài.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Hexagonal, onion and clean compared', 'So sánh lục giác, onion và clean'],
      [['Aspect', 'Khía cạnh'], ['Hexagonal', 'Lục giác'], ['Onion', 'Onion'], ['Clean', 'Clean']],
      [
        [['Inside the boundary', 'Bên trong ranh giới'], ['One core', 'Một lõi duy nhất'], ['Domain model, then domain services', 'Mô hình nghiệp vụ, rồi dịch vụ nghiệp vụ'], ['Entities, then use cases', 'Thực thể, rồi ca sử dụng']],
        [['Main vocabulary', 'Từ vựng chính'], ['Ports and adapters', 'Cổng và adapter'], ['Layers as rings', 'Các tầng thành vòng'], ['Interactors, presenters, gateways', 'Interactor, presenter, gateway']],
        [['Dependency rule', 'Quy tắc phụ thuộc'], ['Toward the core', 'Hướng về lõi'], ['Inward', 'Hướng vào trong'], ['Inward', 'Hướng vào trong']],
      ],
    ),
  ],

  related: ['hexagonal', 'layered', 'modular-monolith', 'service-layer-dto', 'entity-value-object'],
  cross: [
    { track: 'design-principles', slug: 'dependency-inversion' },
    { track: 'design-principles', slug: 'dependency-injection' },
  ],
}

export default article
