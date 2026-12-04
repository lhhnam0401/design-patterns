import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/composition-over-inheritance.py?raw'
import typescript from './code/composition-over-inheritance.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      '"Favour object composition over class inheritance" is the second piece of advice in the Gang of Four book. Inheritance builds behaviour by extending a class; composition builds it by giving an object other objects to work with. Both reuse code, but they fix decisions at different times.',
      'Inheritance decides when the class is written. A subclass is tied to its parent for life, sees its internals, and cannot change parents at run time. When behaviour varies along several independent axes, inheritance needs one subclass per combination, and the hierarchy grows faster than the features. Composition decides when the object is built, or even later: each axis becomes a small object behind an interface, and any mix can be assembled or changed on the fly.',
    ],
    [
      '"Ưu tiên kết hợp đối tượng hơn kế thừa lớp" là lời khuyên thứ hai trong cuốn sách của nhóm Gang of Four. Kế thừa tạo hành vi bằng cách mở rộng một lớp; kết hợp tạo hành vi bằng cách đưa cho một đối tượng những đối tượng khác để làm việc cùng. Cả hai đều dùng lại mã, nhưng chúng chốt quyết định ở những thời điểm khác nhau.',
      'Kế thừa quyết định lúc lớp được viết. Một lớp con bị trói vào lớp cha suốt đời, nhìn thấy phần bên trong của nó, và không đổi được lớp cha lúc chạy. Khi hành vi biến đổi theo nhiều trục độc lập, kế thừa cần một lớp con cho mỗi tổ hợp, và cây kế thừa lớn nhanh hơn số tính năng. Kết hợp quyết định lúc đối tượng được dựng, hoặc muộn hơn nữa: mỗi trục trở thành một đối tượng nhỏ sau một interface, và tổ hợp nào cũng lắp được hay đổi được ngay khi đang chạy.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the old craft villages, a trade passed from father to son: the son of a carpenter became a carpenter, and the son of a lacquer carpenter a lacquer carpenter. What you could do was settled at birth. A craftsman today assembles his own kit instead: joinery from one master, lacquer from a workshop in Hạ Thái, mother-of-pearl inlay from Chuôn Ngọ, each learned when it is needed.',
      'In the code, the old hierarchy is the inherited trade: InlayLacquerCarpenter extends LacquerCarpenter extends OldCarpenter. The new Craftsman holds a list of Skill objects (Joinery, Lacquer, PearlInlay), and an apprentice can learn lacquer the year after he learns inlay.',
    ],
    [
      'Ở các làng nghề xưa, nghề được cha truyền con nối: con thợ mộc thành thợ mộc, con thợ mộc sơn thành thợ mộc sơn. Ta làm được gì đã được định từ lúc sinh ra. Người thợ ngày nay thì tự ghép bộ đồ nghề của mình: nghề mộc học từ một ông thầy, sơn mài học ở một xưởng Hạ Thái, khảm trai học ở Chuôn Ngọ, mỗi nghề học khi cần đến.',
      'Trong mã, cây kế thừa cũ là cái nghề truyền đời: InlayLacquerCarpenter mở rộng LacquerCarpenter, LacquerCarpenter mở rộng OldCarpenter. Craftsman mới giữ một danh sách các đối tượng Skill (Joinery, Lacquer, PearlInlay), và một người học việc có thể học sơn mài một năm sau khi học khảm trai.',
    ],
  ),

  violation: prose(
    [
      'Each class in the before code adds one finishing step by calling super and extending the result. The chain works for the one combination it was written for, and nothing else:',
      [
        'inlay without lacquer needs a new subclass, and so does every other mix;',
        'the order of steps is frozen into the hierarchy;',
        'a carpenter cannot learn a new skill, because an object cannot change its class;',
        'each subclass depends on how its parent builds the string, so a change at the top ripples down.',
      ],
    ],
    [
      'Mỗi lớp trong mã phiên bản trước thêm một bước hoàn thiện bằng cách gọi super rồi nối thêm vào kết quả. Chuỗi kế thừa chạy được cho đúng tổ hợp nó được viết ra, và không gì khác:',
      [
        'khảm mà không sơn cần một lớp con mới, và mọi tổ hợp khác cũng vậy;',
        'thứ tự các bước bị đóng băng vào cây kế thừa;',
        'người thợ không học thêm được kỹ năng mới, vì một đối tượng không đổi được lớp của nó;',
        'mỗi lớp con phụ thuộc vào cách lớp cha dựng chuỗi, nên một thay đổi ở trên cùng lan xuống tận dưới.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored design turns each skill into a small class behind the Skill interface, with a single apply method that takes the work so far and returns it improved. Craftsman holds a list of skills; make passes the item through each skill in turn, and learn adds a skill to the list.',
      'In the diagram, Craftsman has a diamond to Skill: it is built from skills rather than descended from one. Three skill classes give every combination and order without a single new class. The run builds a master with all three, an apprentice with two, and then teaches the apprentice lacquer at run time.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc biến mỗi kỹ năng thành một lớp nhỏ sau interface Skill, với một phương thức apply duy nhất nhận phần việc đã làm và trả về nó sau khi được thêm công. Craftsman giữ một danh sách kỹ năng; make cho món đồ đi qua từng kỹ năng lần lượt, còn learn thêm một kỹ năng vào danh sách.',
      'Trong sơ đồ, Craftsman có một hình thoi nối tới Skill: nó được ghép từ các kỹ năng chứ không sinh ra từ một kỹ năng. Ba lớp kỹ năng cho ra mọi tổ hợp và mọi thứ tự mà không cần thêm lớp nào. Lần chạy dựng một ông thợ cả có đủ ba kỹ năng, một người học việc có hai, rồi dạy người học việc sơn mài ngay khi đang chạy.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'craftsman', label: 'Craftsman', kind: 'class', x: 1, y: 0, methods: ['- skills: Skill[]', '+ learn(skill): Craftsman', '+ make(item): string'], role: 'Composed object' },
      { id: 'skill', label: 'Skill', kind: 'interface', x: 3, y: 0, methods: ['+ apply(work): string'], role: 'Part' },
      { id: 'joinery', label: 'Joinery', kind: 'class', x: 2, y: 2, role: 'Skill' },
      { id: 'lacquer', label: 'Lacquer', kind: 'class', x: 3, y: 2, role: 'Skill' },
      { id: 'inlay', label: 'PearlInlay', kind: 'class', x: 4, y: 2, role: 'Skill' },
    ],
    edges: [
      { from: 'client', to: 'craftsman', kind: 'associates', label: 'hires' },
      { from: 'craftsman', to: 'skill', kind: 'aggregates', label: '*' },
      { from: 'joinery', to: 'skill', kind: 'implements' },
      { from: 'lacquer', to: 'skill', kind: 'implements' },
      { from: 'inlay', to: 'skill', kind: 'implements' },
    ],
  },

  in_patterns: prose(
    [
      'Many patterns are composition put to work. Strategy and State give an object a replaceable part instead of a subclass per behaviour. Decorator stacks wrappers at run time where inheritance would need a class per stack. Composite builds trees from parts that share an interface. Bridge splits one hierarchy into two composed ones, so the number of classes grows by addition instead of multiplication.',
    ],
    [
      'Nhiều mẫu chính là kết hợp được đem ra dùng. Strategy và State cho một đối tượng một bộ phận thay được thay vì mỗi hành vi một lớp con. Decorator chồng các lớp bọc lúc chạy, ở chỗ kế thừa cần mỗi cách chồng một lớp. Composite dựng cây từ những bộ phận có chung một interface. Bridge tách một cây kế thừa thành hai cây được kết hợp với nhau, để số lớp tăng theo phép cộng thay vì phép nhân.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Banning inheritance: a true "is a" relationship with a stable base, such as a framework\'s base class, is still a good use of it.',
        'Forwarding by hand: composition can mean many one-line methods that just pass calls along. Keep the composed interface small.',
        'Losing the overview: behaviour assembled at run time is harder to read from the source. Name the common assemblies in one place.',
        'Parts that know too much: a skill that reaches back into the craftsman has rebuilt the coupling inheritance had.',
      ],
    ],
    [
      [
        'Cấm hẳn kế thừa: một quan hệ "là một" thực sự với lớp cha ổn định, như lớp cơ sở của một framework, vẫn là cách dùng kế thừa tốt.',
        'Chuyển tiếp bằng tay: kết hợp có thể kéo theo nhiều phương thức một dòng chỉ để chuyển lời gọi đi. Hãy giữ interface được kết hợp thật nhỏ.',
        'Mất cái nhìn tổng thể: hành vi được lắp lúc chạy khó đọc ra từ mã nguồn hơn. Hãy đặt tên cho những cách lắp thường dùng ở một chỗ.',
        'Bộ phận biết quá nhiều: một kỹ năng thò tay ngược vào người thợ là đã dựng lại sự ràng buộc mà kế thừa từng có.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Inheritance or composition', 'Kế thừa hay kết hợp'],
      [['Aspect', 'Khía cạnh'], ['Class inheritance', 'Kế thừa lớp'], ['Object composition', 'Kết hợp đối tượng']],
      [
        [['When behaviour is fixed', 'Khi hành vi được chốt'], ['When the class is written', 'Khi viết lớp'], ['When the object is built, or later', 'Khi dựng đối tượng, hoặc muộn hơn']],
        [['Combinations of features', 'Tổ hợp tính năng'], ['One class each', 'Mỗi tổ hợp một lớp'], ['Assembled freely', 'Lắp tự do']],
        [['Coupling to the parent', 'Ràng buộc với lớp cha'], ['Sees its internals', 'Nhìn thấy phần bên trong'], ['Only its interface', 'Chỉ qua interface']],
        [['Reading the code', 'Đọc mã'], ['Behaviour visible in the class', 'Hành vi thấy ngay trong lớp'], ['Must see how it was assembled', 'Phải xem nó được lắp thế nào']],
      ],
    ),
  ],

  related: ['open-closed', 'liskov-substitution', 'program-to-interface', 'dependency-injection'],
  cross: [
    { track: 'design-patterns', slug: 'decorator' },
    { track: 'design-patterns', slug: 'bridge' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
