import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/open-closed.py?raw'
import typescript from './code/open-closed.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'The Open/Closed Principle, named by Bertrand Meyer, says that a module should be open for extension but closed for modification. Once a piece of code works, is tested and is used by others, new behaviour should arrive as new code that plugs into it, not as edits inside it.',
      'The two words sound contradictory until you see the mechanism: an abstraction that the stable code depends on, and any number of implementations that can be added beside it. The stable part fixes the shape of the extension point; the variations live outside. Every edit to working code can break something that already passed review, so a design that grows by addition keeps old behaviour safe while new behaviour is written and tested on its own.',
    ],
    [
      'Nguyên lý đóng/mở, do Bertrand Meyer đặt tên, nói rằng một module nên mở để mở rộng nhưng đóng với sửa đổi. Khi một đoạn mã đã chạy đúng, đã được kiểm thử và đang được người khác dùng, hành vi mới nên đến dưới dạng mã mới gắn vào nó, chứ không phải bằng cách sửa bên trong nó.',
      'Hai chữ "đóng" và "mở" nghe như mâu thuẫn cho đến khi ta thấy cơ chế đứng sau: một lớp trừu tượng mà phần mã ổn định phụ thuộc vào, và bao nhiêu cài đặt cũng được, thêm vào bên cạnh. Phần ổn định chốt hình dạng của điểm mở rộng; các biến thể nằm ở bên ngoài. Lần sửa nào vào mã đang chạy cũng có thể làm hỏng thứ đã được duyệt, nên một thiết kế lớn lên bằng cách thêm vào sẽ giữ hành vi cũ an toàn trong khi hành vi mới được viết và kiểm thử riêng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A traditional three-room house stands on its wooden frame: columns, beams and the roof they carry. When the family grows, nobody saws through a column to make space. They add a chái, a lean-to on the side, resting against the frame at the places the builder left for it. Later they add a veranda, then a loft for rice. The frame never changes; each addition is new timber.',
      'In the code below, House is the frame and Extension is the joint the builder prepared. A kitchen lean-to, a veranda and a rice loft each know their own cost and description. Adding the loft a year later means writing one new class; the House class is not reopened.',
    ],
    [
      'Ngôi nhà ba gian truyền thống đứng trên bộ khung gỗ: cột, kèo và mái mà chúng đỡ. Khi gia đình đông thêm, không ai cưa cột để lấy chỗ. Người ta làm thêm chái, tựa vào khung ở đúng những chỗ người thợ cả đã chừa sẵn. Ít lâu sau thêm hiên, rồi thêm gác để thóc. Bộ khung không bao giờ đổi; mỗi lần thêm là gỗ mới.',
      'Trong đoạn mã bên dưới, House là bộ khung, còn Extension là mộng nối người thợ đã chuẩn bị. Chái bếp, hiên trước và gác thóc mỗi thứ tự biết giá và mô tả của mình. Thêm gác thóc sau một năm chỉ là viết một lớp mới; lớp House không phải mở ra sửa.',
    ],
  ),

  violation: prose(
    [
      'FixedHouse keeps the kinds of extension as strings and prices them in a chain of if statements inside total. The list of kinds is closed, but the class is open to modification in the worst sense:',
      [
        'every new extension is an edit to total, a method other code already relies on;',
        'an unknown kind is only discovered when the house is priced, as an error at run time;',
        'the rules for kitchens, verandas and anything later all sit in one method, so their tests grow together.',
      ],
      'After a few years of additions the method becomes the place where every change collides.',
    ],
    [
      'FixedHouse giữ các loại phần thêm dưới dạng chuỗi và tính giá chúng bằng một chuỗi câu lệnh if bên trong total. Danh sách loại thì đóng, nhưng lớp lại mở với sửa đổi theo nghĩa tệ nhất:',
      [
        'mỗi loại phần thêm mới là một lần sửa total, một phương thức mà mã khác đang dựa vào;',
        'một loại lạ chỉ bị phát hiện khi tính giá nhà, dưới dạng lỗi lúc chạy;',
        'quy tắc cho chái bếp, hiên và mọi thứ sau này đều nằm trong một phương thức, nên kiểm thử của chúng phình ra cùng nhau.',
      ],
      'Sau vài năm thêm thắt, phương thức ấy thành nơi mọi thay đổi va vào nhau.',
    ],
  ),

  applying: prose(
    [
      'The refactored design gives the frame one extension point. Extension is an interface with cost and describe. House keeps a list of extensions, and its totalCost and plan methods only ask each one for its own answer. KitchenLeanTo, Veranda and RiceLoft each implement the interface.',
      'In the diagram, House points only at Extension, never at the concrete classes beneath it. That arrow is what keeps House closed: the three implementations, and any added later, sit on the far side of the interface. The run shows the payoff. The first two lines print the same total as before, and the third adds the loft without one edit to House.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc cho bộ khung một điểm mở rộng duy nhất. Extension là một interface có cost và describe. House giữ danh sách các phần thêm, và hai phương thức totalCost, plan của nó chỉ hỏi từng phần câu trả lời của riêng nó. KitchenLeanTo, Veranda và RiceLoft mỗi lớp cài đặt interface ấy.',
      'Trong sơ đồ, House chỉ trỏ tới Extension, không bao giờ trỏ tới các lớp cụ thể bên dưới. Chính mũi tên đó giữ cho House đóng: ba cài đặt, và mọi cài đặt thêm sau này, nằm ở phía bên kia interface. Lần chạy cho thấy lợi ích. Hai dòng đầu in ra cùng tổng như trước, còn dòng thứ ba thêm gác thóc mà không sửa một dòng nào của House.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'house', label: 'House', kind: 'class', x: 1, y: 0, methods: ['- extensions: Extension[]', '+ addExtension(extension): House', '+ totalCost(): number', '+ plan(): string[]'], role: 'Closed frame' },
      { id: 'ext', label: 'Extension', kind: 'interface', x: 3, y: 0, methods: ['+ cost(): number', '+ describe(): string'], role: 'Extension point' },
      { id: 'kitchen', label: 'KitchenLeanTo', kind: 'class', x: 2, y: 2, role: 'Extension' },
      { id: 'veranda', label: 'Veranda', kind: 'class', x: 3, y: 2, role: 'Extension' },
      { id: 'loft', label: 'RiceLoft', kind: 'class', x: 4, y: 2, role: 'Added later' },
    ],
    edges: [
      { from: 'client', to: 'house', kind: 'associates', label: 'builds' },
      { from: 'house', to: 'ext', kind: 'aggregates', label: '*' },
      { from: 'kitchen', to: 'ext', kind: 'implements' },
      { from: 'veranda', to: 'ext', kind: 'implements' },
      { from: 'loft', to: 'ext', kind: 'implements' },
    ],
  },

  in_patterns: prose(
    [
      'Much of the pattern catalogue is a set of ready-made extension points. Strategy lets a context take new algorithms without changing. Decorator adds behaviour by wrapping an object instead of editing its class. Observer lets new listeners subscribe to a subject that never learns their names. Template Method fixes the order of steps in a base class and leaves the steps themselves to subclasses.',
    ],
    [
      'Phần lớn danh mục mẫu thiết kế là những điểm mở rộng làm sẵn. Strategy cho một ngữ cảnh nhận thuật toán mới mà không phải thay đổi. Decorator thêm hành vi bằng cách bọc một đối tượng thay vì sửa lớp của nó. Observer cho những bên lắng nghe mới đăng ký vào một chủ thể không bao giờ cần biết tên họ. Template Method chốt thứ tự các bước trong lớp cha và để chính các bước cho lớp con.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Guessing the extension points: an interface for every variation you can imagine adds indirection that nobody uses. Close the code against the changes that have actually happened.',
        'Choosing the wrong seam: if every new extension still needs a new method on the interface, the frame was cut in the wrong place and is not closed at all.',
        'Treating it as a ban on editing: fixing a bug or changing a real requirement is still an edit. The principle is about absorbing variation, not freezing files.',
        'Hiding the cases: a long list of small classes can be harder to survey than one switch. When the set of cases is fixed and short, a switch may be clearer.',
      ],
    ],
    [
      [
        'Đoán trước điểm mở rộng: một interface cho mọi biến thể có thể tưởng tượng ra sẽ thêm những tầng gián tiếp không ai dùng. Hãy đóng mã trước những thay đổi đã thực sự xảy ra.',
        'Chọn sai đường nối: nếu mỗi phần mở rộng mới vẫn cần thêm một phương thức vào interface, thì bộ khung đã bị cắt sai chỗ và hoàn toàn không đóng.',
        'Coi nó như lệnh cấm sửa: sửa lỗi hay thay đổi một yêu cầu thật vẫn là sửa. Nguyên lý nói về việc hấp thụ biến thể, không phải đóng băng tệp.',
        'Giấu mất các trường hợp: một danh sách dài những lớp nhỏ có thể khó bao quát hơn một câu switch. Khi tập trường hợp cố định và ngắn, switch có thể rõ ràng hơn.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Editing a switch or adding a class', 'Sửa câu switch hay thêm một lớp'],
      [['Aspect', 'Khía cạnh'], ['Edit the switch', 'Sửa câu switch'], ['Add an implementation', 'Thêm một cài đặt']],
      [
        [['Adding a new case', 'Thêm một trường hợp mới'], ['Edits code that already works', 'Sửa vào mã đang chạy tốt'], ['New file, old code untouched', 'Tệp mới, mã cũ không bị động tới']],
        [['Seeing every case', 'Nhìn thấy mọi trường hợp'], ['All in one method', 'Tất cả trong một phương thức'], ['Spread across classes', 'Rải ra nhiều lớp']],
        [['Adding a new operation', 'Thêm một thao tác mới'], ['One new switch', 'Một câu switch mới'], ['A method on every class', 'Một phương thức trên mọi lớp']],
        [['Unknown cases', 'Trường hợp lạ'], ['Found at run time', 'Lộ ra lúc chạy'], ['Rejected by the type checker', 'Bị trình kiểm tra kiểu chặn lại']],
      ],
    ),
  ],

  related: ['single-responsibility', 'liskov-substitution', 'dependency-inversion', 'program-to-interface', 'composition-over-inheritance'],
  cross: [
    { track: 'design-patterns', slug: 'strategy' },
    { track: 'software-architecture', slug: 'microkernel' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
