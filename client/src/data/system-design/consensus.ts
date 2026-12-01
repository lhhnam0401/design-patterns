import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/consensus.py?raw'
import typescript from './code/consensus.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Consensus is how a group of machines agrees on a single value, such as who the leader is or what the next entry in a shared log should be, even when some machines crash and messages are delayed or lost. Once a value is decided, it never changes, and every working machine eventually learns it.',
      'Few teams implement consensus themselves, but almost every distributed system depends on it: leader election in replicated databases, distributed locks, cluster membership and configuration in etcd, ZooKeeper and Consul, and the replicated logs inside systems such as Kafka and CockroachDB.',
    ],
    [
      'Đồng thuận (consensus) là cách một nhóm máy thống nhất một giá trị duy nhất, như ai là leader hay mục tiếp theo trong một log dùng chung là gì, ngay cả khi vài máy sập và thông điệp bị chậm hoặc thất lạc. Một khi giá trị đã được quyết định, nó không bao giờ đổi, và mọi máy còn hoạt động rồi sẽ biết được nó.',
      'Rất ít đội tự cài đặt đồng thuận, nhưng gần như mọi hệ thống phân tán đều dựa vào nó: bầu leader trong cơ sở dữ liệu nhân bản, khóa phân tán, quản lý thành viên cụm và cấu hình trong etcd, ZooKeeper và Consul, và các log nhân bản bên trong những hệ thống như Kafka hay CockroachDB.',
    ],
  ),

  how_it_works: prose(
    [
      'Raft, the most widely taught algorithm, divides time into numbered terms, each with at most one leader. Every node starts as a follower. If a follower hears nothing from a leader before its election timeout, a randomised interval of a few hundred milliseconds, it becomes a candidate: it starts a new term, votes for itself and asks the others for votes.',
      'Each node votes at most once per term, and only for a candidate whose log is at least as up to date as its own. A candidate that collects votes from a majority becomes leader and sends regular heartbeats to keep the others from starting elections. Randomised timeouts make split votes rare; when one happens, a new term simply starts.',
      'The leader appends client commands to its log and replicates them; an entry is committed once a majority has stored it. A node that was cut off and comes back with an older term steps down as soon as it sees a higher one.',
      'Majorities are the key to safety. Any two majorities of the same group overlap in at least one node, so two leaders can never both be confirmed in the same term, and a decision is never forgotten. A group of 2f + 1 nodes keeps working with up to f of them down.',
    ],
    [
      'Raft, thuật toán được giảng dạy rộng rãi nhất, chia thời gian thành các nhiệm kỳ (term) được đánh số, mỗi nhiệm kỳ có nhiều nhất một leader. Mọi nút bắt đầu là follower. Nếu một follower không nghe tin gì từ leader trước khi hết thời gian chờ bầu cử, một khoảng ngẫu nhiên vài trăm mili giây, nó trở thành ứng viên: bắt đầu nhiệm kỳ mới, tự bỏ phiếu cho mình và xin phiếu các nút khác.',
      'Mỗi nút bỏ nhiều nhất một phiếu trong một nhiệm kỳ, và chỉ cho ứng viên có log ít nhất cũng mới bằng log của mình. Ứng viên nhận được phiếu của đa số sẽ thành leader và gửi nhịp tim (heartbeat) đều đặn để các nút khác không mở cuộc bầu mới. Thời gian chờ ngẫu nhiên khiến chuyện chia phiếu hiếm khi xảy ra; khi có, một nhiệm kỳ mới đơn giản là bắt đầu.',
      'Leader ghi nối lệnh của client vào log và nhân bản đi; một mục được coi là đã commit khi đa số đã lưu nó. Nút từng bị cô lập quay lại với nhiệm kỳ cũ hơn sẽ tự xuống làm follower ngay khi thấy nhiệm kỳ cao hơn.',
      'Đa số là chìa khóa của sự an toàn. Hai nhóm đa số bất kỳ của cùng một tập luôn chung nhau ít nhất một nút, nên hai leader không bao giờ cùng được xác nhận trong một nhiệm kỳ, và một quyết định không bao giờ bị quên. Một nhóm 2f + 1 nút vẫn hoạt động khi có tối đa f nút hỏng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the old village, the lý trưởng, the headman who dealt with the authorities, was chosen by the village. Picture it as consensus: each elder casts one vote in each election, a candidate needs more than half of the votes, and the result stands for that term. That is Raft’s term, one vote per term and majority rule.',
      'If the headman vanishes and nobody hears from him, the elders hold a new election. And if a flood splits the village so that only two elders can reach the old headman, his side cannot pass any new rule, because two out of five is not a majority, while the larger side can elect a new headman in a newer term. When the water drops, the old headman accepts the newer term. The code sample, a deliberately simplified election, plays out exactly this flood.',
    ],
    [
      'Ở làng xưa, lý trưởng, người đại diện làng làm việc với chính quyền, do làng chọn ra. Hãy hình dung việc ấy như một cuộc đồng thuận: mỗi vị kỳ mục bỏ một phiếu trong mỗi lần bầu, ứng viên cần hơn nửa số phiếu, và kết quả có hiệu lực trong nhiệm kỳ đó. Đó là nhiệm kỳ, mỗi nhiệm kỳ một phiếu và nguyên tắc đa số của Raft.',
      'Nếu lý trưởng biệt tăm và không ai nghe tin gì, các kỳ mục bầu lại. Và nếu lũ chia cắt làng khiến chỉ hai vị kỳ mục liên lạc được với lý trưởng cũ, phía ông không thể thông qua lệ mới nào, vì hai trên năm không phải đa số, trong khi phía đông hơn có thể bầu lý trưởng mới ở một nhiệm kỳ mới hơn. Khi nước rút, lý trưởng cũ chấp nhận nhiệm kỳ mới hơn. Đoạn mã mẫu, một cuộc bầu cử được đơn giản hóa có chủ ý, diễn lại đúng trận lũ ấy.',
    ],
  ),

  architecture: prose(
    [
      'A five-node cluster stores configuration and locks for other services. Clients send writes to the leader, which appends them to its log and replicates them to the four followers with each heartbeat. A write is acknowledged once three of the five nodes have it, so the cluster keeps working with any two nodes down.',
    ],
    [
      'Một cụm năm nút lưu cấu hình và khóa cho các dịch vụ khác. Client gửi lượt ghi tới leader, leader ghi nối vào log và nhân bản cho bốn follower cùng với mỗi nhịp tim. Lượt ghi được xác nhận khi ba trên năm nút đã lưu nó, nên cụm vẫn hoạt động khi bất kỳ hai nút nào hỏng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'clients', label: 'Services', kind: 'client', x: 0, y: 1 },
      { id: 'leader', label: 'Node A, leader', kind: 'database', x: 1.4, y: 1, detail: ['term 2'] },
      { id: 'b', label: 'Node B', kind: 'database', x: 2.8, y: 0 },
      { id: 'c', label: 'Node C', kind: 'database', x: 2.8, y: 1 },
      { id: 'd', label: 'Node D', kind: 'database', x: 2.8, y: 2 },
      { id: 'e', label: 'Node E', kind: 'database', x: 1.4, y: 2.4 },
    ],
    edges: [
      { from: 'clients', to: 'leader', kind: 'request', label: 'write' },
      { from: 'leader', to: 'b', kind: 'replicates', label: 'heartbeat + entries' },
      { from: 'leader', to: 'c', kind: 'replicates' },
      { from: 'leader', to: 'd', kind: 'replicates' },
      { from: 'leader', to: 'e', kind: 'replicates' },
    ],
  },

  when_to_use: prose(
    [
      'Rely on consensus when several machines must agree and disagreement is dangerous: electing a single leader, holding a lock, assigning unique roles such as machine IDs, or storing small, critical configuration. Use an existing system such as etcd or ZooKeeper rather than building one, and keep large or high-volume data out of it.',
    ],
    [
      'Hãy dựa vào đồng thuận khi nhiều máy phải thống nhất và việc bất đồng là nguy hiểm: bầu một leader duy nhất, giữ khóa, phân vai duy nhất như số hiệu máy, hoặc lưu cấu hình nhỏ nhưng quan trọng. Hãy dùng hệ thống có sẵn như etcd hay ZooKeeper thay vì tự xây, và để dữ liệu lớn hay khối lượng cao ra ngoài nó.',
    ],
  ),

  figures: [
    figure(['Election timeout in Raft', 'Thời gian chờ bầu cử trong Raft'], ['150–300 ms', '150–300 ms'], ['Randomised per node so that one candidate usually starts first.', 'Ngẫu nhiên theo từng nút để thường chỉ một ứng viên khởi động trước.']),
    figure(['Nodes needed to survive f failures', 'Số nút cần để chịu f sự cố'], ['2f + 1', '2f + 1'], ['Five nodes survive two failures.', 'Năm nút chịu được hai sự cố.']),
  ],

  tradeoffs: [
    table(
      ['Choosing a cluster size', 'Chọn kích thước cụm'],
      [['Nodes', 'Số nút'], ['Majority', 'Đa số'], ['Failures tolerated', 'Số sự cố chịu được'], ['Note', 'Ghi chú']],
      [
        [['3', '3'], ['2', '2'], ['1', '1'], ['The usual minimum', 'Mức tối thiểu thường dùng']],
        [['4', '4'], ['3', '3'], ['1', '1'], ['No better than 3, and slower', 'Không hơn 3 nút mà còn chậm hơn']],
        [['5', '5'], ['3', '3'], ['2', '2'], ['Common for production', 'Phổ biến cho môi trường thật']],
        [['7', '7'], ['4', '4'], ['3', '3'], ['Each write waits for more nodes', 'Mỗi lượt ghi phải chờ nhiều nút hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Running an even number of nodes, which adds cost and latency without tolerating more failures.',
      'Splitting a cluster across two datacenters, where losing the one holding the majority stops everything.',
      'Writing your own consensus protocol: subtle mistakes surface only under rare timing and failure combinations.',
      'Storing large or fast-changing data in the consensus store, which slows every decision.',
      'Using time-based leases without allowing for clock drift and pauses, so two nodes briefly believe they hold the same lock.',
    ]],
    [[
      'Chạy số nút chẵn, tốn thêm chi phí và độ trễ mà không chịu được thêm sự cố nào.',
      'Chia một cụm qua hai trung tâm dữ liệu, nơi mất trung tâm đang giữ đa số là mọi thứ dừng lại.',
      'Tự viết giao thức đồng thuận: lỗi tinh vi chỉ lộ ra dưới những tổ hợp thời điểm và sự cố hiếm gặp.',
      'Lưu dữ liệu lớn hoặc thay đổi nhanh trong kho đồng thuận, làm chậm mọi quyết định.',
      'Dùng hợp đồng thuê (lease) theo thời gian mà không tính tới đồng hồ lệch và máy tạm dừng, khiến hai nút thoáng chốc cùng tin mình giữ một khóa.',
    ]],
  ),

  related: ['replication', 'cap-theorem', 'distributed-transactions', 'availability', 'unique-ids'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
