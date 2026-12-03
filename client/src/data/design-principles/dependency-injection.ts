import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/dependency-injection.py?raw'
import typescript from './code/dependency-injection.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'Dependency Injection means giving an object the collaborators it needs from outside, usually through its constructor, instead of letting it create them or look them up itself. It is one form of Inversion of Control: the object gives up control over which collaborators it gets, and some other part of the program takes that decision.',
      'The other part is called the composition root: one place, near the program\'s entry point, where concrete classes are chosen and connected. Everything else just declares what it needs. The result is that classes can be tested with stand-ins, reconfigured without editing, and read without hunting for hidden "new" calls. A DI container automates the wiring, but the principle needs no framework at all; a constructor and one function that builds the object graph are enough.',
    ],
    [
      'Tiêm phụ thuộc nghĩa là đưa cho một đối tượng những cộng sự nó cần từ bên ngoài, thường qua hàm tạo, thay vì để nó tự tạo hay tự đi tìm. Đây là một dạng của Đảo ngược điều khiển: đối tượng từ bỏ quyền quyết định mình được những cộng sự nào, và một phần khác của chương trình đứng ra quyết định thay.',
      'Phần khác ấy được gọi là gốc kết hợp (composition root): một chỗ duy nhất, gần điểm khởi động của chương trình, nơi các lớp cụ thể được chọn và nối với nhau. Mọi chỗ khác chỉ khai báo mình cần gì. Kết quả là các lớp có thể được kiểm thử với bản thay thế, được cấu hình lại mà không phải sửa, và được đọc mà không phải đi tìm những lời gọi "new" ẩn giấu. Một DI container tự động hóa việc nối ghép, nhưng nguyên lý này không cần framework nào cả; một hàm tạo và một hàm dựng đồ thị đối tượng là đủ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the old custom, two families did not go out looking for each other. The matchmaker knew both, judged the fit and brought them together; each family only had to say what it hoped for. The bride\'s family did not need to know every eligible young man in the district, and the groom\'s family did not need to search the villages.',
      'In the code, Wedding is a family that states its needs: a Caterer and some Music. Matchmaker is the one who knows the village and decides who works with whom. When the family wants a rehearsal, someone hands it SilentMusic, and Wedding never knows the difference.',
    ],
    [
      'Theo lệ xưa, hai gia đình không tự đi tìm nhau. Bà mối biết cả hai nhà, xem có hợp không rồi se duyên; mỗi nhà chỉ cần nói mình mong điều gì. Nhà gái không cần biết mọi chàng trai đến tuổi trong huyện, nhà trai không cần đi khắp các làng để tìm.',
      'Trong mã, Wedding là một gia đình nói rõ mình cần gì: một Caterer và một Music. Matchmaker là người biết cả làng và quyết định ai làm việc với ai. Khi gia đình muốn tổng duyệt, có người đưa cho nó SilentMusic, và Wedding không bao giờ thấy khác biệt.',
    ],
  ),

  violation: prose(
    [
      'OldWedding creates its own HallKitchen and BrassBand in its fields. The class hides its dependencies inside itself, which causes problems as soon as anything needs to vary:',
      [
        'there is no way to hold the wedding with different music without editing the class;',
        'a rehearsal, or a test, must run with the real band;',
        'a reader cannot tell from the constructor what the wedding depends on;',
        'if the band one day needs a contact number, OldWedding must learn to supply it.',
      ],
    ],
    [
      'OldWedding tự tạo HallKitchen và BrassBand trong các trường của mình. Lớp này giấu các phụ thuộc bên trong, và điều đó gây rắc rối ngay khi có gì cần thay đổi:',
      [
        'không có cách nào tổ chức đám cưới với âm nhạc khác mà không sửa lớp;',
        'một buổi tổng duyệt, hay một bài kiểm thử, phải chạy với ban nhạc thật;',
        'người đọc không nhìn vào hàm tạo mà biết được đám cưới phụ thuộc vào những gì;',
        'nếu một ngày ban nhạc cần số điện thoại liên lạc, OldWedding phải học cách cung cấp nó.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored Wedding takes a Caterer and a Music in its constructor and uses them in hold. It never creates either. Matchmaker.arrange is the composition root: the one method that names VillageCaterer and QuanHoSingers and connects them to a Wedding.',
      'In the diagram, Wedding points only at the two interfaces, and only Matchmaker points at Wedding to build it. The concrete classes are known in exactly one place. The run shows both uses: the matchmaker arranges the real wedding, and a rehearsal injects SilentMusic directly, with no change to Wedding.',
    ],
    [
      'Wedding sau khi tái cấu trúc nhận một Caterer và một Music qua hàm tạo rồi dùng chúng trong hold. Nó không bao giờ tự tạo cái nào. Matchmaker.arrange là gốc kết hợp: phương thức duy nhất gọi tên VillageCaterer và QuanHoSingers rồi nối chúng vào một Wedding.',
      'Trong sơ đồ, Wedding chỉ trỏ tới hai interface, và chỉ Matchmaker trỏ tới Wedding để dựng nó. Các lớp cụ thể chỉ được biết ở đúng một chỗ. Lần chạy cho thấy cả hai cách dùng: bà mối sắp xếp đám cưới thật, còn buổi tổng duyệt tiêm thẳng SilentMusic vào, không cần sửa gì ở Wedding.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'matchmaker', label: 'Matchmaker', kind: 'class', x: 1, y: 0, methods: ['+ arrange(): Wedding'], role: 'Composition root' },
      { id: 'wedding', label: 'Wedding', kind: 'class', x: 2, y: 0, methods: ['- caterer: Caterer', '- music: Music', '+ hold(guests): string[]'], role: 'Receives its partners' },
      { id: 'caterer', label: 'Caterer', kind: 'interface', x: 1, y: 2, methods: ['+ serve(guests): string'], role: 'Dependency' },
      { id: 'music', label: 'Music', kind: 'interface', x: 3, y: 2, methods: ['+ play(): string'], role: 'Dependency' },
      { id: 'village', label: 'VillageCaterer', kind: 'class', x: 0, y: 3, role: 'Implementation' },
      { id: 'quanho', label: 'QuanHoSingers', kind: 'class', x: 2, y: 3, role: 'Implementation' },
      { id: 'silent', label: 'SilentMusic', kind: 'class', x: 4, y: 3, role: 'Stand-in' },
    ],
    edges: [
      { from: 'client', to: 'matchmaker', kind: 'associates' },
      { from: 'matchmaker', to: 'wedding', kind: 'depends', label: 'wires' },
      { from: 'wedding', to: 'caterer', kind: 'associates' },
      { from: 'wedding', to: 'music', kind: 'associates' },
      { from: 'village', to: 'caterer', kind: 'implements' },
      { from: 'quanho', to: 'music', kind: 'implements' },
      { from: 'silent', to: 'music', kind: 'implements' },
    ],
  },

  in_patterns: prose(
    [
      'Factory Method and Abstract Factory are the creational side of the same idea: a composition root often injects a factory when objects must be created later. Strategy is usually injected through the constructor. Singleton is the opposite tool, and DI is its common replacement: instead of every class fetching a global instance, the composition root creates one and passes it to whoever needs it.',
    ],
    [
      'Factory Method và Abstract Factory là mặt khởi tạo của cùng ý tưởng: gốc kết hợp thường tiêm một factory khi đối tượng cần được tạo về sau. Strategy thường được tiêm qua hàm tạo. Singleton là công cụ ngược lại, và DI là thứ thường thay thế nó: thay vì mọi lớp tự lấy một thể hiện toàn cục, gốc kết hợp tạo một thể hiện và đưa nó cho ai cần.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Service locator in disguise: passing a container into a class and letting it pull what it wants hides the dependencies again.',
        'Constructors with ten parameters: injection makes a class\'s needs visible. If the list is long, the class has too many jobs.',
        'Injecting everything: values and simple helpers with no variation can be created directly.',
        'Wiring scattered everywhere: if every module builds its own graph, there is no composition root and no single place to change the setup.',
      ],
    ],
    [
      [
        'Service locator đội lốt: truyền cả container vào một lớp rồi để nó tự lấy thứ mình muốn là lại giấu đi các phụ thuộc.',
        'Hàm tạo mười tham số: tiêm phụ thuộc làm lộ rõ nhu cầu của một lớp. Nếu danh sách dài, lớp đó đang ôm quá nhiều việc.',
        'Tiêm mọi thứ: những giá trị và hàm hỗ trợ đơn giản không có biến thể thì có thể tạo trực tiếp.',
        'Nối ghép rải khắp nơi: nếu module nào cũng tự dựng đồ thị của mình, sẽ không có gốc kết hợp và không có một chỗ duy nhất để đổi cấu hình.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Creating collaborators or receiving them', 'Tự tạo cộng sự hay nhận cộng sự'],
      [['Aspect', 'Khía cạnh'], ['Object creates its own', 'Đối tượng tự tạo'], ['Dependencies injected', 'Phụ thuộc được tiêm vào']],
      [
        [['Seeing the dependencies', 'Thấy các phụ thuộc'], ['Hidden in the body', 'Giấu trong thân lớp'], ['Listed in the constructor', 'Liệt kê trong hàm tạo']],
        [['Testing', 'Kiểm thử'], ['Real collaborators only', 'Chỉ với cộng sự thật'], ['Any stand-in', 'Bất kỳ bản thay thế nào']],
        [['Using the class', 'Dùng lớp'], ['Just call new', 'Chỉ cần gọi new'], ['Something must build the graph', 'Phải có nơi dựng đồ thị']],
        [['Changing the setup', 'Đổi cấu hình'], ['Edit each class', 'Sửa từng lớp'], ['Edit the composition root', 'Sửa gốc kết hợp']],
      ],
    ),
  ],

  related: ['dependency-inversion', 'program-to-interface', 'composition-over-inheritance', 'coupling-cohesion'],
  cross: [
    { track: 'design-patterns', slug: 'abstract-factory' },
    { track: 'software-architecture', slug: 'clean-onion' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
