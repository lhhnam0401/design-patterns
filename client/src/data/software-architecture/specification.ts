import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/specification.py?raw'
import typescript from './code/specification.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'The specification pattern turns a business rule into a small object with one question to answer: does this candidate satisfy me? Eric Evans and Martin Fowler described it in 2003. Because each rule is an object, rules can be named in the ubiquitous language, tested on their own and combined with and, or and not into larger rules, without anyone writing a long, nested condition by hand.',
      'Specifications serve three purposes. They validate: is this order acceptable? They select: which customers are overdue? And they describe what to build or fetch: find me rooms that satisfy this. A specification that can also translate itself into a database query lets the same rule run in memory and in SQL, so the definition of "a good fighting buffalo" lives in exactly one place.',
    ],
    [
      'Mẫu Specification biến một quy tắc nghiệp vụ thành một đối tượng nhỏ chỉ phải trả lời một câu hỏi: ứng viên này có thỏa mãn tôi không? Eric Evans và Martin Fowler mô tả mẫu này năm 2003. Vì mỗi quy tắc là một đối tượng, quy tắc có thể được đặt tên theo ngôn ngữ chung, được kiểm thử riêng và được kết hợp bằng và, hoặc, không thành những quy tắc lớn hơn, mà không ai phải tự tay viết một điều kiện dài, lồng nhau.',
      'Specification phục vụ ba mục đích. Nó kiểm tra hợp lệ: đơn hàng này có chấp nhận được không? Nó lựa chọn: những khách hàng nào đang quá hạn? Và nó mô tả thứ cần tạo ra hay cần lấy về: tìm cho tôi những phòng thỏa mãn điều này. Một specification còn tự dịch được thành câu truy vấn cơ sở dữ liệu cho phép cùng một quy tắc chạy trong bộ nhớ lẫn trong SQL, nên định nghĩa "một con trâu chọi tốt" chỉ nằm ở đúng một chỗ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Before the buffalo-fighting festival at Đồ Sơn, breeders choose their fighters by rules handed down for generations: a broad chest, an age in its prime, horns curved like a crescent moon, a dark coat, never a pale one. Each rule is simple and has its own name among the breeders. Together they decide which animals go to the festival.',
      'Each rule is a specification. "Broad chest" and "crescent horns" are leaf specifications; "a strong buffalo, with good horns, and not pale" is a composite built with and, or and not. Breeders apply the same rules when they walk through a herd, checking one animal at a time, and when they ask the village record keeper for all buffaloes that match: in memory and as a query.',
    ],
    [
      'Trước hội chọi trâu Đồ Sơn, người nuôi chọn trâu chọi theo những lệ truyền qua nhiều đời: ngực rộng, tuổi đang sung sức, sừng cong như vành trăng khuyết, lông sẫm màu, không bao giờ là trâu bạc. Mỗi lệ đều đơn giản và có tên gọi riêng trong giới nuôi trâu. Gộp lại, chúng quyết định con nào được đi hội.',
      'Mỗi lệ là một specification. "Ngực rộng" và "sừng trăng khuyết" là specification lá; "trâu khỏe, sừng tốt, và không phải trâu bạc" là một specification ghép được dựng bằng và, hoặc, không. Người nuôi áp dụng đúng những lệ ấy khi đi xem cả đàn, xét từng con một, và khi nhờ người giữ sổ của làng tìm mọi con trâu phù hợp: vừa trong bộ nhớ vừa thành câu truy vấn.',
    ],
  ),

  how_it_works: prose(
    [
      'An abstract Specification declares isSatisfiedBy and, in the query-capable variant, toSql. Leaf specifications such as ChestAtLeast hold their parameters and implement both methods. Three composite classes, AndSpecification, OrSpecification and NotSpecification, wrap other specifications and combine their answers, so the whole rule is a small tree.',
      'The base class offers andAlso, orElse and negated so rules read almost like sentences: strong.andAlso(goodHorns).andAlso(pale.negated()). Every node in the tree knows how to render itself as part of a WHERE clause, and composites just join their children\'s fragments.',
      'In practice, the query form is often an ORM expression or a filter object rather than raw SQL, and real code passes parameters rather than inserting values into strings. Repositories accept a specification, findAll(spec), instead of growing one finder method per combination of conditions.',
    ],
    [
      'Một lớp trừu tượng Specification khai báo isSatisfiedBy và, ở biến thể có khả năng truy vấn, toSql. Các specification lá như ChestAtLeast giữ tham số của mình và hiện thực cả hai phương thức. Ba lớp ghép, AndSpecification, OrSpecification và NotSpecification, bọc lấy các specification khác và kết hợp câu trả lời của chúng, nên toàn bộ quy tắc là một cây nhỏ.',
      'Lớp cơ sở cung cấp andAlso, orElse và negated để quy tắc đọc lên gần như những câu nói: strong.andAlso(goodHorns).andAlso(pale.negated()). Mỗi nút trong cây biết tự biểu diễn mình thành một phần của mệnh đề WHERE, còn các nút ghép chỉ việc nối các mảnh của nút con lại.',
      'Trong thực tế, dạng truy vấn thường là một biểu thức ORM hay một đối tượng bộ lọc thay vì SQL thô, và mã thật truyền tham số thay vì chèn giá trị vào chuỗi. Repository nhận một specification, findAll(spec), thay vì mọc thêm một hàm tìm kiếm cho mỗi tổ hợp điều kiện.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
        { id: 'spec', label: 'Specification', kind: 'abstract', x: 2, y: 0, methods: ['+ isSatisfiedBy(buffalo): bool', '+ toSql(): string', '+ andAlso(other)', '+ orElse(other)', '+ negated()'], role: 'Specification' },
        { id: 'buffalo', label: 'Buffalo', kind: 'class', x: 0, y: 2, methods: ['+ chest: int', '+ horns: string'], role: 'Candidate' },
        { id: 'leaf', label: 'ChestAtLeast', kind: 'class', x: 1, y: 2, role: 'Leaf rule' },
        { id: 'and', label: 'AndSpecification', kind: 'class', x: 2, y: 2, role: 'Composite' },
        { id: 'or', label: 'OrSpecification', kind: 'class', x: 3, y: 2, role: 'Composite' },
        { id: 'not', label: 'NotSpecification', kind: 'class', x: 4, y: 2, role: 'Composite' },
      ],
      edges: [
        { from: 'client', to: 'spec', kind: 'associates' },
        { from: 'spec', to: 'buffalo', kind: 'depends', label: 'checks' },
        { from: 'leaf', to: 'spec', kind: 'inherits' },
        { from: 'and', to: 'spec', kind: 'inherits' },
        { from: 'or', to: 'spec', kind: 'inherits' },
        { from: 'not', to: 'spec', kind: 'inherits' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The shape is the Composite pattern applied to rules: leaves and combinators share one abstract parent, so the client never cares whether it holds a single rule or a tree of twenty. Only the leaves know about the fields of a Buffalo; the composites know only other specifications. Adding a new rule, such as HornsAre, is one more leaf beside ChestAtLeast.',
    ],
    [
      'Hình dạng này chính là mẫu Composite áp dụng cho quy tắc: lá và các bộ kết hợp có chung một lớp cha trừu tượng, nên client chẳng bận tâm mình đang giữ một quy tắc đơn hay cả một cây hai mươi quy tắc. Chỉ các lá biết về các trường của con trâu (Buffalo); các nút ghép chỉ biết tới những specification khác. Thêm một quy tắc mới, như HornsAre, chỉ là thêm một lá nữa cạnh ChestAtLeast.',
    ],
  ),

  when_to_use: prose(
    [
      'Use specifications when:',
      [
        'business rules are combined in many ways, and the combinations change more often than the rules;',
        'the same rule must be checked on one object and used to search for many;',
        'repositories are growing a finder method for every combination of filters.',
      ],
      'For one or two fixed conditions, a well-named function is simpler.',
    ],
    [
      'Hãy dùng specification khi:',
      [
        'quy tắc nghiệp vụ được kết hợp theo nhiều cách, và các tổ hợp thay đổi thường xuyên hơn bản thân quy tắc;',
        'cùng một quy tắc phải được kiểm tra trên một đối tượng và được dùng để tìm kiếm nhiều đối tượng;',
        'repository cứ mọc thêm một hàm tìm kiếm cho mỗi tổ hợp bộ lọc.',
      ],
      'Với một hai điều kiện cố định, một hàm được đặt tên rõ ràng là đơn giản hơn.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Two definitions drifting apart: if isSatisfiedBy and the query form are written separately, they will disagree one day. Test them against the same data.',
        'SQL injection: building WHERE clauses by pasting values into strings is dangerous in real code. Emit parameters or ORM expressions.',
        'A framework where a function would do: wrapping every boolean in a class makes simple code harder to read.',
        'Rules that cannot be queried: a leaf that calls an outside service works in memory but has no query form; mark such specifications clearly.',
      ],
    ],
    [
      [
        'Hai định nghĩa trôi xa nhau: nếu isSatisfiedBy và dạng truy vấn được viết riêng, sẽ có ngày chúng mâu thuẫn. Hãy kiểm thử cả hai trên cùng một bộ dữ liệu.',
        'Tiêm SQL (SQL injection): dựng mệnh đề WHERE bằng cách dán giá trị vào chuỗi là nguy hiểm trong mã thật. Hãy phát ra tham số hoặc biểu thức ORM.',
        'Một framework ở chỗ chỉ cần một hàm: bọc mọi biểu thức đúng sai trong một lớp khiến mã đơn giản trở nên khó đọc hơn.',
        'Quy tắc không truy vấn được: một lá gọi tới dịch vụ bên ngoài chạy được trong bộ nhớ nhưng không có dạng truy vấn; hãy đánh dấu rõ những specification như vậy.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Ways to express a selection rule', 'Các cách biểu diễn một quy tắc lựa chọn'],
      [['Approach', 'Cách làm'], ['Reuse', 'Tái sử dụng'], ['Runs as a query', 'Chạy được như truy vấn']],
      [
        [['Inline if conditions', 'Điều kiện if viết tại chỗ'], ['Copied by hand', 'Chép tay'], ['No', 'Không']],
        [['One finder per filter', 'Mỗi bộ lọc một hàm tìm kiếm'], ['Low, many methods', 'Thấp, nhiều phương thức'], ['Yes', 'Có']],
        [['Specifications', 'Specification'], ['Combine freely', 'Kết hợp tự do'], ['Yes, if they render a query', 'Có, nếu chúng tự dựng truy vấn']],
      ],
    ),
  ],

  related: ['repository', 'ubiquitous-language', 'entity-value-object', 'cqrs'],
  cross: [
    { track: 'design-patterns', slug: 'composite' },
    { track: 'design-patterns', slug: 'interpreter' },
    { track: 'design-principles', slug: 'open-closed' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
