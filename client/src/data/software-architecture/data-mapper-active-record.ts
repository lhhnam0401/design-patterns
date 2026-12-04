import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/data-mapper-active-record.py?raw'
import typescript from './code/data-mapper-active-record.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Objects and relational tables do not fit together naturally, and every application that stores objects in a database needs some way to move data between them. Martin Fowler named the two most common ways in 2002. In Active Record, an object wraps one row of a table and carries its own persistence methods: find, save, delete. In Data Mapper, the domain object is plain and knows nothing about storage, while a separate mapper class reads rows into objects and writes objects back into rows.',
      'Both are everywhere. Ruby on Rails, Laravel\'s Eloquent and Django models follow Active Record. Hibernate, Doctrine, SQLAlchemy\'s classical mapping and Entity Framework follow Data Mapper. Mappers usually come with two helpers: an identity map, which ensures one row becomes one object per session, and lazy loading, which fetches related objects only when they are first used.',
    ],
    [
      'Đối tượng và bảng quan hệ vốn không khớp nhau một cách tự nhiên, và mọi ứng dụng lưu đối tượng vào cơ sở dữ liệu đều cần một cách chuyển dữ liệu qua lại giữa hai bên. Martin Fowler đặt tên cho hai cách phổ biến nhất năm 2002. Với Active Record, một đối tượng bọc lấy một dòng của bảng và mang theo các phương thức lưu trữ của chính nó: find, save, delete. Với Data Mapper, đối tượng nghiệp vụ là đối tượng thuần, không biết gì về lưu trữ, còn một lớp mapper riêng đọc các dòng thành đối tượng và ghi đối tượng ngược lại thành dòng.',
      'Cả hai đều có mặt khắp nơi. Ruby on Rails, Eloquent của Laravel và model của Django theo Active Record. Hibernate, Doctrine, kiểu ánh xạ cổ điển của SQLAlchemy và Entity Framework theo Data Mapper. Mapper thường đi kèm hai trợ thủ: identity map, bảo đảm mỗi dòng chỉ thành một đối tượng trong một phiên làm việc, và tải lười (lazy loading), chỉ lấy các đối tượng liên quan khi chúng được dùng lần đầu.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Think of the village register of residents. In one village, each head of household writes their own entry in the register: they know which page, which columns and which ink, and update it themselves when someone is born or moves. In another village, families simply live their lives, and a clerk at the communal house copies changes into the register, knowing its layout so the families do not have to.',
      'Writing your own entry is Active Record: quick and simple, but every family must know how the register is laid out, and if the register changes format, every family must learn it. The clerk is the Data Mapper: one more person involved, but family life and register layout are kept apart. And a good clerk keeps one card per family on the desk, so a family asked about twice is looked up once: the identity map.',
    ],
    [
      'Hãy nghĩ tới cuốn sổ hộ khẩu của làng. Ở làng này, mỗi chủ hộ tự tay ghi mục của nhà mình vào sổ: họ biết trang nào, cột nào, mực gì, và tự cập nhật khi có người sinh ra hay chuyển đi. Ở làng kia, các gia đình cứ sống cuộc sống của mình, còn một thư ký ở đình chép các thay đổi vào sổ, nắm cách trình bày của sổ để các gia đình khỏi phải bận tâm.',
      'Tự tay ghi sổ là Active Record: nhanh và đơn giản, nhưng nhà nào cũng phải biết sổ được kẻ thế nào, và nếu sổ đổi mẫu, nhà nào cũng phải học lại. Người thư ký là Data Mapper: thêm một người tham gia, nhưng đời sống gia đình và cách trình bày sổ được tách riêng. Và một thư ký giỏi giữ trên bàn mỗi nhà một tấm phiếu, nên một gia đình được hỏi tới hai lần cũng chỉ phải tra một lần: đó là identity map.',
    ],
  ),

  how_it_works: prose(
    [
      'An Active Record class has one field per column and inherits or implements finders and save. Business methods live on the same class, next to the persistence calls. This is very productive when the domain object and the table really have the same shape.',
      'With a Data Mapper, the domain class, Villager in the code below, has only business behaviour such as moveTo. VillagerMapper holds the SQL, or the ORM configuration, and converts in both directions. The domain class can differ from the table: value objects can be split across columns, collections stored in other tables, and fields renamed, all without the domain knowing.',
      'The mapper\'s identity map caches each loaded object by its key for the length of a session, so two finds return the same object and changes made through one reference are seen through the other. Lazy loading puts a placeholder in place of a related object and loads it on first access, which saves queries but can cause the "N+1" problem when a loop touches each placeholder.',
    ],
    [
      'Một lớp Active Record có mỗi cột một trường và kế thừa hoặc hiện thực các hàm tìm kiếm cùng hàm save. Các phương thức nghiệp vụ nằm ngay trên lớp đó, cạnh các lời gọi lưu trữ. Cách này rất năng suất khi đối tượng nghiệp vụ và bảng thật sự có cùng hình dạng.',
      'Với Data Mapper, lớp nghiệp vụ, Villager trong đoạn mã dưới đây, chỉ có hành vi nghiệp vụ như moveTo. VillagerMapper giữ câu SQL, hoặc cấu hình ORM, và chuyển đổi theo cả hai chiều. Lớp nghiệp vụ có thể khác với bảng: value object có thể được tách ra nhiều cột, tập hợp được lưu ở bảng khác, các trường được đổi tên, mà mô hình nghiệp vụ không hề hay biết.',
      'Identity map của mapper lưu tạm mỗi đối tượng đã nạp theo khóa của nó trong suốt một phiên, nên hai lần find trả về cùng một đối tượng và thay đổi qua tham chiếu này cũng thấy được qua tham chiếu kia. Tải lười đặt một vật giữ chỗ thay cho đối tượng liên quan và chỉ nạp nó ở lần truy cập đầu tiên, giúp tiết kiệm truy vấn nhưng có thể gây ra vấn đề "N+1" khi một vòng lặp chạm vào từng vật giữ chỗ.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 1, role: 'Client' },
        { id: 'active', label: 'ActiveVillager', kind: 'class', x: 1, y: 0, methods: ['+ find(table, id)', '+ save()'], role: 'Active Record' },
        { id: 'mapper', label: 'VillagerMapper', kind: 'class', x: 1, y: 2, methods: ['- loaded: identity map', '+ find(id): Villager', '+ insert(villager)', '+ update(villager)'], role: 'Data Mapper' },
        { id: 'villager', label: 'Villager', kind: 'class', x: 3, y: 2, methods: ['+ moveTo(hamlet)'], role: 'Domain object' },
        { id: 'table', label: 'Table', kind: 'class', x: 3, y: 0, methods: ['+ select(id): Row', '+ write(row)'], role: 'Database' },
      ],
      edges: [
        { from: 'client', to: 'active', kind: 'associates' },
        { from: 'client', to: 'mapper', kind: 'associates' },
        { from: 'active', to: 'table', kind: 'associates', label: 'saves itself' },
        { from: 'mapper', to: 'table', kind: 'associates' },
        { from: 'mapper', to: 'villager', kind: 'depends', label: 'maps' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The top half is Active Record: ActiveVillager is one class that holds data and talks to the Table itself. The bottom half is Data Mapper: Villager has no arrow to the table at all, and the mapper sits between the two. Both halves end up issuing the same SQL, as the output shows; the difference is which class has to know about it.',
    ],
    [
      'Nửa trên là Active Record: ActiveVillager là một lớp vừa giữ dữ liệu vừa tự nói chuyện với bảng Table. Nửa dưới là Data Mapper: Villager hoàn toàn không có mũi tên nào tới bảng, và mapper đứng giữa hai bên. Cả hai nửa rốt cuộc đều phát ra cùng những câu SQL, như kết quả in ra cho thấy; khác biệt nằm ở chỗ lớp nào phải biết về chúng.',
    ],
  ),

  when_to_use: prose(
    [
      'Pick Active Record when objects mirror tables closely, logic is simple, and development speed matters most: admin tools, CRUD services, prototypes. Pick Data Mapper when:',
      [
        'the domain model is rich and its shape differs from the schema;',
        'you want to test business rules without a database;',
        'the schema is shared or legacy and you cannot design it around your objects.',
      ],
    ],
    [
      'Hãy chọn Active Record khi đối tượng gần như phản chiếu bảng, logic đơn giản, và tốc độ phát triển là quan trọng nhất: công cụ quản trị, dịch vụ CRUD, bản mẫu. Hãy chọn Data Mapper khi:',
      [
        'mô hình nghiệp vụ phong phú và hình dạng của nó khác với lược đồ;',
        'bạn muốn kiểm thử quy tắc nghiệp vụ mà không cần cơ sở dữ liệu;',
        'lược đồ được dùng chung hoặc là hệ thống cũ, và bạn không thể thiết kế nó quanh các đối tượng của mình.',
      ],
    ],
  ),

  pitfalls: prose(
    [
      [
        'Active Record fat models: as rules grow, one class mixes validation, callbacks, queries and business logic, and becomes hard to test.',
        'Hidden queries: a property access that silently triggers lazy loading inside a loop issues hundreds of queries. Load related data eagerly when you know you need it.',
        'No identity map: two copies of the same row in one session, each changed differently, and the last save wins.',
        'Mapper leakage: domain classes annotated with column names or returning ORM query objects have quietly become Active Records again.',
      ],
    ],
    [
      [
        'Model béo phì kiểu Active Record: khi quy tắc nhiều lên, một lớp trộn lẫn kiểm tra hợp lệ, callback, truy vấn và logic nghiệp vụ, trở nên khó kiểm thử.',
        'Truy vấn ẩn: một lần truy cập thuộc tính lặng lẽ kích hoạt tải lười bên trong vòng lặp sẽ phát ra hàng trăm truy vấn. Hãy nạp sẵn dữ liệu liên quan khi biết chắc mình cần.',
        'Không có identity map: hai bản sao của cùng một dòng trong một phiên, mỗi bản bị sửa một kiểu, và lần lưu sau cùng thắng.',
        'Mapper bị rò: lớp nghiệp vụ gắn chú thích tên cột hay trả về đối tượng truy vấn của ORM đã lặng lẽ trở lại thành Active Record.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Active Record compared with Data Mapper', 'So sánh Active Record với Data Mapper'],
      [['Aspect', 'Khía cạnh'], ['Active Record', 'Active Record'], ['Data Mapper', 'Data Mapper']],
      [
        [['Classes per concept', 'Số lớp cho mỗi khái niệm'], ['One', 'Một'], ['Two: object and mapper', 'Hai: đối tượng và mapper']],
        [['Domain knows the database', 'Nghiệp vụ biết cơ sở dữ liệu'], ['Yes', 'Có'], ['No', 'Không']],
        [['Object shape', 'Hình dạng đối tượng'], ['Same as the table', 'Giống hệt bảng'], ['Free', 'Tự do']],
        [['Testing rules', 'Kiểm thử quy tắc'], ['Usually needs a database', 'Thường cần cơ sở dữ liệu'], ['Plain objects', 'Đối tượng thuần']],
      ],
    ),
  ],

  related: ['repository', 'unit-of-work', 'entity-value-object', 'layered'],
  cross: [
    { track: 'design-principles', slug: 'single-responsibility' },
    { track: 'design-patterns', slug: 'proxy' },
    { track: 'system-design', slug: 'caching' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
