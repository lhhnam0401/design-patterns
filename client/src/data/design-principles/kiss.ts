import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/kiss.py?raw'
import typescript from './code/kiss.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'KISS, "Keep It Simple", asks for the simplest design that solves the problem in front of you. Simple does not mean easy or crude. It means few moving parts, each with an obvious job, so that a reader can hold the whole thing in their head and see that it is correct.',
      'Complexity is a cost paid every time the code is read, changed or debugged, and code is read far more often than it is written. Every extra class, layer or configuration option must earn its place by solving a problem the program actually has. When it does not, it hides bugs instead of preventing them, because the reader\'s attention is spent on structure rather than on behaviour.',
    ],
    [
      'KISS, "Keep It Simple" (giữ mọi thứ đơn giản), đòi hỏi thiết kế đơn giản nhất giải quyết được vấn đề trước mắt. Đơn giản không có nghĩa là dễ dãi hay thô sơ. Nó có nghĩa là ít bộ phận chuyển động, mỗi bộ phận có một việc rõ ràng, để người đọc có thể giữ cả hệ thống trong đầu và thấy nó đúng.',
      'Sự phức tạp là một chi phí phải trả mỗi lần mã được đọc, sửa hay gỡ lỗi, và mã được đọc nhiều hơn được viết rất nhiều. Mỗi lớp, mỗi tầng hay mỗi tùy chọn cấu hình thêm vào đều phải chứng minh được chỗ đứng bằng cách giải quyết một vấn đề chương trình thực sự gặp. Khi không làm được vậy, nó che giấu lỗi thay vì ngăn lỗi, vì sự chú ý của người đọc bị tiêu vào cấu trúc thay vì vào hành vi.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The carrying pole is one length of bamboo and two baskets on ropes. With it a market woman carries vegetables, rice, a stove or a child across a city, up steps and through alleys no cart can enter. Nobody would replace it with a motorised trolley to move ten kilos of greens: the trolley needs fuel, parts and a road, and it fails in more ways.',
      'In the code below, the "before" version is the trolley: a strategy interface, a registry and a context object to divide one bill evenly. The "after" version is the pole: a single Bill class that adds items, totals them and splits the total.',
    ],
    [
      'Chiếc đòn gánh chỉ là một đoạn tre và hai chiếc thúng treo bằng quang. Với nó, người bán hàng gánh rau, gạo, bếp lò hay cả đứa trẻ đi khắp thành phố, lên bậc thềm và vào những con ngõ xe đẩy không lọt. Không ai thay nó bằng một chiếc xe đẩy có động cơ chỉ để chở mười cân rau: xe cần xăng, phụ tùng và đường đi, và nó hỏng theo nhiều cách hơn.',
      'Trong đoạn mã bên dưới, phiên bản "trước" là chiếc xe đẩy: một interface chiến lược, một sổ đăng ký và một đối tượng ngữ cảnh chỉ để chia đều một hóa đơn. Phiên bản "sau" là chiếc đòn gánh: một lớp Bill duy nhất thêm món, cộng tổng và chia tổng ra.',
    ],
  ),

  violation: prose(
    [
      'The before code has four types and a registration step to compute total divided by people. A reader must follow the name "equal" through the registry to the factory to the strategy before finding the one line that does the work. That line has a bug: it rounds every share down, so a 242k bill collects only 240k. The structure did not cause the bug, but it hid it:',
      [
        'the arithmetic is three hops away from where the bill is split;',
        'the extension point was built for strategies nobody has asked for;',
        'a test of the split needs a registry and a context just to reach the maths.',
      ],
    ],
    [
      'Mã phiên bản trước có bốn kiểu và một bước đăng ký chỉ để tính tổng chia cho số người. Người đọc phải lần theo cái tên "equal" qua sổ đăng ký, tới hàm tạo, tới chiến lược, rồi mới thấy một dòng làm việc thật. Dòng ấy có lỗi: nó làm tròn xuống mọi phần, nên hóa đơn 242k chỉ thu được 240k. Cấu trúc không gây ra lỗi, nhưng nó che lỗi đi:',
      [
        'phép tính nằm cách chỗ chia hóa đơn ba bước nhảy;',
        'điểm mở rộng được xây cho những chiến lược chưa ai yêu cầu;',
        'kiểm thử việc chia cần dựng cả sổ đăng ký lẫn ngữ cảnh chỉ để chạm tới phép toán.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored design is one class. Bill keeps its items, addItem adds one, total sums them and splitEvenly divides the total, giving the leftover thousands to the first few people so the shares add up. Everything needed to check correctness fits on one screen, and the rounding rule is written where the split happens.',
      'The diagram is deliberately small: one box with four operations. If a second way of splitting ever arrives, such as by what each person ordered, that is the moment to consider a strategy; the simple class is easy to refactor because there is so little of it.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc chỉ có một lớp. Bill giữ các món, addItem thêm một món, total cộng tổng và splitEvenly chia tổng, dồn phần nghìn lẻ cho vài người đầu để các phần cộng lại vừa đủ. Mọi thứ cần để kiểm tra tính đúng đắn nằm gọn trên một màn hình, và quy tắc làm tròn được viết ngay ở chỗ chia.',
      'Sơ đồ cố tình nhỏ: một chiếc hộp với bốn thao tác. Nếu sau này xuất hiện cách chia thứ hai, như chia theo món mỗi người gọi, đó mới là lúc cân nhắc một chiến lược; lớp đơn giản dễ tái cấu trúc vì nó có quá ít thứ.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'bill', label: 'Bill', kind: 'class', x: 2, y: 0, methods: ['- items: [name, price][]', '+ addItem(name, price): Bill', '+ total(): number', '+ splitEvenly(people): number[]'], role: 'The whole design' },
    ],
    edges: [
      { from: 'client', to: 'bill', kind: 'associates', label: 'splits' },
    ],
  },

  in_patterns: prose(
    [
      'Patterns are tools for complexity that already exists, and KISS is the reminder not to reach for them early. Facade is the pattern most aligned with it: it puts a simple entry point in front of a complicated subsystem, so callers see a pole even when there is machinery behind it. Many other patterns add a level of indirection; each one should be weighed against the plain code it replaces.',
    ],
    [
      'Mẫu thiết kế là công cụ cho sự phức tạp đã tồn tại, còn KISS là lời nhắc đừng với lấy chúng quá sớm. Facade là mẫu gần với nguyên lý này nhất: nó đặt một lối vào đơn giản phía trước một hệ thống con phức tạp, để nơi gọi chỉ thấy chiếc đòn gánh dù phía sau có cả bộ máy. Nhiều mẫu khác thêm một tầng gián tiếp; mỗi tầng như vậy nên được cân với đoạn mã giản dị mà nó thay thế.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Confusing simple with short: a clever one-liner can be harder to read than five plain lines. Optimise for the reader.',
        'Pushing complexity elsewhere: a simple API over a tangled implementation is fine; a simple API that forces every caller to handle the hard cases is not.',
        'Ignoring real requirements: if the problem truly has five cases, a design with one is not simple, it is wrong.',
        'Using it as a veto: "keep it simple" should start a discussion about cost, not end one about a structure the code genuinely needs.',
      ],
    ],
    [
      [
        'Nhầm đơn giản với ngắn: một dòng mã khéo léo có thể khó đọc hơn năm dòng mộc mạc. Hãy tối ưu cho người đọc.',
        'Đẩy sự phức tạp sang chỗ khác: một API đơn giản bọc ngoài phần cài đặt rối rắm là ổn; một API đơn giản buộc mọi nơi gọi phải tự xử lý những trường hợp khó thì không.',
        'Bỏ qua yêu cầu thật: nếu vấn đề thực sự có năm trường hợp, một thiết kế chỉ có một không phải là đơn giản, mà là sai.',
        'Dùng nó như quyền phủ quyết: "giữ cho đơn giản" nên mở đầu một cuộc bàn về chi phí, chứ không chấm dứt cuộc bàn về một cấu trúc mã thực sự cần.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Plain code or a flexible framework', 'Mã giản dị hay khung linh hoạt'],
      [['Aspect', 'Khía cạnh'], ['Plain class', 'Lớp giản dị'], ['Strategy, registry and context', 'Chiến lược, sổ đăng ký và ngữ cảnh']],
      [
        [['Reading it', 'Đọc hiểu'], ['One screen', 'Một màn hình'], ['Several files and hops', 'Nhiều tệp và nhiều bước nhảy']],
        [['Finding a bug', 'Tìm lỗi'], ['Logic in plain sight', 'Logic nằm ngay trước mắt'], ['Logic behind indirection', 'Logic khuất sau các tầng gián tiếp']],
        [['A second variant', 'Biến thể thứ hai'], ['Needs a refactor', 'Cần tái cấu trúc'], ['Register a new class', 'Đăng ký một lớp mới']],
        [['Testing', 'Kiểm thử'], ['Call the method', 'Gọi phương thức'], ['Build the whole chain first', 'Phải dựng cả chuỗi trước']],
      ],
    ),
  ],

  related: ['yagni', 'dry', 'separation-of-concerns', 'encapsulation'],
  cross: [
    { track: 'design-patterns', slug: 'facade' },
    { track: 'software-architecture', slug: 'modular-monolith' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
