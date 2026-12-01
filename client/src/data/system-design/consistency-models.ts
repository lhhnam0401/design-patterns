import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'When data lives in several copies, a consistency model is the contract that says which values a read may return after a write. Stronger models make the system behave like a single copy and are easy to program against; weaker models allow stale or reordered reads in exchange for speed and availability.',
      'Choosing a model is choosing which surprises your users and your code can tolerate.',
    ],
    [
      'Khi dữ liệu có nhiều bản sao, mô hình nhất quán (consistency model) là bản cam kết cho biết một lần đọc được phép trả về những giá trị nào sau một lần ghi. Mô hình càng mạnh thì hệ thống càng giống như chỉ có một bản dữ liệu và càng dễ lập trình; mô hình yếu hơn cho phép đọc dữ liệu cũ hoặc sai thứ tự để đổi lấy tốc độ và tính sẵn sàng.',
      'Chọn mô hình nhất quán là chọn những bất ngờ nào mà người dùng và mã nguồn của bạn chịu được.',
    ],
  ),

  how_it_works: prose(
    [
      'The common models, from strongest to weakest:',
      [
        'Strong (linearizable): once a write is acknowledged, every later read anywhere returns it. Requires coordination, such as a leader or a quorum, on every operation.',
        'Causal: operations that depend on each other are seen in the same order by everyone. A reply never appears before the comment it answers; unrelated writes may appear in different orders.',
        'Session guarantees: a single user’s view makes sense. Read-your-writes means you see your own edit at once; monotonic reads means you never see older data after newer data.',
        'Eventual: if writes stop, all copies converge. Until then, reads may be stale and may disagree.',
      ],
      'Quorums give a tunable middle ground. With N copies, a write waits for W acknowledgements and a read asks R copies; if R + W > N, every read overlaps at least one copy that took the latest acknowledged write. Session guarantees are cheaper still: route a user to the same replica, or carry a version number with each request and wait until the replica has caught up to it.',
    ],
    [
      'Các mô hình thường gặp, từ mạnh tới yếu:',
      [
        'Nhất quán mạnh (linearizable): một lần ghi đã được xác nhận thì mọi lần đọc sau đó, ở bất cứ đâu, đều thấy nó. Mỗi thao tác đều cần phối hợp, qua một leader hoặc một quorum.',
        'Nhất quán nhân quả (causal): những thao tác phụ thuộc nhau được mọi người thấy theo cùng một thứ tự. Câu trả lời không bao giờ hiện trước bình luận mà nó trả lời; các lần ghi không liên quan thì có thể hiện theo thứ tự khác nhau.',
        'Bảo đảm theo phiên (session guarantees): góc nhìn của từng người dùng hợp lý. Đọc được cái mình vừa ghi (read-your-writes) nghĩa là thấy ngay chỉnh sửa của chính mình; đọc đơn điệu (monotonic reads) nghĩa là không bao giờ thấy dữ liệu cũ hơn sau khi đã thấy dữ liệu mới.',
        'Nhất quán cuối cùng (eventual): nếu ngừng ghi, mọi bản sao sẽ hội tụ. Trước lúc đó, lần đọc có thể cũ và các bản có thể vênh nhau.',
      ],
      'Quorum cho phép chọn mức ở giữa. Với N bản sao, lần ghi chờ W xác nhận và lần đọc hỏi R bản; nếu R + W > N thì mọi lần đọc đều chạm ít nhất một bản đã nhận lần ghi mới nhất được xác nhận. Bảo đảm theo phiên còn rẻ hơn nữa: định tuyến một người dùng tới cùng một bản sao, hoặc gửi kèm số phiên bản trong mỗi yêu cầu và chờ bản sao bắt kịp phiên bản đó.',
    ],
  ),

  metaphor_explained: prose(
    [
      'When the village council issues an order, the original is posted at the communal house. Anyone who walks there and reads it gets the current version, but has to make the trip and wait their turn: strong consistency. Most villagers hear the news at the market instead. Sooner or later everyone knows, but for a while some still repeat last week’s version: eventual consistency.',
      'Word of mouth can get worse than slow. Hearing “the festival is postponed” before ever hearing that a festival was planned makes no sense; keeping cause before effect is causal consistency. And the clerk who posted the notice expects to see it when they look again: read-your-writes.',
    ],
    [
      'Khi hội đồng làng ra một lệnh, bản gốc được dán ở đình. Ai đi tới đình đọc thì có ngay bản hiện hành, nhưng phải mất công đi và chờ lượt: đó là nhất quán mạnh. Phần lớn dân làng lại nghe tin ở chợ. Sớm muộn gì ai cũng biết, nhưng trong một thời gian vẫn có người kể lại bản của tuần trước: đó là nhất quán cuối cùng.',
      'Truyền miệng còn có thể tệ hơn chuyện chậm. Nghe “lễ hội hoãn rồi” trước cả khi biết có lễ hội thì thật vô nghĩa; giữ nguyên nhân đi trước hệ quả là nhất quán nhân quả. Còn người thư ký vừa dán thông báo thì muốn nhìn lại là thấy ngay: đó là đọc được cái mình vừa ghi.',
    ],
  ),

  architecture: prose(
    [
      'A writer updates the leader to version 2, and the leader copies the change to a follower asynchronously. Reader A asks the leader and is guaranteed to see version 2. Reader B asks the follower, which may not have received the update yet, so it can still read version 1. The window between the two is the replication lag.',
    ],
    [
      'Người ghi cập nhật leader lên phiên bản 2, và leader chép thay đổi sang follower theo kiểu bất đồng bộ. Người đọc A hỏi leader nên chắc chắn thấy phiên bản 2. Người đọc B hỏi follower, nơi có thể chưa nhận được cập nhật, nên vẫn có thể đọc phiên bản 1. Khoảng thời gian chênh giữa hai bên chính là độ trễ nhân bản.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'writer', label: 'Writer', kind: 'client', x: 0, y: 0 },
      { id: 'leader', label: 'Leader', kind: 'database', x: 1.2, y: 0, detail: ['version 2'] },
      { id: 'follower', label: 'Follower', kind: 'database', x: 2.5, y: 0, detail: ['still version 1'] },
      { id: 'readerA', label: 'Reader A', kind: 'client', x: 1.2, y: 1.3 },
      { id: 'readerB', label: 'Reader B', kind: 'client', x: 2.5, y: 1.3 },
    ],
    edges: [
      { from: 'writer', to: 'leader', kind: 'request', label: 'write v2' },
      { from: 'leader', to: 'follower', kind: 'replicates', label: 'async' },
      { from: 'readerA', to: 'leader', kind: 'request', label: 'sees v2' },
      { from: 'readerB', to: 'follower', kind: 'request', label: 'may see v1' },
    ],
  },

  when_to_use: prose(
    [
      'Match the model to the data, not to the whole system:',
      [
        'strong for money, inventory, unique names and anything that guards an invariant;',
        'causal for conversations, comment threads and collaborative edits;',
        'read-your-writes for profiles and settings a user has just changed;',
        'eventual for feeds, counters, recommendations and search indexes.',
      ],
    ],
    [
      'Hãy chọn mô hình theo từng loại dữ liệu, không phải cho cả hệ thống:',
      [
        'nhất quán mạnh cho tiền, tồn kho, tên duy nhất và mọi thứ canh giữ một bất biến;',
        'nhất quán nhân quả cho hội thoại, chuỗi bình luận và chỉnh sửa cộng tác;',
        'đọc được cái mình vừa ghi cho hồ sơ và cài đặt người dùng vừa đổi;',
        'nhất quán cuối cùng cho bảng tin, bộ đếm, gợi ý và chỉ mục tìm kiếm.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Consistency models compared', 'So sánh các mô hình nhất quán'],
      [['Model', 'Mô hình'], ['Guarantee', 'Bảo đảm'], ['Cost', 'Cái giá']],
      [
        [['Strong', 'Mạnh'], ['Behaves like one copy', 'Như chỉ có một bản'], ['Coordination on every write; unavailable on the minority side', 'Phối hợp ở mỗi lần ghi; phía thiểu số không phục vụ được']],
        [['Causal', 'Nhân quả'], ['Causes before effects', 'Nguyên nhân trước hệ quả'], ['Dependency tracking metadata', 'Siêu dữ liệu theo dõi phụ thuộc']],
        [['Read-your-writes', 'Đọc được cái mình ghi'], ['Your own changes are visible', 'Thấy được thay đổi của chính mình'], ['Sticky routing or version tokens', 'Định tuyến dính hoặc mã phiên bản']],
        [['Eventual', 'Cuối cùng'], ['Copies converge when writes stop', 'Các bản hội tụ khi ngừng ghi'], ['Stale and out-of-order reads', 'Đọc dữ liệu cũ hoặc sai thứ tự']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Assuming read replicas are always current, then reading a just-written row from a replica and finding it missing.',
      'Using wall-clock timestamps to order events across machines whose clocks drift apart.',
      'Mixing models without noticing, for example a strongly consistent database behind an eventually consistent cache.',
      'Testing only on a quiet network, where replication lag is near zero and stale reads never show up.',
      'Expecting a quorum with R + W > N to be linearizable in every case; failures mid-write and sloppy quorums can still expose old values.',
    ]],
    [[
      'Cho rằng bản sao chỉ đọc luôn cập nhật, rồi đọc một dòng vừa ghi từ bản sao và thấy nó biến mất.',
      'Dùng dấu thời gian theo đồng hồ để sắp thứ tự sự kiện giữa những máy có đồng hồ lệch nhau.',
      'Trộn các mô hình mà không để ý, chẳng hạn cơ sở dữ liệu nhất quán mạnh nằm sau một cache nhất quán cuối cùng.',
      'Chỉ kiểm thử trên mạng yên tĩnh, nơi độ trễ nhân bản gần bằng không và việc đọc dữ liệu cũ không bao giờ lộ ra.',
      'Kỳ vọng quorum với R + W > N luôn tuyến tính; sự cố giữa lúc ghi và quorum lỏng (sloppy quorum) vẫn có thể để lộ giá trị cũ.',
    ]],
  ),

  related: ['cap-theorem', 'replication', 'consensus', 'caching', 'news-feed'],
}

export default article
