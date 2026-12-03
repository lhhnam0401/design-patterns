import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/dependency-inversion.py?raw'
import typescript from './code/dependency-inversion.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'The Dependency Inversion Principle has two halves. High-level modules should not depend on low-level modules; both should depend on abstractions. And abstractions should not depend on details; details should depend on abstractions. "High-level" means the code that holds the policy, the reason the program exists. "Low-level" means the mechanisms that carry it out: a database, a printer, a particular supplier.',
      'In a naive design, dependencies follow the call: the policy calls the mechanism, so it imports it, and every change to the mechanism ripples up into the policy. Inversion turns the source-code arrow around while leaving the call where it is. The policy declares the interface it needs, in its own terms and in its own package, and the mechanism implements it. Now the detail depends on the policy, and the policy can be reused, tested and read without the detail.',
    ],
    [
      'Nguyên lý đảo ngược phụ thuộc có hai vế. Module cấp cao không nên phụ thuộc vào module cấp thấp; cả hai nên phụ thuộc vào lớp trừu tượng. Và lớp trừu tượng không nên phụ thuộc vào chi tiết; chi tiết nên phụ thuộc vào lớp trừu tượng. "Cấp cao" là phần mã giữ chính sách, tức lý do chương trình tồn tại. "Cấp thấp" là các cơ chế thực hiện nó: một cơ sở dữ liệu, một máy in, một nhà cung cấp cụ thể.',
      'Trong một thiết kế ngây thơ, phụ thuộc đi theo lời gọi: chính sách gọi cơ chế, nên nó import cơ chế, và mọi thay đổi ở cơ chế đều lan ngược lên chính sách. Đảo ngược là xoay mũi tên trong mã nguồn lại trong khi lời gọi vẫn ở nguyên chỗ cũ. Chính sách khai báo interface mình cần, bằng ngôn ngữ của mình và trong gói của mình, còn cơ chế cài đặt nó. Lúc này chi tiết phụ thuộc vào chính sách, và chính sách có thể được dùng lại, kiểm thử và đọc hiểu mà không cần chi tiết.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Before Tết, every household in the village packs bánh chưng, and every one packs it into the same square wooden mould. The mould comes from the feast, not from any one kitchen: it fixes the size and shape the ancestors\' altar expects. Grandma\'s kitchen, the neighbour\'s kitchen and the bakery in the market all pack to that mould, each with its own hands.',
      'If instead the feast were planned around one grandmother\'s personal way of wrapping, the whole Tết would depend on her being well that week. In the code, TetFeast is the feast, CakeMaker is the mould it owns, and FamilyKitchen and VillageBakery are the kitchens that fit themselves to it.',
    ],
    [
      'Trước Tết, nhà nào trong làng cũng gói bánh chưng, và nhà nào cũng gói theo cùng một chiếc khuôn gỗ vuông. Chiếc khuôn đến từ cái Tết, không đến từ bếp của riêng nhà nào: nó định kích thước và hình dáng mà mâm cỗ cúng tổ tiên cần. Bếp của bà, bếp nhà hàng xóm và lò bánh ngoài chợ đều gói theo khuôn ấy, mỗi nơi bằng đôi tay của mình.',
      'Nếu ngược lại, cả cái Tết được lên kế hoạch quanh cách gói riêng của một bà cụ, thì cả cái Tết phụ thuộc vào việc tuần đó bà có khỏe hay không. Trong mã, TetFeast là cái Tết, CakeMaker là chiếc khuôn nó sở hữu, còn FamilyKitchen và VillageBakery là những gian bếp tự khớp mình vào khuôn.',
    ],
  ),

  violation: prose(
    [
      'OldTetFeast creates a HouseholdKitchen itself and calls its wrapHerWay method. The policy now knows the detail by name:',
      [
        'changing supplier means editing the feast, the module that should change least;',
        'testing the feast means running the real kitchen, with no way to put a stand-in there;',
        'the method name wrapHerWay belongs to the kitchen\'s vocabulary, so the detail\'s language has leaked into the policy.',
      ],
      'The arrow in the source code points from the important part to the replaceable part, which is the wrong way round.',
    ],
    [
      'OldTetFeast tự tạo một HouseholdKitchen và gọi phương thức wrapHerWay của nó. Chính sách giờ biết tên chi tiết:',
      [
        'đổi nhà cung cấp nghĩa là phải sửa cái Tết, module lẽ ra ít thay đổi nhất;',
        'kiểm thử cái Tết nghĩa là phải chạy gian bếp thật, không có cách nào đặt một người thay thế vào đó;',
        'tên phương thức wrapHerWay thuộc về vốn từ của gian bếp, nên ngôn ngữ của chi tiết đã rò rỉ vào chính sách.',
      ],
      'Mũi tên trong mã nguồn trỏ từ phần quan trọng sang phần thay được, tức là ngược chiều.',
    ],
  ),

  applying: prose(
    [
      'The refactored design puts the interface CakeMaker next to TetFeast and names its method packCake, in the feast\'s own words. TetFeast receives a CakeMaker and calls prepare on its list of fillings. FamilyKitchen and VillageBakery implement CakeMaker.',
      'In the diagram, follow the arrows: TetFeast points to CakeMaker, and both kitchens also point to CakeMaker. Nothing points from the policy to a kitchen. If you draw a box around TetFeast and CakeMaker as one package, every arrow crosses the boundary inwards. That is the inversion: the run swaps one kitchen for another, and the feast code does not change.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc đặt interface CakeMaker ngay cạnh TetFeast và đặt tên phương thức của nó là packCake, bằng ngôn ngữ của chính cái Tết. TetFeast nhận một CakeMaker và gọi prepare trên danh sách nhân bánh. FamilyKitchen và VillageBakery cài đặt CakeMaker.',
      'Trong sơ đồ, hãy lần theo các mũi tên: TetFeast trỏ tới CakeMaker, và cả hai gian bếp cũng trỏ tới CakeMaker. Không có mũi tên nào đi từ chính sách sang một gian bếp. Nếu vẽ một khung bao TetFeast và CakeMaker thành một gói, mọi mũi tên đều đi vào trong qua đường biên. Đó chính là sự đảo ngược: lần chạy đổi gian bếp này lấy gian bếp khác, còn mã của cái Tết không thay đổi.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'feast', label: 'TetFeast', kind: 'class', x: 1, y: 0, methods: ['- maker: CakeMaker', '+ prepare(fillings): string[]'], role: 'Policy' },
      { id: 'maker', label: 'CakeMaker', kind: 'interface', x: 3, y: 0, methods: ['+ packCake(filling): string'], role: 'Owned by the policy' },
      { id: 'family', label: 'FamilyKitchen', kind: 'class', x: 2, y: 2, role: 'Detail' },
      { id: 'bakery', label: 'VillageBakery', kind: 'class', x: 4, y: 2, role: 'Detail' },
    ],
    edges: [
      { from: 'client', to: 'feast', kind: 'associates', label: 'plugs in a maker' },
      { from: 'feast', to: 'maker', kind: 'associates' },
      { from: 'family', to: 'maker', kind: 'implements' },
      { from: 'bakery', to: 'maker', kind: 'implements' },
    ],
  },

  in_patterns: prose(
    [
      'Factory Method and Abstract Factory let high-level code ask for products through an interface, so the concrete classes are named only in one place. Bridge splits an abstraction from its implementation and lets both vary, with the abstraction holding a reference to an implementor interface. Observer inverts the dependency between a subject and its listeners: the subject defines the listener interface, and listeners implement it.',
    ],
    [
      'Factory Method và Abstract Factory cho mã cấp cao xin sản phẩm qua một interface, để tên các lớp cụ thể chỉ xuất hiện ở một chỗ. Bridge tách một lớp trừu tượng khỏi phần cài đặt và cho cả hai cùng biến đổi, với lớp trừu tượng giữ tham chiếu tới một interface cài đặt. Observer đảo ngược phụ thuộc giữa chủ thể và những bên lắng nghe: chủ thể định nghĩa interface lắng nghe, còn bên lắng nghe cài đặt nó.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Letting the detail own the interface: an interface shaped like the database driver, kept in the driver\'s package, keeps the arrow pointing the old way.',
        'Confusing it with dependency injection: injection is how an object receives its collaborators; inversion is about which side owns the abstraction. You can inject a concrete class and invert nothing.',
        'Inverting everything: a string formatter or a list does not need an interface. Invert at the boundaries where details really change.',
        'Leaky abstractions: an interface that exposes SQL or file paths has inverted the arrow but not the knowledge.',
      ],
    ],
    [
      [
        'Để chi tiết sở hữu interface: một interface có hình dạng của trình điều khiển cơ sở dữ liệu, nằm trong gói của trình điều khiển, vẫn giữ mũi tên theo chiều cũ.',
        'Nhầm với tiêm phụ thuộc: tiêm là cách một đối tượng nhận cộng sự; đảo ngược là chuyện phía nào sở hữu lớp trừu tượng. Ta có thể tiêm một lớp cụ thể mà chẳng đảo ngược được gì.',
        'Đảo ngược mọi thứ: một hàm định dạng chuỗi hay một danh sách không cần interface. Hãy đảo ngược ở những đường biên mà chi tiết thực sự thay đổi.',
        'Lớp trừu tượng rò rỉ: một interface để lộ câu SQL hay đường dẫn tệp đã xoay được mũi tên nhưng chưa xoay được kiến thức.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Direct dependency or inverted dependency', 'Phụ thuộc trực tiếp hay phụ thuộc đảo ngược'],
      [['Aspect', 'Khía cạnh'], ['Policy imports the detail', 'Chính sách import chi tiết'], ['Detail implements the policy\'s interface', 'Chi tiết cài đặt interface của chính sách']],
      [
        [['Swapping the detail', 'Thay chi tiết'], ['Edit the policy', 'Sửa chính sách'], ['Write a new implementation', 'Viết một cài đặt mới']],
        [['Testing the policy', 'Kiểm thử chính sách'], ['Needs the real detail', 'Cần chi tiết thật'], ['A simple stand-in will do', 'Một bản thay thế đơn giản là đủ']],
        [['Reading the code', 'Đọc mã'], ['Follow the call directly', 'Lần theo lời gọi trực tiếp'], ['One more hop through the interface', 'Thêm một bước qua interface']],
        [['Wiring', 'Nối ghép'], ['None needed', 'Không cần'], ['Someone must choose the detail', 'Phải có nơi chọn chi tiết']],
      ],
    ),
  ],

  related: ['dependency-injection', 'program-to-interface', 'open-closed', 'interface-segregation', 'coupling-cohesion'],
  cross: [
    { track: 'software-architecture', slug: 'hexagonal' },
    { track: 'software-architecture', slug: 'clean-onion' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
