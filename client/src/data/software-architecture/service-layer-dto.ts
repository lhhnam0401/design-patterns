import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/service-layer-dto.py?raw'
import typescript from './code/service-layer-dto.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A service layer defines the boundary of an application as a set of operations: register a residence, place an order, approve a loan. Each operation is one method that coordinates the work of a use case: it validates input, loads domain objects through repositories, lets them apply their rules, saves the result inside a transaction and returns an answer. Martin Fowler described it in 2002; in clean and hexagonal architecture the same role is played by use cases or application services.',
      'Data transfer objects, DTOs, are what travels across that boundary. A DTO is a plain structure with fields and no behaviour, shaped for the caller rather than for the domain. Callers send a request DTO and receive a result DTO. They never get hold of entities, so they cannot change them behind the service\'s back, and the domain model can change shape without breaking every screen and API client.',
    ],
    [
      'Service layer (tầng dịch vụ) định ra ranh giới của một ứng dụng dưới dạng một tập thao tác: đăng ký cư trú, đặt đơn hàng, duyệt khoản vay. Mỗi thao tác là một phương thức điều phối công việc của một ca sử dụng: kiểm tra dữ liệu vào, nạp đối tượng nghiệp vụ qua repository, để chúng áp dụng quy tắc của mình, lưu kết quả trong một giao dịch rồi trả lời. Martin Fowler mô tả mẫu này năm 2002; trong clean architecture và kiến trúc lục giác, vai trò ấy do use case hay application service đảm nhận.',
      'Đối tượng truyền dữ liệu, DTO, là thứ đi qua ranh giới đó. Một DTO là một cấu trúc thuần chỉ có trường, không có hành vi, được định hình theo nhu cầu của bên gọi chứ không theo mô hình nghiệp vụ. Bên gọi gửi một DTO yêu cầu và nhận về một DTO kết quả. Họ không bao giờ nắm được entity, nên không thể sửa chúng sau lưng service, và mô hình nghiệp vụ có thể thay đổi hình dạng mà không làm hỏng mọi màn hình và mọi client API.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a ward office in Việt Nam, the one-stop counter, bộ phận một cửa, is the only place a citizen deals with. You hand over a completed form, a clerk checks it, the file goes to the right departments behind the counter, and you come back for a receipt or a stamped result. You never walk into the land office or the police records room yourself, and you never take the original registers home.',
      'The counter is the service layer: it lists what the office can do for you and coordinates the departments for each request. The form you fill in is the request DTO, and the receipt is the result DTO: plain papers in a fixed format. The registers behind the counter are the domain objects, which stay inside. If the office reorganises its departments, the form and the counter stay the same.',
    ],
    [
      'Ở phường, bộ phận một cửa là nơi duy nhất người dân làm việc. Bạn nộp một tờ khai đã điền, cán bộ kiểm tra, hồ sơ được chuyển tới đúng các phòng ban phía sau quầy, rồi bạn quay lại nhận giấy hẹn hoặc kết quả đã đóng dấu. Bạn không bao giờ tự đi vào phòng địa chính hay phòng hồ sơ công an, và không bao giờ mang sổ gốc về nhà.',
      'Quầy một cửa là service layer: nó liệt kê văn phòng làm được gì cho bạn và điều phối các phòng ban cho mỗi yêu cầu. Tờ khai bạn điền là DTO yêu cầu, còn giấy biên nhận là DTO kết quả: những tờ giấy thuần theo một mẫu cố định. Các cuốn sổ phía sau quầy là đối tượng nghiệp vụ, và chúng ở yên bên trong. Nếu văn phòng sắp xếp lại các phòng ban, tờ khai và quầy vẫn y nguyên.',
    ],
  ),

  how_it_works: prose(
    [
      'A service operation follows the same steps each time. It checks the request for things the domain should not have to care about, such as a missing field. It loads the entities it needs, calls their business methods, Resident.moveTo in the code below, and saves them, usually inside a unit of work. Finally it maps the result into a DTO.',
      'The service layer stays thin. Rules that are true about residents live on Resident; the service only decides the order of the steps and the transaction boundary. If an operation\'s code starts to contain if statements about residents, those rules probably belong in the domain.',
      'DTOs are kept serialisable and versioned: they become JSON for a web API, a message on a queue or a row in a CSV export. Errors are returned in a predictable shape, here an ok flag and a message, rather than as exceptions from deep inside the domain leaking out to the caller.',
    ],
    [
      'Một thao tác của service lần nào cũng đi theo các bước giống nhau. Nó kiểm tra yêu cầu xem có những điều mà mô hình nghiệp vụ không cần bận tâm, như thiếu một trường. Nó nạp các entity cần thiết, gọi phương thức nghiệp vụ của chúng, như Resident.moveTo trong đoạn mã dưới đây, rồi lưu lại, thường là trong một unit of work. Cuối cùng nó chuyển kết quả thành một DTO.',
      'Service layer được giữ mỏng. Những quy tắc đúng về cư dân nằm trên Resident; service chỉ quyết định thứ tự các bước và ranh giới giao dịch. Nếu mã của một thao tác bắt đầu chứa các câu lệnh if về cư dân, những quy tắc đó nhiều khả năng thuộc về mô hình nghiệp vụ.',
      'DTO được giữ ở dạng tuần tự hóa được và có đánh phiên bản: chúng trở thành JSON cho một API web, một tin nhắn trên hàng đợi hay một dòng trong tệp CSV xuất ra. Lỗi được trả về theo một hình dạng đoán trước được, ở đây là một cờ ok và một thông điệp, thay vì để ngoại lệ từ sâu bên trong mô hình nghiệp vụ rò ra tới bên gọi.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 1, role: 'Client' },
        { id: 'request', label: 'ResidenceRequest', kind: 'class', x: 1, y: 0, methods: ['+ citizen_id', '+ new_address'], role: 'DTO' },
        { id: 'service', label: 'RegistrationService', kind: 'class', x: 2, y: 1, methods: ['+ registerResidence(request): ResidenceReceipt'], role: 'Service layer' },
        { id: 'receipt', label: 'ResidenceReceipt', kind: 'class', x: 1, y: 2, methods: ['+ ok', '+ message', '+ address'], role: 'DTO' },
        { id: 'registry', label: 'ResidentRegistry', kind: 'class', x: 4, y: 0, methods: ['+ get(id): Resident', '+ save(resident)'], role: 'Repository' },
        { id: 'resident', label: 'Resident', kind: 'class', x: 4, y: 2, methods: ['+ moveTo(address)'], role: 'Entity' },
      ],
      edges: [
        { from: 'client', to: 'service', kind: 'associates' },
        { from: 'client', to: 'request', kind: 'depends', label: 'fills in' },
        { from: 'service', to: 'receipt', kind: 'depends', label: 'returns' },
        { from: 'service', to: 'registry', kind: 'associates' },
        { from: 'service', to: 'resident', kind: 'depends' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The client touches only the left side of the diagram: the service and the two DTOs. Everything on the right, the registry and the Resident entity, is reached only through the service. That is the line where data changes form: plain fields on the left, objects with rules on the right. In the code, RegistrationService takes a ResidenceRequest and returns a ResidenceReceipt, and only it talks to the ResidentRegistry.',
    ],
    [
      'Client chỉ chạm vào phía bên trái của sơ đồ: service và hai DTO. Mọi thứ bên phải, registry và entity Resident, chỉ được với tới qua service. Đó là đường ranh nơi dữ liệu đổi dạng: các trường thuần ở bên trái, các đối tượng mang quy tắc ở bên phải. Trong đoạn mã, RegistrationService nhận một ResidenceRequest, trả về một ResidenceReceipt, và chỉ nó làm việc với ResidentRegistry.',
    ],
  ),

  when_to_use: prose(
    [
      'Add a service layer and DTOs when:',
      [
        'the same operations are offered through several channels, such as web, mobile API, batch jobs and messages;',
        'each operation needs a clear transaction and security boundary;',
        'the domain model should be free to change without breaking callers.',
      ],
      'In a small application with a single user interface, controllers that call the domain directly can be enough.',
    ],
    [
      'Hãy thêm service layer và DTO khi:',
      [
        'cùng các thao tác được cung cấp qua nhiều kênh, như web, API cho di động, tác vụ chạy theo lô và tin nhắn;',
        'mỗi thao tác cần một ranh giới giao dịch và bảo mật rõ ràng;',
        'mô hình nghiệp vụ cần được tự do thay đổi mà không làm hỏng các bên gọi.',
      ],
      'Trong một ứng dụng nhỏ chỉ có một giao diện người dùng, controller gọi thẳng vào mô hình nghiệp vụ có thể là đủ.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Fat services, anaemic domain: all rules in the service, entities reduced to getters and setters. Push rules down into entities.',
        'Returning entities: a service that returns Resident instead of a DTO lets callers change it and ties every client to the domain\'s shape.',
        'One DTO for everything: a single giant ResidentDto with every field reused for every operation hides what each operation needs. Shape DTOs per use case.',
        'Mapping by hand forever: for large DTOs, a small mapping helper or generator saves errors, as long as it does not expose entities by reflection.',
      ],
    ],
    [
      [
        'Service béo, mô hình nghiệp vụ thiếu máu: mọi quy tắc nằm trong service, entity chỉ còn hàm lấy và gán giá trị. Hãy đẩy quy tắc xuống entity.',
        'Trả về entity: một service trả về Resident thay vì một DTO cho phép bên gọi sửa nó và trói mọi client vào hình dạng của mô hình nghiệp vụ.',
        'Một DTO cho mọi thứ: một ResidentDto khổng lồ đủ mọi trường được dùng lại cho mọi thao tác sẽ che mất việc mỗi thao tác cần gì. Hãy định hình DTO theo từng ca sử dụng.',
        'Ánh xạ bằng tay mãi mãi: với DTO lớn, một hàm trợ giúp ánh xạ nhỏ hay một bộ sinh mã giúp tránh lỗi, miễn là nó không phơi entity ra ngoài qua cơ chế phản chiếu (reflection).',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['What a caller receives', 'Bên gọi nhận được gì'],
      [['Aspect', 'Khía cạnh'], ['Entities', 'Entity'], ['DTOs', 'DTO']],
      [
        [['Can bypass rules', 'Có thể đi vòng qua quy tắc'], ['Yes', 'Có'], ['No', 'Không']],
        [['Domain refactoring', 'Tái cấu trúc mô hình nghiệp vụ'], ['Breaks callers', 'Làm hỏng bên gọi'], ['Hidden by mapping', 'Được che bởi bước ánh xạ']],
        [['Extra code', 'Mã thêm vào'], ['None', 'Không có'], ['DTO types and mapping', 'Kiểu DTO và ánh xạ']],
        [['Serialisation', 'Tuần tự hóa'], ['Risky: cycles, lazy fields', 'Rủi ro: vòng lặp, trường tải lười'], ['Straightforward', 'Đơn giản']],
      ],
    ),
  ],

  related: ['layered', 'clean-onion', 'repository', 'unit-of-work', 'domain-events'],
  cross: [
    { track: 'design-patterns', slug: 'facade' },
    { track: 'system-design', slug: 'api-styles' },
    { track: 'system-design', slug: 'backends-for-frontends' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
