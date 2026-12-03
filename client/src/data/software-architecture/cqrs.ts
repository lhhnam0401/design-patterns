import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/cqrs.py?raw'
import typescript from './code/cqrs.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Command Query Responsibility Segregation, CQRS, uses one model to change data and a different model, or several, to read it. The name was coined by Greg Young around 2010, building on Bertrand Meyer\'s older rule that a method should either change state or return a value, never both. CQRS applies that rule to a whole part of a system rather than to one method.',
      'The reason is that writing and reading pull a model in opposite directions. Writes need rules, validation and consistency: you may only spend what the fund holds. Reads need speed and convenience: show each household\'s total, sorted, on one screen. A single model trying to do both ends up with complex queries over tables designed for rules, or rules scattered across tables designed for screens.',
    ],
    [
      'Tách trách nhiệm lệnh và truy vấn, viết tắt là CQRS, dùng một mô hình để thay đổi dữ liệu và một mô hình khác, hoặc nhiều mô hình khác, để đọc dữ liệu. Cái tên được Greg Young đặt ra quanh năm 2010, dựa trên quy tắc cũ hơn của Bertrand Meyer rằng một phương thức hoặc thay đổi trạng thái, hoặc trả về một giá trị, không bao giờ làm cả hai. CQRS áp dụng quy tắc đó cho cả một phần của hệ thống chứ không chỉ cho một phương thức.',
      'Lý do là việc ghi và việc đọc kéo mô hình về hai hướng ngược nhau. Việc ghi cần quy tắc, kiểm tra hợp lệ và tính nhất quán: chỉ được chi số tiền mà quỹ đang có. Việc đọc cần tốc độ và sự tiện lợi: hiển thị tổng đóng góp của từng hộ, đã sắp xếp, trên một màn hình. Một mô hình duy nhất cố làm cả hai sẽ kết thúc với những câu truy vấn phức tạp trên các bảng được thiết kế cho quy tắc, hoặc những quy tắc rải rác trên các bảng được thiết kế cho màn hình.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A village fund for repairing the well or buying a new festival drum has a treasurer who keeps the ledger. Only the treasurer writes in it, and every entry is checked: is the amount real, is there enough money for this expense? Villagers do not read the ledger. They read the notice board at the communal house, where the treasurer copies a tidy list of who gave how much and what the money was spent on.',
      'The ledger is the write model, shaped for correctness. The notice board is a read model, shaped for the question villagers actually ask. Copying from one to the other takes a little time, so the board may lag behind the ledger for an afternoon, and that is acceptable. If the elders want a different view, say a yearly summary, the treasurer can draw a second board from the same ledger.',
    ],
    [
      'Quỹ làng để sửa giếng hay sắm trống hội mới có một thủ quỹ giữ sổ. Chỉ thủ quỹ được ghi vào sổ, và mọi khoản ghi đều được kiểm tra: số tiền có thật không, quỹ có đủ cho khoản chi này không? Dân làng không đọc sổ quỹ. Họ đọc bảng công khai ở đình, nơi thủ quỹ chép lại một danh sách gọn gàng ai đã góp bao nhiêu và tiền đã được chi vào việc gì.',
      'Sổ quỹ là mô hình ghi, được định hình cho sự chính xác. Bảng công khai là mô hình đọc, được định hình theo đúng câu hỏi dân làng hay hỏi. Việc chép từ sổ sang bảng mất một chút thời gian, nên bảng có thể chậm hơn sổ một buổi chiều, và điều đó chấp nhận được. Nếu các cụ muốn một cách xem khác, chẳng hạn bản tổng kết theo năm, thủ quỹ có thể kẻ thêm bảng thứ hai từ chính cuốn sổ ấy.',
    ],
  ),

  how_it_works: prose(
    [
      'On the command side, a request such as Spend is handled by the write model, which loads what it needs, checks the rules and either refuses or records the change. It returns little more than success or failure. On the query side, requests go to read models: denormalised views, often one per screen or report, that can be answered with a simple lookup.',
      'Something must keep read models up to date. In the simplest form, the command handler updates the views in the same transaction. More often, the write side emits events, and projections apply each event to their view, synchronously in-process as in the code below, or asynchronously through a queue, which makes the read side eventually consistent.',
      'The two sides may share a database with different tables, or use different stores entirely: a relational database for writes and a search index or cache for reads. Each side can then be scaled on its own, which matters when reads outnumber writes a hundred to one.',
    ],
    [
      'Ở phía lệnh, một yêu cầu như Spend được mô hình ghi xử lý: nó nạp những gì cần, kiểm tra quy tắc, rồi hoặc từ chối hoặc ghi nhận thay đổi. Nó trả về không gì nhiều hơn thành công hay thất bại. Ở phía truy vấn, yêu cầu đi tới các mô hình đọc: những bảng xem đã phi chuẩn hóa, thường mỗi màn hình hay mỗi báo cáo một bảng, có thể trả lời chỉ bằng một lần tra cứu đơn giản.',
      'Phải có thứ gì đó giữ cho mô hình đọc luôn cập nhật. Ở dạng đơn giản nhất, bộ xử lý lệnh cập nhật các bảng xem ngay trong cùng một giao dịch. Thường gặp hơn, phía ghi phát ra sự kiện, và các projection áp từng sự kiện vào bảng xem của mình, hoặc đồng bộ ngay trong tiến trình như đoạn mã dưới đây, hoặc bất đồng bộ qua một hàng đợi, khiến phía đọc chỉ nhất quán sau cùng.',
      'Hai phía có thể dùng chung một cơ sở dữ liệu với các bảng khác nhau, hoặc dùng hẳn những kho khác nhau: cơ sở dữ liệu quan hệ cho việc ghi, chỉ mục tìm kiếm hay bộ đệm cho việc đọc. Khi đó mỗi phía có thể được mở rộng riêng, điều rất đáng kể khi số lần đọc gấp trăm lần số lần ghi.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'villager', label: 'Villager', kind: 'client', x: 0, y: 1 },
        { id: 'commands', label: 'Command handler', kind: 'component', x: 1, y: 0, detail: ['Contribute, Spend'] },
        { id: 'ledger', label: 'TreasurerLedger', kind: 'domain', x: 2, y: 0, detail: ['rules, balance'] },
        { id: 'events', label: 'Fund facts', kind: 'queue', x: 3, y: 0 },
        { id: 'projector', label: 'Projections', kind: 'component', x: 3, y: 1 },
        { id: 'board', label: 'NoticeBoard view', kind: 'database', x: 2, y: 2, detail: ['read model'] },
        { id: 'queries', label: 'Query handler', kind: 'component', x: 1, y: 2 },
      ],
      edges: [
        { from: 'villager', to: 'commands', kind: 'request', label: 'command' },
        { from: 'commands', to: 'ledger', kind: 'request' },
        { from: 'ledger', to: 'events', kind: 'async', label: 'emits' },
        { from: 'events', to: 'projector', kind: 'async' },
        { from: 'projector', to: 'board', kind: 'data', label: 'update' },
        { from: 'villager', to: 'queries', kind: 'request', label: 'query' },
        { from: 'queries', to: 'board', kind: 'data', label: 'read' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The diagram is a loop with two entrances. Commands enter at the top and only ever reach the ledger. Queries enter at the bottom and only ever reach the view. The only path between the two sides runs through the facts and the projections on the right, and that path is where the delay of eventual consistency lives.',
    ],
    [
      'Sơ đồ là một vòng khép kín có hai lối vào. Lệnh đi vào ở phía trên và chỉ bao giờ chạm tới sổ quỹ. Truy vấn đi vào ở phía dưới và chỉ bao giờ chạm tới bảng xem. Con đường duy nhất nối hai phía chạy qua các sự việc và các projection ở bên phải, và đó cũng là nơi độ trễ của tính nhất quán sau cùng xuất hiện.',
    ],
  ),

  when_to_use: prose(
    [
      'CQRS earns its complexity when:',
      [
        'reads and writes have very different shapes or loads, such as a busy dashboard over a rule-heavy domain;',
        'several screens need the same data organised in incompatible ways;',
        'you already use events or event sourcing, which makes projections natural.',
      ],
      'For plain create, read, update and delete screens, one model is simpler, and splitting it only doubles the code.',
    ],
    [
      'CQRS xứng với độ phức tạp của nó khi:',
      [
        'việc đọc và việc ghi có hình dạng hoặc tải rất khác nhau, như một bảng điều khiển đông người xem đặt trên một miền nghiệp vụ nhiều quy tắc;',
        'nhiều màn hình cần cùng một dữ liệu nhưng sắp xếp theo những cách không tương thích với nhau;',
        'bạn đã dùng sự kiện hoặc event sourcing, khiến projection trở nên tự nhiên.',
      ],
      'Với các màn hình tạo, đọc, sửa, xóa thông thường, một mô hình duy nhất đơn giản hơn, và tách đôi chỉ làm lượng mã tăng gấp đôi.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'CQRS everywhere: applying it to every part of a system rather than the few that need it multiplies moving parts.',
        'Ignoring the lag: a user saves and immediately sees the old value on the read side. Show the command result directly, or read your own write from the write side.',
        'Commands that return data: a command handler that also returns a full view drifts back into one model.',
        'Projections that cannot be rebuilt: keep the facts so a view can be dropped and replayed after a bug.',
      ],
    ],
    [
      [
        'CQRS ở khắp mọi nơi: áp dụng nó cho mọi phần của hệ thống thay vì chỉ vài phần thật sự cần sẽ nhân lên số bộ phận chuyển động.',
        'Bỏ qua độ trễ: người dùng vừa lưu xong lại thấy giá trị cũ ở phía đọc. Hãy hiển thị trực tiếp kết quả của lệnh, hoặc đọc lại thứ mình vừa ghi từ phía ghi.',
        'Lệnh trả về dữ liệu: một bộ xử lý lệnh còn trả về cả một bảng xem đầy đủ sẽ trượt dần về lại một mô hình duy nhất.',
        'Projection không dựng lại được: hãy giữ lại các sự việc để một bảng xem có thể bị xóa đi và phát lại sau khi sửa lỗi.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['One model compared with CQRS', 'So sánh một mô hình với CQRS'],
      [['Aspect', 'Khía cạnh'], ['One model', 'Một mô hình'], ['CQRS', 'CQRS']],
      [
        [['Read freshness', 'Độ mới khi đọc'], ['Always current', 'Luôn mới nhất'], ['May lag behind writes', 'Có thể chậm hơn việc ghi']],
        [['Query complexity', 'Độ phức tạp truy vấn'], ['Joins over write tables', 'Join trên các bảng ghi'], ['Simple lookups', 'Tra cứu đơn giản']],
        [['Scaling', 'Mở rộng'], ['Together', 'Cùng nhau'], ['Each side alone', 'Từng phía riêng']],
        [['Code to maintain', 'Lượng mã phải duy trì'], ['Less', 'Ít hơn'], ['Commands, views, projections', 'Lệnh, bảng xem, projection']],
      ],
    ),
  ],

  related: ['event-sourcing', 'event-driven', 'domain-events', 'aggregate', 'service-layer-dto'],
  cross: [
    { track: 'system-design', slug: 'materialized-view' },
    { track: 'system-design', slug: 'consistency-models' },
    { track: 'design-patterns', slug: 'command' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
