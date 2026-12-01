import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'An index is an extra data structure that lets a database find rows without reading the whole table. Without one, finding the orders of a single customer among 100 million rows means scanning all of them; with an index on customer ID it takes a handful of page reads.',
      'Indexes are not free. Each one takes storage, and every insert, update and delete must update it too. Choosing indexes is choosing which reads to make fast at the cost of every write.',
    ],
    [
      'Chỉ mục (index) là một cấu trúc dữ liệu bổ sung giúp cơ sở dữ liệu tìm dòng mà không phải đọc cả bảng. Không có chỉ mục, tìm đơn hàng của một khách trong 100 triệu dòng nghĩa là phải quét hết; có chỉ mục theo mã khách hàng thì chỉ cần đọc vài trang.',
      'Chỉ mục không miễn phí. Mỗi chỉ mục chiếm dung lượng, và mọi lần chèn, sửa, xóa đều phải cập nhật nó. Chọn chỉ mục là chọn những lần đọc nào được nhanh, đổi bằng chi phí ở mọi lần ghi.',
    ],
  ),

  how_it_works: prose(
    [
      'The B-tree is the default index of relational databases. It keeps keys sorted in a shallow, wide tree of disk pages; each page points to hundreds of children, so even 100 million rows sit only three or four levels deep. Because keys are sorted, a B-tree serves exact lookups, ranges such as “orders this week” and ORDER BY without sorting.',
      'Other structures suit other needs:',
      [
        'A hash index answers exact matches only, but in a single step.',
        'An LSM tree, used by Cassandra and RocksDB, writes into memory and flushes sorted files to disk, merging them in the background. Writes are very cheap; reads may check several files, helped by Bloom filters.',
        'An inverted index maps each word to the documents that contain it, the basis of full-text search engines.',
      ],
      'A composite index on (customer_id, created_at) sorts by customer first, then by date. It serves queries that filter by customer, or by customer and date, but not by date alone: the leftmost-prefix rule. If an index also holds every column a query needs, the database never touches the table at all; this is a covering index. The query planner decides whether to use an index, and its plan, shown by EXPLAIN, is the only reliable way to know.',
    ],
    [
      'B-tree là chỉ mục mặc định của cơ sở dữ liệu quan hệ. Nó giữ các khóa đã sắp xếp trong một cây nông và rộng gồm các trang đĩa; mỗi trang trỏ tới hàng trăm trang con, nên ngay cả 100 triệu dòng cũng chỉ nằm sâu ba bốn tầng. Vì khóa đã được sắp xếp, B-tree phục vụ được tra cứu chính xác, truy vấn theo khoảng như “đơn hàng tuần này” và ORDER BY mà không cần sắp xếp lại.',
      'Các cấu trúc khác hợp với nhu cầu khác:',
      [
        'Chỉ mục băm (hash index) chỉ trả lời so khớp chính xác, nhưng trong đúng một bước.',
        'Cây LSM, được Cassandra và RocksDB dùng, ghi vào bộ nhớ rồi đẩy các tệp đã sắp xếp xuống đĩa, gộp chúng ở phía sau. Ghi rất rẻ; đọc có thể phải xem nhiều tệp, nhờ bộ lọc Bloom trợ giúp.',
        'Chỉ mục đảo (inverted index) ánh xạ mỗi từ tới các tài liệu chứa nó, là nền tảng của công cụ tìm kiếm toàn văn.',
      ],
      'Chỉ mục ghép trên (customer_id, created_at) sắp theo khách hàng trước, rồi theo ngày. Nó phục vụ truy vấn lọc theo khách hàng, hoặc theo khách hàng và ngày, nhưng không phục vụ truy vấn chỉ lọc theo ngày: đó là quy tắc tiền tố bên trái. Nếu chỉ mục chứa sẵn mọi cột mà truy vấn cần, cơ sở dữ liệu không phải chạm vào bảng; đó là chỉ mục bao phủ (covering index). Bộ lập kế hoạch truy vấn quyết định có dùng chỉ mục hay không, và kế hoạch của nó, xem bằng EXPLAIN, là cách đáng tin duy nhất để biết.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Nobody looks up a Hán character by reading a dictionary from the first page. You find its radical, the bộ thủ, in the radical table at the front, count the remaining strokes, and turn straight to the right page. The radical table is the index: sorted, small, pointing into the big book.',
      'It costs something too. The table takes extra pages, and every character added to a new edition must be filed under its radical as well, just as every write updates the index. And the table is ordered by radical first, then by strokes: knowing only the stroke count does not help you, which is the leftmost-prefix rule of a composite index.',
    ],
    [
      'Chẳng ai tra một chữ Hán bằng cách đọc từ điển từ trang đầu. Bạn tìm bộ thủ của nó trong bảng tra bộ ở đầu sách, đếm số nét còn lại, rồi lật thẳng tới đúng trang. Bảng tra bộ chính là chỉ mục: đã sắp xếp, nhỏ gọn, trỏ vào cuốn sách lớn.',
      'Nó cũng có cái giá. Bảng tra chiếm thêm trang, và mỗi chữ thêm vào lần tái bản đều phải xếp thêm vào bảng theo bộ của nó, cũng như mỗi lần ghi phải cập nhật chỉ mục. Và bảng được xếp theo bộ trước, rồi mới tới số nét: chỉ biết số nét thì không giúp gì, đó là quy tắc tiền tố bên trái của chỉ mục ghép.',
    ],
  ),

  architecture: prose(
    [
      'The orders database keeps a composite B-tree index on (customer_id, created_at), so “this customer’s recent orders” is a short range read. Full-text product search does not belong in that database: a change stream copies product data into a search engine that maintains an inverted index, and the API sends text queries there.',
    ],
    [
      'Cơ sở dữ liệu đơn hàng giữ một chỉ mục B-tree ghép trên (customer_id, created_at), nên “đơn hàng gần đây của khách này” chỉ là một lần đọc theo khoảng ngắn. Tìm kiếm sản phẩm toàn văn không thuộc về cơ sở dữ liệu ấy: một luồng thay đổi chép dữ liệu sản phẩm sang công cụ tìm kiếm duy trì chỉ mục đảo, và API gửi truy vấn văn bản tới đó.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'api', label: 'API', kind: 'service', x: 1.2, y: 1 },
      { id: 'db', label: 'Orders DB', kind: 'database', x: 2.5, y: 0.3, detail: ['B-tree index on', '(customer_id, created_at)'] },
      { id: 'stream', label: 'Change stream', kind: 'queue', x: 3.8, y: 1 },
      { id: 'search', label: 'Search engine', kind: 'database', x: 2.5, y: 1.8, detail: ['inverted index'] },
    ],
    edges: [
      { from: 'users', to: 'api', kind: 'request' },
      { from: 'api', to: 'db', kind: 'data', label: 'range read' },
      { from: 'api', to: 'search', kind: 'request', label: 'full-text' },
      { from: 'db', to: 'stream', kind: 'async', label: 'changes' },
      { from: 'stream', to: 'search', kind: 'async' },
    ],
  },

  when_to_use: prose(
    [
      'Index the columns that appear in the WHERE, JOIN and ORDER BY clauses of frequent queries, starting with the slowest. A good index is selective: it narrows millions of rows to a few. Be careful on write-heavy tables, where every extra index slows every write, and skip columns with only a few distinct values, such as a yes/no flag, unless a partial index covers just the rare value.',
    ],
    [
      'Hãy đánh chỉ mục những cột xuất hiện trong mệnh đề WHERE, JOIN và ORDER BY của các truy vấn thường xuyên, bắt đầu từ truy vấn chậm nhất. Chỉ mục tốt có tính chọn lọc cao: nó thu hẹp hàng triệu dòng xuống vài dòng. Hãy cẩn thận với bảng ghi nhiều, nơi mỗi chỉ mục thêm vào làm chậm mọi lần ghi, và bỏ qua những cột chỉ có vài giá trị khác nhau, như cờ có/không, trừ khi dùng chỉ mục một phần chỉ cho giá trị hiếm.',
    ],
  ),

  figures: [
    figure(['B-tree depth for 100 million rows', 'Độ sâu B-tree cho 100 triệu dòng'], ['3–4 levels', '3–4 tầng'], ['About 500 keys per page: 500³ ≈ 125 million.', 'Khoảng 500 khóa mỗi trang: 500³ ≈ 125 triệu.']),
    figure(['Page reads to find one row', 'Số trang phải đọc để tìm một dòng'], ['~4 instead of millions', '~4 thay vì hàng triệu'], ['Upper levels usually sit in memory.', 'Các tầng trên thường nằm sẵn trong bộ nhớ.']),
  ],

  tradeoffs: [
    table(
      ['Index structures', 'Các cấu trúc chỉ mục'],
      [['Structure', 'Cấu trúc'], ['Reads', 'Đọc'], ['Writes', 'Ghi'], ['Range queries', 'Truy vấn theo khoảng']],
      [
        [['B-tree', 'B-tree'], ['Fast', 'Nhanh'], ['Moderate: updates pages in place', 'Trung bình: sửa trang tại chỗ'], ['Yes', 'Có']],
        [['Hash', 'Băm'], ['Fastest for exact match', 'Nhanh nhất cho so khớp chính xác'], ['Fast', 'Nhanh'], ['No', 'Không']],
        [['LSM tree', 'Cây LSM'], ['Slower: several files', 'Chậm hơn: nhiều tệp'], ['Very fast: append only', 'Rất nhanh: chỉ ghi nối'], ['Yes', 'Có']],
        [['Inverted', 'Chỉ mục đảo'], ['Fast for words', 'Nhanh khi tìm theo từ'], ['Costly to update', 'Cập nhật tốn kém'], ['Not its purpose', 'Không phải mục đích của nó']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Indexing every column “just in case”, which slows writes and wastes memory.',
      'Putting composite index columns in the wrong order for the queries that use them.',
      'Wrapping an indexed column in a function, as in WHERE lower(email) = …, which stops the plain index being used.',
      'Searching with a leading wildcard, LIKE \'%phở\', which a B-tree cannot help with.',
      'Never reading the query plan, so a full table scan goes unnoticed until the table grows.',
    ]],
    [[
      'Đánh chỉ mục mọi cột “cho chắc”, làm chậm lượt ghi và tốn bộ nhớ.',
      'Đặt các cột của chỉ mục ghép sai thứ tự so với truy vấn sử dụng chúng.',
      'Bọc cột có chỉ mục trong một hàm, như WHERE lower(email) = …, khiến chỉ mục thường không dùng được.',
      'Tìm kiếm với ký tự đại diện ở đầu, LIKE \'%phở\', điều mà B-tree không giúp được.',
      'Không bao giờ đọc kế hoạch truy vấn, để một lần quét toàn bảng trôi qua không ai hay cho tới khi bảng lớn lên.',
    ]],
  ),

  related: ['sql-vs-nosql', 'sharding', 'caching', 'search-autocomplete', 'key-value-store'],
}

export default article
