import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/crdt.py?raw'
import typescript from './code/crdt.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A conflict-free replicated data type (CRDT) is a data structure that several replicas can change independently, offline if need be, and that always converges to the same value once they have exchanged updates. No leader, no locks and no conflict-resolution dialog: the merge rule is part of the type, and it is designed so that conflicts cannot exist.',
      'CRDTs power collaborative editors, shopping carts that survive a partition, presence and like counters, and local-first apps that sync when the network returns. The price is that only operations with a well-defined merge can be offered, and some of them carry metadata that grows over time.',
    ],
    [
      'Kiểu dữ liệu nhân bản không xung đột (CRDT) là một cấu trúc dữ liệu mà nhiều bản sao có thể sửa độc lập, kể cả khi ngoại tuyến, và luôn hội tụ về cùng một giá trị sau khi đã trao đổi cập nhật. Không cần nút chủ, không cần khóa, không có hộp thoại giải quyết xung đột: quy tắc gộp là một phần của kiểu dữ liệu, và được thiết kế sao cho xung đột không thể tồn tại.',
      'CRDT đứng sau các trình soạn thảo cộng tác, giỏ hàng vẫn đúng khi mạng bị chia cắt, bộ đếm lượt thích và trạng thái trực tuyến, và các ứng dụng ưu tiên dữ liệu tại máy (local-first) tự đồng bộ khi có mạng trở lại. Cái giá là chỉ những thao tác có phép gộp rõ ràng mới được cung cấp, và một số thao tác mang theo siêu dữ liệu ngày càng phình ra.',
    ],
  ),

  how_it_works: prose(
    [
      'A state-based CRDT defines a merge that is commutative (order does not matter), associative (grouping does not matter) and idempotent (merging the same state twice changes nothing). With those three properties, replicas can exchange states in any order, over any path, with duplicates, and still end up equal. Operation-based CRDTs send operations instead of states; they need operations that commute and a channel that delivers each one exactly once.',
      'A few building blocks cover most needs:',
      [
        'G-Counter: one slot per replica; each replica increments only its own slot; merge takes the maximum of each slot; the value is the sum.',
        'PN-Counter: two G-Counters, one for increments and one for decrements.',
        'LWW-Register: a value with a timestamp; merge keeps the newer one. Simple, but concurrent writes lose one side.',
        'OR-Set (observed-remove set): every add carries a unique tag; a remove deletes only the tags it has observed. If one replica removes an item while another adds it again, the new tag survives, so add wins.',
        'Sequence CRDTs such as RGA or Logoot: every character gets a unique, ordered identifier, so concurrent inserts at the same spot land in a stable order.',
      ],
      'Deletions usually leave tombstones, markers that remember what was removed so that an older copy cannot bring it back. Real systems compact them once every replica is known to have seen the delete.',
    ],
    [
      'CRDT dựa trên trạng thái định nghĩa một phép gộp có tính giao hoán (thứ tự không quan trọng), kết hợp (cách nhóm không quan trọng) và lũy đẳng (gộp cùng một trạng thái hai lần không thay đổi gì). Với ba tính chất đó, các bản sao có thể trao đổi trạng thái theo bất kỳ thứ tự nào, qua bất kỳ đường nào, kể cả bị lặp, mà vẫn bằng nhau ở cuối. CRDT dựa trên thao tác gửi thao tác thay vì trạng thái; chúng cần các thao tác giao hoán được và một kênh giao mỗi thao tác đúng một lần.',
      'Vài viên gạch cơ bản đáp ứng phần lớn nhu cầu:',
      [
        'G-Counter: một ô cho mỗi bản sao; bản sao nào chỉ tăng ô của mình; gộp lấy giá trị lớn nhất ở từng ô; giá trị là tổng.',
        'PN-Counter: hai G-Counter, một cho lượt tăng và một cho lượt giảm.',
        'LWW-Register: một giá trị kèm dấu thời gian; gộp giữ giá trị mới hơn. Đơn giản, nhưng hai lần ghi đồng thời sẽ mất một bên.',
        'OR-Set (tập xóa theo quan sát): mỗi lần thêm mang một nhãn duy nhất; lần xóa chỉ xóa những nhãn nó đã thấy. Nếu một bản sao xóa một phần tử trong khi bản khác thêm lại nó, nhãn mới vẫn còn, nên thêm thắng.',
        'CRDT cho chuỗi như RGA hay Logoot: mỗi ký tự có một định danh duy nhất và có thứ tự, nên các lần chèn đồng thời vào cùng chỗ luôn nằm theo một thứ tự ổn định.',
      ],
      'Thao tác xóa thường để lại bia mộ (tombstone), dấu ghi nhớ thứ đã bị xóa để một bản cũ không thể làm nó sống lại. Hệ thống thật dọn chúng khi biết chắc mọi bản sao đã thấy lần xóa.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Two villages each keep a notebook of folk poems copied from the same old collection. Over a season, làng Đông adds a verse and crosses out one it decides is a proverb; làng Đoài, unaware, copies that same verse in again from a travelling singer and adds another of its own. When the notebooks are finally merged, no verse should be lost and the result should not depend on who opens their notebook first.',
      'The OR-Set does exactly that. Every copied verse carries a mark of which village wrote it and when. Làng Đông’s crossing-out applies only to the copy it had seen, so the copy Đoài wrote later survives. Merging Đông into Đoài or Đoài into Đông gives the same notebook, and merging twice changes nothing.',
    ],
    [
      'Hai làng mỗi làng giữ một cuốn sổ chép ca dao từ cùng một tập cũ. Qua một mùa, làng Đông chép thêm một câu và gạch đi một câu mà họ cho là tục ngữ chứ không phải ca dao; làng Đoài không hay biết, lại chép đúng câu ấy từ một người hát rong, và chép thêm một câu của riêng mình. Khi hai cuốn sổ cuối cùng được gộp lại, không câu nào được phép mất, và kết quả không được phụ thuộc vào việc làng nào mở sổ trước.',
      'OR-Set làm đúng như vậy. Mỗi câu được chép mang một dấu cho biết làng nào chép và chép lúc nào. Nét gạch của làng Đông chỉ áp dụng cho bản chép nó đã thấy, nên bản làng Đoài chép sau vẫn còn. Gộp Đông vào Đoài hay Đoài vào Đông đều cho cùng một cuốn sổ, và gộp hai lần cũng không thay đổi gì.',
    ],
  ),

  architecture: prose(
    [
      'Each device keeps a full CRDT replica and applies edits locally at once. A sync service relays updates between devices and stores a merged copy for devices that come online later. Because merges are idempotent and order-free, the relay can resend, batch or reorder updates without any risk to correctness.',
    ],
    [
      'Mỗi thiết bị giữ một bản sao CRDT đầy đủ và áp dụng chỉnh sửa ngay tại chỗ. Một dịch vụ đồng bộ chuyển cập nhật giữa các thiết bị và lưu một bản đã gộp cho những thiết bị kết nối sau. Vì phép gộp lũy đẳng và không phụ thuộc thứ tự, dịch vụ chuyển tiếp có thể gửi lại, gom lô hay đảo thứ tự cập nhật mà không hề ảnh hưởng tới tính đúng đắn.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'phone', label: 'Phone', kind: 'client', x: 0, y: 0, detail: ['local replica'] },
      { id: 'laptop', label: 'Laptop', kind: 'client', x: 0, y: 1.6, detail: ['local replica'] },
      { id: 'sync', label: 'Sync service', kind: 'service', x: 1.3, y: 0.8, detail: ['relays updates'] },
      { id: 'store', label: 'Merged state', kind: 'database', x: 2.6, y: 0.8, detail: ['for late joiners'] },
    ],
    edges: [
      { from: 'phone', to: 'sync', kind: 'async', label: 'updates' },
      { from: 'laptop', to: 'sync', kind: 'async', label: 'updates' },
      { from: 'sync', to: 'store', kind: 'data', label: 'merge' },
    ],
  },

  when_to_use: prose(
    [
      'Choose CRDTs when replicas must keep accepting writes while disconnected from each other: mobile and desktop apps that work offline, multi-region systems that cannot wait for a cross-ocean round trip, or collaborative editing. They also fit counters and sets updated from many places at once.',
      'Avoid them where an invariant spans the whole data set, such as “stock never goes below zero” or “a username is unique”. No merge rule can enforce such a rule without coordination; use a single leader or a consensus protocol for those parts.',
    ],
    [
      'Chọn CRDT khi các bản sao phải tiếp tục nhận ghi trong lúc mất liên lạc với nhau: ứng dụng di động và máy tính làm việc ngoại tuyến, hệ thống nhiều vùng không thể chờ một vòng khứ hồi vượt đại dương, hay soạn thảo cộng tác. Chúng cũng hợp với bộ đếm và tập hợp được cập nhật từ nhiều nơi cùng lúc.',
      'Tránh dùng ở nơi có ràng buộc trải trên toàn bộ dữ liệu, như “tồn kho không bao giờ âm” hay “tên người dùng là duy nhất”. Không quy tắc gộp nào bảo đảm được những ràng buộc như vậy mà không cần phối hợp; hãy dùng một nút chủ hoặc giao thức đồng thuận cho những phần đó.',
    ],
  ),

  tradeoffs: [
    table(
      ['Handling concurrent writes', 'Xử lý các lần ghi đồng thời'],
      [['Approach', 'Cách làm'], ['Works offline', 'Làm việc ngoại tuyến'], ['Data loss', 'Mất dữ liệu'], ['Cost', 'Chi phí']],
      [
        [['Single leader', 'Một nút chủ'], ['No', 'Không'], ['None', 'Không có'], ['Every write waits for the leader', 'Mọi lần ghi phải chờ nút chủ']],
        [['Last write wins', 'Ghi sau thắng'], ['Yes', 'Có'], ['One side of each conflict', 'Một bên của mỗi xung đột'], ['Tiny', 'Rất nhỏ']],
        [['Siblings resolved by the app', 'Bản anh em do ứng dụng giải quyết'], ['Yes', 'Có'], ['None if the app merges well', 'Không, nếu ứng dụng gộp tốt'], ['Merge code in every client', 'Mã gộp ở mọi client']],
        [['CRDT', 'CRDT'], ['Yes', 'Có'], ['None', 'Không có'], ['Metadata and tombstones', 'Siêu dữ liệu và bia mộ']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Expecting a CRDT to keep business rules: two replicas can each sell the last ticket, and the merge will faithfully record both sales.',
        'Letting tombstones and per-replica metadata pile up forever, so a small document carries megabytes of history.',
        'Using a wall-clock LWW-Register for data people care about, which silently drops concurrent edits.',
        'Designing a custom merge that is not idempotent or commutative; test it by merging in random orders and with duplicates.',
      ],
    ],
    [
      [
        'Kỳ vọng CRDT giữ quy tắc nghiệp vụ: hai bản sao có thể cùng bán chiếc vé cuối cùng, và phép gộp sẽ trung thành ghi lại cả hai lần bán.',
        'Để bia mộ và siêu dữ liệu theo từng bản sao chất đống mãi, khiến một tài liệu nhỏ mang theo hàng megabyte lịch sử.',
        'Dùng LWW-Register theo đồng hồ thật cho dữ liệu người dùng quan tâm, làm âm thầm mất các chỉnh sửa đồng thời.',
        'Tự thiết kế phép gộp mà không lũy đẳng hoặc không giao hoán; hãy kiểm thử bằng cách gộp theo thứ tự ngẫu nhiên và có lặp.',
      ],
    ],
  ),

  related: ['logical-clocks', 'consistency-models', 'replication', 'collaborative-editor', 'gossip'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
