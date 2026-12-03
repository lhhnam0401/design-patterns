import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A collaborative editor lets several people type into the same document at once and see each other’s changes within a fraction of a second, with coloured cursors showing who is where. The hard part is not sending keystrokes around. It is making sure that when two people edit the same sentence at the same moment, every copy ends up with the same text, and that nobody’s words disappear.',
      'The design below is for a document editor with 10 million daily users, documents of up to a few hundred pages, up to 100 simultaneous editors per document, and offline editing that syncs when the connection returns.',
    ],
    [
      'Trình soạn thảo cộng tác cho phép nhiều người cùng gõ vào một tài liệu một lúc và thấy thay đổi của nhau trong chưa tới một giây, với con trỏ nhiều màu cho biết ai đang ở đâu. Phần khó không nằm ở việc gửi các lần gõ phím đi khắp nơi. Nó nằm ở việc bảo đảm khi hai người sửa cùng một câu vào cùng một khoảnh khắc, mọi bản sao đều ra cùng một văn bản, và không chữ của ai bị biến mất.',
      'Thiết kế dưới đây dành cho một trình soạn thảo tài liệu có 10 triệu người dùng mỗi ngày, tài liệu dài tới vài trăm trang, tối đa 100 người sửa đồng thời trên một tài liệu, và hỗ trợ sửa ngoại tuyến rồi đồng bộ khi có kết nối trở lại.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Several users edit one document concurrently and see each other’s edits live.',
        'Show other users’ cursors and selections (presence).',
        'Edit offline and merge on reconnect without losing work.',
        'Keep a version history that can be browsed and restored.',
        'Comments anchored to ranges of text that move as the text changes.',
      ]],
      [[
        'Nhiều người cùng sửa một tài liệu và thấy chỉnh sửa của nhau ngay lập tức.',
        'Hiển thị con trỏ và vùng chọn của người khác (hiện diện).',
        'Sửa khi ngoại tuyến và gộp lại khi kết nối lại mà không mất phần đã làm.',
        'Giữ lịch sử phiên bản để xem lại và khôi phục.',
        'Bình luận gắn với các đoạn văn bản và di chuyển theo khi văn bản thay đổi.',
      ]],
    ),
    non_functional: prose(
      [[
        'Local edits appear instantly; remote edits arrive within 200 ms on a normal connection.',
        'All replicas converge to the same content, always.',
        'No acknowledged edit is ever lost.',
        'Opening a large document takes under two seconds.',
      ]],
      [[
        'Chỉnh sửa tại chỗ hiện ra tức thì; chỉnh sửa từ xa tới trong vòng 200 ms với kết nối bình thường.',
        'Mọi bản sao luôn hội tụ về cùng một nội dung.',
        'Không chỉnh sửa nào đã được xác nhận bị mất.',
        'Mở một tài liệu lớn mất dưới hai giây.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Concurrent editing sessions', 'Số phiên soạn thảo đồng thời'], ['~1 million', '~1 triệu'], ['10 million daily users, about 10% online at peak.', '10 triệu người dùng mỗi ngày, khoảng 10% trực tuyến lúc cao điểm.']),
      figure(['Operations', 'Lượt thao tác'], ['~1 million / s', '~1 triệu / giây'], ['One batched operation per active user per second while typing.', 'Mỗi người đang gõ gửi một thao tác gộp mỗi giây.']),
      figure(['Operation size', 'Kích thước một thao tác'], ['~100 bytes', '~100 byte'], ['Position, inserted text, client ID and version.', 'Vị trí, văn bản chèn, mã client và phiên bản.']),
      figure(['Operation log per day', 'Log thao tác mỗi ngày'], ['~4 TB', '~4 TB'], ['Roughly 40 billion operations × 100 bytes, compacted into snapshots.', 'Khoảng 40 tỷ thao tác × 100 byte, được nén thành ảnh chụp.']),
    ],
    notes: prose(
      [
        'The total traffic is large, but each document is small and independent. That shapes the design: route all editors of one document to the same server, so ordering and merging happen in memory in one place, and scale by spreading documents across many servers.',
      ],
      [
        'Tổng lưu lượng lớn, nhưng mỗi tài liệu nhỏ và độc lập. Điều đó định hình thiết kế: đưa mọi người đang sửa một tài liệu tới cùng một máy chủ, để việc sắp thứ tự và gộp diễn ra trong bộ nhớ tại một chỗ, và mở rộng bằng cách rải tài liệu ra nhiều máy chủ.',
      ],
    ),
  },

  api: [
    { signature: 'WS /v1/docs/{id}/session?since={version}', purpose: text(['Opens a live session; the server replays operations after the client’s version, then streams new ones.', 'Mở một phiên trực tiếp; máy chủ phát lại các thao tác sau phiên bản của client rồi truyền các thao tác mới.']) },
    { signature: 'op { client_id, base_version, ops[] } → ack { version }', purpose: text(['Sends a batch of edits made against a known version; the ack carries the version assigned.', 'Gửi một lô chỉnh sửa làm trên một phiên bản đã biết; lời xác nhận mang phiên bản được gán.']) },
    { signature: 'presence { cursor, selection }', purpose: text(['Ephemeral cursor updates, broadcast but never stored.', 'Cập nhật con trỏ tạm thời, được phát cho mọi người nhưng không bao giờ lưu.']) },
    { signature: 'GET /v1/docs/{id}/versions/{v}', purpose: text(['Reads a past version for history and restore.', 'Đọc một phiên bản cũ để xem lịch sử và khôi phục.']) },
  ],

  data_model: [
    {
      name: 'Operation',
      fields: ['doc_id', 'version BIGINT', 'client_id', 'ops JSON', 'created_at'],
      note: text(['Append-only, keyed by document and version; the version is the server’s order.', 'Chỉ ghi nối, khóa theo tài liệu và phiên bản; phiên bản là thứ tự do máy chủ đặt.']),
    },
    {
      name: 'Snapshot',
      fields: ['doc_id', 'version BIGINT', 'content BLOB', 'created_at'],
      note: text(['Taken every few hundred operations, so opening a document never replays the whole log.', 'Chụp sau mỗi vài trăm thao tác, để mở tài liệu không bao giờ phải phát lại cả log.']),
    },
  ],

  architecture: prose(
    [
      'Clients open a WebSocket through a gateway, which routes every connection for a document to the one collaboration server that currently owns it, found through a coordination service. That server holds the document in memory, assigns each incoming operation the next version, transforms it if needed, appends it to the operation log, and broadcasts it to the other editors. A snapshot worker periodically folds the log into snapshots in object storage. Presence messages travel the same sockets but skip the log.',
    ],
    [
      'Client mở WebSocket qua một gateway; gateway đưa mọi kết nối của một tài liệu tới đúng một máy chủ cộng tác đang sở hữu tài liệu đó, tìm qua một dịch vụ điều phối. Máy chủ ấy giữ tài liệu trong bộ nhớ, gán cho mỗi thao tác tới phiên bản kế tiếp, biến đổi nó nếu cần, ghi nối vào log thao tác, rồi phát nó tới những người đang sửa khác. Một tiến trình chụp ảnh định kỳ gộp log thành các ảnh chụp trong kho đối tượng. Thông điệp hiện diện đi trên cùng những socket đó nhưng không vào log.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'clients', label: 'Editors', kind: 'client', x: 0, y: 1 },
      { id: 'gw', label: 'WebSocket gateway', kind: 'gateway', x: 1.2, y: 1, detail: ['route by doc ID'] },
      { id: 'collab', label: 'Collab server', kind: 'service', x: 2.5, y: 1, detail: ['owns doc in memory', 'orders and transforms'] },
      { id: 'coord', label: 'Doc ownership', kind: 'database', x: 2.5, y: 0, detail: ['ZooKeeper / etcd'] },
      { id: 'log', label: 'Operation log', kind: 'database', x: 3.8, y: 1 },
      { id: 'snap', label: 'Snapshot worker', kind: 'service', x: 3.8, y: 2.2 },
      { id: 'store', label: 'Snapshots', kind: 'storage', x: 5, y: 2.2 },
    ],
    edges: [
      { from: 'clients', to: 'gw', kind: 'request', label: 'ops, presence' },
      { from: 'gw', to: 'collab', kind: 'request' },
      { from: 'gw', to: 'coord', kind: 'request', label: 'who owns?' },
      { from: 'collab', to: 'log', kind: 'data', label: 'append' },
      { from: 'log', to: 'snap', kind: 'async' },
      { from: 'snap', to: 'store', kind: 'data' },
    ],
  },

  deep_dives: [
    {
      title: text(['Operational transformation', 'Biến đổi thao tác (OT)']),
      body: prose(
        [
          'Alice inserts “very ” at position 4 while Bob deletes the character at position 10, both against version 7. If the server applies Alice’s edit first, Bob’s position 10 now points at the wrong character. OT fixes this by transforming each incoming operation against every operation it had not seen: Bob’s delete shifts to position 15.',
          'With a central server that orders operations, the client only has to transform its pending local edits against the server’s stream, which keeps the algorithm manageable. The server is the single source of order, and the version number tells each client exactly which operations it has missed.',
        ],
        [
          'Alice chèn chữ “rất ” vào vị trí 4 trong khi Bob xóa ký tự ở vị trí 10, cả hai đều trên phiên bản 7. Nếu máy chủ áp chỉnh sửa của Alice trước, vị trí 10 của Bob giờ trỏ vào sai ký tự. OT sửa điều này bằng cách biến đổi mỗi thao tác tới theo mọi thao tác mà nó chưa thấy: lệnh xóa của Bob dời sang vị trí 15.',
          'Với một máy chủ trung tâm sắp thứ tự thao tác, client chỉ phải biến đổi những chỉnh sửa còn chờ của mình theo luồng thao tác từ máy chủ, giữ cho thuật toán ở mức quản lý được. Máy chủ là nguồn thứ tự duy nhất, và số phiên bản cho mỗi client biết chính xác nó đã bỏ lỡ những thao tác nào.',
        ],
      ),
    },
    {
      title: text(['CRDTs and offline editing', 'CRDT và sửa ngoại tuyến']),
      body: prose(
        [
          'A sequence CRDT gives every character a unique, ordered identifier, so inserts and deletes commute and any two replicas that have seen the same operations hold the same text, in any order. No server transform is needed, which makes long offline sessions and peer-to-peer sync straightforward.',
          'The costs are metadata, since every character carries an identifier and deleted characters leave tombstones, and the need for periodic compaction. Modern CRDT libraries keep this to a few bytes per character. Many products now combine both ideas: a CRDT for merging, and a server that still orders, stores and authorises operations.',
        ],
        [
          'CRDT cho chuỗi gán cho mỗi ký tự một định danh duy nhất có thứ tự, nên các lần chèn và xóa giao hoán được, và hai bản sao bất kỳ đã thấy cùng các thao tác sẽ giữ cùng một văn bản, theo bất kỳ thứ tự nào. Không cần máy chủ biến đổi, nên những phiên ngoại tuyến dài và đồng bộ ngang hàng trở nên đơn giản.',
          'Cái giá là siêu dữ liệu, vì ký tự nào cũng mang một định danh và ký tự đã xóa để lại bia mộ, cùng nhu cầu nén định kỳ. Các thư viện CRDT hiện đại giữ mức này ở vài byte mỗi ký tự. Nhiều sản phẩm ngày nay kết hợp cả hai ý tưởng: CRDT để gộp, và một máy chủ vẫn sắp thứ tự, lưu trữ và phân quyền các thao tác.',
        ],
      ),
    },
    {
      title: text(['One owner per document', 'Mỗi tài liệu một máy chủ sở hữu']),
      body: prose(
        [
          'Keeping a hot document on one server avoids distributed coordination for every keystroke. Ownership is a lease in a coordination service: if the server dies, the lease expires, another server loads the latest snapshot plus the log tail, and clients reconnect and resend unacknowledged operations, which are deduplicated by client ID and sequence number.',
          'A document with thousands of viewers but few editors can fan out its broadcasts through a pub/sub tier so that the owner is not limited by the number of sockets it can hold.',
          'Comments and cursors face the same problem as edits: a position recorded as “character 120” is wrong as soon as someone types above it. They are therefore stored as anchors, either the identifiers of the first and last characters in a CRDT or positions transformed through every later operation in OT, so a comment stays attached to its words while the text around it moves.',
        ],
        [
          'Giữ một tài liệu đang nóng trên một máy chủ giúp tránh phối hợp phân tán cho mỗi lần gõ phím. Quyền sở hữu là một hợp đồng thuê (lease) trong dịch vụ điều phối: nếu máy chủ chết, lease hết hạn, một máy chủ khác nạp ảnh chụp mới nhất cùng phần đuôi log, còn client kết nối lại và gửi lại các thao tác chưa được xác nhận, được khử trùng lặp nhờ mã client và số thứ tự.',
          'Một tài liệu có hàng nghìn người xem nhưng ít người sửa có thể phát lan qua một tầng pub/sub, để máy chủ sở hữu không bị giới hạn bởi số socket nó giữ được.',
          'Bình luận và con trỏ gặp cùng bài toán với chỉnh sửa: một vị trí ghi là “ký tự thứ 120” sẽ sai ngay khi có người gõ thêm phía trên. Vì vậy chúng được lưu dưới dạng mỏ neo, hoặc là định danh của ký tự đầu và ký tự cuối trong CRDT, hoặc là vị trí được biến đổi qua mọi thao tác sau đó trong OT, để bình luận vẫn bám vào đúng những chữ của nó trong khi văn bản xung quanh dịch chuyển.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'In a Vietnamese embroidery workshop, several women often work on one large picture stretched across a frame, each at her own corner: one the lotus petals, another the water, a third the heron. They see each other’s hands moving, which is presence. When two needles approach the same stitch, there is a convention for who goes first and how the other adjusts, so the picture stays whole, which is the role of OT or a CRDT.',
      'The master who keeps the pattern and decides the order of work in disputed spots is the collaboration server. And a woman who takes a corner home to embroider overnight is the offline editor: when she brings it back, her stitches must fit what the others did in the meantime.',
    ],
    [
      'Ở một xưởng thêu Việt Nam, nhiều người thường cùng thêu một bức tranh lớn căng trên khung, mỗi người một góc: người thêu cánh sen, người thêu mặt nước, người thêu con cò. Họ thấy tay nhau đang di chuyển, đó là hiện diện. Khi hai cây kim tiến tới cùng một mũi, có quy ước ai đi trước và người kia điều chỉnh thế nào để bức tranh vẫn liền lạc, đó là vai trò của OT hay CRDT.',
      'Người thợ cả giữ mẫu và quyết định thứ tự làm ở những chỗ tranh chấp là máy chủ cộng tác. Còn người mang một góc tranh về nhà thêu qua đêm là người sửa ngoại tuyến: khi mang lại, những mũi thêu của chị phải khớp với những gì người khác đã làm trong lúc đó.',
    ],
  ),

  tradeoffs: [
    table(
      ['Merging concurrent edits', 'Gộp các chỉnh sửa đồng thời'],
      [['Approach', 'Cách làm'], ['Needs a server', 'Cần máy chủ'], ['Offline', 'Ngoại tuyến'], ['Overhead', 'Chi phí thêm']],
      [
        [['Lock a paragraph while editing', 'Khóa đoạn văn khi đang sửa'], ['Yes', 'Có'], ['No', 'Không'], ['Users wait for each other', 'Người dùng phải chờ nhau']],
        [['Operational transformation', 'Biến đổi thao tác'], ['Yes, to order operations', 'Có, để sắp thứ tự thao tác'], ['Short gaps only', 'Chỉ khi mất kết nối ngắn'], ['Complex transform functions', 'Hàm biến đổi phức tạp']],
        [['Sequence CRDT', 'CRDT cho chuỗi'], ['No, optional', 'Không, tùy chọn'], ['Yes, any length', 'Có, bao lâu cũng được'], ['Per-character metadata', 'Siêu dữ liệu cho từng ký tự']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Sending every keystroke as its own message; batch edits every 50 to 100 ms.',
      'Storing presence in the operation log, which bloats history with cursor moves nobody will restore.',
      'Rebuilding a document from the full operation log on every open instead of from a snapshot.',
      'Losing edits when the owner fails because clients discard operations before they are acknowledged.',
    ]],
    [[
      'Gửi mỗi lần gõ phím thành một thông điệp riêng; hãy gộp chỉnh sửa sau mỗi 50 tới 100 ms.',
      'Lưu hiện diện vào log thao tác, làm lịch sử phình to vì những lần di con trỏ chẳng ai cần khôi phục.',
      'Dựng lại tài liệu từ toàn bộ log thao tác mỗi lần mở thay vì từ một ảnh chụp.',
      'Mất chỉnh sửa khi máy chủ sở hữu hỏng vì client bỏ thao tác trước khi chúng được xác nhận.',
    ]],
  ),

  related: ['crdt', 'logical-clocks', 'chat', 'network-protocols', 'file-sync', 'consensus'],
}

export default article
