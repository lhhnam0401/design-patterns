import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/logical-clocks.py?raw'
import typescript from './code/logical-clocks.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'When two machines record events, which happened first? Wall clocks cannot settle it. Servers drift apart by milliseconds even with time synchronisation, a clock can jump backwards after a correction, and a message can arrive “before” it was sent according to the two machines’ clocks. Ordering writes by timestamp then silently drops data.',
      'Logical clocks replace physical time with counters that follow cause and effect. A Lamport clock gives every event a number consistent with causality. A vector clock goes further and can tell whether two events are causally ordered or truly concurrent, which is exactly what a replicated database needs to detect conflicting writes.',
    ],
    [
      'Khi hai máy cùng ghi nhận sự kiện, việc nào xảy ra trước? Đồng hồ thật không trả lời được. Các máy chủ lệch nhau vài mili giây ngay cả khi đã đồng bộ thời gian, đồng hồ có thể nhảy lùi sau một lần chỉnh, và theo đồng hồ của hai máy, một thông điệp có thể “đến trước” khi nó được gửi. Khi đó, sắp thứ tự lần ghi theo dấu thời gian sẽ âm thầm làm mất dữ liệu.',
      'Đồng hồ logic thay thời gian vật lý bằng những bộ đếm đi theo quan hệ nhân quả. Đồng hồ Lamport gán cho mỗi sự kiện một con số nhất quán với nhân quả. Đồng hồ vector đi xa hơn: nó cho biết hai sự kiện có thứ tự nhân quả hay thật sự đồng thời, đúng điều một cơ sở dữ liệu nhân bản cần để phát hiện các lần ghi xung đột.',
    ],
  ),

  how_it_works: prose(
    [
      'Event a happened before event b if they occur in order on one machine, if a is sending a message and b is receiving it, or through a chain of such steps. If neither happened before the other, they are concurrent: neither could have known about the other.',
      'A Lamport clock is one counter per process:',
      [
        'Before each local event or send, add one.',
        'Every message carries the sender’s counter.',
        'On receipt, set the counter to the larger of its own value and the received one, then add one.',
      ],
      'If a happened before b, then L(a) < L(b). The reverse is not true: a smaller number may belong to an unrelated event. Lamport clocks give a total order, ties broken by process ID, which is enough for a fair mutual-exclusion queue, but they cannot detect concurrency.',
      'A vector clock keeps one counter per process. A process increments its own entry on each event, sends the whole vector, and on receipt takes the element-wise maximum before incrementing its own entry. Comparing two vectors gives three answers: every entry less or equal means “happened before”, every entry greater or equal means “happened after”, and anything else means concurrent. Dynamo-style stores keep concurrent versions side by side as siblings and let the client or a merge rule reconcile them.',
    ],
    [
      'Sự kiện a xảy ra trước sự kiện b nếu chúng diễn ra theo thứ tự trên cùng một máy, nếu a là gửi một thông điệp còn b là nhận nó, hoặc qua một chuỗi các bước như vậy. Nếu không việc nào xảy ra trước việc nào, chúng là đồng thời: không việc nào có thể biết về việc kia.',
      'Đồng hồ Lamport là một bộ đếm cho mỗi tiến trình:',
      [
        'Trước mỗi sự kiện tại chỗ hoặc mỗi lần gửi, cộng một.',
        'Mỗi thông điệp mang theo bộ đếm của bên gửi.',
        'Khi nhận, đặt bộ đếm bằng giá trị lớn hơn giữa giá trị của mình và giá trị nhận được, rồi cộng một.',
      ],
      'Nếu a xảy ra trước b thì L(a) < L(b). Điều ngược lại không đúng: con số nhỏ hơn có thể thuộc về một sự kiện chẳng liên quan. Đồng hồ Lamport cho một thứ tự toàn phần, hòa thì phân xử bằng mã tiến trình, đủ để xếp một hàng đợi loại trừ lẫn nhau công bằng, nhưng không phát hiện được sự đồng thời.',
      'Đồng hồ vector giữ một bộ đếm cho mỗi tiến trình. Một tiến trình tăng phần tử của chính mình ở mỗi sự kiện, gửi cả vector đi, và khi nhận thì lấy giá trị lớn nhất theo từng phần tử trước khi tăng phần tử của mình. So hai vector cho ba câu trả lời: mọi phần tử nhỏ hơn hoặc bằng nghĩa là “xảy ra trước”, mọi phần tử lớn hơn hoặc bằng nghĩa là “xảy ra sau”, còn lại là đồng thời. Các kho kiểu Dynamo giữ các phiên bản đồng thời song song như những bản anh em (sibling) và để client hoặc một quy tắc gộp hòa giải chúng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Picture a family scattered between Hà Nội, Huế and Sài Gòn in the days of handwritten letters, with nobody bothering to date them. The mother writes to propose the twelfth for the death anniversary. Her son reads it and replies “the twelfth is fine”. Her daughter, who has not seen her brother’s letter, asks for the fourteenth. When both replies arrive, the mother must work out what each writer knew.',
      'A Lamport clock is like numbering each letter one higher than the last letter you read: it tells you the son’s reply came after the proposal, but a low number on an unrelated note means nothing. A vector clock is like each writer listing how many letters from every family member they had read. The two replies each saw the proposal but not each other, so the vectors are concurrent and the mother must decide, rather than letting whichever letter arrived last win.',
    ],
    [
      'Hãy hình dung một gia đình sống rải rác ở Hà Nội, Huế và Sài Gòn thời còn viết thư tay, chẳng ai buồn ghi ngày. Mẹ viết thư đề nghị làm giỗ vào ngày mười hai. Con trai đọc xong trả lời “ngày mười hai được ạ”. Con gái, chưa thấy thư của anh, xin dời sang ngày mười bốn. Khi cả hai thư về tới, mẹ phải đoán xem mỗi người viết đã biết những gì.',
      'Đồng hồ Lamport giống như đánh số mỗi lá thư cao hơn một so với lá cuối cùng mình đã đọc: nó cho biết thư của con trai viết sau thư đề nghị, nhưng một con số nhỏ trên một mẩu giấy chẳng liên quan thì không nói lên gì. Đồng hồ vector giống như mỗi người ghi lại mình đã đọc bao nhiêu lá thư của từng người trong nhà. Hai lá thư trả lời đều đã thấy thư đề nghị nhưng chưa thấy nhau, nên hai vector là đồng thời và mẹ phải tự quyết, thay vì để lá thư nào đến sau thì thắng.',
    ],
  ),

  architecture: prose(
    [
      'In a leaderless store, a client writes through any coordinator, which stamps the new version with a vector clock and sends it to several replicas. On a read, the coordinator collects versions from the replicas. Versions that happened before others are discarded; concurrent ones are returned together for the client to merge, and the merged write carries a vector that dominates them all.',
    ],
    [
      'Trong một kho không có nút chủ, client ghi qua bất kỳ nút điều phối nào; nút này đóng dấu phiên bản mới bằng một đồng hồ vector rồi gửi tới nhiều bản sao. Khi đọc, nút điều phối gom các phiên bản từ các bản sao. Phiên bản nào xảy ra trước phiên bản khác bị bỏ; các phiên bản đồng thời được trả về cùng nhau để client gộp, và lần ghi đã gộp mang một vector lớn hơn tất cả.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', x: 0, y: 1 },
      { id: 'coord', label: 'Coordinator', kind: 'service', x: 1, y: 1, detail: ['stamps vector clock'] },
      { id: 'r1', label: 'Replica 1', kind: 'database', x: 2.2, y: 0, detail: ['[A:2, B:1]'] },
      { id: 'r2', label: 'Replica 2', kind: 'database', x: 2.2, y: 1, detail: ['[A:1, B:2]'] },
      { id: 'r3', label: 'Replica 3', kind: 'database', x: 2.2, y: 2, detail: ['[A:2, B:1]'] },
    ],
    edges: [
      { from: 'client', to: 'coord', kind: 'request', label: 'put with context' },
      { from: 'coord', to: 'r1', kind: 'data' },
      { from: 'coord', to: 'r2', kind: 'data' },
      { from: 'coord', to: 'r3', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Use Lamport timestamps when you need a single order that respects causality, for example to sequence operations in a replicated log or to break ties fairly. Use vector clocks, or their compact cousins such as dotted version vectors, when replicas accept writes independently and you must detect conflicts instead of overwriting them.',
      'If a single leader orders all writes, you need neither: its log already is the order. Where wall-clock time matters to users, hybrid logical clocks combine a physical timestamp with a logical counter.',
    ],
    [
      'Dùng dấu thời gian Lamport khi cần một thứ tự duy nhất tôn trọng nhân quả, chẳng hạn để xếp thứ tự thao tác trong một log nhân bản hoặc để phân xử hòa một cách công bằng. Dùng đồng hồ vector, hoặc những biến thể gọn hơn như dotted version vector, khi các bản sao nhận ghi độc lập và bạn phải phát hiện xung đột thay vì ghi đè.',
      'Nếu một nút chủ duy nhất sắp thứ tự mọi lần ghi thì không cần cả hai: log của nó đã chính là thứ tự. Khi thời gian thật có ý nghĩa với người dùng, đồng hồ logic lai (hybrid logical clock) kết hợp dấu thời gian vật lý với một bộ đếm logic.',
    ],
  ),

  figures: [
    figure(['Typical clock skew between servers', 'Độ lệch đồng hồ thường gặp giữa các máy chủ'], ['1–100 ms', '1–100 ms'], ['Enough to reorder two writes made a few milliseconds apart.', 'Đủ để đảo thứ tự hai lần ghi cách nhau vài mili giây.']),
    figure(['Vector clock size', 'Kích thước đồng hồ vector'], ['One counter per writer', 'Một bộ đếm cho mỗi bên ghi'], ['Grows with the number of replicas or clients that write.', 'Tăng theo số bản sao hoặc client có ghi.']),
  ],

  tradeoffs: [
    table(
      ['Ordering events', 'Sắp thứ tự sự kiện'],
      [['Clock', 'Đồng hồ'], ['Size', 'Kích thước'], ['Detects concurrency', 'Phát hiện đồng thời'], ['Relates to real time', 'Gắn với thời gian thật']],
      [
        [['Wall clock', 'Đồng hồ thật'], ['One timestamp', 'Một dấu thời gian'], ['No, and may contradict causality', 'Không, còn có thể trái với nhân quả'], ['Yes', 'Có']],
        [['Lamport clock', 'Đồng hồ Lamport'], ['One integer', 'Một số nguyên'], ['No', 'Không'], ['No', 'Không']],
        [['Vector clock', 'Đồng hồ vector'], ['One integer per writer', 'Một số nguyên cho mỗi bên ghi'], ['Yes', 'Có'], ['No', 'Không']],
        [['Hybrid logical clock', 'Đồng hồ logic lai'], ['Timestamp plus counter', 'Dấu thời gian cộng bộ đếm'], ['No', 'Không'], ['Close to it', 'Gần đúng']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Last-write-wins by wall clock: a replica whose clock runs fast wins every conflict and quietly erases other people’s writes.',
        'Reading “L(a) < L(b)” as “a caused b”: Lamport numbers only rule causality out in one direction.',
        'Letting vector clocks grow without bound when every client is a writer; key the entries by replica, not by client, or prune old entries carefully.',
        'Detecting concurrent siblings and then discarding all but one, which loses the very data the clock was meant to protect.',
      ],
    ],
    [
      [
        'Ghi sau thắng theo đồng hồ thật: bản sao nào có đồng hồ chạy nhanh sẽ thắng mọi xung đột và lặng lẽ xóa lần ghi của người khác.',
        'Hiểu “L(a) < L(b)” thành “a gây ra b”: số Lamport chỉ loại trừ nhân quả theo một chiều.',
        'Để đồng hồ vector phình mãi khi client nào cũng là bên ghi; hãy đặt khóa theo bản sao thay vì theo client, hoặc cắt bớt phần tử cũ thật cẩn thận.',
        'Phát hiện được các bản anh em đồng thời rồi lại bỏ hết chỉ giữ một, làm mất đúng dữ liệu mà đồng hồ được dùng để bảo vệ.',
      ],
    ],
  ),

  related: ['consistency-models', 'replication', 'crdt', 'key-value-store', 'unique-ids'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
