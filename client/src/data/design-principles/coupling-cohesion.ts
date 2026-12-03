import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/coupling-cohesion.py?raw'
import typescript from './code/coupling-cohesion.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'Coupling and cohesion are two measures, named by Larry Constantine in the 1970s, that most other principles try to improve. Cohesion is how strongly the parts inside one module belong together: whether they work on the same data, for the same purpose. Coupling is how much one module depends on another: how many things it knows about it, and how much would break if the other changed.',
      'Good design aims for high cohesion and low coupling at the same time. A cohesive module can be understood as one idea; a loosely coupled one can be changed without a chain of edits elsewhere. The two pull together: when everything about a household lives in Household, nobody else needs to reach in, so the links between modules naturally become few and narrow.',
    ],
    [
      'Độ phụ thuộc và độ gắn kết là hai thước đo, được Larry Constantine đặt tên từ những năm 1970, mà phần lớn các nguyên lý khác đều cố gắng cải thiện. Độ gắn kết là mức độ các phần bên trong một module thuộc về nhau: chúng có làm việc trên cùng dữ liệu, vì cùng mục đích không. Độ phụ thuộc là mức độ một module dựa vào module khác: nó biết bao nhiêu điều về module kia, và bao nhiêu thứ sẽ hỏng nếu module kia thay đổi.',
      'Thiết kế tốt nhắm tới độ gắn kết cao và độ phụ thuộc thấp cùng một lúc. Một module gắn kết có thể được hiểu như một ý tưởng; một module ít phụ thuộc có thể được sửa mà không kéo theo một chuỗi sửa đổi ở nơi khác. Hai điều này kéo nhau đi: khi mọi thứ về một hộ gia đình nằm trong Household, không ai khác cần thò tay vào, nên các mối nối giữa các module tự nhiên trở nên ít và hẹp.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The Vietnamese saying "tối lửa tắt đèn có nhau" describes neighbours who stand by each other when the lights go out. They lend rice, share a ladder, watch each other\'s children. Yet each house still cooks in its own kitchen and keeps its own rice jar. A neighbour asks to borrow; she does not walk in and scoop from the jar.',
      'In the code, each Household is cohesive: its rice, its cooking and its lending live together. Neighbours are coupled only through Lender, a one-method role. Ba\'s house knows that Tu\'s house can lend; it does not know where the rice is kept.',
    ],
    [
      'Câu "tối lửa tắt đèn có nhau" nói về những người hàng xóm đỡ đần nhau lúc khó khăn. Họ cho vay gạo, cho mượn cái thang, trông con giúp nhau. Thế nhưng nhà nào vẫn nấu bếp nhà nấy và giữ hũ gạo của riêng mình. Người hàng xóm hỏi mượn; bà không tự bước vào nhà rồi xúc gạo từ hũ.',
      'Trong mã, mỗi Household có độ gắn kết cao: gạo, việc nấu ăn và việc cho vay nằm cùng một chỗ. Hàng xóm chỉ phụ thuộc nhau qua Lender, một vai trò có đúng một phương thức. Nhà ông Ba biết nhà ông Tư có thể cho vay; nhà ông Ba không biết gạo được cất ở đâu.',
    ],
  ),

  violation: prose(
    [
      'The before code is a bag of helper functions over plain dictionaries. payBills and borrowRice sit side by side though they have nothing to do with each other, which is low cohesion. borrowRice reaches into both households and edits their rice directly, which is high coupling. The consequences show up at once:',
      [
        'nothing stops the lender\'s rice from going negative, as the run shows;',
        'renaming the rice field means editing every helper that touches a house;',
        'there is no single place to read to understand what a household can do.',
      ],
    ],
    [
      'Mã phiên bản trước là một túi hàm tiện ích làm việc trên các dictionary thô. payBills và borrowRice nằm cạnh nhau dù chẳng liên quan gì tới nhau, tức là độ gắn kết thấp. borrowRice thò vào cả hai hộ và sửa thẳng số gạo của họ, tức là độ phụ thuộc cao. Hậu quả lộ ra ngay:',
      [
        'không gì ngăn số gạo của nhà cho vay xuống dưới không, như lần chạy cho thấy;',
        'đổi tên trường rice nghĩa là phải sửa mọi hàm tiện ích có chạm tới một ngôi nhà;',
        'không có một chỗ duy nhất để đọc mà hiểu một hộ gia đình làm được gì.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored design moves everything about one household into Household: its private rice, and the cook, lend and borrowFrom methods that use it. Lender is a narrow interface with one method, lend, which Household implements. borrowFrom takes any Lender, asks it to lend, and adds what it receives.',
      'The diagram shows both measures. Inside the Household box, every method works on the same rice, so cohesion is high. Between households, the only arrow goes through Lender, so coupling is one method wide. The lender decides how much it can spare, and the run never shows negative rice.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc dồn mọi thứ về một hộ vào Household: số gạo riêng tư, cùng các phương thức cook, lend và borrowFrom dùng tới nó. Lender là một interface hẹp với đúng một phương thức lend, được Household cài đặt. borrowFrom nhận bất kỳ Lender nào, nhờ nó cho vay, rồi cộng thêm phần nhận được.',
      'Sơ đồ cho thấy cả hai thước đo. Bên trong hộp Household, mọi phương thức đều làm việc trên cùng số gạo, nên độ gắn kết cao. Giữa các hộ, mũi tên duy nhất đi qua Lender, nên độ phụ thuộc chỉ rộng đúng một phương thức. Nhà cho vay tự quyết mình nhường được bao nhiêu, và lần chạy không bao giờ cho ra số gạo âm.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'house', label: 'Household', kind: 'class', x: 1, y: 0, methods: ['- rice: number', '+ cook(kg): string', '+ lend(kg): number', '+ borrowFrom(neighbour, kg): string'], role: 'Cohesive module' },
      { id: 'lender', label: 'Lender', kind: 'interface', x: 3, y: 0, methods: ['+ lend(kg): number'], role: 'Narrow link' },
    ],
    edges: [
      { from: 'client', to: 'house', kind: 'associates' },
      { from: 'house', to: 'lender', kind: 'implements' },
      { from: 'house', to: 'lender', kind: 'depends', label: 'borrows from' },
    ],
  },

  in_patterns: prose(
    [
      'Mediator lowers coupling among a group of objects by making them talk through one coordinator instead of to each other. Facade gives a subsystem one narrow entry point, so outside code depends on a single class rather than on its internals. Observer lets a subject notify any number of listeners while knowing only a small listener interface, which keeps both sides cohesive and loosely tied.',
    ],
    [
      'Mediator giảm độ phụ thuộc trong một nhóm đối tượng bằng cách cho chúng nói chuyện qua một điều phối viên thay vì nói thẳng với nhau. Facade cho một hệ thống con một lối vào hẹp duy nhất, để mã bên ngoài phụ thuộc vào một lớp thay vì vào phần bên trong. Observer cho một chủ thể báo tin tới bao nhiêu bên lắng nghe cũng được mà chỉ cần biết một interface lắng nghe nhỏ, giữ cho cả hai phía gắn kết và lỏng tay với nhau.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Chasing zero coupling: modules that never depend on anything also never do anything together. Aim for few, explicit and narrow links.',
        'Hidden coupling: shared globals, a common database table or an agreed string format couple modules as tightly as an import, but without showing up in the code.',
        'Cohesion by name only: a class called Household that also sends emails is cohesive in its title, not in its contents.',
        'Splitting too finely: cutting one cohesive idea into many modules just turns internal calls into coupling between them.',
      ],
    ],
    [
      [
        'Đuổi theo độ phụ thuộc bằng không: những module không bao giờ dựa vào gì cũng không bao giờ cùng nhau làm được việc gì. Hãy nhắm tới ít mối nối, rõ ràng và hẹp.',
        'Phụ thuộc ngầm: biến toàn cục dùng chung, một bảng cơ sở dữ liệu chung hay một định dạng chuỗi được thỏa thuận ràng buộc các module chặt như một lệnh import, nhưng không hiện ra trong mã.',
        'Gắn kết chỉ ở cái tên: một lớp tên Household mà còn gửi email thì gắn kết ở tiêu đề, không gắn kết ở nội dung.',
        'Chia quá vụn: cắt một ý tưởng gắn kết ra nhiều module chỉ biến những lời gọi nội bộ thành sự phụ thuộc giữa chúng.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Reading the two measures', 'Đọc hai thước đo'],
      [['Combination', 'Kết hợp'], ['What it looks like', 'Trông như thế nào'], ['What it costs', 'Cái giá phải trả']],
      [
        [['High cohesion, low coupling', 'Gắn kết cao, phụ thuộc thấp'], ['Clear modules, narrow links', 'Module rõ ràng, mối nối hẹp'], ['Some design effort up front', 'Một chút công thiết kế ban đầu']],
        [['High cohesion, high coupling', 'Gắn kết cao, phụ thuộc cao'], ['Good modules that know too much of each other', 'Module tốt nhưng biết quá nhiều về nhau'], ['Changes ripple across modules', 'Thay đổi lan qua nhiều module']],
        [['Low cohesion, low coupling', 'Gắn kết thấp, phụ thuộc thấp'], ['Grab-bags that rarely meet', 'Những túi hỗn hợp hiếm khi gặp nhau'], ['Hard to find anything', 'Khó tìm thấy thứ gì']],
        [['Low cohesion, high coupling', 'Gắn kết thấp, phụ thuộc cao'], ['Tangled helpers over shared data', 'Hàm tiện ích rối rắm trên dữ liệu chung'], ['Every change is risky', 'Thay đổi nào cũng rủi ro']],
      ],
    ),
  ],

  related: ['single-responsibility', 'separation-of-concerns', 'encapsulation', 'law-of-demeter', 'dependency-inversion'],
  cross: [
    { track: 'software-architecture', slug: 'modular-monolith' },
    { track: 'software-architecture', slug: 'bounded-context' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
