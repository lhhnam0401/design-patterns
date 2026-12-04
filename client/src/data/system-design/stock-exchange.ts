import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A stock exchange accepts buy and sell orders from brokers, matches them by price and time, and publishes every trade and every change to the order book. It is unusual among large systems: the core is deliberately a single thread on a single machine per instrument, because matching must be strictly ordered, perfectly fair and fully reproducible, and it must do all that within microseconds.',
      'The design below is for an exchange listing 5,000 instruments, receiving up to a billion orders a day, with matching latency in the tens of microseconds and no tolerance for lost or duplicated trades.',
    ],
    [
      'Sàn giao dịch chứng khoán nhận lệnh mua và bán từ các công ty môi giới, khớp chúng theo giá và thời gian, rồi công bố mọi giao dịch và mọi thay đổi của sổ lệnh. Nó khác thường giữa các hệ thống lớn: phần lõi cố ý chỉ là một luồng trên một máy cho mỗi mã chứng khoán, vì việc khớp lệnh phải có thứ tự chặt chẽ, công bằng tuyệt đối và tái lập được hoàn toàn, và phải làm tất cả những điều đó trong vài micro giây.',
      'Thiết kế dưới đây dành cho một sàn niêm yết 5.000 mã, nhận tới một tỷ lệnh mỗi ngày, độ trễ khớp lệnh vài chục micro giây và không chấp nhận mất hay trùng bất kỳ giao dịch nào.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Accept limit and market orders, and cancellations, from member brokers.',
        'Match orders by price-time priority and report each fill to both sides.',
        'Publish market data: every trade and every change to the book.',
        'Reject orders that fail risk checks, such as exceeding a broker’s credit limit.',
      ]],
      [[
        'Nhận lệnh giới hạn, lệnh thị trường và lệnh hủy từ các công ty môi giới thành viên.',
        'Khớp lệnh theo ưu tiên giá rồi thời gian và báo từng lần khớp cho cả hai bên.',
        'Công bố dữ liệu thị trường: mọi giao dịch và mọi thay đổi của sổ lệnh.',
        'Từ chối lệnh không qua kiểm tra rủi ro, như vượt hạn mức tín dụng của công ty môi giới.',
      ]],
    ),
    non_functional: prose(
      [[
        'Matching latency of tens of microseconds, and, just as important, low variance.',
        'Strict fairness: orders are processed in exactly the order they were sequenced.',
        'Deterministic: replaying the same input gives the same trades, bit for bit.',
        'No acknowledged order or trade is ever lost; failover within seconds.',
      ]],
      [[
        'Độ trễ khớp lệnh vài chục micro giây, và quan trọng không kém là độ dao động thấp.',
        'Công bằng tuyệt đối: lệnh được xử lý đúng theo thứ tự đã được đánh số.',
        'Tất định: phát lại cùng đầu vào cho ra cùng các giao dịch, giống hệt từng bit.',
        'Không lệnh hay giao dịch nào đã xác nhận bị mất; chuyển dự phòng trong vài giây.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Average order rate', 'Tốc độ lệnh trung bình'], ['~43,000 / s', '~43.000 / giây'], ['1 billion orders over a 6.5-hour session (23,400 s).', '1 tỷ lệnh trong một phiên 6,5 giờ (23.400 giây).']),
      figure(['Peak order rate', 'Tốc độ lệnh cao điểm'], ['~500,000 / s', '~500.000 / giây'], ['Opening and closing minutes run more than ten times the average.', 'Những phút mở cửa và đóng cửa cao gấp hơn mười lần trung bình.']),
      figure(['Order message size', 'Kích thước một thông điệp lệnh'], ['~64 bytes', '~64 byte'], ['Fixed binary layout: IDs, side, price, quantity, timestamps.', 'Định dạng nhị phân cố định: các mã, chiều mua bán, giá, khối lượng, dấu thời gian.']),
      figure(['Event journal per day', 'Nhật ký sự kiện mỗi ngày'], ['~200 GB', '~200 GB'], ['Orders, cancels and fills, about 3 billion events × 64 bytes.', 'Lệnh, lệnh hủy và lần khớp, khoảng 3 tỷ sự kiện × 64 byte.']),
    ],
    notes: prose(
      [
        'The volume is not huge by web standards; a single core can match millions of orders a second if it never waits. The design goal is therefore to keep the matching core free of locks, disk waits and network calls, and to make every step around it predictable.',
      ],
      [
        'Theo chuẩn của web, lưu lượng này không quá lớn; một lõi CPU có thể khớp hàng triệu lệnh mỗi giây nếu nó không bao giờ phải chờ. Vì vậy mục tiêu thiết kế là giữ cho lõi khớp lệnh không có khóa, không chờ đĩa và không gọi mạng, đồng thời khiến mọi bước quanh nó đều dự đoán được.',
      ],
    ),
  },

  api: [
    { signature: 'NewOrder { client_order_id, symbol, side, type, price, qty }', purpose: text(['Sent over a binary session protocol; answered with an acknowledgement, then fills.', 'Gửi qua một giao thức phiên nhị phân; được trả lời bằng xác nhận, rồi tới các lần khớp.']) },
    { signature: 'Cancel { client_order_id, orig_order_id }', purpose: text(['Removes the remaining quantity of a resting order, if it has not already filled.', 'Gỡ phần khối lượng còn lại của một lệnh đang chờ, nếu nó chưa khớp hết.']) },
    { signature: 'MarketData (multicast) { seq, symbol, trade | book_update }', purpose: text(['Sequenced feed for everyone; gaps are recovered from a replay service.', 'Luồng dữ liệu có đánh số cho mọi người; chỗ bị hụt được lấy lại từ dịch vụ phát lại.']) },
  ],

  data_model: [
    {
      name: 'OrderBook (in memory, per symbol)',
      fields: ['bids: price level → FIFO queue of orders', 'asks: price level → FIFO queue of orders', 'order_id → order, for O(1) cancels'],
      note: text(['Price levels kept in a sorted array or tree; the best bid and ask are always at hand.', 'Các mức giá được giữ trong một mảng đã sắp xếp hoặc một cây; giá mua và giá bán tốt nhất luôn sẵn trong tay.']),
    },
    {
      name: 'JournalEvent',
      fields: ['seq BIGINT', 'timestamp_ns', 'type', 'payload (fixed binary)'],
      note: text(['The append-only journal is the source of truth; the book is rebuilt by replaying it.', 'Nhật ký chỉ ghi nối là nguồn dữ liệu gốc; sổ lệnh được dựng lại bằng cách phát lại nó.']),
    },
  ],

  architecture: prose(
    [
      'Brokers connect to gateways, which parse orders and run pre-trade risk checks. Accepted orders go to the sequencer, which stamps each with a global sequence number and writes it to a replicated journal. The matching engine for each symbol reads the sequenced stream, updates its in-memory book, and emits fills and book changes, which are themselves journaled. Reporters send fills back to brokers through the gateways, and the market-data publisher multicasts book updates. A hot standby engine reads the same journal and stays in the same state, ready to take over.',
    ],
    [
      'Các công ty môi giới kết nối tới gateway; gateway phân tích lệnh và chạy kiểm tra rủi ro trước giao dịch. Lệnh được chấp nhận đi tới bộ đánh số thứ tự (sequencer), nơi mỗi lệnh được gắn một số thứ tự toàn cục và ghi vào một nhật ký được nhân bản. Engine khớp lệnh của mỗi mã đọc luồng đã đánh số, cập nhật sổ lệnh trong bộ nhớ, và phát ra các lần khớp cùng thay đổi của sổ, bản thân chúng cũng được ghi nhật ký. Bộ báo cáo gửi các lần khớp về cho công ty môi giới qua gateway, còn bộ phát dữ liệu thị trường phát đa hướng (multicast) các cập nhật sổ lệnh. Một engine dự phòng nóng đọc cùng nhật ký và luôn ở cùng trạng thái, sẵn sàng thay thế.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'brokers', label: 'Brokers', kind: 'client', x: 0, y: 1 },
      { id: 'gw', label: 'Order gateways', kind: 'gateway', x: 1.2, y: 1, detail: ['parse, risk checks'] },
      { id: 'seq', label: 'Sequencer', kind: 'service', x: 2.4, y: 1, detail: ['global sequence'] },
      { id: 'journal', label: 'Journal', kind: 'storage', x: 2.4, y: 2.4, detail: ['replicated, append-only'] },
      { id: 'me', label: 'Matching engine', kind: 'service', x: 3.7, y: 1, detail: ['one thread per symbol', 'in-memory book'] },
      { id: 'standby', label: 'Standby engine', kind: 'service', x: 3.7, y: 2.4, detail: ['replays journal'] },
      { id: 'md', label: 'Market data', kind: 'queue', x: 5, y: 0.3, detail: ['multicast feed'] },
      { id: 'reports', label: 'Execution reports', kind: 'service', x: 5, y: 1.7 },
    ],
    edges: [
      { from: 'brokers', to: 'gw', kind: 'request', label: 'orders' },
      { from: 'gw', to: 'seq', kind: 'request' },
      { from: 'seq', to: 'journal', kind: 'data' },
      { from: 'seq', to: 'me', kind: 'request', label: 'sequenced' },
      { from: 'journal', to: 'standby', kind: 'replicates' },
      { from: 'me', to: 'md', kind: 'async', label: 'book updates' },
      { from: 'me', to: 'reports', kind: 'async', label: 'fills' },
    ],
  },

  deep_dives: [
    {
      title: text(['The order book and matching', 'Sổ lệnh và việc khớp lệnh']),
      body: prose(
        [
          'Each side of the book is a list of price levels, and each level is a first-in, first-out queue. A buy order at 100 is matched against the lowest asks at or below 100, oldest first, until it is filled or no matching ask remains; any remainder rests on the bid side at its price. Market orders take whatever is available. Every operation touches only the best levels, so matching is constant time in practice.',
          'Data structures are chosen for predictability rather than generality: preallocated arrays of price levels, object pools so nothing is allocated during trading, and a map from order ID to its position for instant cancels.',
        ],
        [
          'Mỗi phía của sổ lệnh là một danh sách các mức giá, và mỗi mức là một hàng đợi vào trước ra trước. Lệnh mua ở giá 100 được khớp với các lệnh bán có giá thấp nhất từ 100 trở xuống, lệnh cũ nhất trước, cho tới khi khớp hết hoặc không còn lệnh bán phù hợp; phần còn lại nằm chờ ở phía mua tại đúng mức giá của nó. Lệnh thị trường lấy bất cứ thứ gì đang có. Mỗi thao tác chỉ chạm vào các mức giá tốt nhất, nên trên thực tế khớp lệnh mất thời gian hằng số.',
          'Cấu trúc dữ liệu được chọn vì tính dự đoán được hơn là tính tổng quát: mảng các mức giá cấp phát sẵn, kho đối tượng dùng lại để không cấp phát gì trong phiên, và một bảng từ mã lệnh tới vị trí của nó để hủy lệnh tức thì.',
        ],
      ),
    },
    {
      title: text(['Sequencer and determinism', 'Bộ đánh số thứ tự và tính tất định']),
      body: prose(
        [
          'Fairness means one order of events that everyone agrees on. The sequencer provides it: a single writer assigns consecutive numbers, and the journal stores the numbered stream before the engine acts on it. Because the engine is a pure function of that stream, with no wall-clock reads, no randomness and no thread interleaving, replaying the journal reproduces the exact same book and trades.',
          'Determinism buys recovery and redundancy almost for free. A standby engine processing the same journal holds an identical book, so failover is a matter of switching which engine’s output is published. Auditors and engineers can replay any day to investigate a disputed trade.',
        ],
        [
          'Công bằng nghĩa là một thứ tự sự kiện duy nhất mà mọi người đều đồng ý. Bộ đánh số thứ tự cung cấp điều đó: một bên ghi duy nhất gán các số liên tiếp, và nhật ký lưu luồng đã đánh số trước khi engine hành động. Vì engine là một hàm thuần túy của luồng đó, không đọc đồng hồ thật, không ngẫu nhiên và không xen kẽ luồng, phát lại nhật ký sẽ tái tạo đúng sổ lệnh và các giao dịch.',
          'Tính tất định mang lại khả năng khôi phục và dự phòng gần như miễn phí. Một engine dự phòng xử lý cùng nhật ký sẽ giữ một sổ lệnh giống hệt, nên chuyển dự phòng chỉ là đổi engine nào được công bố kết quả. Kiểm toán viên và kỹ sư có thể phát lại bất kỳ ngày nào để điều tra một giao dịch bị khiếu nại.',
        ],
      ),
    },
    {
      title: text(['Shaving microseconds', 'Gọt từng micro giây']),
      body: prose(
        [
          'Latency comes mostly from the path around the engine. Common techniques: pin each engine thread to its own CPU core and never let it sleep; pass messages between stages through lock-free ring buffers; use kernel-bypass networking; encode messages in fixed binary layouts instead of text; and replicate the journal over a fast local network so that durability costs microseconds, not a disk flush.',
          'Throughput grows by partitioning, not by adding threads to one book. Symbols are independent, so each engine owns a group of them, and a busy symbol can be given a machine of its own. Nothing ever needs to match across symbols, which is why this simple design scales to thousands of instruments.',
        ],
        [
          'Độ trễ chủ yếu đến từ con đường quanh engine. Những kỹ thuật thường gặp: gắn mỗi luồng engine vào một lõi CPU riêng và không bao giờ cho nó ngủ; truyền thông điệp giữa các tầng qua bộ đệm vòng không khóa; dùng mạng bỏ qua nhân hệ điều hành (kernel bypass); mã hóa thông điệp theo định dạng nhị phân cố định thay vì văn bản; và nhân bản nhật ký qua mạng nội bộ tốc độ cao để sự bền vững chỉ tốn vài micro giây chứ không phải một lần ghi đĩa.',
          'Thông lượng tăng nhờ chia phân vùng, không phải nhờ thêm luồng cho một sổ lệnh. Các mã chứng khoán độc lập với nhau, nên mỗi engine sở hữu một nhóm mã, và một mã bận rộn có thể được dành riêng một máy. Không bao giờ cần khớp lệnh giữa các mã khác nhau, đó là lý do thiết kế đơn giản này mở rộng được tới hàng nghìn mã.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Long Biên wholesale market comes alive at midnight. Traders arrive with carts of fruit and vegetables, buyers from shops and restaurants arrive with lists, and deals are struck by the dozen in minutes. At each stall the rule is simple: the buyer offering the highest price is served first, and among equal offers, whoever came first.',
      'The stall is the order book for one product, and the stallholder who hears every offer in turn and settles each one is the single-threaded matching engine. A market clerk writing every deal in a ledger with a running number is the sequencer and journal: if a dispute arises at dawn, the ledger shows who came first. And the price chalked on the board for everyone to see is the market-data feed.',
    ],
    [
      'Chợ đầu mối Long Biên bắt đầu nhộn nhịp từ nửa đêm. Thương lái tới với những xe hoa quả và rau, người mua cho cửa hàng và nhà hàng tới với danh sách, và các thương vụ được chốt hàng chục cái chỉ trong vài phút. Ở mỗi sạp, quy tắc rất đơn giản: người trả giá cao nhất được bán trước, và nếu trả giá bằng nhau thì ai đến trước được trước.',
      'Mỗi sạp là sổ lệnh của một mặt hàng, và chủ sạp lần lượt nghe từng lời chào giá rồi chốt từng thương vụ là engine khớp lệnh một luồng. Người ghi sổ của chợ chép mọi thương vụ vào sổ cái kèm số thứ tự là bộ đánh số và nhật ký: nếu có tranh chấp lúc rạng sáng, cuốn sổ cho biết ai tới trước. Còn giá viết phấn lên bảng cho mọi người cùng xem là luồng dữ liệu thị trường.',
    ],
  ),

  tradeoffs: [
    table(
      ['Designing the matching core', 'Thiết kế phần lõi khớp lệnh'],
      [['Approach', 'Cách làm'], ['Latency', 'Độ trễ'], ['Fairness and replay', 'Công bằng và phát lại'], ['Scaling', 'Mở rộng']],
      [
        [['Database transaction per order', 'Mỗi lệnh một giao dịch cơ sở dữ liệu'], ['Milliseconds', 'Vài mili giây'], ['Hard to reproduce exactly', 'Khó tái tạo chính xác'], ['Limited by locks', 'Bị giới hạn bởi khóa']],
        [['Multithreaded engine with locks', 'Engine nhiều luồng có khóa'], ['Low, but jittery', 'Thấp nhưng dao động'], ['Order depends on scheduling', 'Thứ tự phụ thuộc lịch chạy luồng'], ['Within one machine', 'Trong một máy']],
        [['Sequencer + single-threaded engine', 'Bộ đánh số + engine một luồng'], ['Microseconds, stable', 'Vài micro giây, ổn định'], ['Exact, by construction', 'Chính xác, nhờ chính thiết kế'], ['Partition by symbol', 'Chia theo mã chứng khoán']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Reading the system clock or a random number inside the engine, which breaks replay and makes the standby diverge.',
      'Garbage collection or memory allocation on the hot path, causing rare multi-millisecond stalls.',
      'Running risk checks inside the engine, slowing every order; check before sequencing, and keep the engine pure.',
      'Market-data consumers that cannot detect gaps in sequence numbers and quietly trade on a stale book.',
    ]],
    [[
      'Đọc đồng hồ hệ thống hoặc một số ngẫu nhiên bên trong engine, làm hỏng việc phát lại và khiến engine dự phòng lệch đi.',
      'Dọn rác hoặc cấp phát bộ nhớ trên đường nóng, gây ra những lần khựng hiếm hoi kéo dài vài mili giây.',
      'Chạy kiểm tra rủi ro bên trong engine, làm chậm mọi lệnh; hãy kiểm tra trước khi đánh số, và giữ engine thuần túy.',
      'Bên đọc dữ liệu thị trường không phát hiện được chỗ hụt số thứ tự và lặng lẽ giao dịch trên một sổ lệnh đã cũ.',
    ]],
  ),

  related: ['latency-throughput', 'consensus', 'replication', 'event-streaming', 'payment-system'],
  cross: [{ track: 'software-architecture', slug: 'event-sourcing' }],
}

export default article
