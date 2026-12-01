import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Sharding, also called partitioning, splits one dataset across several databases so that each shard holds only part of the data. Replication copies the same data to spread reads; sharding divides the data so that storage and writes spread too. Large systems usually do both: every shard has its own replicas.',
      'The price is that the database no longer sees all the data in one place. Queries, transactions and uniqueness checks that span shards become harder, so sharding is a step to take when one machine is truly not enough.',
    ],
    [
      'Phân mảnh dữ liệu (sharding, còn gọi là partitioning) chia một tập dữ liệu ra nhiều cơ sở dữ liệu, để mỗi phân mảnh (shard) chỉ giữ một phần. Nhân bản chép cùng dữ liệu để chia lượt đọc; phân mảnh chia chính dữ liệu để dung lượng và lượt ghi cũng được chia ra. Hệ thống lớn thường làm cả hai: phân mảnh nào cũng có bản sao riêng.',
      'Cái giá là cơ sở dữ liệu không còn nhìn thấy mọi dữ liệu ở một chỗ. Truy vấn, giao dịch và kiểm tra tính duy nhất trải qua nhiều phân mảnh trở nên khó hơn, nên phân mảnh là bước chỉ nên làm khi một máy thật sự không còn đủ.',
    ],
  ),

  how_it_works: prose(
    [
      'Everything starts with the shard key, the field that decides where a row lives, such as user ID or tenant ID. A good key spreads data and load evenly and keeps the rows one request needs on the same shard. Then a strategy maps keys to shards:',
      [
        'Range: each shard owns a range of keys, such as names A–F. Range scans stay on one shard, but sequential keys like timestamps pile all new writes onto the last shard.',
        'Hash: hash the key and map the result to a shard. Load spreads evenly, but a range query must ask every shard.',
        'Directory: a lookup table records which shard holds each key or tenant. Very flexible, but the directory must be fast and highly available.',
      ],
      'Something must route each request to its shard: the client library, a proxy in front of the databases, or the database itself. Queries without the shard key fan out to every shard and gather the results, which is slower and as fragile as the slowest shard.',
      'Shards eventually need rebalancing. Plain hash-modulo-N moves most keys when N changes. Systems avoid that by creating many more logical partitions than machines, say 1,024, and moving whole partitions between machines, or by using consistent hashing.',
    ],
    [
      'Mọi thứ bắt đầu từ khóa phân mảnh (shard key), trường quyết định một dòng nằm ở đâu, như mã người dùng hay mã khách hàng doanh nghiệp. Khóa tốt chia dữ liệu và tải đều nhau, và giữ những dòng mà một yêu cầu cần trên cùng một phân mảnh. Sau đó một chiến lược ánh xạ khóa vào phân mảnh:',
      [
        'Theo khoảng (range): mỗi phân mảnh giữ một khoảng khóa, như tên từ A tới F. Truy vấn theo khoảng chỉ nằm trên một phân mảnh, nhưng khóa tăng dần như dấu thời gian dồn mọi lượt ghi mới vào phân mảnh cuối.',
        'Theo băm (hash): băm khóa rồi ánh xạ kết quả vào một phân mảnh. Tải được chia đều, nhưng truy vấn theo khoảng phải hỏi mọi phân mảnh.',
        'Theo bảng tra (directory): một bảng ghi lại phân mảnh nào giữ khóa hay khách hàng nào. Rất linh hoạt, nhưng bảng tra phải nhanh và luôn sẵn sàng.',
      ],
      'Phải có thứ định tuyến mỗi yêu cầu tới đúng phân mảnh: thư viện phía client, một proxy đứng trước các cơ sở dữ liệu, hoặc chính cơ sở dữ liệu. Truy vấn không có khóa phân mảnh phải tỏa ra mọi phân mảnh rồi gom kết quả, chậm hơn và mong manh như phân mảnh chậm nhất.',
      'Sớm muộn gì phân mảnh cũng cần cân bằng lại. Cách băm rồi chia lấy dư cho N sẽ dời phần lớn khóa khi N thay đổi. Các hệ thống tránh điều đó bằng cách tạo nhiều phân vùng logic hơn hẳn số máy, chẳng hạn 1.024, rồi dời nguyên phân vùng giữa các máy, hoặc dùng băm nhất quán.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Village census registers, the sổ đinh, were not kept in one giant book at the capital. Each village kept its own register: that is a shard, and the village is the shard key. To find a man you must first know his village, just as a request needs the shard key to go straight to the right database.',
      'A question about the whole kingdom, such as how many men were of age for military service, meant collecting totals from every village: a scatter-gather query. A booming market town filled its register far faster than a quiet hamlet, a hot shard that may need splitting. And when village borders were redrawn, households had to be copied from one register to another: rebalancing.',
    ],
    [
      'Sổ đinh, sổ ghi dân đinh của làng, không được giữ trong một cuốn sách khổng lồ ở kinh đô. Làng nào giữ sổ của làng nấy: đó là một phân mảnh, và làng chính là khóa phân mảnh. Muốn tìm một người, trước hết phải biết người đó ở làng nào, cũng như một yêu cầu cần khóa phân mảnh để đi thẳng tới đúng cơ sở dữ liệu.',
      'Một câu hỏi cho cả nước, như có bao nhiêu trai tráng đến tuổi đi lính, nghĩa là phải gom số liệu từ mọi làng: đó là truy vấn tỏa ra rồi gom lại. Một làng chợ sầm uất ghi kín sổ nhanh hơn hẳn một thôn nhỏ yên ả, đó là phân mảnh nóng có thể phải tách. Và khi địa giới các làng được vạch lại, các hộ phải được chép từ sổ này sang sổ khác: đó là cân bằng lại.',
    ],
  ),

  architecture: prose(
    [
      'The application sends every query through a shard router. The router reads the shard map, which assigns 1,024 logical partitions to three physical shards, hashes the user ID to a partition and forwards the query to the shard that owns it. Adding a fourth shard means moving some partitions and updating the map, while every key keeps its partition.',
    ],
    [
      'Ứng dụng gửi mọi truy vấn qua một bộ định tuyến phân mảnh. Bộ định tuyến đọc bản đồ phân mảnh, nơi gán 1.024 phân vùng logic cho ba phân mảnh vật lý, băm mã người dùng ra một phân vùng rồi chuyển truy vấn tới phân mảnh đang giữ phân vùng đó. Thêm phân mảnh thứ tư nghĩa là dời một số phân vùng và cập nhật bản đồ, trong khi mọi khóa vẫn ở nguyên phân vùng của nó.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'app', label: 'App servers', kind: 'service', x: 0, y: 1 },
      { id: 'router', label: 'Shard router', kind: 'gateway', x: 1.3, y: 1, detail: ['hash(user_id)'] },
      { id: 'map', label: 'Shard map', kind: 'database', x: 1.3, y: 2.3, detail: ['1,024 partitions'] },
      { id: 's1', label: 'Shard 1', kind: 'database', x: 2.7, y: 0, detail: ['partitions 0–340'] },
      { id: 's2', label: 'Shard 2', kind: 'database', x: 2.7, y: 1, detail: ['partitions 341–681'] },
      { id: 's3', label: 'Shard 3', kind: 'database', x: 2.7, y: 2, detail: ['partitions 682–1023'] },
    ],
    edges: [
      { from: 'app', to: 'router', kind: 'request' },
      { from: 'router', to: 'map', kind: 'data', label: 'lookup' },
      { from: 'router', to: 's1', kind: 'data' },
      { from: 'router', to: 's2', kind: 'data' },
      { from: 'router', to: 's3', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Shard when the data or the write load no longer fits one well-tuned primary, after caching, read replicas and a bigger machine have been tried. Choose a key that matches the main access pattern: user ID for a consumer app, tenant ID for business software, so most requests touch a single shard.',
    ],
    [
      'Hãy phân mảnh khi dữ liệu hoặc lượng ghi không còn vừa một bản chính đã được tinh chỉnh tốt, sau khi đã thử cache, bản sao chỉ đọc và máy lớn hơn. Hãy chọn khóa khớp với kiểu truy cập chính: mã người dùng cho ứng dụng tiêu dùng, mã khách hàng doanh nghiệp cho phần mềm doanh nghiệp, để phần lớn yêu cầu chỉ chạm vào một phân mảnh.',
    ],
  ),

  figures: [
    figure(['Keys moved by modulo when going from 3 to 4 shards', 'Số khóa bị dời khi chia lấy dư, từ 3 lên 4 phân mảnh'], ['~75%', '~75%'], ['A key stays only if hash mod 3 equals hash mod 4.', 'Khóa chỉ ở yên nếu hash mod 3 bằng hash mod 4.']),
    figure(['Keys moved with fixed partitions', 'Số khóa bị dời với phân vùng cố định'], ['~25%', '~25%'], ['Only the partitions handed to the new shard move.', 'Chỉ những phân vùng giao cho phân mảnh mới mới phải dời.']),
  ],

  tradeoffs: [
    table(
      ['Sharding strategies', 'Các chiến lược phân mảnh'],
      [['Strategy', 'Chiến lược'], ['Strengths', 'Điểm mạnh'], ['Weaknesses', 'Điểm yếu']],
      [
        [['Range', 'Theo khoảng'], ['Efficient range scans', 'Quét theo khoảng hiệu quả'], ['Hot spots for sequential keys', 'Điểm nóng với khóa tăng dần']],
        [['Hash', 'Theo băm'], ['Even spread of data and load', 'Dữ liệu và tải được chia đều'], ['Range queries hit every shard', 'Truy vấn theo khoảng chạm mọi phân mảnh']],
        [['Directory', 'Theo bảng tra'], ['Any mapping; move one tenant at a time', 'Ánh xạ tùy ý; dời từng khách hàng một'], ['Extra lookup that must stay available', 'Thêm một bước tra phải luôn sẵn sàng']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Sharding too early and paying the complexity long before the data needs it.',
      'A shard key with few distinct values, or one that grows steadily like a date, which sends most traffic to one shard.',
      'Joins and transactions across shards that worked on a single database and now silently break.',
      'Resharding with hash modulo N, which moves almost every row.',
      'Auto-increment IDs per shard that collide across shards; use a global ID scheme instead.',
    ]],
    [[
      'Phân mảnh quá sớm, gánh độ phức tạp từ rất lâu trước khi dữ liệu thật sự cần.',
      'Khóa phân mảnh có ít giá trị khác nhau, hoặc tăng đều như ngày tháng, khiến phần lớn lưu lượng đổ vào một phân mảnh.',
      'Phép nối và giao dịch qua nhiều phân mảnh, từng chạy được trên một cơ sở dữ liệu, giờ lặng lẽ hỏng.',
      'Phân mảnh lại bằng băm chia lấy dư cho N, dời gần như mọi dòng.',
      'Mã tự tăng riêng của từng phân mảnh bị trùng nhau giữa các phân mảnh; hãy dùng một cách sinh ID toàn cục.',
    ]],
  ),

  related: ['consistent-hashing', 'replication', 'unique-ids', 'scalability', 'key-value-store'],
}

export default article
