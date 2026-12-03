import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/entity-value-object.py?raw'
import typescript from './code/entity-value-object.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Domain-driven design sorts most objects in a model into two kinds. An entity has an identity that lasts through time and through changes: a customer, an order, a land certificate. Even if every detail of an entity changes, it is still the same thing, and two entities with identical details are still two different things. A value object has no identity at all. It is defined entirely by its values: an amount of money, a date range, an address, a colour.',
      'The distinction matters because the two kinds should be treated differently. Entities are tracked, stored under an identifier and compared by that identifier. Value objects are compared by their contents, should be immutable, and can be created, copied and thrown away freely. A model that makes most things value objects and only a few things entities is usually simpler and safer.',
    ],
    [
      'Thiết kế hướng miền chia phần lớn đối tượng trong mô hình thành hai loại. Entity (thực thể) có một danh tính tồn tại xuyên thời gian và xuyên qua các thay đổi: một khách hàng, một đơn hàng, một cuốn sổ đỏ. Dù mọi chi tiết của entity thay đổi, nó vẫn là chính nó, và hai entity có chi tiết y hệt nhau vẫn là hai thứ khác nhau. Value object (đối tượng giá trị) hoàn toàn không có danh tính. Nó được xác định trọn vẹn bởi các giá trị của nó: một khoản tiền, một khoảng thời gian, một địa chỉ, một màu sắc.',
      'Sự phân biệt này quan trọng vì hai loại cần được đối xử khác nhau. Entity được theo dõi, được lưu dưới một mã định danh và được so sánh bằng mã đó. Value object được so sánh bằng nội dung, nên bất biến, và có thể được tạo ra, sao chép rồi vứt đi thoải mái. Một mô hình để phần lớn mọi thứ là value object và chỉ vài thứ là entity thường đơn giản và an toàn hơn.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A 500,000 đồng note is a value object. If a friend borrows one and pays you back with a different 500,000 note, nobody minds: the two are interchangeable because only the value matters. You never "change" a banknote; you hand it over and receive other notes as change.',
      'A land-use certificate, the sổ đỏ, is an entity. It has a number that identifies it for its whole life. The owner written on it can change when the land is sold, the area can change when a part is split off, and it is still the same certificate. Two certificates for neighbouring plots with the same area and the same owner are still two separate certificates. The price paid when the land changes hands, on the other hand, is a value object recorded on it.',
    ],
    [
      'Tờ 500.000 đồng là một value object. Nếu một người bạn mượn một tờ rồi trả lại bằng một tờ 500.000 khác, chẳng ai bận tâm: hai tờ thay thế được cho nhau vì chỉ giá trị mới quan trọng. Bạn không bao giờ "sửa" một tờ tiền; bạn đưa nó đi và nhận lại những tờ khác làm tiền thối.',
      'Cuốn sổ đỏ là một entity. Nó có một số hiệu định danh nó suốt đời. Tên chủ sở hữu ghi trên đó có thể đổi khi đất được bán, diện tích có thể đổi khi tách thửa, mà nó vẫn là cuốn sổ ấy. Hai cuốn sổ cho hai thửa liền kề, cùng diện tích, cùng chủ, vẫn là hai cuốn sổ riêng biệt. Còn số tiền trả khi đất đổi chủ thì lại là một value object được ghi vào sổ.',
    ],
  ),

  how_it_works: prose(
    [
      'For a value object, the constructor validates and the object never changes afterwards. Money refuses negative amounts when it is created, so every Money in the system is valid. Operations return new values: add returns a new Money and leaves both inputs untouched. Equality compares every field, which Python dataclasses give for free and TypeScript implements with an equals method.',
      'For an entity, the identifier is chosen once and never changes. Equality compares only the identifier: the certificate loaded twice from storage is the same certificate, while a neighbour\'s certificate with identical details is not. Behaviour changes state through methods named in the domain language, such as transferTo, rather than through setters.',
      'Entities often hold value objects. LandCertificate holds a PlotAddress and records each Money paid. Moving rules into value objects, such as currency checks inside Money, keeps entities small and puts each rule in exactly one place.',
    ],
    [
      'Với value object, hàm khởi tạo kiểm tra hợp lệ và đối tượng không bao giờ thay đổi sau đó. Money từ chối số tiền âm ngay khi được tạo, nên mọi Money trong hệ thống đều hợp lệ. Các thao tác trả về giá trị mới: add trả về một Money mới và để nguyên cả hai đầu vào. Phép so sánh bằng so sánh mọi trường, điều mà dataclass của Python cho sẵn còn TypeScript hiện thực bằng một phương thức equals.',
      'Với entity, mã định danh được chọn một lần và không bao giờ đổi. Phép so sánh bằng chỉ so sánh mã định danh: cuốn sổ được nạp hai lần từ kho lưu trữ vẫn là cùng một cuốn, còn sổ của hàng xóm dù chi tiết y hệt thì không. Hành vi thay đổi trạng thái qua các phương thức mang tên theo ngôn ngữ nghiệp vụ, như transferTo, thay vì qua các hàm gán giá trị (setter).',
      'Entity thường chứa value object. LandCertificate chứa một PlotAddress và ghi lại mỗi khoản Money đã trả. Đưa quy tắc vào value object, như kiểm tra loại tiền ngay trong Money, giữ cho entity nhỏ gọn và đặt mỗi quy tắc vào đúng một chỗ.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
        { id: 'cert', label: 'LandCertificate', kind: 'class', x: 1, y: 0, methods: ['+ number: string', '+ owner: string', '+ transferTo(owner, price)', '+ sameAs(other): bool'], role: 'Entity' },
        { id: 'address', label: 'PlotAddress', kind: 'class', x: 2, y: 0, methods: ['+ hamlet: string', '+ plotNumber: int'], role: 'Value object' },
        { id: 'money', label: 'Money', kind: 'class', x: 1, y: 2, methods: ['+ amount: int', '+ currency: string', '+ add(other): Money'], role: 'Value object' },
      ],
      edges: [
        { from: 'client', to: 'cert', kind: 'associates' },
        { from: 'cert', to: 'address', kind: 'composes', label: 'located at' },
        { from: 'cert', to: 'money', kind: 'depends', label: 'price paid' },
      ],
    },
  },

  structure_notes: prose(
    [
      'LandCertificate is the only class with an identity, its number, and the only one whose state changes. PlotAddress is composed into it and has no life of its own. Money appears only as an argument and in the history; it is created, used and replaced, never edited. Notice that the two value objects have no methods that change them.',
    ],
    [
      'LandCertificate là lớp duy nhất có danh tính, chính là số hiệu, và là lớp duy nhất có trạng thái thay đổi. PlotAddress được ghép vào nó và không có đời sống riêng. Money chỉ xuất hiện như một tham số và trong lịch sử; nó được tạo ra, được dùng và được thay thế, không bao giờ bị sửa. Hãy để ý rằng hai value object không có phương thức nào làm thay đổi chúng.',
    ],
  ),

  when_to_use: prose(
    [
      'Make something an entity when the business tracks it over time and would say "the same one" after it changes. Make it a value object when:',
      [
        'two instances with the same values are interchangeable;',
        'it measures, describes or quantifies something, such as money, distances or periods;',
        'you would rather replace it than modify it.',
      ],
      'When in doubt, start with a value object; promoting it later is easier than untangling shared mutable state.',
    ],
    [
      'Hãy làm một thứ thành entity khi doanh nghiệp theo dõi nó theo thời gian và sẽ nói "vẫn cái đó" sau khi nó thay đổi. Hãy làm nó thành value object khi:',
      [
        'hai thể hiện có cùng giá trị thì thay thế được cho nhau;',
        'nó đo lường, mô tả hay định lượng một thứ gì đó, như tiền, khoảng cách hay kỳ hạn;',
        'bạn muốn thay nó đi hơn là sửa nó.',
      ],
      'Khi còn phân vân, hãy bắt đầu bằng value object; nâng nó lên thành entity sau này dễ hơn nhiều so với gỡ rối trạng thái thay đổi được mà nhiều nơi dùng chung.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Primitive obsession: passing amounts as bare numbers and currencies as strings everywhere, so every caller repeats the same checks.',
        'Mutable value objects: if a shared Money can be changed in place, one order\'s total can silently change another\'s.',
        'Database identity leaking in: comparing entities by a surrogate key that is only assigned on save breaks equality for new objects. Assign identity when the entity is created.',
        'Everything an entity: giving an address its own table, identifier and repository adds lifecycle management where none is needed.',
      ],
    ],
    [
      [
        'Ám ảnh kiểu nguyên thủy: truyền số tiền dưới dạng số trần và loại tiền dưới dạng chuỗi ở khắp nơi, nên bên gọi nào cũng phải lặp lại cùng những bước kiểm tra.',
        'Value object thay đổi được: nếu một Money dùng chung có thể bị sửa tại chỗ, tổng tiền của đơn hàng này có thể lặng lẽ làm thay đổi tổng tiền của đơn hàng khác.',
        'Danh tính của cơ sở dữ liệu lọt vào: so sánh entity bằng một khóa thay thế chỉ được cấp khi lưu sẽ làm hỏng phép so sánh với đối tượng mới. Hãy cấp danh tính ngay khi entity được tạo.',
        'Cái gì cũng là entity: cho một địa chỉ hẳn bảng riêng, mã định danh riêng và repository riêng là thêm việc quản lý vòng đời ở chỗ chẳng cần tới.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Entity compared with value object', 'So sánh entity với value object'],
      [['Aspect', 'Khía cạnh'], ['Entity', 'Entity'], ['Value object', 'Value object']],
      [
        [['Equality', 'So sánh bằng'], ['By identifier', 'Theo mã định danh'], ['By all values', 'Theo mọi giá trị']],
        [['Changes', 'Thay đổi'], ['State changes over time', 'Trạng thái đổi theo thời gian'], ['Immutable, replaced', 'Bất biến, được thay thế']],
        [['Lifecycle', 'Vòng đời'], ['Created, stored, retired', 'Được tạo, lưu, rồi ngừng dùng'], ['Lives inside its owner', 'Sống bên trong chủ của nó']],
        [['Example', 'Ví dụ'], ['Land certificate', 'Sổ đỏ'], ['Banknote, address', 'Tờ tiền, địa chỉ']],
      ],
    ),
  ],

  related: ['aggregate', 'ubiquitous-language', 'repository', 'domain-events'],
  cross: [
    { track: 'design-principles', slug: 'encapsulation' },
    { track: 'design-patterns', slug: 'flyweight' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
