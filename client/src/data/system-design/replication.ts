import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Replication keeps copies of the same data on several machines. It serves three goals at once: the data survives when a machine dies, reads can be spread over many copies, and copies placed near users answer them faster.',
      'Every replicated system must answer the same questions: where do writes go, how do the copies learn about them, and what happens when copies disagree or the machine taking writes fails?',
    ],
    [
      'Nhân bản dữ liệu (replication) giữ các bản sao của cùng một dữ liệu trên nhiều máy. Nó phục vụ ba mục tiêu cùng lúc: dữ liệu còn nguyên khi một máy chết, lượt đọc được chia cho nhiều bản, và bản sao đặt gần người dùng trả lời họ nhanh hơn.',
      'Mọi hệ thống nhân bản đều phải trả lời cùng những câu hỏi: lượt ghi đi vào đâu, các bản sao biết về chúng bằng cách nào, và chuyện gì xảy ra khi các bản không khớp nhau hoặc máy đang nhận ghi bị hỏng?',
    ],
  ),

  how_it_works: prose(
    [
      'With single-leader replication, the most common setup, all writes go to one leader. The leader records each change in a log and ships it to followers, which apply the changes in the same order and serve reads.',
      [
        'Synchronous: the leader waits for a follower to confirm before acknowledging the write. No acknowledged write is lost if the leader dies, but every write waits for the slowest confirmation.',
        'Asynchronous: the leader acknowledges at once. Writes are fast, but followers lag behind, and a failover can lose the last few writes.',
        'Semi-synchronous: one follower is synchronous, the rest asynchronous; a common compromise.',
      ],
      'When the leader fails, a follower is promoted. The danger is split brain: an old leader that comes back still believing it is in charge. Safe failover needs agreement on who leads, usually through a consensus service, and a way to fence off the old leader.',
      'Two other designs exist. Multi-leader replication accepts writes in several places, for example one leader per region, and must resolve conflicting writes. Leaderless replication, used by Dynamo-style stores, sends each write to several replicas and reads from several, relying on quorums and background repair.',
    ],
    [
      'Với nhân bản một leader, cách phổ biến nhất, mọi lượt ghi đi vào một leader. Leader ghi từng thay đổi vào một nhật ký (log) rồi gửi cho các follower, nơi áp dụng thay đổi theo cùng thứ tự và phục vụ lượt đọc.',
      [
        'Đồng bộ: leader chờ một follower xác nhận rồi mới báo ghi xong. Không lượt ghi đã xác nhận nào bị mất khi leader chết, nhưng mỗi lượt ghi phải chờ lần xác nhận chậm nhất.',
        'Bất đồng bộ: leader báo ghi xong ngay. Ghi nhanh, nhưng follower bị tụt lại phía sau, và khi chuyển đổi dự phòng có thể mất vài lượt ghi cuối.',
        'Bán đồng bộ: một follower đồng bộ, số còn lại bất đồng bộ; một cách dung hòa phổ biến.',
      ],
      'Khi leader hỏng, một follower được nâng lên. Mối nguy là “não chia đôi” (split brain): leader cũ quay lại mà vẫn tưởng mình đang nắm quyền. Chuyển đổi an toàn cần sự đồng thuận về việc ai làm leader, thường qua một dịch vụ đồng thuận, và một cách rào leader cũ lại.',
      'Còn hai cách thiết kế khác. Nhân bản nhiều leader nhận ghi ở nhiều nơi, chẳng hạn mỗi khu vực một leader, và phải giải quyết các lượt ghi xung đột. Nhân bản không leader, dùng trong các kho kiểu Dynamo, gửi mỗi lượt ghi tới nhiều bản sao và đọc từ nhiều bản, dựa vào quorum và việc sửa chữa ở phía sau.',
    ],
  ),

  metaphor_explained: prose(
    [
      'The Nguyễn court carved official texts onto woodblocks, the mộc bản, which UNESCO now lists in its Memory of the World register. The carved block is the leader: corrections are made on the block and nowhere else. Prints taken from it are the followers, sent out so that many people can read without touching the original.',
      'A print taken before a correction still shows the old text, which is replication lag. If a block were lost, a recent print could be used to carve a new one: that is promotion. But any correction made on the old block and not yet printed would be gone, exactly the writes lost in an asynchronous failover.',
    ],
    [
      'Triều Nguyễn khắc các văn bản chính thức lên mộc bản, nay được UNESCO đưa vào danh mục Di sản tư liệu thế giới. Tấm ván khắc là leader: mọi chỗ sửa đều làm trên ván, không ở nơi nào khác. Các bản in từ ván là follower, được gửi đi để nhiều người cùng đọc mà không phải chạm vào bản gốc.',
      'Bản in ra trước khi sửa vẫn mang nội dung cũ, đó là độ trễ nhân bản. Nếu ván bị mất, có thể dùng một bản in gần nhất để khắc lại ván mới: đó là nâng follower lên. Nhưng chỗ sửa nào đã làm trên ván cũ mà chưa kịp in ra thì mất hẳn, đúng như những lượt ghi bị mất khi chuyển đổi dự phòng bất đồng bộ.',
    ],
  ),

  architecture: prose(
    [
      'Application servers send every write to the primary. A standby in a second zone replicates synchronously, ready to take over with no data loss. A read replica receives changes asynchronously, a little behind, and serves reporting queries so they never slow down the primary.',
    ],
    [
      'Máy chủ ứng dụng gửi mọi lượt ghi tới bản chính. Một bản dự phòng ở vùng thứ hai nhân bản đồng bộ, sẵn sàng thay thế mà không mất dữ liệu. Một bản sao chỉ đọc nhận thay đổi theo kiểu bất đồng bộ, chậm hơn một chút, và phục vụ truy vấn báo cáo để chúng không bao giờ làm chậm bản chính.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'app', label: 'App servers', kind: 'service', x: 0, y: 1 },
      { id: 'primary', label: 'Primary', kind: 'database', x: 1.3, y: 1, detail: ['takes all writes'] },
      { id: 'standby', label: 'Standby', kind: 'database', x: 2.6, y: 0.2, detail: ['zone B'] },
      { id: 'replica', label: 'Read replica', kind: 'database', x: 2.6, y: 1.8, detail: ['lag ~100 ms'] },
      { id: 'reports', label: 'Reporting', kind: 'service', x: 3.9, y: 1.8 },
    ],
    edges: [
      { from: 'app', to: 'primary', kind: 'data', label: 'writes' },
      { from: 'primary', to: 'standby', kind: 'replicates', label: 'synchronous' },
      { from: 'primary', to: 'replica', kind: 'replicates', label: 'asynchronous' },
      { from: 'reports', to: 'replica', kind: 'data', label: 'reads' },
    ],
  },

  when_to_use: prose(
    [[
      'Always keep at least one replica of data you cannot afford to lose, in a different failure zone.',
      'Add read replicas when reads dominate and the primary is busy, and route only lag-tolerant reads to them.',
      'Place replicas in other regions when users are spread across the world or a whole region may fail.',
      'Consider multi-leader or leaderless designs only when writes must be accepted in several places at once.',
    ]],
    [[
      'Luôn giữ ít nhất một bản sao của dữ liệu không được phép mất, ở một vùng sự cố khác.',
      'Thêm bản sao chỉ đọc khi lượt đọc chiếm ưu thế và bản chính đang bận, và chỉ chuyển sang đó những lượt đọc chịu được độ trễ.',
      'Đặt bản sao ở khu vực khác khi người dùng ở khắp thế giới hoặc cả một khu vực có thể gặp sự cố.',
      'Chỉ cân nhắc thiết kế nhiều leader hoặc không leader khi lượt ghi phải được nhận ở nhiều nơi cùng lúc.',
    ]],
  ),

  figures: [
    figure(['Extra cost of a synchronous write, same region', 'Chi phí thêm của ghi đồng bộ, cùng khu vực'], ['~0.5 ms', '~0,5 ms'], ['One round trip to the follower.', 'Một vòng khứ hồi tới follower.']),
    figure(['Extra cost across continents', 'Chi phí thêm giữa hai châu lục'], ['~150 ms', '~150 ms'], ['Why cross-region replicas are usually asynchronous.', 'Lý do bản sao khác khu vực thường là bất đồng bộ.']),
  ],

  tradeoffs: [
    table(
      ['Synchronous or asynchronous', 'Đồng bộ hay bất đồng bộ'],
      [['Aspect', 'Khía cạnh'], ['Synchronous', 'Đồng bộ'], ['Asynchronous', 'Bất đồng bộ']],
      [
        [['Write latency', 'Độ trễ ghi'], ['Waits for a follower', 'Phải chờ follower'], ['Leader only', 'Chỉ chờ leader']],
        [['Data loss on failover', 'Mất dữ liệu khi chuyển đổi'], ['None for acknowledged writes', 'Không với lượt ghi đã xác nhận'], ['The last unreplicated writes', 'Những lượt ghi cuối chưa kịp nhân bản']],
        [['If the follower is down', 'Khi follower bị sập'], ['Writes stall unless another follower confirms', 'Ghi bị treo trừ khi có follower khác xác nhận'], ['No effect on writes', 'Không ảnh hưởng tới ghi']],
      ],
    ),
    table(
      ['Replication topologies', 'Các mô hình nhân bản'],
      [['Topology', 'Mô hình'], ['Writes go to', 'Lượt ghi đi vào'], ['Main difficulty', 'Khó khăn chính']],
      [
        [['Single leader', 'Một leader'], ['One leader', 'Một leader duy nhất'], ['Failover and lag', 'Chuyển đổi dự phòng và độ trễ']],
        [['Multi-leader', 'Nhiều leader'], ['A leader per region or device', 'Mỗi khu vực hoặc thiết bị một leader'], ['Resolving conflicting writes', 'Giải quyết lượt ghi xung đột']],
        [['Leaderless', 'Không leader'], ['Several replicas at once', 'Nhiều bản sao cùng lúc'], ['Quorums, repair and stale reads', 'Quorum, sửa chữa và đọc dữ liệu cũ']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Reading a value from a lagging replica right after writing it, so users think their change was lost.',
      'Automatic failover on asynchronous replication without accepting that the last writes may disappear.',
      'Split brain: two nodes both acting as leader after a network blip, each accepting different writes.',
      'Treating replicas as backups: a mistaken DELETE is replicated everywhere within milliseconds.',
      'Not monitoring replication lag, so a follower hours behind keeps serving reads.',
    ]],
    [[
      'Đọc một giá trị từ bản sao đang tụt lại ngay sau khi vừa ghi, khiến người dùng tưởng thay đổi của mình đã mất.',
      'Tự động chuyển đổi dự phòng trên nhân bản bất đồng bộ mà không chấp nhận rằng vài lượt ghi cuối có thể biến mất.',
      'Não chia đôi: sau một lần mạng chập chờn, hai nút cùng hành xử như leader, mỗi nút nhận những lượt ghi khác nhau.',
      'Coi bản sao là bản sao lưu: một lệnh DELETE nhầm được nhân bản đi khắp nơi chỉ trong vài mili giây.',
      'Không theo dõi độ trễ nhân bản, để một follower chậm hàng giờ vẫn tiếp tục phục vụ lượt đọc.',
    ]],
  ),

  related: ['consistency-models', 'availability', 'cap-theorem', 'sharding', 'consensus'],
}

export default article
