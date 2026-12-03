import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/transactions-isolation.py?raw'
import typescript from './code/transactions-isolation.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A transaction groups several reads and writes so that they succeed or fail together. ACID names its four promises: atomicity (all or nothing), consistency (the data’s rules still hold afterwards), isolation (concurrent transactions do not see each other’s half-finished work) and durability (once committed, it survives a crash).',
      'Isolation is the promise databases bend most. Perfect isolation, called serializable, makes concurrent transactions behave as if they ran one after another, but it costs throughput. So databases offer weaker levels, and each level lets through specific anomalies. Choosing a level means knowing which anomalies your code can tolerate.',
    ],
    [
      'Giao dịch (transaction) gom nhiều lần đọc và ghi lại để chúng cùng thành công hoặc cùng thất bại. ACID gọi tên bốn cam kết của nó: tính nguyên tử (atomicity, hoặc tất cả hoặc không gì cả), tính nhất quán (consistency, các quy tắc của dữ liệu vẫn đúng sau đó), tính cô lập (isolation, các giao dịch đồng thời không thấy phần việc làm dở của nhau) và tính bền vững (durability, đã xác nhận thì vẫn còn sau sự cố).',
      'Cô lập là cam kết mà cơ sở dữ liệu hay nới lỏng nhất. Cô lập hoàn hảo, gọi là khả tuần tự (serializable), khiến các giao dịch đồng thời hoạt động như thể chạy lần lượt từng cái, nhưng phải trả giá bằng thông lượng. Vì vậy cơ sở dữ liệu cung cấp những mức yếu hơn, và mỗi mức để lọt một số bất thường cụ thể. Chọn mức cô lập nghĩa là biết mã của mình chịu được những bất thường nào.',
    ],
  ),

  how_it_works: prose(
    [
      'The anomalies, from mildest to subtlest:',
      [
        'Dirty read: reading another transaction’s uncommitted write, which may later be rolled back.',
        'Non-repeatable read: reading the same row twice and getting different values because someone committed in between.',
        'Lost update: two transactions read a value, both modify it, and the second write silently overwrites the first.',
        'Write skew: two transactions read the same rows, each decides based on what it read, and each updates a different row. Neither overwrote the other, yet together they break a rule that each one checked.',
        'Phantom: a query’s set of matching rows changes because another transaction inserted a new one.',
      ],
      'Read committed, the default in PostgreSQL and Oracle, prevents dirty reads only. Snapshot isolation (called repeatable read in PostgreSQL) gives each transaction a consistent snapshot as of its start and aborts one of two transactions that write the same row, so it also stops non-repeatable reads and lost updates. Serializable stops write skew and phantoms too.',
      'Two mechanisms implement this. Multi-version concurrency control (MVCC) keeps several versions of each row stamped with transaction IDs; readers see the version that matches their snapshot and never block writers. Locking makes transactions wait: two-phase locking takes shared locks for reads and exclusive locks for writes and holds them until commit. Serializable snapshot isolation combines the two: it runs on snapshots and aborts a transaction when it detects a dangerous pattern of reads and writes.',
    ],
    [
      'Các bất thường, từ nhẹ nhất tới khó thấy nhất:',
      [
        'Đọc bẩn (dirty read): đọc lần ghi chưa xác nhận của giao dịch khác, lần ghi đó có thể bị hủy sau.',
        'Đọc không lặp lại được (non-repeatable read): đọc cùng một dòng hai lần và nhận hai giá trị khác nhau vì có người đã xác nhận ở giữa.',
        'Mất cập nhật (lost update): hai giao dịch đọc một giá trị, cùng sửa nó, và lần ghi thứ hai lặng lẽ đè lên lần ghi thứ nhất.',
        'Lệch ghi (write skew): hai giao dịch đọc cùng các dòng, mỗi bên quyết định dựa trên điều mình đọc, rồi mỗi bên cập nhật một dòng khác nhau. Không bên nào đè lên bên nào, nhưng gộp lại chúng phá vỡ một quy tắc mà từng bên đã kiểm tra.',
        'Bóng ma (phantom): tập dòng khớp với một truy vấn thay đổi vì giao dịch khác vừa chèn thêm dòng mới.',
      ],
      'Read committed, mặc định trong PostgreSQL và Oracle, chỉ chặn đọc bẩn. Cô lập theo ảnh chụp (snapshot isolation, trong PostgreSQL gọi là repeatable read) cho mỗi giao dịch một ảnh chụp nhất quán tại lúc bắt đầu và hủy một trong hai giao dịch cùng ghi một dòng, nên chặn thêm đọc không lặp lại được và mất cập nhật. Serializable chặn cả lệch ghi và bóng ma.',
      'Có hai cơ chế để thực hiện. Điều khiển đồng thời đa phiên bản (MVCC) giữ nhiều phiên bản của mỗi dòng, đóng dấu bằng mã giao dịch; người đọc thấy phiên bản khớp với ảnh chụp của mình và không bao giờ chặn người ghi. Khóa thì bắt giao dịch phải chờ: khóa hai pha (two-phase locking) lấy khóa chia sẻ khi đọc, khóa độc quyền khi ghi, và giữ chúng tới lúc xác nhận. Cô lập ảnh chụp khả tuần tự (serializable snapshot isolation) kết hợp cả hai: chạy trên ảnh chụp và hủy một giao dịch khi phát hiện một kiểu đọc ghi nguy hiểm.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At the old provincial examinations, each candidate sat in his own tent with his own copy of the questions. He could not see what his neighbour wrote, and nobody could change his paper while he worked. That is a snapshot: each transaction works on its own view of the data, undisturbed by others until it hands in its paper.',
      'Isolation has limits even there. Two examiners each mark one essay and both add a point to the same running total from the copy they read: one point is lost, unless the clerk refuses the second sheet because the total has changed since. And two invigilators of the same row each check that the other is still on duty before stepping out for tea, and the row is left unguarded: write skew, which only serializable isolation catches.',
    ],
    [
      'Ở các kỳ thi Hương ngày xưa, mỗi sĩ tử ngồi trong lều riêng với bản đề riêng. Anh không thấy người bên cạnh viết gì, và không ai sửa được bài của anh trong lúc anh làm. Đó là ảnh chụp: mỗi giao dịch làm việc trên cái nhìn riêng về dữ liệu, không bị ai quấy rầy cho tới khi nộp bài.',
      'Ngay cả ở đó, sự cô lập cũng có giới hạn. Hai giám khảo mỗi người chấm một bài, rồi cùng cộng một điểm vào một con số tổng theo bản họ đã đọc: mất một điểm, trừ khi thư lại từ chối tờ thứ hai vì con số tổng đã đổi từ lúc đó. Và hai giám thị cùng trông một dãy lều, mỗi người kiểm tra người kia vẫn đang trực rồi mới ra ngoài uống nước, thế là cả dãy bỏ trống: đó là lệch ghi, thứ chỉ mức serializable mới bắt được.',
    ],
  ),

  architecture: prose(
    [
      'Inside the database, every write produces a new row version tagged with its transaction ID. A transaction reads through its snapshot and sees only versions committed before it began. At commit the database checks for conflicts, writes the change to its write-ahead log for durability, and a background vacuum later removes versions no snapshot can see.',
    ],
    [
      'Bên trong cơ sở dữ liệu, mỗi lần ghi tạo ra một phiên bản dòng mới gắn mã giao dịch. Giao dịch đọc qua ảnh chụp của mình và chỉ thấy những phiên bản đã xác nhận trước khi nó bắt đầu. Lúc xác nhận, cơ sở dữ liệu kiểm tra xung đột, ghi thay đổi vào nhật ký ghi trước (write-ahead log) để bảo đảm bền vững, và về sau một tiến trình dọn dẹp (vacuum) chạy nền xóa những phiên bản không còn ảnh chụp nào nhìn thấy.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'app', label: 'App', kind: 'client', x: 0, y: 1 },
      { id: 'tx', label: 'Transaction manager', kind: 'service', x: 1, y: 1, detail: ['snapshots', 'conflict checks'] },
      { id: 'rows', label: 'Row versions', kind: 'database', x: 2.2, y: 0.3, detail: ['MVCC heap'] },
      { id: 'wal', label: 'Write-ahead log', kind: 'storage', x: 2.2, y: 1.8, detail: ['fsync on commit'] },
      { id: 'vacuum', label: 'Vacuum', kind: 'service', x: 3.4, y: 0.3, detail: ['drops old versions'] },
    ],
    edges: [
      { from: 'app', to: 'tx', kind: 'request', label: 'BEGIN … COMMIT' },
      { from: 'tx', to: 'rows', kind: 'data', label: 'read / new version' },
      { from: 'tx', to: 'wal', kind: 'data', label: 'commit record' },
      { from: 'vacuum', to: 'rows', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Read committed is enough when each transaction touches one row or when writes go through atomic statements such as UPDATE … SET n = n + 1. Use snapshot isolation for reports and multi-row reads that must be self-consistent, and to block lost updates. Use serializable, or explicit SELECT … FOR UPDATE locks, whenever a decision depends on rows the transaction does not itself write: booking the last seat, enforcing “at least one doctor on call”, or checking a balance across accounts.',
      'Whatever the level, be ready to retry: stronger levels resolve conflicts by aborting one side.',
    ],
    [
      'Read committed là đủ khi mỗi giao dịch chỉ chạm một dòng hoặc khi lần ghi đi qua câu lệnh nguyên tử như UPDATE … SET n = n + 1. Dùng cô lập theo ảnh chụp cho báo cáo và những lần đọc nhiều dòng cần nhất quán với nhau, và để chặn mất cập nhật. Dùng serializable, hoặc khóa tường minh bằng SELECT … FOR UPDATE, mỗi khi một quyết định phụ thuộc vào những dòng mà giao dịch không tự ghi: đặt chỗ ngồi cuối cùng, bảo đảm “luôn có ít nhất một bác sĩ trực”, hay kiểm tra số dư trên nhiều tài khoản.',
      'Dù ở mức nào, hãy sẵn sàng thử lại: các mức mạnh hơn giải quyết xung đột bằng cách hủy một bên.',
    ],
  ),

  tradeoffs: [
    table(
      ['Isolation levels and the anomalies they allow', 'Các mức cô lập và những bất thường chúng để lọt'],
      [['Level', 'Mức'], ['Dirty read', 'Đọc bẩn'], ['Lost update', 'Mất cập nhật'], ['Write skew', 'Lệch ghi'], ['Cost', 'Chi phí']],
      [
        [['Read uncommitted', 'Read uncommitted'], ['Possible', 'Có thể'], ['Possible', 'Có thể'], ['Possible', 'Có thể'], ['Lowest', 'Thấp nhất']],
        [['Read committed', 'Read committed'], ['Prevented', 'Đã chặn'], ['Possible', 'Có thể'], ['Possible', 'Có thể'], ['Low', 'Thấp']],
        [['Snapshot isolation', 'Cô lập theo ảnh chụp'], ['Prevented', 'Đã chặn'], ['Prevented', 'Đã chặn'], ['Possible', 'Có thể'], ['Moderate, some aborts', 'Vừa phải, đôi khi hủy']],
        [['Serializable', 'Serializable'], ['Prevented', 'Đã chặn'], ['Prevented', 'Đã chặn'], ['Prevented', 'Đã chặn'], ['Highest, more aborts or waits', 'Cao nhất, hủy hoặc chờ nhiều hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Read-modify-write in application code under read committed: read a balance, add to it in the app, write it back. Use an atomic UPDATE or a stronger level.',
        'Assuming “repeatable read” means the same thing in every database; MySQL, PostgreSQL and SQL Server each define it differently.',
        'Switching on serializable and not retrying aborted transactions, so users see random errors under load.',
        'Holding a transaction open across a network call or user think-time, which keeps locks and old versions alive for everyone.',
      ],
    ],
    [
      [
        'Đọc, sửa rồi ghi trong mã ứng dụng ở mức read committed: đọc số dư, cộng thêm trong ứng dụng, rồi ghi lại. Hãy dùng UPDATE nguyên tử hoặc một mức mạnh hơn.',
        'Cho rằng “repeatable read” có cùng nghĩa ở mọi cơ sở dữ liệu; MySQL, PostgreSQL và SQL Server mỗi nơi định nghĩa một kiểu.',
        'Bật serializable mà không thử lại các giao dịch bị hủy, khiến người dùng gặp lỗi ngẫu nhiên khi tải cao.',
        'Giữ giao dịch mở qua một lần gọi mạng hoặc trong lúc người dùng còn suy nghĩ, làm khóa và phiên bản cũ tồn tại lâu cho mọi người.',
      ],
    ],
  ),

  related: ['distributed-transactions', 'consistency-models', 'sql-vs-nosql', 'replication', 'ticket-booking'],
  cross: [{ track: 'software-architecture', slug: 'unit-of-work' }],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
