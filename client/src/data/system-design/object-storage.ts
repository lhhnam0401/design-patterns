import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Object storage keeps data as whole objects, each a blob of bytes plus metadata, addressed by a key inside a bucket and read or written over HTTP with simple calls such as PUT, GET and DELETE. Amazon S3 made the model popular; Google Cloud Storage, Azure Blob Storage and MinIO work the same way.',
      'It is the default home for large, rarely changing files: photos, videos, backups, logs, data for analytics. It scales to practically unlimited size, costs far less per gigabyte than databases or disks attached to servers, and is built to keep data safe for years.',
    ],
    [
      'Lưu trữ đối tượng (object storage) giữ dữ liệu dưới dạng các đối tượng trọn vẹn, mỗi đối tượng là một khối byte kèm siêu dữ liệu, có địa chỉ là một khóa trong một bucket, được đọc ghi qua HTTP bằng những lệnh đơn giản như PUT, GET và DELETE. Amazon S3 làm mô hình này phổ biến; Google Cloud Storage, Azure Blob Storage và MinIO hoạt động theo cùng cách.',
      'Đây là nơi mặc định cho tệp lớn và hiếm khi thay đổi: ảnh, video, bản sao lưu, log, dữ liệu phân tích. Nó mở rộng gần như vô hạn, rẻ hơn nhiều tính trên mỗi gigabyte so với cơ sở dữ liệu hay ổ đĩa gắn vào máy chủ, và được xây để giữ dữ liệu an toàn trong nhiều năm.',
    ],
  ),

  how_it_works: prose(
    [
      'Behind the simple API sit three layers. Front-end servers handle requests and authentication; a metadata service maps bucket and key to where the bytes live; and storage nodes hold the data itself, split into chunks spread across many disks and zones.',
      'Durability comes from redundancy. Keeping three full copies survives two lost copies at three times the storage. Erasure coding is cheaper: data is cut into, say, six pieces plus three parity pieces, any six of which can rebuild the whole, so it survives three lost pieces at only 1.5 times the storage, at the cost of more computation on repair.',
      'Objects are immutable: to change one, you write a new version. Large files are sent as a multipart upload, in parallel chunks that can be retried individually. Clients can upload and download directly with a pre-signed URL, a link that grants one operation on one object for a limited time, so the bytes never pass through your application servers. Lifecycle rules move ageing objects to colder, cheaper storage classes and eventually delete them.',
    ],
    [
      'Phía sau API đơn giản là ba tầng. Máy chủ tiếp nhận xử lý yêu cầu và xác thực; dịch vụ siêu dữ liệu ánh xạ bucket và khóa tới nơi byte được lưu; còn các nút lưu trữ giữ chính dữ liệu, được cắt thành các khúc trải trên nhiều ổ đĩa và nhiều vùng.',
      'Độ bền đến từ sự dư thừa. Giữ ba bản đầy đủ chịu được mất hai bản với dung lượng gấp ba. Mã xóa (erasure coding) rẻ hơn: dữ liệu được cắt thành, chẳng hạn, sáu mảnh cộng ba mảnh chẵn lẻ, bất kỳ sáu mảnh nào cũng dựng lại được toàn bộ, nên chịu được mất ba mảnh với dung lượng chỉ gấp 1,5 lần, đổi lại tốn thêm tính toán khi sửa chữa.',
      'Đối tượng là bất biến: muốn thay đổi thì ghi một phiên bản mới. Tệp lớn được gửi bằng tải lên nhiều phần (multipart upload), từng khúc song song và có thể thử lại riêng lẻ. Client có thể tải lên, tải xuống trực tiếp bằng URL ký sẵn (pre-signed URL), một đường dẫn cho phép một thao tác trên một đối tượng trong thời gian giới hạn, nên byte không bao giờ phải đi qua máy chủ ứng dụng. Quy tắc vòng đời (lifecycle) chuyển đối tượng cũ dần sang lớp lưu trữ lạnh hơn, rẻ hơn, rồi cuối cùng xóa đi.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A village granary stores rice in sacks, each with a label: whose it is, which harvest, how heavy. Nobody scoops a few grains out of a sack and pours some back in; you bring in a whole sack or take out a whole sack. These are objects with metadata, written and read whole, and the register at the door saying which shelf holds which sack is the metadata service.',
      'To survive a fire, a wise village keeps its seed rice in more than one storehouse, which is replication across zones. Last year’s harvest is moved to the far storehouse, cheaper to keep but slower to reach, which is a lifecycle rule moving data to a cold tier.',
    ],
    [
      'Kho thóc làng chứa thóc trong từng bao, bao nào cũng có nhãn: của nhà ai, vụ nào, nặng bao nhiêu. Không ai xúc vài nắm thóc ra khỏi bao rồi đổ lại một ít; người ta mang vào nguyên bao hoặc lấy ra nguyên bao. Đó là các đối tượng kèm siêu dữ liệu, được ghi và đọc trọn vẹn, còn cuốn sổ ở cửa ghi bao nào nằm ở kệ nào chính là dịch vụ siêu dữ liệu.',
      'Để phòng hỏa hoạn, làng khôn ngoan cất thóc giống ở nhiều kho, đó là nhân bản qua nhiều vùng. Thóc vụ năm ngoái được chuyển sang kho ở xa, giữ rẻ hơn nhưng lấy ra chậm hơn, đó là quy tắc vòng đời chuyển dữ liệu sang tầng lạnh.',
    ],
  ),

  architecture: prose(
    [
      'To upload a photo, the app asks the application server for a pre-signed URL and then sends the bytes straight to object storage, so the servers handle only small metadata requests. The server records the photo’s key and owner in its database. A lifecycle rule moves photos older than 90 days to the archive tier.',
    ],
    [
      'Để tải ảnh lên, ứng dụng xin máy chủ ứng dụng một URL ký sẵn rồi gửi thẳng byte tới kho đối tượng, nên máy chủ chỉ phải xử lý những yêu cầu siêu dữ liệu nhỏ. Máy chủ ghi khóa và chủ sở hữu của ảnh vào cơ sở dữ liệu. Một quy tắc vòng đời chuyển ảnh cũ hơn 90 ngày sang tầng lưu trữ dài hạn.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'phone', label: 'Phone app', kind: 'client', x: 0, y: 1 },
      { id: 'app', label: 'App server', kind: 'service', x: 1.4, y: 0, detail: ['signs upload URLs'] },
      { id: 'meta', label: 'Photo metadata', kind: 'database', x: 2.8, y: 0 },
      { id: 'bucket', label: 'Object storage', kind: 'storage', x: 1.4, y: 2, detail: ['erasure coded', '3 zones'] },
      { id: 'archive', label: 'Archive tier', kind: 'storage', x: 2.8, y: 2, detail: ['after 90 days'] },
    ],
    edges: [
      { from: 'phone', to: 'app', kind: 'request', label: 'POST /uploads' },
      { from: 'app', to: 'meta', kind: 'data', label: 'key, owner' },
      { from: 'phone', to: 'bucket', kind: 'request', label: 'PUT signed URL' },
      { from: 'bucket', to: 'archive', kind: 'async', label: 'lifecycle rule' },
    ],
  },

  when_to_use: prose(
    [
      'Use object storage for files that are written once and read many times: user uploads, media, static website assets, backups, logs and data lake files. Use a database for small records you query and update in place, block storage for a database’s own disks, and a shared file system only for software that genuinely needs file semantics.',
    ],
    [
      'Hãy dùng lưu trữ đối tượng cho tệp được ghi một lần và đọc nhiều lần: tệp người dùng tải lên, đa phương tiện, tài nguyên tĩnh của trang web, bản sao lưu, log và tệp của kho dữ liệu phân tích. Hãy dùng cơ sở dữ liệu cho những bản ghi nhỏ cần truy vấn và sửa tại chỗ, lưu trữ khối (block storage) cho ổ đĩa của chính cơ sở dữ liệu, và hệ thống tệp dùng chung chỉ cho phần mềm thực sự cần ngữ nghĩa tệp.',
    ],
  ),

  figures: [
    figure(['Three full copies', 'Ba bản sao đầy đủ'], ['3× storage', '3× dung lượng'], ['Survives two lost copies.', 'Chịu được mất hai bản.']),
    figure(['Erasure coding 6 + 3', 'Mã xóa 6 + 3'], ['1.5× storage', '1,5× dung lượng'], ['Survives three lost pieces.', 'Chịu được mất ba mảnh.']),
    figure(['Designed durability of major cloud stores', 'Độ bền thiết kế của các kho đám mây lớn'], ['99.999999999%', '99,999999999%'], ['“Eleven nines” per object per year.', '“Mười một số chín” cho mỗi đối tượng mỗi năm.']),
  ],

  tradeoffs: [
    table(
      ['Object, block or file storage', 'Lưu trữ đối tượng, khối hay tệp'],
      [['Type', 'Loại'], ['Access', 'Cách truy cập'], ['Best for', 'Hợp nhất với']],
      [
        [['Object', 'Đối tượng'], ['Whole objects over HTTP', 'Cả đối tượng qua HTTP'], ['Media, backups, logs, data lakes', 'Đa phương tiện, sao lưu, log, kho dữ liệu']],
        [['Block', 'Khối'], ['Raw disk blocks for one machine', 'Khối đĩa thô cho một máy'], ['Databases, virtual machine disks', 'Cơ sở dữ liệu, ổ đĩa máy ảo']],
        [['File', 'Tệp'], ['Folders and files, shared', 'Thư mục và tệp, dùng chung'], ['Legacy apps needing a file system', 'Ứng dụng cũ cần hệ thống tệp']],
      ],
    ),
    table(
      ['Replication or erasure coding', 'Nhân bản hay mã xóa'],
      [['Aspect', 'Khía cạnh'], ['Replication', 'Nhân bản'], ['Erasure coding', 'Mã xóa']],
      [
        [['Storage overhead', 'Dung lượng thêm'], ['High: 3× for three copies', 'Cao: 3× cho ba bản'], ['Low: around 1.5×', 'Thấp: khoảng 1,5×']],
        [['Repair cost', 'Chi phí sửa chữa'], ['Copy one replica', 'Chép một bản'], ['Read several pieces and recompute', 'Đọc nhiều mảnh và tính lại']],
        [['Typical use', 'Dùng điển hình'], ['Hot, small or frequently read data', 'Dữ liệu nóng, nhỏ hoặc đọc thường xuyên'], ['Large and cold data', 'Dữ liệu lớn và lạnh']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Using a bucket as a database, listing millions of keys to answer a query; keep an index in a real database.',
      'Storing huge numbers of tiny objects, where per-request charges and overhead outweigh the data.',
      'Streaming every upload through application servers instead of pre-signed URLs, wasting bandwidth and memory.',
      'Leaving a bucket readable by the public by mistake; block public access unless a bucket is meant to be a website.',
      'No lifecycle rules, so storage costs grow forever with data nobody reads.',
    ]],
    [[
      'Dùng bucket như cơ sở dữ liệu, liệt kê hàng triệu khóa để trả lời một truy vấn; hãy giữ chỉ mục trong một cơ sở dữ liệu thật.',
      'Lưu cực nhiều đối tượng tí hon, nơi phí mỗi yêu cầu và chi phí phụ lớn hơn cả dữ liệu.',
      'Cho mọi tệp tải lên đi qua máy chủ ứng dụng thay vì dùng URL ký sẵn, lãng phí băng thông và bộ nhớ.',
      'Vô tình để bucket ai cũng đọc được; hãy chặn truy cập công khai trừ khi bucket được dùng làm trang web.',
      'Không có quy tắc vòng đời, nên chi phí lưu trữ tăng mãi theo những dữ liệu không ai đọc.',
    ]],
  ),

  related: ['cdn', 'replication', 'file-sync', 'video-streaming', 'key-value-store'],
}

export default article
