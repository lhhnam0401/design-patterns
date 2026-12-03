import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/interface-segregation.py?raw'
import typescript from './code/interface-segregation.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'The Interface Segregation Principle says that no client should be forced to depend on methods it does not use. A wide interface that serves many kinds of caller couples all of them together: a change made for one caller forces the others to recompile, retest or at least re-read, and every class that implements it must provide methods that make no sense for it.',
      'The remedy is to shape interfaces around roles rather than around the class that happens to implement them. One object may still play several roles, by implementing several small interfaces, but each caller sees only the role it needs. Interfaces belong to the clients that use them, not to the classes that provide them.',
    ],
    [
      'Nguyên lý phân tách interface nói rằng không client nào nên bị buộc phải phụ thuộc vào những phương thức nó không dùng. Một interface rộng phục vụ nhiều kiểu nơi gọi sẽ trói tất cả chúng lại với nhau: một thay đổi vì nơi gọi này buộc những nơi gọi khác phải biên dịch lại, kiểm thử lại hay ít nhất là đọc lại, và mọi lớp cài đặt nó đều phải cung cấp những phương thức vô nghĩa với mình.',
      'Cách chữa là định hình interface theo vai trò, chứ không theo lớp tình cờ cài đặt chúng. Một đối tượng vẫn có thể đóng nhiều vai, bằng cách cài đặt nhiều interface nhỏ, nhưng mỗi nơi gọi chỉ thấy vai mình cần. Interface thuộc về client dùng nó, không thuộc về lớp cung cấp nó.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Anyone who has filled in paperwork at a commune office knows the one long form that asks for everything: birth details, land plots, military service, marriage. To register a newborn you leave half of it blank and still wonder whether a blank will be rejected. A good office hands the midwife a short birth slip and the surveyor a land form.',
      'In the code below, the hamlet post is a small office that can only note births. Under one wide interface it must pretend to handle land and refuse at run time. With one small interface per role, the hamlet post signs up only for births, the commune office for both, and the midwife and the surveyor each hold only the form they need.',
    ],
    [
      'Ai từng làm giấy tờ ở ủy ban xã đều biết tờ khai dài hỏi đủ mọi thứ: khai sinh, thửa đất, nghĩa vụ quân sự, hôn nhân. Để đăng ký cho một em bé mới sinh, ta bỏ trống nửa tờ mà vẫn lo không biết chỗ trống có bị trả lại không. Một cơ quan làm tốt sẽ đưa cho bà đỡ một tờ khai sinh ngắn và đưa cho người đo đạc một tờ khai đất.',
      'Trong đoạn mã bên dưới, trạm thôn là một văn phòng nhỏ chỉ ghi được khai sinh. Dưới một interface rộng, nó phải giả vờ xử lý cả việc đất đai rồi từ chối lúc chạy. Với mỗi vai trò một interface nhỏ, trạm thôn chỉ nhận việc khai sinh, ủy ban xã nhận cả hai, còn bà đỡ và người đo đạc mỗi người chỉ cầm tờ khai mình cần.',
    ],
  ),

  violation: prose(
    [
      'AllPurposeOffice declares both registerBirth and transferLand. OldHamletPost must implement both, so its transferLand throws. The damage spreads in three directions:',
      [
        'the hamlet post carries a method it cannot honour, and callers only learn that by calling it;',
        'a midwife who only reports births still depends on the land method, so a new land rule touches her code;',
        'adding a third service, such as marriages, widens the interface again and every office must answer it.',
      ],
      'A wide interface often hides a Liskov problem too: the implementer that throws is not truly substitutable.',
    ],
    [
      'AllPurposeOffice khai báo cả registerBirth lẫn transferLand. OldHamletPost buộc phải cài đặt cả hai, nên transferLand của nó ném lỗi. Thiệt hại lan theo ba hướng:',
      [
        'trạm thôn mang một phương thức nó không thể thực hiện, và nơi gọi chỉ biết điều đó khi gọi thử;',
        'bà đỡ chỉ báo khai sinh vẫn phụ thuộc vào phương thức đất đai, nên một quy định đất mới cũng chạm tới mã của bà;',
        'thêm dịch vụ thứ ba, như đăng ký kết hôn, lại làm interface rộng thêm và văn phòng nào cũng phải trả lời nó.',
      ],
      'Một interface rộng thường giấu luôn một vấn đề Liskov: lớp cài đặt ném lỗi kia thực ra không thay thế được.',
    ],
  ),

  applying: prose(
    [
      'The refactored design splits the interface by role. BirthRegistry has registerBirth; LandRegistry has transferLand. HamletPost implements only the first; CommuneOffice implements both. Midwife takes a BirthRegistry in reportBirth, and Surveyor takes a LandRegistry in recordSale.',
      'Read the diagram from the clients down. Midwife and Surveyor each point at one small interface, and neither knows the other exists. The commune office sits under both, playing two roles through two narrow doors. The run shows the midwife using the hamlet post and the commune office interchangeably, and nobody ever reaches a method that throws.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc tách interface theo vai trò. BirthRegistry có registerBirth; LandRegistry có transferLand. HamletPost chỉ cài đặt cái thứ nhất; CommuneOffice cài đặt cả hai. Midwife nhận một BirthRegistry trong reportBirth, còn Surveyor nhận một LandRegistry trong recordSale.',
      'Hãy đọc sơ đồ từ phía client xuống. Midwife và Surveyor mỗi bên trỏ tới một interface nhỏ, và không bên nào biết bên kia tồn tại. Ủy ban xã đứng dưới cả hai, đóng hai vai qua hai cánh cửa hẹp. Lần chạy cho thấy bà đỡ dùng trạm thôn và ủy ban xã thay cho nhau được, và không ai chạm tới một phương thức ném lỗi nào.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'midwife', label: 'Midwife', kind: 'class', x: 0, y: 0, methods: ['+ reportBirth(registry, baby): string'], role: 'Client' },
      { id: 'surveyor', label: 'Surveyor', kind: 'class', x: 3, y: 0, methods: ['+ recordSale(registry, plot, buyer): string'], role: 'Client' },
      { id: 'birth', label: 'BirthRegistry', kind: 'interface', x: 0, y: 1, methods: ['+ registerBirth(baby): string'], role: 'Role' },
      { id: 'land', label: 'LandRegistry', kind: 'interface', x: 3, y: 1, methods: ['+ transferLand(plot, buyer): string'], role: 'Role' },
      { id: 'hamlet', label: 'HamletPost', kind: 'class', x: 0, y: 2, role: 'Plays one role' },
      { id: 'commune', label: 'CommuneOffice', kind: 'class', x: 2, y: 2, role: 'Plays two roles' },
    ],
    edges: [
      { from: 'midwife', to: 'birth', kind: 'depends' },
      { from: 'surveyor', to: 'land', kind: 'depends' },
      { from: 'hamlet', to: 'birth', kind: 'implements' },
      { from: 'commune', to: 'birth', kind: 'implements' },
      { from: 'commune', to: 'land', kind: 'implements' },
    ],
  },

  in_patterns: prose(
    [
      'Adapter is often the tool for segregating after the fact: it wraps a wide class and exposes only the narrow interface one client expects. Observer keeps the subscriber interface to a single update method, so any object can listen without carrying the subject\'s other duties. Facade offers a small, client-shaped entry point in front of a large subsystem, which is the same idea applied to a whole group of classes.',
    ],
    [
      'Adapter thường là công cụ để phân tách khi đã lỡ: nó bọc một lớp rộng và chỉ mở ra interface hẹp mà một client mong đợi. Observer giữ interface của bên đăng ký chỉ gồm một phương thức update, để bất kỳ đối tượng nào cũng lắng nghe được mà không phải gánh các nhiệm vụ khác của chủ thể. Facade đưa ra một lối vào nhỏ, vừa với client, phía trước một hệ thống con lớn, tức là cùng ý tưởng áp cho cả một nhóm lớp.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'One method per interface everywhere: interfaces so thin that every class implements a dozen of them are as hard to follow as one wide interface.',
        'Splitting by implementer: the cut should follow what callers need, not how the current class happens to be organised.',
        'Forgetting the cost to implementers: every new role interface is another name to learn. Split when a real client is hurt by the width.',
        'Leaving the wide interface in place: if the old interface still exists beside the new ones, callers keep depending on it.',
      ],
    ],
    [
      [
        'Mỗi interface một phương thức ở mọi nơi: interface mỏng đến mức lớp nào cũng cài đặt cả chục cái thì khó theo dõi chẳng kém một interface rộng.',
        'Tách theo lớp cài đặt: đường cắt nên đi theo những gì nơi gọi cần, không theo cách lớp hiện tại tình cờ được tổ chức.',
        'Quên chi phí cho bên cài đặt: mỗi interface vai trò mới là thêm một cái tên phải học. Hãy tách khi có một client thật bị độ rộng làm hại.',
        'Để nguyên interface rộng: nếu interface cũ vẫn tồn tại bên cạnh các interface mới, nơi gọi sẽ tiếp tục phụ thuộc vào nó.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['One wide interface or several role interfaces', 'Một interface rộng hay nhiều interface theo vai trò'],
      [['Aspect', 'Khía cạnh'], ['One wide interface', 'Một interface rộng'], ['Role interfaces', 'Interface theo vai trò']],
      [
        [['Names to learn', 'Số tên phải học'], ['One', 'Một'], ['One per role', 'Mỗi vai trò một tên']],
        [['A change for one client', 'Thay đổi cho một client'], ['Reaches every client', 'Chạm tới mọi client'], ['Reaches only that role', 'Chỉ chạm tới vai trò đó']],
        [['Small implementers', 'Lớp cài đặt nhỏ'], ['Must stub or throw', 'Phải để trống hoặc ném lỗi'], ['Implement only what they do', 'Chỉ cài đặt việc mình làm']],
        [['Test doubles', 'Đối tượng giả khi kiểm thử'], ['Fake every method', 'Giả mọi phương thức'], ['Fake one small role', 'Chỉ giả một vai trò nhỏ']],
      ],
    ),
  ],

  related: ['single-responsibility', 'liskov-substitution', 'dependency-inversion', 'program-to-interface', 'coupling-cohesion'],
  cross: [
    { track: 'design-patterns', slug: 'adapter' },
    { track: 'software-architecture', slug: 'hexagonal' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
