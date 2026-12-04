import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/gossip.py?raw'
import typescript from './code/gossip.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A cluster of hundreds of nodes needs every node to know who else is alive, where data lives and which settings are current. A central registry is simple, but it becomes a bottleneck and a single point of failure. Gossip protocols spread that state the way rumours spread: every node periodically talks to a few random peers and they exchange what they know. Information reaches everyone in a number of rounds that grows only with the logarithm of the cluster size, and no node is special.',
      'The same exchanges double as a failure detector. If a node’s heartbeat stops increasing in the gossip it is part of, its peers eventually conclude it is gone. Cassandra, Consul, Redis Cluster and many service meshes rely on gossip for membership.',
    ],
    [
      'Một cụm hàng trăm nút cần nút nào cũng biết những nút khác còn sống không, dữ liệu nằm ở đâu và cấu hình nào đang có hiệu lực. Một sổ đăng ký trung tâm thì đơn giản, nhưng sẽ thành nút thắt cổ chai và điểm hỏng duy nhất. Giao thức gossip lan truyền trạng thái đó theo cách tin đồn lan đi: định kỳ, mỗi nút nói chuyện với vài nút ngẫu nhiên và hai bên trao đổi những gì mình biết. Thông tin tới được mọi nút sau số vòng chỉ tăng theo logarit của kích thước cụm, và không nút nào đặc biệt.',
      'Chính những lần trao đổi đó cũng là bộ phát hiện lỗi. Nếu nhịp tim (heartbeat) của một nút ngừng tăng trong các bản tin gossip, các nút khác dần kết luận nó đã mất. Cassandra, Consul, Redis Cluster và nhiều service mesh dựa vào gossip để quản lý thành viên.',
    ],
  ),

  how_it_works: prose(
    [
      'Each node keeps a membership table: for every peer, the highest heartbeat counter it has seen and when that counter last went up. Every second or so a node:',
      [
        'increments its own heartbeat;',
        'picks one to three random peers;',
        'exchanges tables with them, keeping the higher counter for every entry (push-pull).',
      ],
      'A rumour known to one node doubles roughly every round, so a cluster of 1,000 nodes is covered in about ten rounds, and the chance that some node is missed falls exponentially with each further round.',
      'Failure detection follows from the table. A simple detector declares a peer dead when its heartbeat has not risen for a fixed timeout. Better ones adapt: the phi accrual detector in Cassandra and Akka measures the usual gap between heartbeats and reports a suspicion level that rises the longer one is overdue. SWIM, used by Consul and Serf, adds direct probes: a node pings a peer, and if there is no answer it asks a few others to ping it too before marking it suspect, which separates a dead node from a congested link. Suspected nodes get a grace period to refute the suspicion with a newer heartbeat.',
    ],
    [
      'Mỗi nút giữ một bảng thành viên: với mỗi nút khác, ghi bộ đếm nhịp tim cao nhất từng thấy và thời điểm bộ đếm đó tăng lần cuối. Khoảng mỗi giây một lần, mỗi nút:',
      [
        'tăng nhịp tim của chính mình;',
        'chọn ngẫu nhiên một đến ba nút khác;',
        'trao đổi bảng với chúng, giữ bộ đếm cao hơn ở mọi dòng (đẩy và kéo).',
      ],
      'Một tin đồn mà một nút biết sẽ tăng gấp đôi số người biết sau mỗi vòng, nên một cụm 1.000 nút được phủ kín sau khoảng mười vòng, và khả năng còn sót một nút giảm theo hàm mũ sau mỗi vòng tiếp theo.',
      'Phát hiện lỗi suy ra từ chính cái bảng. Bộ phát hiện đơn giản tuyên bố một nút đã chết khi nhịp tim của nó không tăng trong một khoảng chờ cố định. Bộ tốt hơn thì tự thích nghi: bộ phát hiện phi tích lũy (phi accrual) trong Cassandra và Akka đo khoảng cách thường lệ giữa các nhịp tim và báo một mức nghi ngờ tăng dần khi nhịp tim càng trễ. SWIM, được Consul và Serf dùng, thêm phép thăm dò trực tiếp: một nút ping nút kia, nếu không có trả lời thì nhờ vài nút khác ping giúp trước khi đánh dấu nghi ngờ, nhờ vậy phân biệt được nút chết với đường mạng nghẽn. Nút bị nghi có một khoảng ân hạn để bác bỏ bằng một nhịp tim mới hơn.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The Vietnamese saying “tiếng lành đồn xa” says good news travels far. In a village there is no loudspeaker for every bit of news. A neighbour tells two others at the well, each of them tells two more at the market, and by evening the whole village knows the bride’s family has agreed. Nobody coordinated it, and the news survives even if a few gossips stay home.',
      'Villagers also notice absence. If old Mr Tư has not been seen at tea for a day, nobody panics; after three days someone goes to knock on his door, and only when neighbours confirm it does the village accept he has gone to his daughter’s in the city. That is a failure detector with a timeout, indirect probes and a grace period.',
    ],
    [
      'Câu “tiếng lành đồn xa” nói rằng tin tốt lan rất xa. Ở làng không có loa cho mọi mẩu tin. Một người hàng xóm kể cho hai người khác bên giếng, mỗi người lại kể cho hai người nữa ở chợ, và tới chiều cả làng đã biết nhà gái đã ưng. Không ai điều phối, và tin vẫn lan dù vài người hay chuyện ở nhà.',
      'Dân làng cũng để ý khi ai vắng mặt. Một ngày không thấy cụ Tư ra quán nước, chẳng ai lo; ba ngày thì có người sang gõ cửa, và chỉ khi hàng xóm xác nhận cả làng mới chấp nhận cụ đã lên thành phố ở với con gái. Đó là bộ phát hiện lỗi với khoảng chờ, thăm dò gián tiếp và thời gian ân hạn.',
    ],
  ),

  architecture: prose(
    [
      'Every node runs the same gossip agent beside its main process. Agents exchange membership tables with random peers each second and publish changes, such as a new node or a node marked dead, to the local service, which updates its routing. New nodes join by contacting any of a few well-known seed nodes; after that, they are ordinary peers.',
    ],
    [
      'Mỗi nút chạy cùng một tác tử gossip bên cạnh tiến trình chính. Các tác tử trao đổi bảng thành viên với nút ngẫu nhiên mỗi giây và báo các thay đổi, như có nút mới hay một nút bị đánh dấu đã chết, cho dịch vụ tại chỗ để nó cập nhật định tuyến. Nút mới gia nhập bằng cách liên hệ với bất kỳ nút nào trong vài nút hạt giống (seed) đã biết; từ đó trở đi nó là một nút bình thường.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'seed', label: 'Seed node', kind: 'service', x: 1, y: 0, detail: ['first contact'] },
      { id: 'a', label: 'Node A', kind: 'service', x: 0, y: 1.3, detail: ['heartbeat 812'] },
      { id: 'b', label: 'Node B', kind: 'service', x: 2, y: 1.3, detail: ['heartbeat 790'] },
      { id: 'c', label: 'Node C', kind: 'service', x: 1, y: 2.6, detail: ['silent: suspect'] },
    ],
    edges: [
      { from: 'a', to: 'seed', kind: 'request', label: 'join' },
      { from: 'a', to: 'b', kind: 'async', label: 'gossip tables' },
      { from: 'b', to: 'c', kind: 'request', label: 'ping' },
      { from: 'a', to: 'c', kind: 'request', label: 'indirect ping' },
    ],
  },

  when_to_use: prose(
    [
      'Gossip suits state that every node needs, that changes slowly, and that can be a few seconds stale: cluster membership, the ring of token ownership, schema versions, load figures. It scales to thousands of nodes and tolerates many failures without any coordinator.',
      'Do not use it for anything that needs agreement at one instant, such as electing a leader or committing a transaction; that is the job of consensus. Gossip is also a poor fit for large or frequently changing data, since every round repeats it to many peers.',
    ],
    [
      'Gossip hợp với trạng thái mà mọi nút đều cần, thay đổi chậm và chấp nhận cũ vài giây: danh sách thành viên của cụm, vòng phân chia token, phiên bản lược đồ, số liệu tải. Nó mở rộng tới hàng nghìn nút và chịu được nhiều sự cố mà không cần nút điều phối nào.',
      'Đừng dùng nó cho thứ cần thống nhất tại một thời điểm, như bầu nút chủ hay xác nhận một giao dịch; đó là việc của đồng thuận. Gossip cũng không hợp với dữ liệu lớn hoặc thay đổi thường xuyên, vì mỗi vòng lại lặp nó tới nhiều nút.',
    ],
  ),

  figures: [
    figure(['Rounds to reach 1,000 nodes', 'Số vòng để tới 1.000 nút'], ['~10–15', '~10–15'], ['About log₂ 1,000 ≈ 10, plus a few rounds for the last stragglers.', 'Khoảng log₂ của 1.000 ≈ 10, thêm vài vòng cho những nút cuối cùng.']),
    figure(['Messages per node per second', 'Số thông điệp mỗi nút mỗi giây'], ['1–3', '1–3'], ['Constant, however large the cluster grows.', 'Không đổi, dù cụm lớn tới đâu.']),
  ],

  tradeoffs: [
    table(
      ['Sharing cluster membership', 'Chia sẻ danh sách thành viên'],
      [['Approach', 'Cách làm'], ['Speed of updates', 'Tốc độ cập nhật'], ['Single point of failure', 'Điểm hỏng duy nhất'], ['Load', 'Tải']],
      [
        [['Central registry', 'Sổ đăng ký trung tâm'], ['Immediate', 'Tức thì'], ['Yes, unless replicated', 'Có, trừ khi được nhân bản'], ['All on the registry', 'Dồn hết vào sổ đăng ký']],
        [['All-to-all heartbeats', 'Mọi nút gửi nhịp tim cho mọi nút'], ['One interval', 'Một chu kỳ'], ['No', 'Không'], ['Grows with the square of the nodes', 'Tăng theo bình phương số nút']],
        [['Gossip', 'Gossip'], ['A few seconds', 'Vài giây'], ['No', 'Không'], ['Constant per node', 'Không đổi trên mỗi nút']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'A timeout that is too short: a long garbage-collection pause or a busy network gets a healthy node declared dead, and the cluster starts moving its data around.',
        'Letting a dead node come back with an old heartbeat counter; restart it with a new generation number so peers do not ignore it.',
        'Gossiping large payloads every round, which wastes bandwidth across the whole cluster.',
        'Treating “all nodes agree” as instant: right after a change, different nodes still hold different views for a few seconds.',
      ],
    ],
    [
      [
        'Khoảng chờ quá ngắn: một lần dọn rác (GC) kéo dài hoặc mạng bận khiến một nút khỏe bị tuyên bố đã chết, và cả cụm bắt đầu chuyển dữ liệu của nó đi nơi khác.',
        'Để một nút đã chết quay lại với bộ đếm nhịp tim cũ; hãy khởi động lại với số thế hệ mới để các nút khác không bỏ qua nó.',
        'Gossip những gói dữ liệu lớn ở mọi vòng, lãng phí băng thông trên toàn cụm.',
        'Coi “mọi nút đã thống nhất” là tức thì: ngay sau một thay đổi, các nút vẫn giữ những cái nhìn khác nhau trong vài giây.',
      ],
    ],
  ),

  related: ['consensus', 'availability', 'consistent-hashing', 'key-value-store', 'merkle-tree'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
