import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/separation-of-concerns.py?raw'
import typescript from './code/separation-of-concerns.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'Separation of Concerns, a phrase coined by Edsger Dijkstra, asks that a program be divided into parts that each deal with one concern: one aspect of the problem that can be thought about on its own. Typical concerns are reading input, applying business rules, storing data and presenting results.',
      'The goal is to let a person think about one thing at a time. When the rules for seating guests are tangled with the format of the replies and the wording of the chart, nobody can change one without reading all three. Kept apart, each part can be understood, tested and replaced on its own. This is the same idea as Single Responsibility, seen at a larger scale: SRP asks who requests a change to a class; Separation of Concerns asks which aspect of the whole problem a piece of code is about.',
    ],
    [
      'Tách biệt mối quan tâm, cụm từ do Edsger Dijkstra đặt ra, đòi hỏi chương trình được chia thành các phần, mỗi phần lo một mối quan tâm: một khía cạnh của vấn đề có thể suy nghĩ riêng. Những mối quan tâm thường gặp là đọc dữ liệu vào, áp dụng quy tắc nghiệp vụ, lưu trữ dữ liệu và trình bày kết quả.',
      'Mục đích là để con người nghĩ về từng việc một. Khi quy tắc xếp chỗ khách bị rối vào định dạng của thư hồi đáp và cách viết sơ đồ chỗ ngồi, không ai sửa được một thứ mà không phải đọc cả ba. Khi được tách ra, mỗi phần có thể được hiểu, kiểm thử và thay thế riêng. Đây là cùng ý tưởng với Đơn trách nhiệm, nhìn ở tầm rộng hơn: SRP hỏi ai đòi thay đổi một lớp; Tách biệt mối quan tâm hỏi một đoạn mã thuộc về khía cạnh nào của toàn bộ vấn đề.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A traditional northern homestead is not one big room. The main house faces the yard and holds the ancestors\' altar and the guests. The side house stores rice and tools. The kitchen stands apart, so smoke and fire stay away from the altar. Each building has its own purpose, and a wedding can fill the main house while the kitchen works at full heat without one getting in the other\'s way.',
      'In the code, the wedding planner is laid out the same way. RsvpReader is the gate where replies come in, Seating is the main house where the decisions are made, and SeatingChart is the courtyard where the result is shown.',
    ],
    [
      'Một nếp nhà truyền thống miền Bắc không phải một căn phòng lớn. Nhà trên nhìn ra sân, đặt bàn thờ tổ tiên và tiếp khách. Nhà ngang chứa thóc và nông cụ. Gian bếp đứng riêng, để khói lửa tránh xa bàn thờ. Mỗi nếp nhà có công dụng riêng, và đám cưới có thể kín nhà trên trong khi bếp đỏ lửa hết cỡ mà không bên nào vướng bên nào.',
      'Trong mã, việc chuẩn bị tiệc cưới được bố trí theo cùng cách đó. RsvpReader là cổng nơi thư hồi đáp đi vào, Seating là nhà trên nơi các quyết định được đưa ra, còn SeatingChart là khoảng sân nơi kết quả được bày ra.',
    ],
  ),

  violation: prose(
    [
      'oldSeating splits the reply text, filters the guests who are coming, groups them into tables and writes each line of the chart, all in one function. Three concerns share every line:',
      [
        'a new reply format, say from a spreadsheet, means editing the code that seats guests;',
        'a new rule, such as keeping families together, must be written between parsing and printing;',
        'showing the plan on a screen instead of as text means copying the seating logic.',
      ],
      'The function is short, which hides the problem; it grows quickly once any one concern starts to change.',
    ],
    [
      'oldSeating tách chuỗi thư hồi đáp, lọc những khách sẽ đến, chia họ vào các bàn và viết từng dòng của sơ đồ, tất cả trong một hàm. Ba mối quan tâm cùng chia nhau từng dòng:',
      [
        'một định dạng thư hồi đáp mới, chẳng hạn từ bảng tính, nghĩa là phải sửa phần mã xếp chỗ khách;',
        'một quy tắc mới, như cho cả gia đình ngồi cùng bàn, phải được viết chen giữa phần đọc và phần in;',
        'hiển thị sơ đồ trên màn hình thay vì dạng chữ nghĩa là phải sao chép logic xếp chỗ.',
      ],
      'Hàm này ngắn, nên vấn đề bị che đi; nó phình ra rất nhanh khi bất kỳ mối quan tâm nào bắt đầu thay đổi.',
    ],
  ),

  applying: prose(
    [
      'The refactored design gives each concern its own class and a plain data type to pass between them. RsvpReader turns text into Guest objects in read. Seating turns guests into tables in assign, knowing nothing about text. SeatingChart turns tables into lines in render, knowing nothing about the rules.',
      'In the diagram, data flows left to right through Guest and lists of names; no class reaches back into another. The run shows the benefit: changing the table size from two to three touches only Seating, while the reader and the chart are reused exactly as they were.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc cho mỗi mối quan tâm một lớp riêng và một kiểu dữ liệu đơn giản để chuyển giữa chúng. RsvpReader biến chữ thành các đối tượng Guest trong read. Seating biến khách thành các bàn trong assign, không biết gì về chữ. SeatingChart biến các bàn thành các dòng trong render, không biết gì về quy tắc.',
      'Trong sơ đồ, dữ liệu chảy từ trái sang phải qua Guest và các danh sách tên; không lớp nào thò tay ngược vào lớp khác. Lần chạy cho thấy lợi ích: đổi số người mỗi bàn từ hai lên ba chỉ chạm tới Seating, còn phần đọc và phần sơ đồ được dùng lại y nguyên.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 1, y: 0, role: 'Client' },
      { id: 'reader', label: 'RsvpReader', kind: 'class', x: 0, y: 1, methods: ['+ read(text): Guest[]'], role: 'Input' },
      { id: 'seating', label: 'Seating', kind: 'class', x: 1, y: 1, methods: ['- tableSize: number', '+ assign(guests): string[][]'], role: 'Rules' },
      { id: 'chart', label: 'SeatingChart', kind: 'class', x: 2, y: 1, methods: ['+ render(tables): string[]'], role: 'Display' },
      { id: 'guest', label: 'Guest', kind: 'class', x: 0, y: 2, methods: ['+ name: string', '+ coming: boolean'], role: 'Data' },
    ],
    edges: [
      { from: 'client', to: 'reader', kind: 'associates' },
      { from: 'client', to: 'seating', kind: 'associates' },
      { from: 'client', to: 'chart', kind: 'associates' },
      { from: 'reader', to: 'guest', kind: 'depends', label: 'creates' },
      { from: 'seating', to: 'guest', kind: 'depends', label: 'reads' },
    ],
  },

  in_patterns: prose(
    [
      'Observer separates the code that changes state from the code that reacts to it. Mediator pulls the coordination between several objects into one place, so each object deals only with its own concern. Chain of Responsibility splits the handling of a request into links, each dealing with one kind of case. At the scale of whole applications, layered architectures and model-view separation are this principle drawn as boxes.',
    ],
    [
      'Observer tách phần mã thay đổi trạng thái khỏi phần mã phản ứng với thay đổi ấy. Mediator kéo việc phối hợp giữa nhiều đối tượng về một chỗ, để mỗi đối tượng chỉ lo mối quan tâm của mình. Chain of Responsibility chia việc xử lý một yêu cầu thành các mắt xích, mỗi mắt lo một loại trường hợp. Ở tầm cả ứng dụng, kiến trúc phân tầng và việc tách mô hình khỏi giao diện chính là nguyên lý này được vẽ thành các khối.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Separating by technology instead of by concern: a folder of "all the classes" and one of "all the functions" separates nothing a reader cares about.',
        'Leaky boundaries: if the display layer has to know table sizes, the concerns are only separated on paper.',
        'Too many layers for a small program: three classes for a ten-line script can obscure more than they reveal.',
        'Ignoring cross-cutting concerns: logging, security and errors touch every part; give them a deliberate home rather than scattering them.',
      ],
    ],
    [
      [
        'Tách theo công nghệ thay vì theo mối quan tâm: một thư mục "toàn bộ các lớp" và một thư mục "toàn bộ các hàm" chẳng tách được điều gì người đọc quan tâm.',
        'Đường biên rò rỉ: nếu tầng hiển thị phải biết số người mỗi bàn, các mối quan tâm chỉ được tách trên giấy.',
        'Quá nhiều tầng cho một chương trình nhỏ: ba lớp cho một đoạn mã mười dòng có thể che khuất nhiều hơn là làm sáng tỏ.',
        'Bỏ qua những mối quan tâm cắt ngang: ghi log, bảo mật và xử lý lỗi chạm tới mọi phần; hãy cho chúng một chỗ ở có chủ đích thay vì rải khắp nơi.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['One function or one part per concern', 'Một hàm hay mỗi mối quan tâm một phần'],
      [['Aspect', 'Khía cạnh'], ['Mixed in one place', 'Trộn ở một chỗ'], ['Separated concerns', 'Mối quan tâm được tách']],
      [
        [['First version', 'Phiên bản đầu'], ['Fastest to write', 'Viết nhanh nhất'], ['Needs a data type between parts', 'Cần một kiểu dữ liệu giữa các phần']],
        [['Changing one concern', 'Thay đổi một mối quan tâm'], ['Read and risk all of them', 'Phải đọc và đụng tới tất cả'], ['Touch one part', 'Chạm tới một phần']],
        [['Reusing a part', 'Dùng lại một phần'], ['Copy and trim', 'Sao chép rồi cắt bớt'], ['Use it as it is', 'Dùng nguyên như vậy']],
        [['Testing the rules', 'Kiểm thử quy tắc'], ['Through text in and text out', 'Qua chữ vào và chữ ra'], ['With plain objects', 'Với các đối tượng đơn giản']],
      ],
    ),
  ],

  related: ['single-responsibility', 'coupling-cohesion', 'encapsulation', 'kiss'],
  cross: [
    { track: 'software-architecture', slug: 'layered' },
    { track: 'software-architecture', slug: 'mvc-mvp-mvvm' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
