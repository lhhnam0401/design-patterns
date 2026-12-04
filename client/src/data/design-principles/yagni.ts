import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/yagni.py?raw'
import typescript from './code/yagni.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'YAGNI, "You Aren\'t Gonna Need It", comes from Extreme Programming: do not build a capability until a real requirement asks for it. Not the configuration option you might want, not the second database you might move to, not the plugin system for customers you do not have yet.',
      'The argument is about cost and probability. A feature built ahead of need costs time to build, and then keeps costing: it must be read, tested, kept working through every later change, and explained to every new member of the team. Meanwhile the guess is often wrong. When the real need finally arrives it rarely matches what was imagined, so the early work is thrown away or, worse, bent to fit. YAGNI is not a ban on design; it is a rule about when to pay for flexibility.',
    ],
    [
      'YAGNI, "You Aren\'t Gonna Need It" (chưa cần thì chưa làm), xuất phát từ Lập trình cực hạn (Extreme Programming): đừng xây một khả năng cho tới khi có yêu cầu thật đòi hỏi nó. Không phải tùy chọn cấu hình bạn có thể sẽ muốn, không phải cơ sở dữ liệu thứ hai bạn có thể sẽ chuyển sang, không phải hệ thống plugin cho những khách hàng bạn chưa có.',
      'Lập luận ở đây là về chi phí và xác suất. Một tính năng xây trước khi cần tốn thời gian để xây, rồi tiếp tục tốn: phải được đọc, kiểm thử, giữ cho chạy được qua mọi thay đổi sau đó, và giải thích cho mọi thành viên mới. Trong khi đó, phỏng đoán thường sai. Khi nhu cầu thật rốt cuộc xuất hiện, nó hiếm khi giống điều đã tưởng tượng, nên phần việc làm sớm bị vứt đi, hoặc tệ hơn, bị bẻ cong cho vừa. YAGNI không cấm thiết kế; nó là quy tắc về thời điểm trả tiền cho sự linh hoạt.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A young couple saving for their first home is tempted to build five rooms at once, for the children, the grandparents and the guests to come. They borrow, the money runs out at the roof, and for years they heat and sweep rooms nobody sleeps in. The old way was to raise a small house on a frame that can take a lean-to later, and to add rooms as the family actually grows.',
      'In the code below, LoyaltyProgram is the five-room house for a tea stall with one rule: ten cups, one free. StampCard is the small house, and it leaves room for growth because it is short enough to change.',
    ],
    [
      'Một đôi vợ chồng trẻ dành dụm cho căn nhà đầu tiên dễ bị cám dỗ xây luôn năm gian, cho con cái, ông bà và khách khứa sau này. Họ vay mượn, tiền cạn khi mới tới mái, và nhiều năm liền họ quét dọn những gian phòng chẳng ai ngủ. Cách của người xưa là dựng một căn nhà nhỏ trên bộ khung có thể thêm chái sau này, và thêm gian khi gia đình thực sự đông lên.',
      'Trong đoạn mã bên dưới, LoyaltyProgram là căn nhà năm gian cho một quán trà đá chỉ có một quy tắc: mười cốc, tặng một cốc. StampCard là căn nhà nhỏ, và nó vẫn chừa chỗ để lớn lên vì nó đủ ngắn để sửa.',
    ],
  ),

  violation: prose(
    [
      'LoyaltyProgram takes a currency, a tier table, a storage backend and a locale. The stall uses none of them: there is one currency, one tier and no storage beyond memory. Yet each option carries a cost:',
      [
        'every reader must work out which parameters matter before trusting the class;',
        'the backend check is a branch nobody can test, because no other backend exists;',
        'when the owner later asks for something real, such as a stamp that expires, the change must thread through options designed for a different future.',
      ],
    ],
    [
      'LoyaltyProgram nhận một loại tiền, một bảng hạng thẻ, một nơi lưu trữ và một ngôn ngữ. Quán không dùng cái nào: chỉ có một loại tiền, một hạng thẻ và không lưu trữ gì ngoài bộ nhớ. Thế nhưng mỗi tùy chọn đều mang một chi phí:',
      [
        'người đọc nào cũng phải tìm ra tham số nào là quan trọng rồi mới tin được lớp này;',
        'phép kiểm tra nơi lưu trữ là một nhánh không ai kiểm thử được, vì không có nơi lưu trữ nào khác tồn tại;',
        'khi chủ quán sau này yêu cầu một thứ có thật, như tem hết hạn, thay đổi ấy phải luồn qua những tùy chọn được thiết kế cho một tương lai khác.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored design keeps exactly what today needs. StampCard counts stamps; stamp adds one, and freeCups divides by ten. The run prints the same result as the larger class, which shows that nothing the stall relies on was lost.',
      'The diagram is one class with one field and two methods. That is not a lack of design. If a second stall joins, or stamps start to expire, the class is small enough to change in minutes, and the change will be shaped by the real request rather than by an early guess.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc giữ đúng những gì hôm nay cần. StampCard đếm số tem; stamp thêm một tem, còn freeCups chia cho mười. Lần chạy in ra cùng kết quả như lớp to kia, cho thấy không có gì quán đang dựa vào bị mất đi.',
      'Sơ đồ chỉ có một lớp với một trường và hai phương thức. Đó không phải là thiếu thiết kế. Nếu có quán thứ hai tham gia, hay tem bắt đầu có hạn dùng, lớp này đủ nhỏ để sửa trong vài phút, và thay đổi sẽ được định hình bởi yêu cầu thật thay vì bởi một phỏng đoán sớm.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'card', label: 'StampCard', kind: 'class', x: 2, y: 0, methods: ['+ stamps: number', '+ stamp(): number', '+ freeCups(): number'], role: 'Today\'s need' },
    ],
    edges: [
      { from: 'client', to: 'card', kind: 'associates', label: 'stamps' },
    ],
  },

  in_patterns: prose(
    [
      'No pattern rests on YAGNI; it is the counterweight to all of them. A Strategy with one strategy, an Abstract Factory with one family or an Observer with one fixed listener is usually YAGNI being broken. The usual advice is to write the direct version first and introduce the pattern when the second variation appears, at which point refactoring towards it is cheap.',
    ],
    [
      'Không có mẫu nào dựa trên YAGNI; nó là đối trọng của tất cả các mẫu. Một Strategy chỉ có một chiến lược, một Abstract Factory chỉ có một họ sản phẩm hay một Observer chỉ có một bên lắng nghe cố định thường là dấu hiệu YAGNI bị vi phạm. Lời khuyên thường gặp là viết phiên bản trực tiếp trước, rồi đưa mẫu vào khi biến thể thứ hai xuất hiện, lúc đó tái cấu trúc sang mẫu rất rẻ.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Skipping what is already known: a requirement written in the contract is not speculative. YAGNI applies to guesses, not to commitments.',
        'Ignoring expensive-to-change decisions: a data format sent to other systems or a public API is hard to change later and deserves thought now.',
        'Neglecting quality: YAGNI cuts features, not tests, naming or clean structure. Simple code is what makes adding later cheap.',
        'Using it to block refactoring: cleaning up the design for today\'s real needs is not building for tomorrow.',
      ],
    ],
    [
      [
        'Bỏ qua điều đã biết chắc: một yêu cầu đã ghi trong hợp đồng không phải là phỏng đoán. YAGNI áp dụng cho những dự đoán, không áp dụng cho những cam kết.',
        'Coi nhẹ những quyết định khó thay đổi: một định dạng dữ liệu gửi sang hệ thống khác hay một API công khai rất khó sửa về sau, nên đáng được suy nghĩ ngay bây giờ.',
        'Xem nhẹ chất lượng: YAGNI cắt tính năng, không cắt kiểm thử, cách đặt tên hay cấu trúc gọn gàng. Chính mã đơn giản làm cho việc thêm sau này trở nên rẻ.',
        'Dùng nó để chặn tái cấu trúc: dọn dẹp thiết kế cho những nhu cầu thật của hôm nay không phải là xây cho ngày mai.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Build now or build when needed', 'Xây ngay hay xây khi cần'],
      [['Aspect', 'Khía cạnh'], ['Built ahead of need', 'Xây trước khi cần'], ['Built when needed', 'Xây khi cần']],
      [
        [['Cost today', 'Chi phí hôm nay'], ['Paid in full', 'Trả đủ'], ['None', 'Không có']],
        [['Cost while unused', 'Chi phí khi chưa dùng'], ['Reading, testing, upkeep', 'Đọc, kiểm thử, bảo trì'], ['None', 'Không có']],
        [['If the guess was right', 'Nếu đoán đúng'], ['Ready when it arrives', 'Sẵn sàng khi nó tới'], ['Some refactoring then', 'Phải tái cấu trúc một chút lúc đó']],
        [['If the guess was wrong', 'Nếu đoán sai'], ['Wasted, or bent to fit', 'Lãng phí, hoặc bị bẻ cho vừa'], ['Nothing lost', 'Không mất gì']],
      ],
    ),
  ],

  related: ['kiss', 'dry', 'open-closed'],
  cross: [
    { track: 'software-architecture', slug: 'modular-monolith' },
    { track: 'system-design', slug: 'scalability' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
