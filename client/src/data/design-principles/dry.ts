import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/dry.py?raw'
import typescript from './code/dry.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'DRY, short for "Don\'t Repeat Yourself", was put by Andy Hunt and Dave Thomas as: every piece of knowledge must have a single, unambiguous, authoritative representation within a system. The word that matters is knowledge. DRY is not mainly about lines of code that look alike; it is about decisions, rules and facts that must stay the same everywhere they are used.',
      'When one rule lives in two places, the two copies will drift. Someone changes one and does not know about the other, and from then on the program disagrees with itself. The bug is rarely in either copy; it is in the gap between them. Giving each rule one home means a change is made once, and everyone who relies on the rule sees the same answer.',
    ],
    [
      'DRY, viết tắt của "Don\'t Repeat Yourself" (đừng lặp lại), được Andy Hunt và Dave Thomas phát biểu là: mỗi phần kiến thức phải có một cách biểu diễn duy nhất, rõ ràng và chính thức trong hệ thống. Chữ quan trọng là kiến thức. DRY không chủ yếu nói về những dòng mã trông giống nhau; nó nói về các quyết định, quy tắc và sự thật phải giống nhau ở mọi nơi chúng được dùng.',
      'Khi một quy tắc sống ở hai nơi, hai bản sao sẽ dần lệch nhau. Ai đó sửa một bản mà không biết bản kia, và từ đó chương trình tự mâu thuẫn với chính nó. Lỗi hiếm khi nằm trong bản nào; nó nằm ở khoảng hở giữa hai bản. Cho mỗi quy tắc một chỗ ở duy nhất nghĩa là mỗi thay đổi chỉ làm một lần, và mọi nơi dựa vào quy tắc đều thấy cùng một câu trả lời.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A folk tale travels by word of mouth. The story of Tấm and Cám is told in every village, but each teller adds or drops a scene, and after a few generations one village ends it with forgiveness and the next with revenge. Nobody lied; the copies simply drifted because there was no single book to check against.',
      'In the code below, the market fee is such a tale. The invoice and the daily report each told their own version, and when the rate changed only one of them heard. MarketFee is the written book: one class holds the rate and the rule, and both the invoice and the report read from it.',
    ],
    [
      'Truyện cổ tích đi từ miệng người này sang người khác. Chuyện Tấm Cám được kể ở mọi làng, nhưng mỗi người kể thêm hoặc bớt một đoạn, và sau vài thế hệ làng này kết bằng sự tha thứ còn làng kia kết bằng báo thù. Không ai nói dối; các bản sao chỉ đơn giản trôi dạt, vì không có một cuốn sách chung để đối chiếu.',
      'Trong đoạn mã bên dưới, phí chợ chính là một câu chuyện như thế. Hóa đơn và báo cáo cuối ngày mỗi bên kể một phiên bản, và khi mức phí đổi thì chỉ một bên được nghe. MarketFee là cuốn sách được viết ra: một lớp giữ mức phí và quy tắc, còn hóa đơn và báo cáo đều đọc từ đó.',
    ],
  ),

  violation: prose(
    [
      'OldInvoice computes the fee at 8% because the market board raised it. OldDailyReport still computes it at 10%, because whoever changed the invoice never saw the report. The run prints 16k on one line and 20k on the next for the same sale. Duplicated knowledge causes three kinds of cost:',
      [
        'every change must find every copy, and the search has no end condition;',
        'reviews cannot catch a copy nobody touched;',
        'the inconsistency surfaces far from its cause, here in the bookkeeping at the end of the month.',
      ],
    ],
    [
      'OldInvoice tính phí 8% vì ban quản lý chợ đã đổi mức phí. OldDailyReport vẫn tính 10%, vì người sửa hóa đơn chưa bao giờ nhìn thấy báo cáo. Lần chạy in ra 16k ở dòng này và 20k ở dòng sau cho cùng một giao dịch. Kiến thức bị lặp gây ra ba loại chi phí:',
      [
        'mỗi thay đổi phải tìm ra mọi bản sao, và việc tìm kiếm không có điểm dừng;',
        'buổi duyệt mã không thể bắt được một bản sao mà chẳng ai chạm tới;',
        'sự bất nhất lộ ra ở xa nguyên nhân của nó, ở đây là trong sổ sách cuối tháng.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored design gives the rule one owner. MarketFee holds the rate and exposes feeFor. Invoice uses it in total, and DailyReport uses it in feesCollected. Neither of them knows the rate any more; they only know whom to ask.',
      'In the diagram, both arrows converge on MarketFee. That convergence is what DRY looks like on paper: one box per piece of knowledge, with everything that depends on it pointing in. When the board changes the rate again, one constant changes, and the invoice and the report cannot disagree.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc giao quy tắc cho một chủ duy nhất. MarketFee giữ mức phí và cung cấp feeFor. Invoice dùng nó trong total, còn DailyReport dùng nó trong feesCollected. Không bên nào còn biết mức phí là bao nhiêu; chúng chỉ biết phải hỏi ai.',
      'Trong sơ đồ, cả hai mũi tên cùng hội tụ về MarketFee. Sự hội tụ đó là hình dạng của DRY trên giấy: mỗi phần kiến thức một chiếc hộp, và mọi thứ phụ thuộc vào nó đều trỏ vào trong. Khi ban quản lý lại đổi mức phí, chỉ một hằng số thay đổi, và hóa đơn với báo cáo không thể nói khác nhau được nữa.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 1, y: 0, role: 'Client' },
      { id: 'invoice', label: 'Invoice', kind: 'class', x: 0, y: 1, methods: ['+ total(amount): number'], role: 'User of the rule' },
      { id: 'report', label: 'DailyReport', kind: 'class', x: 2, y: 1, methods: ['+ feesCollected(amounts): number'], role: 'User of the rule' },
      { id: 'fee', label: 'MarketFee', kind: 'class', x: 1, y: 2, methods: ['- RATE_PERCENT: number', '+ feeFor(amount): number'], role: 'Single source' },
    ],
    edges: [
      { from: 'client', to: 'invoice', kind: 'associates' },
      { from: 'client', to: 'report', kind: 'associates' },
      { from: 'invoice', to: 'fee', kind: 'associates', label: 'asks' },
      { from: 'report', to: 'fee', kind: 'associates', label: 'asks' },
    ],
  },

  in_patterns: prose(
    [
      'Template Method writes the shared skeleton of an algorithm once in a base class, so subclasses supply only the steps that differ. Flyweight keeps shared state in one object that many others point to, instead of copying it into each. Prototype lets a configured object be cloned, so the knowledge of how to set it up lives in one instance rather than in every constructor call.',
    ],
    [
      'Template Method viết bộ khung chung của một thuật toán một lần trong lớp cha, để lớp con chỉ cung cấp những bước khác biệt. Flyweight giữ trạng thái dùng chung trong một đối tượng mà nhiều đối tượng khác trỏ tới, thay vì sao chép vào từng cái. Prototype cho phép nhân bản một đối tượng đã cấu hình sẵn, để kiến thức về cách dựng nó nằm trong một thể hiện thay vì trong mọi lời gọi hàm tạo.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Merging code that only looks alike: two rules that happen to share a formula today may change for different reasons tomorrow. Joining them creates coupling, not reuse.',
        'The wrong abstraction: a shared helper that grows flags for every caller is worse than the duplication it replaced. Some repetition is cheaper.',
        'Waiting for a third copy: the "rule of three" is a useful brake. Two copies may be coincidence; three usually mean shared knowledge.',
        'Forgetting non-code copies: the same fact in code, a config file and the documentation is still duplication. Generate one from the other when you can.',
      ],
    ],
    [
      [
        'Gộp những đoạn mã chỉ trông giống nhau: hai quy tắc hôm nay tình cờ cùng công thức có thể ngày mai thay đổi vì những lý do khác nhau. Gộp chúng tạo ra sự ràng buộc, không phải sự dùng lại.',
        'Lớp trừu tượng sai: một hàm dùng chung mọc thêm cờ cho từng nơi gọi còn tệ hơn sự lặp lại mà nó thay thế. Đôi khi lặp lại lại rẻ hơn.',
        'Chờ bản sao thứ ba: "quy tắc ba lần" là một chiếc phanh hữu ích. Hai bản sao có thể là trùng hợp; ba bản thường có nghĩa là kiến thức dùng chung.',
        'Quên những bản sao ngoài mã: cùng một sự thật nằm trong mã, trong tệp cấu hình và trong tài liệu vẫn là lặp lại. Hãy sinh cái này từ cái kia khi có thể.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Copies or a single source', 'Nhiều bản sao hay một nguồn duy nhất'],
      [['Aspect', 'Khía cạnh'], ['Copied rule', 'Quy tắc bị sao chép'], ['Single source', 'Một nguồn duy nhất']],
      [
        [['Changing the rule', 'Thay đổi quy tắc'], ['Find and edit every copy', 'Tìm và sửa mọi bản sao'], ['Edit one place', 'Sửa một chỗ']],
        [['Risk of disagreement', 'Nguy cơ mâu thuẫn'], ['Grows with each copy', 'Tăng theo từng bản sao'], ['None', 'Không có']],
        [['Coupling between users', 'Ràng buộc giữa các nơi dùng'], ['None', 'Không có'], ['All depend on the source', 'Tất cả phụ thuộc vào nguồn']],
        [['Rules that later diverge', 'Quy tắc về sau tách ra'], ['Easy to change apart', 'Dễ sửa riêng'], ['Must be split again', 'Phải tách ra lại']],
      ],
    ),
  ],

  related: ['kiss', 'single-responsibility', 'encapsulation', 'coupling-cohesion'],
  cross: [
    { track: 'design-patterns', slug: 'template-method' },
    { track: 'software-architecture', slug: 'ubiquitous-language' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
