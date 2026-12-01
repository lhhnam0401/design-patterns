import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A relational (SQL) database stores data in tables with a fixed schema, links tables through keys, answers almost any question through SQL queries and joins, and protects changes with ACID transactions. It has been the default choice for decades, and for good reason.',
      'NoSQL is a family of non-relational stores, each built around one data model and one access pattern: key-value, document, wide-column or graph. They give up some of SQL’s generality, such as joins, ad-hoc queries or multi-row transactions, in return for a flexible schema, a natural fit with some data, or easier horizontal scaling.',
    ],
    [
      'Cơ sở dữ liệu quan hệ (SQL) lưu dữ liệu trong các bảng có lược đồ cố định, nối các bảng qua khóa, trả lời gần như mọi câu hỏi bằng truy vấn SQL và phép nối (join), đồng thời bảo vệ các thay đổi bằng giao dịch ACID. Nó là lựa chọn mặc định suốt nhiều thập kỷ, và có lý do chính đáng.',
      'NoSQL là một họ các kho dữ liệu phi quan hệ, mỗi loại xây quanh một mô hình dữ liệu và một kiểu truy cập: key-value, tài liệu, cột rộng hoặc đồ thị. Chúng bỏ bớt sự tổng quát của SQL, như phép nối, truy vấn tùy ý hay giao dịch nhiều dòng, để đổi lấy lược đồ linh hoạt, sự vừa vặn tự nhiên với một số loại dữ liệu, hoặc khả năng mở rộng theo chiều ngang dễ hơn.',
    ],
  ),

  how_it_works: prose(
    [
      'In a relational design you normalise: each fact is stored once, and queries join tables to assemble what they need. New questions rarely require changing how the data is stored.',
      'In most NoSQL designs you model around queries instead: work out how the data will be read, then store it in that shape, often duplicating it.',
      [
        'Key-value stores (Redis, DynamoDB) fetch a value by its key, very fast, and little else.',
        'Document stores (MongoDB) keep JSON-like documents that nest related data, so one read returns a whole object.',
        'Wide-column stores (Cassandra, Bigtable) spread huge tables of rows grouped by a partition key across many machines, tuned for heavy writes.',
        'Graph databases (Neo4j) store nodes and relationships and follow chains of links efficiently.',
      ],
      'The line has blurred. PostgreSQL stores and indexes JSON, many NoSQL stores now offer transactions, and distributed SQL databases such as Spanner and CockroachDB scale out while keeping SQL and ACID.',
    ],
    [
      'Trong thiết kế quan hệ, ta chuẩn hóa (normalise): mỗi sự kiện chỉ được lưu một lần, và truy vấn nối các bảng để ghép ra thứ mình cần. Câu hỏi mới hiếm khi buộc phải đổi cách lưu dữ liệu.',
      'Với phần lớn thiết kế NoSQL, ta mô hình hóa quanh truy vấn: tính trước dữ liệu sẽ được đọc ra sao, rồi lưu đúng hình dạng đó, thường phải lặp lại dữ liệu.',
      [
        'Kho key-value (Redis, DynamoDB) lấy một giá trị theo khóa của nó, rất nhanh, và hầu như chỉ có vậy.',
        'Kho tài liệu (MongoDB) giữ các tài liệu kiểu JSON lồng dữ liệu liên quan vào nhau, nên một lần đọc trả về trọn một đối tượng.',
        'Kho cột rộng (Cassandra, Bigtable) trải những bảng khổng lồ, gom dòng theo khóa phân vùng, lên rất nhiều máy, được tối ưu cho lượng ghi lớn.',
        'Cơ sở dữ liệu đồ thị (Neo4j) lưu các nút và quan hệ, đi theo chuỗi liên kết rất hiệu quả.',
      ],
      'Ranh giới giờ đã mờ. PostgreSQL lưu và đánh chỉ mục được JSON, nhiều kho NoSQL đã có giao dịch, và các cơ sở dữ liệu SQL phân tán như Spanner, CockroachDB mở rộng theo chiều ngang mà vẫn giữ SQL và ACID.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The land registers of the Nguyễn dynasty, the sổ địa bạ, recorded every plot in the same columns: owner, area, class of land, location. Because every entry has the same shape, an official could answer any question by reading down the columns, from all plots owned by one family to the total rice-field area of a village, and changes followed a strict procedure. That is a relational table with a schema and transactions.',
      'A family chest, the tráp, holds whatever matters to that household: a deed, a few letters, a page of the genealogy, each in its own shape. Grabbing the right item is quick when you know which chest to open, which is a document or key-value lookup. But asking who owns the most land in the whole village means opening every chest in every house.',
    ],
    [
      'Sổ địa bạ triều Nguyễn ghi mọi thửa đất theo cùng những cột: chủ sở hữu, diện tích, hạng đất, xứ đồng. Vì mọi dòng có cùng hình dạng, viên quan có thể trả lời bất kỳ câu hỏi nào bằng cách dò theo cột, từ mọi thửa đất của một gia đình tới tổng diện tích ruộng của một làng, và việc sửa đổi phải theo thủ tục chặt chẽ. Đó là một bảng quan hệ có lược đồ và giao dịch.',
      'Chiếc tráp gia đình đựng những gì quan trọng với nhà đó: một tờ văn tự, vài lá thư, một trang gia phả, mỗi thứ một hình dạng. Lấy đúng món đồ thì nhanh nếu biết phải mở tráp nào, đó là tra cứu theo tài liệu hay theo khóa. Nhưng hỏi ai có nhiều ruộng nhất làng thì phải mở hết tráp của mọi nhà.',
    ],
  ),

  architecture: prose(
    [
      'One shop uses several stores, each for what it does best. Orders and payments live in PostgreSQL, where transactions keep money and stock correct. The product catalogue, whose fields vary by category, sits in a document store. The click and activity stream, written millions of times a day, goes to a wide-column store, and sessions stay in a key-value cache.',
    ],
    [
      'Một cửa hàng dùng nhiều kho dữ liệu, mỗi kho cho việc nó làm tốt nhất. Đơn hàng và thanh toán nằm trong PostgreSQL, nơi giao dịch giữ cho tiền và tồn kho luôn đúng. Danh mục sản phẩm, với các trường khác nhau theo từng loại hàng, nằm trong kho tài liệu. Dòng sự kiện nhấp chuột và hoạt động, được ghi hàng triệu lần mỗi ngày, đổ vào kho cột rộng, còn phiên làm việc nằm trong cache key-value.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Shoppers', kind: 'client', x: 0, y: 1.5 },
      { id: 'app', label: 'Shop service', kind: 'service', x: 1.3, y: 1.5 },
      { id: 'sql', label: 'PostgreSQL', kind: 'database', x: 2.8, y: 0, detail: ['orders, payments', 'ACID'] },
      { id: 'docs', label: 'Document store', kind: 'database', x: 2.8, y: 1, detail: ['product catalogue'] },
      { id: 'wide', label: 'Wide-column store', kind: 'database', x: 2.8, y: 2, detail: ['activity events'] },
      { id: 'kv', label: 'Key-value cache', kind: 'cache', x: 2.8, y: 3, detail: ['sessions'] },
    ],
    edges: [
      { from: 'users', to: 'app', kind: 'request' },
      { from: 'app', to: 'sql', kind: 'data', label: 'transactions' },
      { from: 'app', to: 'docs', kind: 'data' },
      { from: 'app', to: 'wide', kind: 'data' },
      { from: 'app', to: 'kv', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Start with a relational database unless there is a specific reason not to. Reach for a NoSQL store when:',
      [
        'access is almost always by key and the volume outgrows one machine;',
        'records are naturally self-contained documents whose fields vary;',
        'write volume is enormous and queries are known in advance, as with event logs and time series;',
        'the questions are about relationships many hops deep, such as recommendations or fraud rings.',
      ],
    ],
    [
      'Hãy bắt đầu với cơ sở dữ liệu quan hệ, trừ khi có lý do cụ thể để không làm vậy. Hãy dùng kho NoSQL khi:',
      [
        'dữ liệu gần như luôn được truy cập theo khóa và khối lượng vượt sức một máy;',
        'bản ghi tự nhiên là những tài liệu độc lập có trường thay đổi;',
        'lượng ghi khổng lồ và truy vấn đã biết trước, như nhật ký sự kiện và chuỗi thời gian;',
        'câu hỏi xoay quanh quan hệ qua nhiều bước, như gợi ý sản phẩm hay phát hiện nhóm gian lận.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Relational or NoSQL', 'Quan hệ hay NoSQL'],
      [['Aspect', 'Khía cạnh'], ['Relational', 'Quan hệ'], ['Typical NoSQL', 'NoSQL điển hình']],
      [
        [['Schema', 'Lược đồ'], ['Declared up front, enforced', 'Khai báo trước, bắt buộc tuân theo'], ['Flexible; enforced in code', 'Linh hoạt; kiểm soát trong mã']],
        [['Queries', 'Truy vấn'], ['Any question, with joins', 'Mọi câu hỏi, có phép nối'], ['The access patterns you designed for', 'Những kiểu truy cập đã thiết kế sẵn']],
        [['Transactions', 'Giao dịch'], ['Multi-row ACID', 'ACID trên nhiều dòng'], ['Often per item or limited', 'Thường chỉ trên một mục hoặc hạn chế']],
        [['Scaling writes', 'Mở rộng lượng ghi'], ['Harder; usually sharding by hand', 'Khó hơn; thường phải tự phân mảnh'], ['Built in for many stores', 'Có sẵn ở nhiều kho']],
      ],
    ),
    table(
      ['NoSQL families', 'Các họ NoSQL'],
      [['Family', 'Họ'], ['Good for', 'Hợp với'], ['Example', 'Ví dụ']],
      [
        [['Key-value', 'Key-value'], ['Sessions, caches, carts', 'Phiên làm việc, cache, giỏ hàng'], ['Redis, DynamoDB', 'Redis, DynamoDB']],
        [['Document', 'Tài liệu'], ['Catalogues, profiles, content', 'Danh mục, hồ sơ, nội dung'], ['MongoDB', 'MongoDB']],
        [['Wide-column', 'Cột rộng'], ['Event logs, time series, messages', 'Nhật ký sự kiện, chuỗi thời gian, tin nhắn'], ['Cassandra', 'Cassandra']],
        [['Graph', 'Đồ thị'], ['Social links, recommendations', 'Quan hệ xã hội, gợi ý'], ['Neo4j', 'Neo4j']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Choosing NoSQL for scale you do not have yet, and losing joins and transactions you need today.',
      'Storing highly relational data in documents, then writing joins by hand in application code.',
      'Believing a schema-less store has no schema: the schema still exists, scattered through the code.',
      'Designing a wide-column table before knowing the queries, then discovering it cannot answer them.',
      'Keeping several stores in sync without a reliable mechanism, so they quietly drift apart.',
    ]],
    [[
      'Chọn NoSQL vì quy mô mà mình chưa có, rồi mất phép nối và giao dịch mà hôm nay đang cần.',
      'Lưu dữ liệu có nhiều quan hệ dưới dạng tài liệu, rồi tự viết phép nối trong mã ứng dụng.',
      'Tin rằng kho không lược đồ thì không có lược đồ: lược đồ vẫn tồn tại, chỉ là nằm rải rác trong mã.',
      'Thiết kế bảng cột rộng trước khi biết truy vấn, để rồi phát hiện nó không trả lời được.',
      'Đồng bộ nhiều kho dữ liệu mà không có cơ chế đáng tin cậy, khiến chúng lặng lẽ lệch dần.',
    ]],
  ),

  related: ['indexing', 'sharding', 'replication', 'cap-theorem', 'key-value-store'],
}

export default article
