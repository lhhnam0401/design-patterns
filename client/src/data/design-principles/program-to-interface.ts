import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/program-to-interface.py?raw'
import typescript from './code/program-to-interface.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      '"Program to an interface, not an implementation" is the first piece of advice in the Gang of Four book. It asks that variables, parameters and return types name what an object can do, its interface, rather than which class it happens to be. Code written that way works with any object that offers those operations, including classes that do not exist yet.',
      'The gain is freedom to choose at run time. When the caller only knows "a carpenter", the program can pick whichever carpenter is free, swap in a fake one for a test, or add a new one next year without touching the caller. The principle is close to Dependency Inversion, but smaller in scope: it is about the type you write in a declaration, not about which package owns the abstraction.',
    ],
    [
      '"Lập trình theo interface, không theo cài đặt" là lời khuyên đầu tiên trong cuốn sách của nhóm Gang of Four. Nó đòi hỏi biến, tham số và kiểu trả về gọi tên những gì một đối tượng làm được, tức interface của nó, thay vì lớp mà nó tình cờ thuộc về. Mã viết theo cách đó chạy được với mọi đối tượng cung cấp các thao tác ấy, kể cả những lớp chưa tồn tại.',
      'Cái được là sự tự do lựa chọn lúc chạy. Khi nơi gọi chỉ biết "một người thợ mộc", chương trình có thể chọn bất kỳ người thợ nào đang rảnh, thay bằng một người thợ giả khi kiểm thử, hay thêm một người thợ mới vào năm sau mà không chạm tới nơi gọi. Nguyên lý này gần với Đảo ngược phụ thuộc, nhưng phạm vi nhỏ hơn: nó nói về kiểu bạn viết trong một khai báo, không nói về gói nào sở hữu lớp trừu tượng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'When a family in the village needs new doors, the old habit is to send for Mr Ba by name, because he made the doors of the main house thirty years ago. When Mr Ba is away at his nephew\'s wedding, the doors wait. A wiser owner asks the carpenters\' guild for "a carpenter", and whoever is free comes with his tools.',
      'The house does not care whose hands make the door, only that the person knows how to make one. In the code, HouseOwner takes a Carpenter; the Guild returns whichever carpenter is free; MrBa and MrTu each make doors in their own style.',
    ],
    [
      'Khi một nhà trong làng cần cửa mới, thói quen cũ là cho người gọi đích danh ông Ba, vì ông đã đóng cửa nhà trên từ ba mươi năm trước. Khi ông Ba đi ăn cưới cháu, những cánh cửa phải chờ. Một chủ nhà khôn ngoan hơn sẽ nhờ phường thợ mộc gửi "một người thợ mộc", và ai rảnh thì người đó mang đồ nghề tới.',
      'Ngôi nhà không quan tâm bàn tay ai làm cánh cửa, chỉ cần người đó biết làm cửa. Trong mã, HouseOwner nhận một Carpenter; Guild trả về người thợ nào đang rảnh; MrBa và MrTu mỗi người đóng cửa theo phong cách riêng.',
    ],
  ),

  violation: prose(
    [
      'OldHouseOwner creates a MrBaWorkshop in its own field and calls makeDoorBaStyle, a method only Mr Ba has. The run prints a single line: the owner is waiting for Mr Ba. The concrete type has spread everywhere it is used:',
      [
        'no other carpenter can be used, even one that is free today;',
        'the method name ties the caller to one person\'s way of working;',
        'a test of the owner must run the real workshop.',
      ],
    ],
    [
      'OldHouseOwner tự tạo một MrBaWorkshop trong trường của mình và gọi makeDoorBaStyle, một phương thức chỉ ông Ba có. Lần chạy in ra đúng một dòng: chủ nhà đang chờ ông Ba về. Kiểu cụ thể đã lan tới mọi chỗ nó được dùng:',
      [
        'không dùng được người thợ nào khác, kể cả người hôm nay đang rảnh;',
        'tên phương thức trói nơi gọi vào cách làm của một người;',
        'kiểm thử chủ nhà phải chạy cả xưởng thật.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored design declares Carpenter with makeDoor and isFree. MrBa and MrTu implement it. Guild holds a list of Carpenter values and its findFree method returns a Carpenter, never a named class. HouseOwner.fitDoors takes a Carpenter as a parameter.',
      'In the diagram, every arrow from the owner and the guild ends at the interface. Concrete names appear only where objects are created, at the bottom of the run. That is why the run can hand the job to Mr Tu without any change to HouseOwner: the type in its signature already allowed it.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc khai báo Carpenter với makeDoor và isFree. MrBa và MrTu cài đặt nó. Guild giữ một danh sách các Carpenter và phương thức findFree của nó trả về một Carpenter, không bao giờ trả về một lớp có tên cụ thể. HouseOwner.fitDoors nhận một Carpenter làm tham số.',
      'Trong sơ đồ, mọi mũi tên từ chủ nhà và từ phường thợ đều dừng ở interface. Tên cụ thể chỉ xuất hiện ở nơi đối tượng được tạo ra, cuối lần chạy. Vì vậy lần chạy có thể giao việc cho ông Tư mà không sửa gì ở HouseOwner: kiểu trong chữ ký của nó vốn đã cho phép điều đó.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 1, y: 0, role: 'Client' },
      { id: 'owner', label: 'HouseOwner', kind: 'class', x: 0, y: 1, methods: ['+ fitDoors(carpenter, rooms): string[]'], role: 'Caller' },
      { id: 'guild', label: 'Guild', kind: 'class', x: 2, y: 1, methods: ['+ findFree(): Carpenter'], role: 'Chooser' },
      { id: 'carpenter', label: 'Carpenter', kind: 'interface', x: 1, y: 2, methods: ['+ makeDoor(room): string', '+ isFree(): boolean'], role: 'Interface' },
      { id: 'ba', label: 'MrBa', kind: 'class', x: 0, y: 3, role: 'Implementation' },
      { id: 'tu', label: 'MrTu', kind: 'class', x: 2, y: 3, role: 'Implementation' },
    ],
    edges: [
      { from: 'client', to: 'owner', kind: 'associates' },
      { from: 'client', to: 'guild', kind: 'associates' },
      { from: 'owner', to: 'carpenter', kind: 'depends', label: 'uses' },
      { from: 'guild', to: 'carpenter', kind: 'aggregates', label: '*' },
      { from: 'ba', to: 'carpenter', kind: 'implements' },
      { from: 'tu', to: 'carpenter', kind: 'implements' },
    ],
  },

  in_patterns: prose(
    [
      'Most patterns depend on it. Strategy holds its algorithm through an interface, so any strategy fits. Iterator gives every collection the same walking interface. Abstract Factory returns products typed by their interfaces, so the client never names a concrete family. Proxy works only because the client holds the subject by its interface and cannot tell the proxy from the real thing.',
    ],
    [
      'Phần lớn các mẫu đều dựa vào nó. Strategy giữ thuật toán qua một interface, nên chiến lược nào cũng vừa. Iterator cho mọi tập hợp cùng một interface để duyệt. Abstract Factory trả về sản phẩm theo kiểu interface của chúng, nên client không bao giờ gọi tên một họ cụ thể. Proxy chỉ chạy được vì client giữ chủ thể qua interface của nó và không phân biệt được proxy với đối tượng thật.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'An interface for every class: a single implementation that will never vary does not need an interface in front of it.',
        'Interfaces shaped like one class: if the interface copies MrBa\'s methods one by one, the second carpenter will not fit it.',
        'Casting back down: code that checks "is this really MrBa?" has thrown the interface away.',
        'Forgetting the contract: an interface fixes method names, not meaning. Document what each method promises, so implementations stay substitutable.',
      ],
    ],
    [
      [
        'Interface cho mọi lớp: một cài đặt duy nhất không bao giờ thay đổi thì không cần một interface đứng trước nó.',
        'Interface có hình dạng của một lớp: nếu interface chép từng phương thức của MrBa, người thợ thứ hai sẽ không vừa với nó.',
        'Ép kiểu ngược xuống: mã kiểm tra "đây có thật là MrBa không?" đã vứt bỏ interface.',
        'Quên hợp đồng: interface chốt tên phương thức, không chốt ý nghĩa. Hãy ghi rõ mỗi phương thức hứa điều gì, để các cài đặt vẫn thay thế được cho nhau.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Naming the class or naming the role', 'Gọi tên lớp hay gọi tên vai trò'],
      [['Aspect', 'Khía cạnh'], ['Concrete type', 'Kiểu cụ thể'], ['Interface type', 'Kiểu interface']],
      [
        [['Choosing at run time', 'Chọn lúc chạy'], ['Not possible', 'Không thể'], ['Any implementation', 'Bất kỳ cài đặt nào']],
        [['Jumping to the code', 'Nhảy tới mã'], ['One click', 'Một cú nhấp'], ['Must pick an implementation', 'Phải chọn một cài đặt']],
        [['Test doubles', 'Đối tượng giả khi kiểm thử'], ['Hard', 'Khó'], ['Easy', 'Dễ']],
        [['Extra code', 'Mã thêm vào'], ['None', 'Không có'], ['One interface', 'Một interface']],
      ],
    ),
  ],

  related: ['dependency-inversion', 'liskov-substitution', 'interface-segregation', 'composition-over-inheritance', 'dependency-injection'],
  cross: [
    { track: 'design-patterns', slug: 'strategy' },
    { track: 'software-architecture', slug: 'repository' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
