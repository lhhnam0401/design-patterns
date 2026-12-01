import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A file storage and sync service keeps a user’s files in the cloud and the same folder up to date on every device: edit a document on the laptop and the new version appears on the phone a few seconds later. It also keeps old versions and lets people share folders.',
      'Storing files is the easy half; object storage does it well. The interesting half is synchronisation: detecting changes, sending only what changed, telling other devices quickly, and handling the case where two devices changed the same file while one of them was offline.',
    ],
    [
      'Dịch vụ lưu trữ và đồng bộ tệp giữ tệp của người dùng trên đám mây và giữ cùng một thư mục luôn cập nhật trên mọi thiết bị: sửa một tài liệu trên máy tính xách tay thì vài giây sau phiên bản mới đã có trên điện thoại. Nó còn giữ các phiên bản cũ và cho phép chia sẻ thư mục.',
      'Lưu tệp là nửa dễ; kho đối tượng làm việc đó rất tốt. Nửa thú vị là đồng bộ: phát hiện thay đổi, chỉ gửi phần đã đổi, báo nhanh cho các thiết bị khác, và xử lý trường hợp hai thiết bị cùng sửa một tệp trong lúc một trong hai đang ngoại tuyến.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Upload and download files of any size.',
        'Keep a folder in sync across all of a user’s devices.',
        'Keep previous versions and allow restoring them.',
        'Share folders with other users.',
        'Work offline and sync when the device reconnects.',
      ]],
      [[
        'Tải lên và tải xuống tệp với mọi kích thước.',
        'Giữ một thư mục đồng bộ trên mọi thiết bị của người dùng.',
        'Giữ các phiên bản trước và cho phép khôi phục.',
        'Chia sẻ thư mục với người dùng khác.',
        'Làm việc ngoại tuyến và đồng bộ khi thiết bị kết nối lại.',
      ]],
    ),
    non_functional: prose(
      [[
        'Never lose or silently overwrite a user’s data.',
        'Changes reach other online devices within a few seconds.',
        'Use bandwidth efficiently: a small edit to a large file sends little data.',
        'Scale to billions of files.',
      ]],
      [[
        'Không bao giờ làm mất hay lặng lẽ ghi đè dữ liệu của người dùng.',
        'Thay đổi tới các thiết bị trực tuyến khác trong vài giây.',
        'Dùng băng thông hiệu quả: sửa nhỏ một tệp lớn chỉ phải gửi ít dữ liệu.',
        'Mở rộng tới hàng tỷ tệp.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Data stored', 'Dữ liệu lưu trữ'], ['20 PB', '20 PB'], ['10 million users × 2 GB used on average.', '10 triệu người dùng × trung bình 2 GB.']),
      figure(['Raw capacity', 'Dung lượng thô'], ['~30 PB', '~30 PB'], ['Erasure coding at about 1.5 ×.', 'Mã xóa với hệ số khoảng 1,5.']),
      figure(['File changes', 'Số lần đổi tệp'], ['1,000 / s', '1.000 / giây'], ['10 changes per user per day ÷ 10⁵ s.', '10 lần đổi mỗi người mỗi ngày ÷ 10⁵ giây.']),
      figure(['Sending a 1-byte edit to a 1 GB file', 'Gửi một sửa đổi 1 byte trong tệp 1 GB'], ['4 MB, not 1 GB', '4 MB, không phải 1 GB'], ['Only the changed 4 MB chunk is uploaded.', 'Chỉ khúc 4 MB bị đổi được tải lên.']),
    ],
    notes: prose(
      [
        'Storage is large but handled by object storage; the design effort goes into metadata, which is small per file but touched on every change, and into making each change cheap to transfer. A thousand changes a second is easy for a sharded metadata database if every change is a small row update.',
      ],
      [
        'Dung lượng lưu trữ tuy lớn nhưng đã có kho đối tượng lo; công sức thiết kế dồn vào siêu dữ liệu, vốn nhỏ trên mỗi tệp nhưng bị đụng tới ở mọi lần thay đổi, và vào việc làm cho mỗi thay đổi truyền đi thật rẻ. Một nghìn thay đổi mỗi giây là nhẹ nhàng với một cơ sở dữ liệu siêu dữ liệu đã phân mảnh, nếu mỗi thay đổi chỉ là cập nhật một dòng nhỏ.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/files/commit { path, chunk_hashes[], base_version } → { version } | 409', purpose: text(['Records a new version; 409 if someone else changed the file since base_version.', 'Ghi một phiên bản mới; trả 409 nếu người khác đã đổi tệp kể từ base_version.']) },
    { signature: 'POST /v1/chunks/missing { hashes[] } → { missing[] }', purpose: text(['Tells the client which chunks the server does not have yet.', 'Cho client biết máy chủ còn thiếu những khúc nào.']) },
    { signature: 'PUT /v1/chunks/{sha256}', purpose: text(['Uploads one chunk, usually through a signed URL to object storage.', 'Tải lên một khúc, thường qua URL đã ký tới kho đối tượng.']) },
    { signature: 'GET /v1/changes?cursor={position} → { changes[], cursor }', purpose: text(['Long-polls for changes after the device’s last position.', 'Hỏi dài để lấy các thay đổi sau vị trí cuối cùng của thiết bị.']) },
  ],

  data_model: [
    {
      name: 'FileVersion',
      fields: ['file_id BIGINT', 'version INT', 'path TEXT', 'chunk_hashes TEXT[]', 'size BIGINT', 'device_id', 'created_at TIMESTAMP'],
      note: text(['A file’s content is just its list of chunk hashes.', 'Nội dung của một tệp chỉ là danh sách mã băm các khúc của nó.']),
    },
    {
      name: 'Chunk',
      fields: ['sha256 BYTES PRIMARY KEY', 'size INT', 'object_key TEXT', 'ref_count INT'],
    },
    {
      name: 'Journal',
      fields: ['namespace_id (user or shared folder)', 'position BIGINT', 'file_id', 'version'],
      note: text(['An ordered log of changes; each device remembers the last position it has applied.', 'Một nhật ký thay đổi có thứ tự; mỗi thiết bị nhớ vị trí cuối cùng nó đã áp dụng.']),
    },
  ],

  architecture: prose(
    [
      'The laptop’s sync client notices a changed file, splits it into chunks and hashes each one. It asks the metadata service which chunks are new, uploads only those straight to block storage, then commits the new version with the version it started from.',
      'The metadata service records the version and appends an entry to the journal, then the notification service tells the user’s other devices that something changed. The phone, which keeps a long-poll request open, asks for changes since its last journal position and downloads any chunks it does not already have.',
    ],
    [
      'Trình đồng bộ trên máy tính xách tay phát hiện một tệp vừa đổi, cắt nó thành các khúc và băm từng khúc. Nó hỏi dịch vụ siêu dữ liệu những khúc nào là mới, chỉ tải lên những khúc đó thẳng vào kho khối, rồi commit phiên bản mới kèm phiên bản nó đã bắt đầu từ đó.',
      'Dịch vụ siêu dữ liệu ghi phiên bản và nối thêm một mục vào nhật ký, rồi dịch vụ thông báo báo cho các thiết bị khác của người dùng rằng có thay đổi. Điện thoại, vốn luôn giữ một yêu cầu hỏi dài đang mở, xin các thay đổi kể từ vị trí nhật ký cuối cùng của mình và tải về những khúc nó chưa có.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'laptop', label: 'Laptop', kind: 'client', x: 0, y: 0, detail: ['watcher + chunker'] },
      { id: 'phone', label: 'Phone', kind: 'client', x: 0, y: 2 },
      { id: 'meta', label: 'Metadata service', kind: 'service', x: 1.4, y: 1 },
      { id: 'blocks', label: 'Block storage', kind: 'storage', x: 2.8, y: 0, detail: ['chunks by hash'] },
      { id: 'metaDb', label: 'Metadata DB', kind: 'database', x: 2.8, y: 1, detail: ['versions, journal'] },
      { id: 'notify', label: 'Notification service', kind: 'service', x: 1.4, y: 2.2, detail: ['long poll'] },
    ],
    edges: [
      { from: 'laptop', to: 'meta', kind: 'request', label: 'commit v8' },
      { from: 'laptop', to: 'blocks', kind: 'request', label: 'missing chunks' },
      { from: 'meta', to: 'metaDb', kind: 'data' },
      { from: 'meta', to: 'notify', kind: 'async', label: 'file changed' },
      { from: 'notify', to: 'phone', kind: 'async', label: 'sync now' },
      { from: 'phone', to: 'meta', kind: 'request', label: 'changes' },
    ],
  },

  deep_dives: [
    {
      title: text(['Chunking and deduplication', 'Chia khúc và khử trùng lặp']),
      body: prose(
        [
          'Files are split into chunks, around 4 MB each, and every chunk is named by the SHA-256 hash of its content. A file is then just a list of hashes. Changing one paragraph of a large file changes one chunk, so one chunk is uploaded; a file copied into another folder shares all its chunks and uploads nothing.',
          'Fixed-size chunks have a weakness: inserting a byte near the start shifts every later boundary, so every chunk looks new. Content-defined chunking places boundaries where a rolling hash of the data hits a chosen pattern, so boundaries move with the content and an insertion only changes the chunks around it.',
          'Deduplicating across different users saves more space but leaks information: whether an upload was instant reveals that someone else already has that exact file. Many services therefore deduplicate only within one account.',
        ],
        [
          'Tệp được cắt thành các khúc khoảng 4 MB, và mỗi khúc được đặt tên theo mã băm SHA-256 của nội dung. Khi đó một tệp chỉ là một danh sách mã băm. Đổi một đoạn văn trong một tệp lớn chỉ đổi một khúc, nên chỉ một khúc phải tải lên; một tệp được chép sang thư mục khác dùng chung mọi khúc và không phải tải gì.',
          'Khúc kích thước cố định có một điểm yếu: chèn một byte gần đầu tệp sẽ dịch mọi ranh giới phía sau, khiến khúc nào cũng thành mới. Chia khúc theo nội dung đặt ranh giới tại những chỗ mà một hàm băm cuốn (rolling hash) trên dữ liệu khớp với một mẫu đã chọn, nên ranh giới dịch theo nội dung và một lần chèn chỉ đổi những khúc quanh nó.',
          'Khử trùng lặp giữa các người dùng khác nhau tiết kiệm thêm dung lượng nhưng làm lộ thông tin: việc tải lên xong tức thì cho thấy đã có người khác giữ đúng tệp đó. Vì vậy nhiều dịch vụ chỉ khử trùng lặp trong phạm vi một tài khoản.',
        ],
      ),
    },
    {
      title: text(['The sync protocol', 'Giao thức đồng bộ']),
      body: prose(
        [
          'Every account, and every shared folder, has an ordered journal of changes. Each device stores the last journal position it has applied. To sync, it asks for everything after that position, applies the changes in order and saves the new position; a device that was offline for a month catches up the same way, just with a longer list.',
          'To learn about changes quickly without constant polling, each device keeps a long-poll request open; the server answers it the moment the journal grows, and the device immediately opens a new one.',
        ],
        [
          'Mỗi tài khoản, và mỗi thư mục chia sẻ, có một nhật ký thay đổi có thứ tự. Mỗi thiết bị lưu vị trí nhật ký cuối cùng nó đã áp dụng. Để đồng bộ, nó xin mọi thứ sau vị trí đó, áp dụng các thay đổi theo thứ tự rồi lưu vị trí mới; thiết bị ngoại tuyến cả tháng cũng bắt kịp theo đúng cách ấy, chỉ là danh sách dài hơn.',
          'Để biết thay đổi thật nhanh mà không phải hỏi liên tục, mỗi thiết bị giữ một yêu cầu hỏi dài luôn mở; máy chủ trả lời ngay khi nhật ký dài thêm, và thiết bị lập tức mở một yêu cầu mới.',
        ],
      ),
    },
    {
      title: text(['Conflicts', 'Xung đột']),
      body: prose(
        [
          'Each commit states the version it was based on. If the file’s current version is still that one, the commit succeeds. If another device committed in the meantime, the server refuses with a conflict, an example of optimistic concurrency control.',
          'The client then keeps both: the other device’s version stays under the original name, and its own is saved as a conflicted copy, such as “report (An’s laptop’s conflicted copy).docx”. That is less elegant than merging, but it never loses work, which matters more for arbitrary files whose contents the service cannot understand.',
        ],
        [
          'Mỗi lần commit đều nêu phiên bản mà nó dựa trên. Nếu phiên bản hiện tại của tệp vẫn là phiên bản đó, commit thành công. Nếu một thiết bị khác đã commit trong lúc ấy, máy chủ từ chối và báo xung đột, một ví dụ của kiểm soát đồng thời lạc quan (optimistic concurrency control).',
          'Khi đó client giữ cả hai: phiên bản của thiết bị kia giữ nguyên tên gốc, còn phiên bản của nó được lưu thành bản sao xung đột, như “báo cáo (bản xung đột trên máy của An).docx”. Cách này kém tinh tế hơn hợp nhất, nhưng không bao giờ làm mất công sức của ai, điều quan trọng hơn với những tệp tùy ý mà dịch vụ không hiểu nội dung.',
        ],
      ),
    },
    {
      title: text(['Metadata at scale', 'Siêu dữ liệu ở quy mô lớn']),
      body: prose(
        [
          'Metadata is sharded by namespace, a user’s account or a shared folder, so every change to one namespace and its journal lives on one shard and can be written in a single transaction. Renaming or moving a file only updates metadata; the chunks stay exactly where they are.',
          'Old versions are kept by keeping old version rows; a chunk is deleted only when no version anywhere refers to it, which the reference count tracks.',
        ],
        [
          'Siêu dữ liệu được phân mảnh theo không gian tên (namespace), tức tài khoản của một người hoặc một thư mục chia sẻ, nên mọi thay đổi trong một không gian tên cùng nhật ký của nó nằm trên một phân mảnh và ghi được trong một giao dịch. Đổi tên hay di chuyển tệp chỉ cập nhật siêu dữ liệu; các khúc vẫn nằm yên chỗ cũ.',
          'Phiên bản cũ được giữ bằng cách giữ những dòng phiên bản cũ; một khúc chỉ bị xóa khi không còn phiên bản nào ở bất cứ đâu tham chiếu tới nó, điều mà bộ đếm tham chiếu theo dõi.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'A large Vietnamese clan keeps its family register, the gia phả, in several branches, each with its own copy. When a child is born in one branch, the news is sent to the head branch, which records it and lets the other branches know. Only the new page is copied out, not the whole book: that is chunked sync, with the head branch as the metadata service and its record of changes as the journal.',
      'Sometimes two branches write different things about the same ancestor at the same time, one adding a title, the other correcting a date. A careful clan keeps both notes side by side until the elders decide, rather than letting the last messenger’s version erase the other: a conflicted copy, never a silent overwrite.',
    ],
    [
      'Một dòng họ lớn ở Việt Nam giữ gia phả ở nhiều chi, chi nào cũng có bản riêng. Khi một chi có thêm con cháu, tin được báo về chi trưởng, nơi ghi lại rồi báo cho các chi khác. Chỉ trang mới được chép thêm, không phải chép lại cả cuốn: đó là đồng bộ theo khúc, với chi trưởng là dịch vụ siêu dữ liệu và sổ ghi các thay đổi là nhật ký.',
      'Đôi khi hai chi cùng lúc ghi khác nhau về cùng một vị tổ, một chi thêm chức tước, chi kia sửa ngày giỗ. Một dòng họ cẩn thận giữ cả hai ghi chép cạnh nhau cho tới khi các bậc cao niên quyết định, chứ không để bản của người đưa tin sau cùng xóa mất bản kia: đó là bản sao xung đột, không bao giờ lặng lẽ ghi đè.',
    ],
  ),

  tradeoffs: [
    table(
      ['Choosing chunk boundaries', 'Chọn ranh giới khúc'],
      [['Method', 'Cách'], ['Simplicity', 'Độ đơn giản'], ['After an insertion', 'Sau khi chèn dữ liệu']],
      [
        [['Fixed size', 'Kích thước cố định'], ['Trivial', 'Rất đơn giản'], ['Every later chunk changes', 'Mọi khúc phía sau đều đổi']],
        [['Content-defined', 'Theo nội dung'], ['Needs a rolling hash', 'Cần hàm băm cuốn'], ['Only nearby chunks change', 'Chỉ khúc lân cận thay đổi']],
      ],
    ),
    table(
      ['Telling devices about changes', 'Báo thay đổi cho thiết bị'],
      [['Method', 'Cách'], ['Delay', 'Độ trễ'], ['Cost', 'Chi phí']],
      [
        [['Periodic polling', 'Hỏi định kỳ'], ['Up to the polling interval', 'Tới bằng chu kỳ hỏi'], ['Many empty requests', 'Nhiều yêu cầu rỗng']],
        [['Long polling', 'Hỏi dài'], ['Seconds', 'Vài giây'], ['One open request per device', 'Mỗi thiết bị một yêu cầu đang mở']],
        [['Mobile push', 'Thông báo đẩy di động'], ['Seconds, best effort', 'Vài giây, không bảo đảm'], ['Wakes the app; it still fetches', 'Đánh thức ứng dụng; nó vẫn phải tự lấy']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Uploading the whole file on every save, wasting bandwidth and battery.',
      'Last-writer-wins on commits, which silently discards one device’s edits.',
      'Ordering changes by device clocks, which disagree with each other.',
      'Treating a rename as delete plus upload, so moving a folder re-sends every byte in it.',
      'Deduplicating across users without considering what that reveals.',
    ]],
    [[
      'Tải lên cả tệp ở mỗi lần lưu, lãng phí băng thông và pin.',
      'Ghi sau thắng khi commit, lặng lẽ vứt bỏ chỉnh sửa của một thiết bị.',
      'Sắp thứ tự thay đổi theo đồng hồ thiết bị, vốn không khớp với nhau.',
      'Coi đổi tên là xóa rồi tải lên lại, khiến di chuyển một thư mục phải gửi lại mọi byte trong đó.',
      'Khử trùng lặp giữa các người dùng mà không cân nhắc điều đó làm lộ gì.',
    ]],
  ),

  related: ['object-storage', 'consistency-models', 'replication', 'message-queues', 'idempotency'],
}

export default article
