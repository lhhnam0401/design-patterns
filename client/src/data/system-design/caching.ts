import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/caching.py?raw'
import typescript from './code/caching.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A cache keeps a copy of data that is expensive to fetch in a place that is cheap to read. Reading a value from memory takes about 100 nanoseconds; a database query over the network takes a millisecond or more, and a slow query far longer. When most requests ask for the same small set of data, keeping that set close turns most expensive reads into cheap ones.',
      'Storing the copy is the easy part. The hard part is deciding what to keep, when to throw it away, and what to do when the original changes. A cache that serves stale data, or that collapses when many entries expire at once, can do more harm than no cache at all.',
    ],
    [
      'Bộ nhớ đệm (cache) giữ một bản sao của dữ liệu khó lấy ở nơi đọc rất rẻ. Đọc một giá trị trong bộ nhớ mất khoảng 100 nano giây; một truy vấn cơ sở dữ liệu qua mạng mất từ một mili giây trở lên, truy vấn chậm còn lâu hơn nhiều. Khi phần lớn yêu cầu chỉ hỏi cùng một nhóm nhỏ dữ liệu, giữ nhóm đó ở gần sẽ biến hầu hết các lần đọc đắt thành rẻ.',
      'Cất bản sao là phần dễ. Phần khó là quyết định giữ gì, khi nào bỏ đi, và làm gì khi bản gốc thay đổi. Một cache trả về dữ liệu cũ, hoặc sụp đổ khi rất nhiều mục hết hạn cùng lúc, có thể gây hại hơn cả việc không có cache.',
    ],
  ),

  how_it_works: prose(
    [
      'Caches sit at many layers: the browser, a CDN at the network edge, the application’s own memory, a shared cache such as Redis or Memcached, and the database’s buffer pool. This article focuses on the shared application cache, where most design decisions are made.',
      'With cache-aside (lazy loading), the application asks the cache first. On a hit it returns the value. On a miss it reads the database, stores the result in the cache with a time-to-live (TTL), and returns it. The cache only ever holds data that someone actually asked for.',
      'Writes can be handled in three common ways:',
      [
        'Invalidate on write: update the database, then delete the cache entry so the next read reloads it. This is the usual partner of cache-aside.',
        'Write-through: write to the cache and the database together, so the cache stays current but every write pays twice.',
        'Write-behind (write-back): write to the cache and flush to the database later. Writes are fast, but a crash can lose them.',
      ],
      'Memory is limited, so an eviction policy decides what to drop when the cache is full. Least recently used (LRU) drops the entry unread for the longest time, least frequently used (LFU) drops the one read least often, and a TTL drops entries after a fixed age regardless of popularity.',
    ],
    [
      'Cache nằm ở nhiều tầng: trình duyệt, CDN ở rìa mạng, bộ nhớ của chính ứng dụng, cache dùng chung như Redis hay Memcached, và vùng đệm (buffer pool) của cơ sở dữ liệu. Bài này tập trung vào cache dùng chung của ứng dụng, nơi diễn ra phần lớn các quyết định thiết kế.',
      'Với cache-aside (nạp lười), ứng dụng hỏi cache trước. Nếu trúng (hit), trả về ngay. Nếu trượt (miss), ứng dụng đọc cơ sở dữ liệu, lưu kết quả vào cache kèm thời gian sống (TTL) rồi mới trả về. Cache chỉ chứa những dữ liệu thực sự có người hỏi tới.',
      'Có ba cách xử lý thao tác ghi thường gặp:',
      [
        'Xóa khi ghi (invalidate): cập nhật cơ sở dữ liệu rồi xóa mục trong cache để lần đọc sau nạp lại. Đây là cách thường đi cùng cache-aside.',
        'Ghi xuyên (write-through): ghi vào cache và cơ sở dữ liệu cùng lúc, nên cache luôn mới nhưng mỗi lần ghi tốn gấp đôi.',
        'Ghi sau (write-behind hay write-back): ghi vào cache rồi đẩy xuống cơ sở dữ liệu sau. Ghi rất nhanh, nhưng nếu cache sập thì có thể mất dữ liệu.',
      ],
      'Bộ nhớ có hạn, nên chính sách loại bỏ (eviction) quyết định bỏ gì khi cache đầy. LRU (least recently used) bỏ mục lâu nhất chưa được đọc, LFU (least frequently used) bỏ mục ít được đọc nhất, còn TTL bỏ mục khi đủ tuổi, bất kể nó được dùng nhiều hay ít.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In a Vietnamese kitchen, the chạn, a ventilated cupboard, holds what the family uses every day: fish sauce, rice, eggs. Cooking dinner starts with reaching into the chạn. Only when something is missing does someone walk to the market, which takes far longer. That is cache-aside: the chạn is the cache, the market is the database, and a trip to the market is a cache miss.',
      'The chạn is small, so things untouched for a while are moved out to make room, which is LRU eviction. Fresh herbs wilt in a day while dried noodles keep for months, just as each kind of data deserves its own TTL. And when the market raises the price of fish sauce, the price remembered at home is stale until someone checks again: the invalidation problem in the code sample below.',
    ],
    [
      'Trong gian bếp Việt, chiếc chạn thoáng gió đựng những thứ cả nhà dùng hằng ngày: nước mắm, gạo, trứng. Nấu bữa tối thì việc đầu tiên là mở chạn. Chỉ khi thiếu thứ gì mới phải đi chợ, mất thời gian hơn nhiều. Đó chính là cache-aside: chạn là cache, chợ là cơ sở dữ liệu, còn mỗi chuyến đi chợ là một lần trượt cache.',
      'Chạn nhỏ, nên thứ gì lâu không đụng tới sẽ bị dọn ra cho chỗ trống, giống loại bỏ theo LRU. Rau thơm để một ngày đã héo còn miến khô để được vài tháng, cũng như mỗi loại dữ liệu cần một TTL riêng. Và khi chợ tăng giá nước mắm, cái giá cả nhà còn nhớ đã cũ cho tới khi có người hỏi lại: đó là bài toán xóa cache (invalidation) trong đoạn mã bên dưới.',
    ],
  ),

  architecture: prose(
    [
      'Requests reach stateless application servers through a load balancer. Each server asks the shared Redis cluster first; on a miss it reads PostgreSQL and writes the result back to Redis with a TTL. Writes go to the primary database, after which the server deletes the affected keys. The read replica takes reporting queries off the primary.',
    ],
    [
      'Yêu cầu đi qua bộ cân bằng tải tới các máy chủ ứng dụng không giữ trạng thái. Mỗi máy chủ hỏi cụm Redis dùng chung trước; nếu trượt thì đọc PostgreSQL rồi ghi kết quả ngược vào Redis kèm TTL. Thao tác ghi đi vào cơ sở dữ liệu chính, sau đó máy chủ xóa các khóa liên quan. Bản sao chỉ đọc (read replica) gánh các truy vấn báo cáo thay cho bản chính.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1, y: 1 },
      { id: 'app', label: 'App servers', kind: 'service', x: 2, y: 1, detail: ['stateless, ×4'] },
      { id: 'redis', label: 'Redis cluster', kind: 'cache', x: 3, y: 0, detail: ['LRU, 64 GB', 'TTL 5–60 min'] },
      { id: 'db', label: 'PostgreSQL', kind: 'database', x: 3, y: 2, detail: ['primary'] },
      { id: 'replica', label: 'Read replica', kind: 'database', x: 4, y: 2 },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request', label: 'HTTPS' },
      { from: 'lb', to: 'app', kind: 'request' },
      { from: 'app', to: 'redis', kind: 'data', label: 'GET / SET / DEL' },
      { from: 'app', to: 'db', kind: 'data', label: 'on miss, writes' },
      { from: 'db', to: 'replica', kind: 'replicates' },
    ],
  },

  when_to_use: prose(
    [
      'Add a cache when:',
      [
        'reads far outnumber writes, typically ten to one or more;',
        'the same keys are requested again and again, so the hit ratio stays high;',
        'the source is slow or costly: a heavy query, a remote API, a rendered page;',
        'readers can accept data that is seconds or minutes old.',
      ],
      'Skip it, or keep the TTL very short, for data that must be exact at the moment it is read, such as the balance used to approve a payment.',
    ],
    [
      'Nên thêm cache khi:',
      [
        'lượt đọc nhiều hơn hẳn lượt ghi, thường từ mười lần trở lên;',
        'cùng một khóa được hỏi đi hỏi lại, nên tỉ lệ trúng cache luôn cao;',
        'nguồn dữ liệu chậm hoặc tốn kém: truy vấn nặng, API bên ngoài, trang phải dựng lại;',
        'người đọc chấp nhận dữ liệu cũ vài giây hoặc vài phút.',
      ],
      'Không nên dùng, hoặc chỉ dùng TTL rất ngắn, với dữ liệu phải chính xác ngay lúc đọc, chẳng hạn số dư dùng để duyệt một khoản thanh toán.',
    ],
  ),

  figures: [
    figure(['Read from local memory', 'Đọc từ bộ nhớ trong'], ['~100 ns', '~100 ns']),
    figure(['Redis GET in the same datacenter', 'Redis GET trong cùng trung tâm dữ liệu'], ['~0.5 ms', '~0,5 ms'], ['One network round trip.', 'Một vòng khứ hồi mạng.']),
    figure(['Typical database query', 'Truy vấn cơ sở dữ liệu thông thường'], ['1–10 ms', '1–10 ms'], ['Disk, locks and query planning.', 'Đọc đĩa, khóa và lập kế hoạch truy vấn.']),
    figure(
      ['Average read at a 90% hit ratio', 'Lần đọc trung bình với tỉ lệ trúng 90%'],
      ['~1.5 ms', '~1,5 ms'],
      ['0.9 × 0.5 ms + 0.1 × (0.5 + 10) ms, against 10 ms without a cache.', '0,9 × 0,5 ms + 0,1 × (0,5 + 10) ms, so với 10 ms khi không có cache.'],
    ),
  ],

  tradeoffs: [
    table(
      ['Write strategies', 'Các cách xử lý ghi'],
      [['Strategy', 'Cách làm'], ['Reads', 'Đọc'], ['Writes', 'Ghi'], ['Main risk', 'Rủi ro chính']],
      [
        [['Cache-aside + invalidate', 'Cache-aside + xóa khi ghi'], ['One miss after each write', 'Trượt một lần sau mỗi lần ghi'], ['One write and one delete', 'Một lần ghi và một lần xóa'], ['Brief stale reads if a read races the delete', 'Có thể đọc dữ liệu cũ trong chốc lát nếu lần đọc chen giữa lúc xóa']],
        [['Write-through', 'Ghi xuyên'], ['Always warm for written keys', 'Khóa vừa ghi luôn có sẵn'], ['Slower: two writes', 'Chậm hơn: ghi hai nơi'], ['Fills the cache with data nobody reads', 'Cache đầy những dữ liệu không ai đọc']],
        [['Write-behind', 'Ghi sau'], ['Always warm', 'Luôn có sẵn'], ['Fastest', 'Nhanh nhất'], ['Writes lost if the cache fails before flushing', 'Mất dữ liệu nếu cache sập trước khi kịp đẩy xuống']],
      ],
    ),
    table(
      ['Eviction policies', 'Chính sách loại bỏ'],
      [['Policy', 'Chính sách'], ['Keeps', 'Giữ lại'], ['Weakness', 'Điểm yếu']],
      [
        [['LRU', 'LRU'], ['Entries read recently', 'Mục vừa được đọc gần đây'], ['One scan over many keys pushes out the hot set', 'Một lần quét nhiều khóa có thể đẩy hết dữ liệu nóng ra ngoài']],
        [['LFU', 'LFU'], ['Entries read often', 'Mục được đọc nhiều lần'], ['Old favourites linger after they stop being popular', 'Mục từng phổ biến vẫn nằm lì dù không còn ai đọc']],
        [['TTL only', 'Chỉ dùng TTL'], ['Anything younger than the TTL', 'Mọi mục chưa hết hạn'], ['Treats popular and unpopular keys alike', 'Đối xử như nhau với khóa nóng và khóa nguội']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Cache stampede: when a hot key expires, thousands of requests miss together and all hit the database. Let one request refresh the key while the others wait, or refresh it shortly before it expires.',
        'Synchronised expiry: entries written together expire together. Add random jitter to each TTL.',
        'Caching failures: an error or empty result stored for an hour turns a brief outage into a long one. Give such entries a short TTL.',
        'Treating the cache as the source of truth: it can be emptied at any moment, so every value must be rebuildable.',
        'Building keys in several places: readers and invalidators drift apart and stale data never leaves. Generate keys in one function.',
      ],
    ],
    [
      [
        'Dồn dập khi hết hạn (cache stampede): một khóa nóng hết hạn, hàng nghìn yêu cầu cùng trượt và đổ dồn vào cơ sở dữ liệu. Hãy để một yêu cầu nạp lại khóa trong khi các yêu cầu khác chờ, hoặc làm mới khóa ngay trước khi hết hạn.',
        'Hết hạn đồng loạt: các mục được ghi cùng lúc sẽ hết hạn cùng lúc. Hãy cộng thêm một khoảng ngẫu nhiên (jitter) vào mỗi TTL.',
        'Lưu cả lỗi vào cache: một lỗi hay kết quả rỗng được giữ suốt một giờ sẽ biến sự cố ngắn thành sự cố dài. Hãy cho những mục như vậy TTL ngắn.',
        'Coi cache là nguồn dữ liệu gốc: cache có thể bị xóa sạch bất cứ lúc nào, nên mọi giá trị trong đó phải dựng lại được.',
        'Tạo khóa ở nhiều nơi: chỗ đọc và chỗ xóa lệch nhau, dữ liệu cũ không bao giờ bị dọn. Hãy sinh khóa trong một hàm duy nhất.',
      ],
    ],
  ),

  related: ['cdn', 'consistent-hashing', 'replication', 'consistency-models', 'key-value-store'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
