import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/consistent-hashing.py?raw'
import typescript from './code/consistent-hashing.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Consistent hashing assigns keys to servers so that adding or removing a server moves only a small share of the keys, roughly one in N. The obvious alternative, hash(key) mod N, moves almost every key whenever N changes, which for a cache means a sudden storm of misses and for a database means copying most of the data.',
      'It is used wherever keys are spread over a changing set of machines: distributed caches, Dynamo-style databases such as Cassandra, CDNs and load balancers that keep each user on the same server.',
    ],
    [
      'Băm nhất quán (consistent hashing) gán khóa cho máy chủ sao cho khi thêm hay bớt một máy, chỉ một phần nhỏ khóa phải dời đi, khoảng một phần N. Cách hiển nhiên là hash(key) mod N thì dời gần như mọi khóa mỗi khi N thay đổi, với cache nghĩa là một cơn bão trượt đột ngột, còn với cơ sở dữ liệu nghĩa là phải chép lại phần lớn dữ liệu.',
      'Nó được dùng ở bất cứ đâu khóa được trải trên một tập máy thay đổi: cache phân tán, cơ sở dữ liệu kiểu Dynamo như Cassandra, CDN và bộ cân bằng tải giữ mỗi người dùng ở cùng một máy chủ.',
    ],
  ),

  how_it_works: prose(
    [
      'Picture the range of a 32-bit hash as a ring from 0 to about 4.3 billion that wraps around. Each server is hashed to a point on the ring. Each key is hashed too, and belongs to the first server found by walking clockwise from it.',
      'When a new server joins, it lands at one point and takes over only the keys between its predecessor and itself; every other key stays put. When a server leaves, its keys pass to the next server clockwise.',
      'With one point per server, the arcs between points are uneven and one server may own far more than its share. The fix is virtual nodes: each server is placed at many points, typically 100 to 200, by hashing names like “A#0”, “A#1” and so on. Load evens out, a joining server takes a little from every other server instead of a lot from one, and a more powerful server can simply get more points.',
      'For replication, a key is stored on the first N distinct servers clockwise, called its preference list. Rendezvous hashing and jump hashing are alternatives that reach the same goal by different means.',
    ],
    [
      'Hãy hình dung miền giá trị của một hàm băm 32 bit như một vòng tròn từ 0 tới khoảng 4,3 tỷ rồi quay lại. Mỗi máy chủ được băm ra một điểm trên vòng. Mỗi khóa cũng được băm, và thuộc về máy chủ đầu tiên gặp được khi đi theo chiều kim đồng hồ từ vị trí của nó.',
      'Khi một máy mới tham gia, nó rơi vào một điểm và chỉ nhận những khóa nằm giữa máy đứng trước và chính nó; mọi khóa khác ở yên. Khi một máy rời đi, khóa của nó được chuyển cho máy kế tiếp theo chiều kim đồng hồ.',
      'Nếu mỗi máy chỉ có một điểm, các cung giữa các điểm không đều và một máy có thể giữ nhiều hơn hẳn phần của mình. Cách khắc phục là node ảo: mỗi máy được đặt ở nhiều điểm, thường từ 100 tới 200, bằng cách băm những cái tên như “A#0”, “A#1” và cứ thế. Tải trở nên đều, máy mới tham gia lấy một ít từ mọi máy khác thay vì lấy nhiều từ một máy, và máy mạnh hơn chỉ cần được nhiều điểm hơn.',
      'Để nhân bản, một khóa được lưu trên N máy khác nhau đầu tiên theo chiều kim đồng hồ, gọi là danh sách ưu tiên của nó. Băm rendezvous và băm jump là những cách khác đạt cùng mục tiêu bằng con đường khác.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The Vietnamese calendar counts years in a cycle of sixty, the Lục thập hoa giáp, from Giáp Tý to Quý Hợi and back to Giáp Tý: a ring. Imagine several record keepers, each given a few years scattered around the cycle, which are their virtual nodes. Every event is filed with the keeper whose year comes next after the year it happened, walking forward around the cycle.',
      'When a new keeper is appointed and given a few years of his own, only the events that fall just before those years change hands; everything else stays where it was. Had the keepers simply been numbered and events dealt out by year modulo the number of keepers, appointing one more would have reshuffled almost every record.',
    ],
    [
      'Lịch Việt đếm năm theo vòng sáu mươi, Lục thập hoa giáp, từ Giáp Tý tới Quý Hợi rồi lại về Giáp Tý: một vòng tròn. Hãy hình dung vài người giữ sổ, mỗi người được giao vài năm rải rác quanh vòng, đó là các node ảo của họ. Mỗi sự kiện được giao cho người giữ năm kế tiếp sau năm nó xảy ra, đi theo chiều thuận của vòng.',
      'Khi bổ nhiệm thêm một người giữ sổ mới và giao cho ông vài năm, chỉ những sự kiện rơi ngay trước các năm đó mới đổi người giữ; mọi thứ khác ở yên chỗ cũ. Nếu chỉ đánh số người giữ sổ rồi chia sự kiện theo năm chia lấy dư cho số người, thì thêm một người sẽ xáo trộn gần như mọi hồ sơ.',
    ],
  ),

  architecture: prose(
    [
      'Application servers run a client library that places every cache key on the ring. When cache D joins the cluster, it takes about a quarter of the keys, a little from each of A, B and C. Those keys miss once and are reloaded; the other three quarters keep hitting the cache throughout.',
    ],
    [
      'Máy chủ ứng dụng chạy một thư viện client đặt mọi khóa cache lên vòng. Khi cache D gia nhập cụm, nó nhận khoảng một phần tư số khóa, mỗi máy A, B, C góp một ít. Những khóa đó trượt một lần rồi được nạp lại; ba phần tư còn lại vẫn trúng cache suốt quá trình.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'app', label: 'App servers', kind: 'service', x: 0, y: 1.5, detail: ['ring in client library'] },
      { id: 'a', label: 'Cache A', kind: 'cache', x: 1.5, y: 0, detail: ['100 virtual nodes'] },
      { id: 'b', label: 'Cache B', kind: 'cache', x: 1.5, y: 1, detail: ['100 virtual nodes'] },
      { id: 'c', label: 'Cache C', kind: 'cache', x: 1.5, y: 2, detail: ['100 virtual nodes'] },
      { id: 'd', label: 'Cache D', kind: 'cache', x: 1.5, y: 3, detail: ['joining: takes ~25%'] },
    ],
    edges: [
      { from: 'app', to: 'a', kind: 'data' },
      { from: 'app', to: 'b', kind: 'data' },
      { from: 'app', to: 'c', kind: 'data' },
      { from: 'app', to: 'd', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Use consistent hashing when keys are spread over a set of nodes that changes: caches that scale with traffic, storage nodes that are added and retired, servers that should keep a user’s session or data warm. A fixed number of partitions mapped to machines, as in many databases, is a simpler alternative when you control rebalancing yourself.',
    ],
    [
      'Hãy dùng băm nhất quán khi khóa được trải trên một tập nút thay đổi: cache co giãn theo lưu lượng, nút lưu trữ được thêm vào và cho nghỉ, máy chủ cần giữ sẵn phiên hay dữ liệu của một người dùng. Một số phân vùng cố định được gán cho các máy, như ở nhiều cơ sở dữ liệu, là cách đơn giản hơn khi bạn tự kiểm soát việc cân bằng lại.',
    ],
  ),

  figures: [
    figure(['Keys moved when a 4th node joins', 'Số khóa bị dời khi nút thứ 4 tham gia'], ['~25%', '~25%'], ['One in N; the code sample measures 26%.', 'Một phần N; đoạn mã mẫu đo được 26%.']),
    figure(['Same change with mod N', 'Cùng thay đổi với chia lấy dư'], ['~75%', '~75%'], ['The code sample measures 75%.', 'Đoạn mã mẫu đo được 75%.']),
    figure(['Virtual nodes per server', 'Số node ảo mỗi máy'], ['100–200', '100–200'], ['Enough to even out load within a few percent.', 'Đủ để tải đều nhau trong vòng vài phần trăm.']),
  ],

  tradeoffs: [
    table(
      ['Ways to place keys', 'Các cách đặt khóa'],
      [['Method', 'Cách'], ['Keys moved on change', 'Khóa bị dời khi thay đổi'], ['Balance', 'Độ cân bằng']],
      [
        [['hash mod N', 'Chia lấy dư N'], ['Almost all', 'Gần như tất cả'], ['Even', 'Đều']],
        [['Ring, one point per node', 'Vòng, mỗi nút một điểm'], ['About 1/N', 'Khoảng 1/N'], ['Often very uneven', 'Thường lệch nhiều']],
        [['Ring with virtual nodes', 'Vòng có node ảo'], ['About 1/N, spread over all nodes', 'Khoảng 1/N, chia đều cho mọi nút'], ['Even', 'Đều']],
        [['Rendezvous hashing', 'Băm rendezvous'], ['About 1/N', 'Khoảng 1/N'], ['Even, but each lookup scores every node', 'Đều, nhưng mỗi lần tra phải chấm điểm mọi nút']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Too few virtual nodes, which leaves some servers with twice the load of others.',
      'Using a hash that differs between processes or languages, such as Python’s built-in hash(), so clients disagree about where keys live.',
      'Expecting it to fix hot keys: one very popular key still lands on one server.',
      'Forgetting that moved keys must actually be moved or reloaded; consistent hashing limits the movement, it does not perform it.',
      'Placing replicas on consecutive virtual nodes that belong to the same physical machine.',
    ]],
    [[
      'Quá ít node ảo, khiến một số máy chịu tải gấp đôi máy khác.',
      'Dùng hàm băm cho kết quả khác nhau giữa các tiến trình hay ngôn ngữ, như hash() có sẵn của Python, khiến các client bất đồng về chỗ của khóa.',
      'Kỳ vọng nó giải quyết khóa nóng: một khóa rất phổ biến vẫn rơi vào một máy.',
      'Quên rằng khóa bị dời phải thật sự được chuyển hoặc nạp lại; băm nhất quán chỉ giới hạn lượng dời, không tự dời giúp.',
      'Đặt bản sao trên các node ảo liền kề nhưng cùng thuộc một máy vật lý.',
    ]],
  ),

  related: ['sharding', 'caching', 'load-balancer', 'key-value-store', 'replication'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
