import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/key-value-store.py?raw'
import typescript from './code/key-value-store.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A distributed key-value store keeps values under keys, offers little more than put, get and delete, and in return spreads data across many machines, survives their failures and answers in a few milliseconds. Amazon’s Dynamo, Cassandra and Riak follow this design; shopping carts, sessions and user preferences are typical uses.',
      'This case study brings several building blocks together: consistent hashing to place keys, replication to survive failures, quorums to tune consistency, and versioning to resolve conflicting writes.',
    ],
    [
      'Kho key-value phân tán giữ giá trị theo khóa, hầu như chỉ có put, get và delete, và đổi lại trải dữ liệu lên nhiều máy, chịu được việc chúng hỏng và trả lời trong vài mili giây. Dynamo của Amazon, Cassandra và Riak đi theo thiết kế này; giỏ hàng, phiên làm việc và tùy chọn người dùng là những cách dùng điển hình.',
      'Bài thiết kế này ghép nhiều khối nền tảng lại với nhau: băm nhất quán để đặt khóa, nhân bản để chịu sự cố, quorum để điều chỉnh mức nhất quán, và phiên bản để giải quyết các lượt ghi xung đột.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'put(key, value), get(key) and delete(key), with values up to 1 MB.',
        'Optional expiry time per key.',
        'Consistency chosen per request, from fast and possibly stale to strongly consistent.',
      ]],
      [[
        'put(key, value), get(key) và delete(key), với giá trị tới 1 MB.',
        'Tùy chọn thời hạn sống cho từng khóa.',
        'Mức nhất quán chọn theo từng yêu cầu, từ nhanh mà có thể cũ tới nhất quán mạnh.',
      ]],
    ),
    non_functional: prose(
      [[
        'Always writable: a write succeeds even while some nodes are down.',
        'p99 latency under 10 ms inside one region.',
        'Scales by adding nodes, without downtime or manual resharding.',
        'Each value stored on three nodes in different racks.',
      ]],
      [[
        'Luôn ghi được: lượt ghi vẫn thành công khi có vài nút đang sập.',
        'Độ trễ p99 dưới 10 ms trong cùng một khu vực.',
        'Mở rộng bằng cách thêm nút, không phải ngừng dịch vụ hay phân mảnh lại bằng tay.',
        'Mỗi giá trị được lưu trên ba nút ở ba giá máy khác nhau.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Data', 'Dữ liệu'], ['10 TB', '10 TB'], ['1 billion keys × 10 KB on average.', '1 tỷ khóa × trung bình 10 KB.']),
      figure(['With three replicas', 'Với ba bản sao'], ['30 TB', '30 TB'], ['Before compaction overhead.', 'Chưa tính phần dư khi nén (compaction).']),
      figure(['Peak traffic', 'Lưu lượng cao điểm'], ['100,000 ops / s', '100.000 thao tác / giây'], ['80% reads, 20% writes.', '80% đọc, 20% ghi.']),
      figure(['Nodes', 'Số nút'], ['~30', '~30'], ['2 TB usable each, kept half full to leave room for growth and repairs.', 'Mỗi nút dùng được 2 TB, chỉ lấp nửa để chừa chỗ cho tăng trưởng và sửa chữa.']),
    ],
    notes: prose(
      [
        'Thirty nodes means a node fails every few weeks on average, so failure handling is a normal code path, not an emergency procedure. Per node the load is only a few thousand operations a second; the hard problems are placement, replication and repair, not raw speed.',
        'Rebuilding a failed node is the other number to watch: copying 1 TB at 100 MB a second takes almost three hours, during which those keys have one copy fewer. Spreading each node’s data in small slices over many peers lets all of them help with the copy.',
      ],
      [
        'Ba mươi nút nghĩa là trung bình vài tuần lại có một nút hỏng, nên xử lý sự cố là một luồng mã bình thường chứ không phải quy trình khẩn cấp. Tải trên mỗi nút chỉ vài nghìn thao tác mỗi giây; bài toán khó nằm ở việc đặt dữ liệu, nhân bản và sửa chữa, không phải ở tốc độ thô.',
        'Dựng lại một nút hỏng là con số khác cần để ý: chép 1 TB với tốc độ 100 MB mỗi giây mất gần ba giờ, và trong thời gian đó những khóa ấy thiếu đi một bản sao. Trải dữ liệu của mỗi nút thành những lát nhỏ trên nhiều nút khác giúp tất cả cùng tham gia sao chép.',
      ],
    ),
  },

  api: [
    { signature: 'PUT /kv/{key}?w=2 (value in body) → 200 { version }', purpose: text(['Writes a value; w is how many replicas must acknowledge.', 'Ghi một giá trị; w là số bản sao phải xác nhận.']) },
    { signature: 'GET /kv/{key}?r=2 → 200 { value, version }', purpose: text(['Reads from r replicas and returns the newest version.', 'Đọc từ r bản sao và trả về phiên bản mới nhất.']) },
    { signature: 'DELETE /kv/{key} → 204', purpose: text(['Writes a tombstone, a deletion marker that replicates like any write.', 'Ghi một bia mộ (tombstone), dấu xóa được nhân bản như mọi lượt ghi.']) },
  ],

  data_model: [
    {
      name: 'Record',
      fields: ['key BYTES', 'value BYTES (≤ 1 MB)', 'version (clock or counter)', 'expires_at TIMESTAMP NULL', 'tombstone BOOLEAN'],
      note: text(['Stored on each node in an LSM tree: a commit log for durability, a memory table, and sorted files on disk.', 'Mỗi nút lưu trong một cây LSM: nhật ký commit để bền vững, một bảng trong bộ nhớ và các tệp đã sắp xếp trên đĩa.']),
    },
    {
      name: 'Membership',
      fields: ['node_id', 'address', 'virtual node tokens', 'status (up, suspect, down)', 'heartbeat counter'],
      note: text(['Spread by gossip: every second each node exchanges this table with a few random peers.', 'Được lan truyền bằng gossip: mỗi giây, mỗi nút trao đổi bảng này với vài nút ngẫu nhiên.']),
    },
  ],

  architecture: prose(
    [
      'There is no master. A client sends a request to any node, which becomes the coordinator for it. The coordinator hashes the key onto the ring and finds its preference list: the next three distinct nodes clockwise. It sends the write to all three and answers as soon as two acknowledge.',
      'In the diagram, node 4 is down, so the coordinator stores the write on a stand-in node with a hint saying where it belongs; when node 4 returns, the hint is handed over. Reads gather two answers, return the newest and repair any replica that was behind.',
    ],
    [
      'Không có máy chủ chính. Client gửi yêu cầu tới bất kỳ nút nào, và nút đó trở thành bộ điều phối cho yêu cầu ấy. Bộ điều phối băm khóa lên vòng và tìm danh sách ưu tiên của nó: ba nút khác nhau kế tiếp theo chiều kim đồng hồ. Nó gửi lượt ghi tới cả ba và trả lời ngay khi hai nút xác nhận.',
      'Trong sơ đồ, nút 4 đang sập, nên bộ điều phối lưu lượt ghi lên một nút thay thế kèm lời nhắn (hint) cho biết dữ liệu thuộc về đâu; khi nút 4 quay lại, lời nhắn được chuyển giao. Lượt đọc gom hai câu trả lời, trả về bản mới nhất và sửa bất kỳ bản sao nào đang tụt lại.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', x: 0, y: 1 },
      { id: 'coord', label: 'Node 1', kind: 'database', x: 1.4, y: 1, detail: ['coordinator'] },
      { id: 'n2', label: 'Node 2', kind: 'database', x: 2.8, y: 0, detail: ['replica'] },
      { id: 'n3', label: 'Node 3', kind: 'database', x: 2.8, y: 1, detail: ['replica'] },
      { id: 'n5', label: 'Node 5', kind: 'database', x: 2.8, y: 2, detail: ['hint for node 4'] },
      { id: 'n4', label: 'Node 4', kind: 'database', x: 4.2, y: 2, detail: ['down'] },
    ],
    edges: [
      { from: 'client', to: 'coord', kind: 'request', label: 'PUT giỏ:an' },
      { from: 'coord', to: 'n2', kind: 'replicates', label: 'ack' },
      { from: 'coord', to: 'n3', kind: 'replicates', label: 'ack' },
      { from: 'coord', to: 'n5', kind: 'replicates', label: 'stand-in' },
      { from: 'n5', to: 'n4', kind: 'replicates', label: 'hand off later' },
    ],
  },

  deep_dives: [
    {
      title: text(['Placing and replicating keys', 'Đặt và nhân bản khóa']),
      body: prose(
        [
          'Keys are placed with consistent hashing and around 200 virtual nodes per machine, so adding a node takes a small slice from every other node. Each key lives on N = 3 nodes. A write waits for W acknowledgements and a read for R answers; with R + W > N every read overlaps the latest acknowledged write. N = 3, W = 2, R = 2 is the balanced default; W = 1 or R = 1 trades consistency for speed.',
          'When a preferred node is unreachable, the coordinator writes to the next healthy node with a hint instead of failing the request. This sloppy quorum keeps the store writable during failures, at the cost that a read may briefly miss the latest value.',
        ],
        [
          'Khóa được đặt bằng băm nhất quán với khoảng 200 node ảo mỗi máy, nên thêm một nút chỉ lấy một lát nhỏ từ mọi nút khác. Mỗi khóa nằm trên N = 3 nút. Lượt ghi chờ W xác nhận và lượt đọc chờ R câu trả lời; với R + W > N, mọi lượt đọc đều chạm tới lượt ghi mới nhất đã được xác nhận. N = 3, W = 2, R = 2 là mặc định cân bằng; W = 1 hoặc R = 1 đổi tính nhất quán lấy tốc độ.',
          'Khi một nút ưu tiên không liên lạc được, bộ điều phối ghi sang nút khỏe kế tiếp kèm lời nhắn thay vì để yêu cầu thất bại. Quorum lỏng (sloppy quorum) này giữ cho kho luôn ghi được khi có sự cố, đổi lại một lượt đọc có thể tạm thời không thấy giá trị mới nhất.',
        ],
      ),
    },
    {
      title: text(['Resolving conflicting writes', 'Giải quyết lượt ghi xung đột']),
      body: prose(
        [
          'Because any replica can accept writes, two clients may update the same key at nearly the same moment on different nodes. The simplest rule, last write wins, keeps the value with the higher timestamp, but clocks on different machines disagree, so a later write can silently lose.',
          'Version vectors record which node has seen which updates. If one version descends from the other, the newer wins; if they are concurrent, the store keeps both as siblings and lets the application merge them, for example by uniting two shopping carts. Data types built to merge, known as CRDTs, make that merge automatic for counters, sets and maps.',
        ],
        [
          'Vì bản sao nào cũng nhận ghi được, hai client có thể cập nhật cùng một khóa gần như cùng lúc trên hai nút khác nhau. Quy tắc đơn giản nhất, ghi sau thắng, giữ giá trị có dấu thời gian lớn hơn, nhưng đồng hồ của các máy không khớp nhau, nên một lượt ghi muộn hơn có thể lặng lẽ bị mất.',
          'Vector phiên bản ghi lại nút nào đã thấy những cập nhật nào. Nếu phiên bản này kế thừa phiên bản kia thì bản mới hơn thắng; nếu chúng đồng thời, kho giữ cả hai làm bản anh em (siblings) và để ứng dụng tự hợp nhất, chẳng hạn gộp hai giỏ hàng làm một. Các kiểu dữ liệu được thiết kế để hợp nhất, gọi là CRDT, khiến việc đó tự động với bộ đếm, tập hợp và bảng ánh xạ.',
        ],
      ),
    },
    {
      title: text(['Detecting failures and repairing data', 'Phát hiện sự cố và sửa dữ liệu']),
      body: prose(
        [
          'Nodes learn about each other through gossip: each second, a node exchanges its membership table, with heartbeat counters, with a few random peers. A node whose counter stops rising is marked suspect and then down, with no central monitor to fail.',
          'Three mechanisms repair replicas. Read repair fixes stale copies whenever a read notices them, as the code sample shows. Hinted handoff returns writes held for a node that was down. And anti-entropy compares replicas in the background using Merkle trees, hash trees whose roots match when the data matches, so only differing ranges are transferred.',
        ],
        [
          'Các nút biết về nhau qua gossip: mỗi giây, một nút trao đổi bảng thành viên, kèm bộ đếm nhịp tim, với vài nút ngẫu nhiên. Nút nào có bộ đếm thôi tăng sẽ bị đánh dấu là đáng ngờ rồi là đã sập, không cần một bộ giám sát trung tâm có thể hỏng.',
          'Ba cơ chế sửa các bản sao. Sửa khi đọc (read repair) chữa bản cũ mỗi khi một lượt đọc phát hiện ra, như đoạn mã mẫu cho thấy. Chuyển giao theo lời nhắn (hinted handoff) trả lại những lượt ghi đã giữ hộ một nút từng bị sập. Còn chống lệch (anti-entropy) so sánh các bản sao ở phía sau bằng cây Merkle, cây băm có gốc trùng nhau khi dữ liệu trùng nhau, nên chỉ những dải khác biệt mới phải truyền đi.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'A traditional herbal medicine shop has a cabinet of a hundred small drawers, each labelled with one ingredient. The herbalist never searches the whole cabinet: she reads the label and opens one drawer. That is a key-value lookup, fast precisely because it asks nothing more complicated than “what is in this drawer?”.',
      'A busy shop keeps the same herbs in several cabinets, so one can be restocked while customers are served from another: replicas. When business grows, a new cabinet arrives and some labels move to it: consistent hashing. And when two apprentices refill the same drawer differently, the master compares the dates written on their slips before deciding what stays: versions.',
    ],
    [
      'Hiệu thuốc Bắc truyền thống có chiếc tủ trăm ngăn, ngăn nào cũng dán nhãn một vị thuốc. Người bốc thuốc không bao giờ lục cả tủ: bà đọc nhãn và mở đúng một ngăn. Đó là tra cứu theo khóa, nhanh chính vì nó không hỏi gì phức tạp hơn “trong ngăn này có gì?”.',
      'Hiệu đông khách giữ cùng vị thuốc ở nhiều tủ, để một tủ được bổ sung hàng trong khi khách vẫn được phục vụ từ tủ khác: đó là bản sao. Khi buôn bán phát đạt, một chiếc tủ mới được kê thêm và vài nhãn chuyển sang đó: đó là băm nhất quán. Còn khi hai người học việc châm thêm vào cùng một ngăn theo hai cách khác nhau, thầy so ngày ghi trên phiếu của họ rồi mới quyết định giữ lại gì: đó là phiên bản.',
    ],
  ),

  tradeoffs: [
    table(
      ['Choosing N, R and W', 'Chọn N, R và W'],
      [['Setting', 'Cấu hình'], ['Reads', 'Đọc'], ['Writes', 'Ghi'], ['Consistency', 'Nhất quán']],
      [
        [['N=3, R=2, W=2', 'N=3, R=2, W=2'], ['Wait for 2', 'Chờ 2 nút'], ['Wait for 2', 'Chờ 2 nút'], ['Reads see the latest write', 'Lượt đọc thấy lượt ghi mới nhất']],
        [['N=3, R=1, W=3', 'N=3, R=1, W=3'], ['Fastest', 'Nhanh nhất'], ['Fail if any replica is down', 'Thất bại nếu một bản sao sập'], ['Reads see the latest write', 'Lượt đọc thấy lượt ghi mới nhất']],
        [['N=3, R=1, W=1', 'N=3, R=1, W=1'], ['Fastest', 'Nhanh nhất'], ['Fastest', 'Nhanh nhất'], ['Reads may be stale', 'Lượt đọc có thể cũ']],
      ],
    ),
    table(
      ['Resolving conflicts', 'Giải quyết xung đột'],
      [['Method', 'Cách'], ['Strengths', 'Điểm mạnh'], ['Weaknesses', 'Điểm yếu']],
      [
        [['Last write wins', 'Ghi sau thắng'], ['Simple, no extra metadata', 'Đơn giản, không cần siêu dữ liệu thêm'], ['Silently loses writes when clocks drift', 'Lặng lẽ đánh mất lượt ghi khi đồng hồ lệch']],
        [['Version vectors with siblings', 'Vector phiên bản kèm bản anh em'], ['Never loses a concurrent write', 'Không bao giờ mất lượt ghi đồng thời'], ['The application must merge', 'Ứng dụng phải tự hợp nhất']],
        [['CRDTs', 'CRDT'], ['Merge automatically and correctly', 'Hợp nhất tự động và đúng'], ['Only for suitable data types', 'Chỉ dùng được với kiểu dữ liệu phù hợp']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Choosing R + W ≤ N and then expecting reads to see the latest write.',
      'Relying on last-write-wins across machines whose clocks drift, losing updates without any error.',
      'Purging tombstones before every replica has seen them, so deleted data reappears from a lagging node.',
      'Letting a few hot keys concentrate load on three nodes while the rest of the cluster sits idle.',
      'Storing large values, which slows compaction and makes every repair transfer heavier.',
    ]],
    [[
      'Chọn R + W ≤ N rồi lại mong lượt đọc luôn thấy lượt ghi mới nhất.',
      'Dựa vào ghi sau thắng giữa những máy có đồng hồ lệch nhau, đánh mất cập nhật mà không có lỗi nào báo ra.',
      'Dọn bia mộ trước khi mọi bản sao kịp thấy chúng, khiến dữ liệu đã xóa sống lại từ một nút chậm chân.',
      'Để vài khóa nóng dồn tải lên ba nút trong khi phần còn lại của cụm ngồi chơi.',
      'Lưu giá trị lớn, làm chậm việc nén và khiến mỗi lần sửa chữa phải truyền nhiều hơn.',
    ]],
  ),

  related: ['consistent-hashing', 'replication', 'cap-theorem', 'consistency-models', 'sharding'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
