import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/repository.py?raw'
import typescript from './code/repository.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A repository stands between the business code and the place where domain objects are stored. To the business code it looks like a collection: get a household by its identifier, save one, find the households in a hamlet. Behind that interface it builds queries, maps rows to objects and back, and talks to whatever storage the application uses. Martin Fowler catalogued the pattern in 2002, and Eric Evans made it one of the building blocks of domain-driven design.',
      'The point is not to hide SQL for its own sake. It is to let business rules speak only in business terms, so the code that decides whether a birth can be registered never mentions tables, cursors or connection strings, and can be tested with an in-memory collection.',
    ],
    [
      'Repository đứng giữa phần mã nghiệp vụ và nơi lưu các đối tượng nghiệp vụ. Với mã nghiệp vụ, nó trông như một tập hợp: lấy một hộ theo mã, lưu một hộ, tìm các hộ trong một xóm. Phía sau interface đó, nó dựng câu truy vấn, chuyển các dòng dữ liệu thành đối tượng và ngược lại, rồi làm việc với bất kỳ kho lưu trữ nào ứng dụng đang dùng. Martin Fowler đưa mẫu này vào danh mục năm 2002, và Eric Evans biến nó thành một trong những viên gạch nền của thiết kế hướng miền (DDD).',
      'Mục đích không phải là giấu SQL chỉ để giấu. Mục đích là để quy tắc nghiệp vụ chỉ nói bằng ngôn ngữ nghiệp vụ, để đoạn mã quyết định có được khai sinh hay không không bao giờ nhắc tới bảng, con trỏ hay chuỗi kết nối, và có thể kiểm thử bằng một tập hợp nằm trong bộ nhớ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In a village of old, the household registers were kept at the communal house by one keeper. A family that wanted to record a newborn did not open the books themselves. They told the keeper which household, and the keeper found the right book, the right page and the right line, wrote the entry in the proper form and put the book back.',
      'The families are the business code. The keeper is the repository: the only one who knows how the books are arranged, by hamlet or by year. When the commune later moves the registers into a computer, the families still come to the same keeper with the same requests.',
    ],
    [
      'Ở làng xưa, sổ bộ các hộ được cất ở đình và do một người giữ sổ trông coi. Nhà nào muốn khai sinh cho con không tự mở sổ. Họ nói với người giữ sổ là hộ nào, và người ấy tìm đúng quyển, đúng trang, đúng dòng, ghi theo đúng mẫu rồi cất sổ lại.',
      'Các gia đình là mã nghiệp vụ. Người giữ sổ là repository: người duy nhất biết sổ được xếp theo xóm hay theo năm. Khi sau này xã chuyển sổ bộ vào máy tính, các gia đình vẫn đến gặp đúng người giữ sổ với đúng những yêu cầu cũ.',
    ],
  ),

  how_it_works: prose(
    [
      'The repository interface belongs to the domain. Its methods take and return domain objects, and their names come from the business: findByHamlet, not selectWhereColumnEquals. One repository usually serves one aggregate, the cluster of objects that is loaded and saved as a whole.',
      'Each implementation belongs to the infrastructure. In the code below, InMemoryHouseholdRepository keeps objects in a map and suits tests; LedgerBookRepository stores each household as a line of text and does all the conversion itself. VillageOffice receives one of them and calls get, changes the household through its own method, then calls save. It runs the same way with either implementation, and prints the same result.',
    ],
    [
      'Interface của repository thuộc về miền nghiệp vụ. Các phương thức của nó nhận và trả về đối tượng nghiệp vụ, và tên của chúng lấy từ nghiệp vụ: findByHamlet, chứ không phải selectWhereColumnEquals. Mỗi repository thường phục vụ một aggregate, tức là cụm đối tượng được lấy ra và lưu lại cùng nhau.',
      'Mỗi bản hiện thực thuộc về tầng hạ tầng. Trong đoạn mã bên dưới, InMemoryHouseholdRepository giữ đối tượng trong một map và hợp với kiểm thử; LedgerBookRepository lưu mỗi hộ thành một dòng chữ và tự lo toàn bộ việc chuyển đổi. VillageOffice nhận một trong hai, gọi get, thay đổi hộ qua phương thức của chính hộ đó, rồi gọi save. Nó chạy giống hệt nhau với bản hiện thực nào cũng được, và in ra cùng một kết quả.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
        { id: 'office', label: 'VillageOffice', kind: 'class', x: 1, y: 0, methods: ['+ registerBirth(id, name)'], role: 'Service' },
        { id: 'repo', label: 'HouseholdRepository', kind: 'interface', x: 3, y: 0, methods: ['+ get(id): Household', '+ save(household)', '+ findByHamlet(hamlet): Household[]'], role: 'Repository' },
        { id: 'household', label: 'Household', kind: 'class', x: 1, y: 2, methods: ['+ members: string[]', '+ addMember(name)'], role: 'Entity' },
        { id: 'memory', label: 'InMemoryHouseholdRepository', kind: 'class', x: 2, y: 2, role: 'Implementation' },
        { id: 'ledger', label: 'LedgerBookRepository', kind: 'class', x: 4, y: 2, methods: ['- rows: string[]'], role: 'Implementation' },
      ],
      edges: [
        { from: 'client', to: 'office', kind: 'associates' },
        { from: 'office', to: 'repo', kind: 'associates', label: 'uses' },
        { from: 'office', to: 'household', kind: 'depends' },
        { from: 'memory', to: 'repo', kind: 'implements' },
        { from: 'ledger', to: 'repo', kind: 'implements' },
        { from: 'repo', to: 'household', kind: 'depends', label: 'returns' },
      ],
    },
  },

  structure_notes: prose(
    [
      'VillageOffice points only at the HouseholdRepository interface and at Household. The two implementations point up at the interface; nothing points down at them except the code that wires the application together. That is the arrangement that lets the storage change without the service noticing.',
    ],
    [
      'VillageOffice chỉ trỏ tới interface HouseholdRepository và tới Household. Hai bản hiện thực trỏ ngược lên interface; không có gì trỏ xuống chúng ngoài đoạn mã lắp ráp ứng dụng. Chính cách sắp xếp này cho phép thay kho lưu trữ mà lớp dịch vụ không hề hay biết.',
    ],
  ),

  when_to_use: prose(
    [
      'A repository pays off when the domain has real rules worth protecting, when tests should run without a database, or when the same objects are read from more than one store. For screens that only list and edit rows, an ORM or plain queries used directly are simpler, and reports that join many tables are better served by a dedicated query than by loading whole aggregates.',
    ],
    [
      'Repository đáng dùng khi miền nghiệp vụ có quy tắc thực sự cần bảo vệ, khi kiểm thử phải chạy được mà không cần cơ sở dữ liệu, hoặc khi cùng một loại đối tượng được đọc từ nhiều kho. Với những màn hình chỉ liệt kê và sửa các dòng dữ liệu, dùng trực tiếp ORM hay câu truy vấn đơn giản hơn, còn những báo cáo nối nhiều bảng thì nên dùng một truy vấn riêng thay vì nạp cả aggregate.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'A generic repository for every table: an interface with getAll, update and delete for everything says nothing about the domain and lets any code change anything.',
        'Leaking the query language: returning query builders or accepting raw filter strings puts the database back into the business code.',
        'One repository per class instead of per aggregate: saving a line item without its order lets the order break its own rules.',
        'Hiding expensive calls: a findByHamlet that loads every household in the commune looks innocent at the call site. Name and document what is slow.',
      ],
    ],
    [
      [
        'Repository chung cho mọi bảng: một interface có getAll, update và delete cho tất cả không nói gì về nghiệp vụ, lại cho phép đoạn mã nào cũng sửa được mọi thứ.',
        'Để lộ ngôn ngữ truy vấn: trả về bộ dựng truy vấn hay nhận chuỗi lọc thô sẽ đưa cơ sở dữ liệu quay lại mã nghiệp vụ.',
        'Mỗi lớp một repository thay vì mỗi aggregate một repository: lưu riêng một dòng hàng mà không có đơn hàng của nó sẽ khiến đơn hàng phá vỡ chính quy tắc của mình.',
        'Che giấu lời gọi tốn kém: một findByHamlet nạp mọi hộ trong cả xã trông rất vô hại ở chỗ gọi. Hãy đặt tên và ghi chú rõ những gì chậm.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Repository compared with querying directly', 'So sánh repository với truy vấn trực tiếp'],
      [['Aspect', 'Khía cạnh'], ['Direct queries or ORM calls', 'Truy vấn trực tiếp hoặc gọi ORM'], ['Repository', 'Repository']],
      [
        [['Business code reads as', 'Mã nghiệp vụ đọc như'], ['Database operations', 'Các thao tác cơ sở dữ liệu'], ['Operations on a collection', 'Các thao tác trên một tập hợp']],
        [['Testing the rules', 'Kiểm thử quy tắc'], ['Needs a database or heavy mocks', 'Cần cơ sở dữ liệu hoặc giả lập phức tạp'], ['An in-memory implementation', 'Một bản hiện thực trong bộ nhớ']],
        [['Complex reports', 'Báo cáo phức tạp'], ['Natural', 'Tự nhiên'], ['Awkward; use a separate query', 'Gượng ép; nên dùng truy vấn riêng']],
        [['Code to write', 'Lượng mã phải viết'], ['Less', 'Ít hơn'], ['An interface and its mapping', 'Một interface cùng phần chuyển đổi']],
      ],
    ),
  ],

  related: ['unit-of-work', 'aggregate', 'data-mapper-active-record', 'hexagonal'],
  cross: [
    { track: 'design-principles', slug: 'dependency-inversion' },
    { track: 'system-design', slug: 'caching' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
