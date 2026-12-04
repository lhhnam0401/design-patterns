import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/single-responsibility.py?raw'
import typescript from './code/single-responsibility.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'The Single Responsibility Principle says that a class should have one reason to change. "Responsibility" here does not mean one method or one small task. It means one source of change: one group of people whose decisions can force the code to be edited. Robert C. Martin later put it as "gather together the things that change for the same reasons; separate those that change for different reasons."',
      'The principle matters because every edit carries risk. When a class serves several masters, a change requested by one of them can break the behaviour another depends on, and every change needs a review from people who should not have to care. Splitting the class along the lines of who asks for changes keeps each edit small and keeps its effects where they belong.',
    ],
    [
      'Nguyên lý đơn trách nhiệm nói rằng mỗi lớp chỉ nên có một lý do để thay đổi. "Trách nhiệm" ở đây không có nghĩa là một phương thức hay một việc nhỏ. Nó có nghĩa là một nguồn thay đổi: một nhóm người mà quyết định của họ có thể buộc mã phải sửa. Về sau Robert C. Martin diễn đạt lại: "gom những thứ thay đổi vì cùng lý do lại với nhau; tách những thứ thay đổi vì những lý do khác nhau ra".',
      'Nguyên lý này quan trọng vì lần sửa nào cũng có rủi ro. Khi một lớp phục vụ nhiều chủ, một thay đổi do người này yêu cầu có thể làm hỏng hành vi mà người kia đang dựa vào, và lần sửa nào cũng phải nhờ những người lẽ ra không cần bận tâm xem lại. Tách lớp theo đường ranh "ai là người đòi thay đổi" giúp mỗi lần sửa nhỏ gọn và ảnh hưởng của nó nằm đúng chỗ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A phở carrier walks the street with a shoulder pole: a pot of broth at one end, noodles, herbs and bowls at the other. The load sells one thing, and everything on it serves that one thing. If the broth recipe changes, only the pot changes.',
      'Now picture the same carrier also selling lottery tickets and patching bicycle tyres from the pole. The lottery company changes its ticket rules, and the carrier must rearrange the whole load. A new tyre size arrives, and the noodles get pushed aside again. Each trade is reasonable on its own; together they mean the phở suffers whenever someone in another trade changes their mind.',
      'In the code below, the stall is the shoulder pole. The cook answers to the recipe, the ledger to the bookkeeper, and the receipt printer to the customers. The stall only carries the three and hands the order from one to the next.',
    ],
    [
      'Người bán phở gánh đi khắp phố với chiếc đòn gánh: một đầu là nồi nước dùng, đầu kia là bánh phở, rau thơm và bát. Cả gánh chỉ bán một món, và mọi thứ trên gánh đều phục vụ món ấy. Nếu công thức nước dùng thay đổi, chỉ nồi nước dùng thay đổi.',
      'Giờ hãy hình dung người ấy vừa bán phở, vừa bán vé số, vừa vá săm xe đạp trên cùng chiếc gánh. Công ty xổ số đổi quy định vé, người bán phải sắp lại cả gánh. Có cỡ săm mới, bánh phở lại bị dồn sang một bên. Từng nghề riêng thì hợp lý; gộp lại thì món phở chịu thiệt mỗi khi người của nghề khác đổi ý.',
      'Trong đoạn mã bên dưới, quầy phở là chiếc đòn gánh. Người nấu chịu trách nhiệm trước công thức, sổ thu chịu trách nhiệm trước người giữ sổ, máy in hóa đơn chịu trách nhiệm trước khách. Quầy chỉ gánh cả ba và chuyển đơn từ người này sang người kia.',
    ],
  ),

  violation: prose(
    [
      'AllInOneStall picks the broth, sets the price, records the sale and words the receipt, all in one method. Three different people can ask for changes to it:',
      [
        'the cook, who wants a new broth for a new dish;',
        'the bookkeeper, who wants a price list that changes with the season;',
        'the customers, who want the receipt in Vietnamese.',
      ],
      'Each request edits the same method, so each one risks breaking the other two, and the tests for all three must be run again. The class is also hard to reuse: a delivery app that only needs the price list has to take the cooking along with it.',
    ],
    [
      'AllInOneStall chọn nước dùng, định giá, ghi doanh thu và soạn hóa đơn, tất cả trong một phương thức. Có ba người khác nhau có thể đòi sửa nó:',
      [
        'người nấu, muốn một loại nước dùng mới cho món mới;',
        'người giữ sổ, muốn bảng giá thay đổi theo mùa;',
        'khách hàng, muốn hóa đơn viết bằng tiếng Việt.',
      ],
      'Yêu cầu nào cũng sửa đúng một phương thức đó, nên yêu cầu nào cũng có nguy cơ làm hỏng hai việc còn lại, và phải chạy lại kiểm thử của cả ba. Lớp này cũng khó dùng lại: một ứng dụng giao hàng chỉ cần bảng giá cũng phải kéo theo cả phần nấu nướng.',
    ],
  ),

  applying: prose(
    [
      'The refactored design gives each reason to change its own class. PhoCook knows recipes and returns a Bowl. Ledger knows prices and keeps the day\'s takings. ReceiptPrinter knows how a receipt is worded. PhoStall keeps no rules of its own: its serve method asks the cook for a bowl, asks the ledger for the price, and asks the printer for the text.',
      'Read the diagram from PhoStall outward. Its three arrows are its only dependencies, and none of the three classes knows about the others. A Vietnamese receipt is now a change to ReceiptPrinter alone; a seasonal price list touches only Ledger. The output stays exactly the same, which is the point: the principle changes where the code lives, not what it does.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc cho mỗi lý do thay đổi một lớp riêng. PhoCook biết công thức và trả về một Bowl. Ledger biết bảng giá và giữ doanh thu trong ngày. ReceiptPrinter biết hóa đơn được viết thế nào. PhoStall không giữ quy tắc nào của riêng mình: phương thức serve nhờ người nấu làm bát phở, nhờ sổ thu tính giá, rồi nhờ máy in soạn chữ.',
      'Hãy đọc sơ đồ từ PhoStall ra ngoài. Ba mũi tên của nó là toàn bộ phụ thuộc của nó, và ba lớp kia không biết gì về nhau. Hóa đơn tiếng Việt giờ chỉ là thay đổi trong ReceiptPrinter; bảng giá theo mùa chỉ chạm tới Ledger. Kết quả in ra vẫn y hệt, và đó chính là mục đích: nguyên lý thay đổi chỗ mã nằm, chứ không thay đổi việc mã làm.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'stall', label: 'PhoStall', kind: 'class', x: 2, y: 0, methods: ['+ serve(dish, size): string'], role: 'Coordinator' },
      { id: 'cook', label: 'PhoCook', kind: 'class', x: 1, y: 2, methods: ['+ cook(dish, size): Bowl'], role: 'Recipe' },
      { id: 'ledger', label: 'Ledger', kind: 'class', x: 2, y: 2, methods: ['- sales: number[]', '+ record(bowl): number', '+ total(): number'], role: 'Accounts' },
      { id: 'printer', label: 'ReceiptPrinter', kind: 'class', x: 3, y: 2, methods: ['+ formatReceipt(bowl, price): string'], role: 'Wording' },
    ],
    edges: [
      { from: 'client', to: 'stall', kind: 'associates', label: 'orders' },
      { from: 'stall', to: 'cook', kind: 'associates' },
      { from: 'stall', to: 'ledger', kind: 'associates' },
      { from: 'stall', to: 'printer', kind: 'associates' },
    ],
  },

  in_patterns: prose(
    [
      'Several design patterns are this principle applied to one recurring problem. Builder moves the steps of assembling an object out of the object itself. Iterator takes the job of walking a collection away from the collection. Command turns a request into its own object, so the code that decides what to do is separate from the code that does it. Visitor keeps operations that change often outside the classes they work on.',
    ],
    [
      'Nhiều mẫu thiết kế chính là nguyên lý này áp vào một vấn đề lặp lại. Builder đưa các bước lắp ráp một đối tượng ra khỏi chính đối tượng đó. Iterator lấy việc duyệt tập hợp khỏi tay tập hợp. Command biến một yêu cầu thành đối tượng riêng, để phần quyết định làm gì tách khỏi phần thực hiện. Visitor giữ những thao tác hay thay đổi ở bên ngoài các lớp mà chúng xử lý.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Splitting by verb instead of by reason: a class per method gives many tiny classes that still change together. Ask who requests the change, not how many things the class does.',
        'Splitting too early: until two kinds of change have actually arrived, a single class is often clearer. Wait for the second reason before cutting.',
        'Leaving a god coordinator: if PhoStall starts deciding prices again, the old problem returns one level up. Coordinators should delegate, not decide.',
        'Scattering one concept: a rule that changes for one reason, split across three classes, now needs three edits. The principle groups as much as it separates.',
      ],
    ],
    [
      [
        'Tách theo động từ thay vì theo lý do: mỗi phương thức một lớp sẽ sinh ra rất nhiều lớp nhỏ mà vẫn phải sửa cùng nhau. Hãy hỏi ai là người đòi thay đổi, chứ không phải lớp làm bao nhiêu việc.',
        'Tách quá sớm: khi chưa thực sự có hai kiểu thay đổi, một lớp duy nhất thường dễ hiểu hơn. Hãy chờ lý do thứ hai xuất hiện rồi mới tách.',
        'Để lại một lớp điều phối ôm đồm: nếu PhoStall lại bắt đầu tự quyết giá, vấn đề cũ quay lại ở tầng trên. Lớp điều phối nên giao việc, không nên tự quyết.',
        'Rải một khái niệm ra nhiều nơi: một quy tắc chỉ thay đổi vì một lý do mà bị tách vào ba lớp thì nay phải sửa ba chỗ. Nguyên lý này gom lại cũng nhiều như tách ra.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['One class or one per reason', 'Một lớp hay mỗi lý do một lớp'],
      [['Aspect', 'Khía cạnh'], ['All in one class', 'Gộp trong một lớp'], ['One class per reason', 'Mỗi lý do một lớp']],
      [
        [['Reading a small feature', 'Đọc một tính năng nhỏ'], ['Everything in one place', 'Mọi thứ ở một chỗ'], ['Must follow the calls across files', 'Phải lần theo lời gọi qua nhiều tệp']],
        [['A change from one group', 'Thay đổi từ một nhóm người'], ['Risks the other groups\' behaviour', 'Có thể làm hỏng phần của nhóm khác'], ['Stays inside one class', 'Nằm gọn trong một lớp']],
        [['Testing', 'Kiểm thử'], ['Every test sets up everything', 'Kiểm thử nào cũng phải dựng đủ mọi thứ'], ['Each part tested alone', 'Từng phần được kiểm thử riêng']],
        [['Reuse', 'Dùng lại'], ['All or nothing', 'Lấy hết hoặc không lấy gì'], ['Take only the part you need', 'Chỉ lấy phần cần dùng']],
      ],
    ),
  ],

  related: ['separation-of-concerns', 'coupling-cohesion', 'interface-segregation', 'open-closed'],
  cross: [
    { track: 'software-architecture', slug: 'layered' },
    { track: 'software-architecture', slug: 'service-layer-dto' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
