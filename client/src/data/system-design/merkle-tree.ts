import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/merkle-tree.py?raw'
import typescript from './code/merkle-tree.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Two replicas hold what should be the same data, perhaps a billion keys, and you suspect they have drifted apart. Shipping everything from one to the other to compare would take hours. A Merkle tree lets them agree on what matches by exchanging a handful of hashes, and pinpoint the few blocks that differ in a number of steps that grows with the logarithm of the data, not with its size.',
      'The same structure proves that one piece belongs to a larger whole without revealing the rest. That is why it appears in very different places: anti-entropy repair in Cassandra and DynamoDB, Git’s object store, certificate transparency logs and blockchains.',
    ],
    [
      'Hai bản sao lẽ ra chứa cùng một dữ liệu, có thể tới một tỷ khóa, và bạn ngờ rằng chúng đã lệch nhau. Gửi toàn bộ từ bản này sang bản kia để so sẽ mất hàng giờ. Cây Merkle cho phép hai bên xác nhận phần nào khớp chỉ bằng cách trao đổi vài mã băm, và chỉ ra đúng vài khối khác nhau sau một số bước tăng theo logarit của dữ liệu chứ không theo kích thước của nó.',
      'Cùng cấu trúc đó còn chứng minh được một mẩu dữ liệu thuộc về một tổng thể lớn mà không cần để lộ phần còn lại. Vì vậy nó xuất hiện ở những nơi rất khác nhau: sửa lệch bản sao (anti-entropy) trong Cassandra và DynamoDB, kho đối tượng của Git, sổ minh bạch chứng chỉ và blockchain.',
    ],
  ),

  how_it_works: prose(
    [
      'Split the data into blocks, for example by key range. Hash each block: these are the leaves. Then hash each pair of leaves together to form the level above, and repeat until a single hash remains, the root. Any change to any block changes its leaf, its parent, and so on up to the root.',
      'To compare two replicas, start at the top:',
      [
        'Exchange root hashes. If they match, the replicas are identical and the conversation is over.',
        'If not, exchange the two children. Descend only into the side whose hashes differ.',
        'At the leaves, the mismatched hashes name exactly which blocks to send.',
      ],
      'With one changed block among a million, the replicas exchange about 40 hashes instead of a million blocks. Many scattered differences cost more, but never more than walking the whole tree once.',
      'A Merkle proof works the same way in reverse. To show that a block belongs under a known root, send the block plus the sibling hash at each level, about 20 hashes for a million blocks. The receiver rebuilds the path and checks that it arrives at the root.',
    ],
    [
      'Chia dữ liệu thành các khối, chẳng hạn theo khoảng khóa. Băm từng khối: đó là các lá. Sau đó băm từng cặp lá với nhau để được tầng phía trên, và lặp lại cho tới khi chỉ còn một mã băm, gọi là gốc. Bất kỳ thay đổi nào ở bất kỳ khối nào cũng làm đổi lá của nó, đổi nút cha, và cứ thế lên tới gốc.',
      'Để so hai bản sao, bắt đầu từ trên cùng:',
      [
        'Trao đổi mã băm gốc. Nếu khớp, hai bản sao giống hệt nhau và cuộc trao đổi kết thúc.',
        'Nếu không, trao đổi hai nút con. Chỉ đi xuống nhánh có mã băm khác nhau.',
        'Tới tầng lá, những mã băm lệch chỉ ra chính xác khối nào cần gửi.',
      ],
      'Với một khối thay đổi trong một triệu khối, hai bản sao chỉ trao đổi khoảng 40 mã băm thay vì một triệu khối. Nhiều chỗ khác nhau rải rác sẽ tốn hơn, nhưng không bao giờ tốn hơn một lần đi hết cây.',
      'Bằng chứng Merkle (Merkle proof) hoạt động theo chiều ngược lại. Muốn chứng minh một khối nằm dưới một gốc đã biết, hãy gửi khối đó kèm mã băm của nút anh em ở mỗi tầng, khoảng 20 mã băm cho một triệu khối. Bên nhận dựng lại đường đi và kiểm tra xem nó có dẫn tới đúng gốc hay không.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Under the old administration, every hamlet kept a register of its households, the commune kept a copy of its hamlets’ registers, and the district kept the commune totals. When the district and a commune disagree, nobody rereads every name. The clerks compare the commune totals first. Only where a total differs do they open that commune’s hamlet totals, and only in the hamlet whose total differs do they read the names line by line.',
      'Each total is a hash of what lies beneath it, the district figure is the root, and the hamlets are the leaves. A matching total lets the clerks skip a whole branch of registers at once, which is exactly why the comparison takes minutes instead of weeks.',
    ],
    [
      'Thời xưa, mỗi thôn giữ sổ đinh ghi các hộ của mình, xã giữ bản tổng hợp sổ của các thôn, còn huyện giữ con số tổng của từng xã. Khi sổ huyện và sổ xã không khớp, không ai đọc lại từng cái tên. Các thầy thư lại so con số tổng của xã trước. Chỉ ở xã nào tổng lệch họ mới mở tổng của từng thôn, và chỉ ở thôn nào tổng lệch họ mới đọc từng dòng tên.',
      'Mỗi con số tổng là mã băm của những gì nằm dưới nó, con số của huyện là gốc, các thôn là lá. Một con số khớp cho phép bỏ qua cả một nhánh sổ sách cùng lúc, và đó chính là lý do việc đối chiếu chỉ mất vài phút thay vì vài tuần.',
    ],
  ),

  architecture: prose(
    [
      'In a leaderless key-value store, each replica builds a Merkle tree over each key range it owns. A background repair job asks two replicas for their trees, walks them from the root, and streams only the mismatched ranges from one replica to the other. Reads and writes carry on normally while repair runs.',
    ],
    [
      'Trong một kho key-value không có nút chủ, mỗi bản sao dựng một cây Merkle trên từng khoảng khóa mà nó giữ. Một tác vụ sửa lệch chạy nền hỏi hai bản sao về cây của chúng, đi từ gốc xuống, rồi chỉ truyền những khoảng khóa lệch từ bản này sang bản kia. Việc đọc và ghi vẫn diễn ra bình thường trong lúc sửa lệch.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'repair', label: 'Repair job', kind: 'service', x: 1, y: 0, detail: ['compares trees'] },
      { id: 'a', label: 'Replica A', kind: 'database', x: 0, y: 1.2, detail: ['Merkle tree', 'per key range'] },
      { id: 'b', label: 'Replica B', kind: 'database', x: 2, y: 1.2, detail: ['Merkle tree', 'per key range'] },
    ],
    edges: [
      { from: 'repair', to: 'a', kind: 'request', label: 'hashes' },
      { from: 'repair', to: 'b', kind: 'request', label: 'hashes' },
      { from: 'a', to: 'b', kind: 'replicates', label: 'mismatched ranges' },
    ],
  },

  when_to_use: prose(
    [
      'Use a Merkle tree when two parties hold large data that is mostly identical and the link between them is the expensive part: replica repair, syncing files between devices, or checking a download piece by piece. Use Merkle proofs when someone must verify that a record is included in a published log without downloading the whole log.',
      'For small data, just hash or send the whole thing. For data that changes constantly, keeping the tree current costs a rehash along the path on every write, so many systems rebuild it periodically instead.',
    ],
    [
      'Dùng cây Merkle khi hai bên giữ dữ liệu lớn mà phần lớn giống nhau, và đường truyền giữa họ mới là thứ đắt: sửa lệch bản sao, đồng bộ tệp giữa các thiết bị, hay kiểm tra từng mảnh của một tệp tải về. Dùng bằng chứng Merkle khi ai đó phải xác minh một bản ghi có nằm trong một sổ nhật ký công khai mà không phải tải cả cuốn sổ.',
      'Với dữ liệu nhỏ, cứ băm hoặc gửi toàn bộ. Với dữ liệu thay đổi liên tục, giữ cây luôn mới nghĩa là mỗi lần ghi phải băm lại cả đường đi lên gốc, nên nhiều hệ thống chọn dựng lại cây theo định kỳ.',
    ],
  ),

  figures: [
    figure(['Tree depth for a million blocks', 'Độ sâu cây cho một triệu khối'], ['20 levels', '20 tầng'], ['log₂ of 1,000,000 ≈ 20.', 'log₂ của 1.000.000 ≈ 20.']),
    figure(['Hashes exchanged for one changed block', 'Số mã băm trao đổi khi một khối thay đổi'], ['~40', '~40'], ['Two children compared at each of 20 levels.', 'So hai nút con ở mỗi tầng trong 20 tầng.']),
    figure(['Merkle proof size', 'Kích thước bằng chứng Merkle'], ['~640 bytes', '~640 byte'], ['20 sibling hashes × 32 bytes of SHA-256.', '20 mã băm anh em × 32 byte SHA-256.']),
  ],

  tradeoffs: [
    table(
      ['Ways to find differences between replicas', 'Các cách tìm chỗ lệch giữa hai bản sao'],
      [['Approach', 'Cách làm'], ['Data sent when nearly equal', 'Dữ liệu phải gửi khi gần giống nhau'], ['Cost to maintain', 'Chi phí duy trì']],
      [
        [['Send everything', 'Gửi toàn bộ'], ['All of it', 'Toàn bộ'], ['None', 'Không có']],
        [['One hash of everything', 'Một mã băm cho tất cả'], ['One hash, but cannot say where', 'Một mã băm, nhưng không biết lệch ở đâu'], ['Rehash all on each check', 'Băm lại toàn bộ mỗi lần kiểm tra']],
        [['Merkle tree', 'Cây Merkle'], ['A few hashes per difference', 'Vài mã băm cho mỗi chỗ lệch'], ['Rehash one path per write, or rebuild periodically', 'Băm lại một đường đi mỗi lần ghi, hoặc dựng lại định kỳ']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Building trees with different block boundaries on each replica: every leaf then differs and the tree saves nothing. Both sides must split the key space the same way.',
        'Choosing leaves that are too large, so one changed key forces a huge range to be streamed.',
        'Comparing trees built at different moments while writes keep arriving, which reports differences that are only in flight.',
        'Using a weak hash where an attacker could craft a collision, for proofs rather than for repair.',
      ],
    ],
    [
      [
        'Dựng cây với ranh giới khối khác nhau trên mỗi bản sao: khi đó lá nào cũng lệch và cây chẳng tiết kiệm được gì. Hai bên phải chia không gian khóa giống hệt nhau.',
        'Chọn lá quá lớn, khiến chỉ một khóa thay đổi cũng buộc phải truyền cả một khoảng khóa khổng lồ.',
        'So hai cây dựng ở hai thời điểm khác nhau trong khi các lần ghi vẫn đang đổ về, dẫn tới báo những chỗ lệch thực ra chỉ đang trên đường truyền.',
        'Dùng hàm băm yếu ở nơi kẻ tấn công có thể cố tình tạo va chạm, với bằng chứng chứ không phải với việc sửa lệch.',
      ],
    ],
  ),

  related: ['replication', 'key-value-store', 'gossip', 'file-sync', 'consistency-models'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
