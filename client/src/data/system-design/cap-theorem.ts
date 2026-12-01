import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'The CAP theorem is about replicated data. It says that when a network partition cuts some nodes off from others, a system has to choose between consistency, where every read sees the latest write, and availability, where every request to a working node gets an answer. It cannot guarantee both until the partition heals.',
      'Partitions are not optional in real networks: cables are cut, switches fail and machines pause. So the real question is not which two letters to pick but what the system should do when the network breaks.',
    ],
    [
      'Định lý CAP nói về dữ liệu được nhân bản. Khi mạng bị chia cắt (partition), khiến một số nút mất liên lạc với số còn lại, hệ thống phải chọn giữa tính nhất quán, nghĩa là mọi lần đọc đều thấy lần ghi mới nhất, và tính sẵn sàng, nghĩa là mọi yêu cầu tới một nút còn hoạt động đều được trả lời. Nó không thể bảo đảm cả hai cho tới khi mạng nối lại.',
      'Trong mạng thật, chia cắt không phải chuyện tùy chọn: cáp bị đứt, bộ chuyển mạch hỏng, máy tạm đứng. Nên câu hỏi thật không phải chọn hai chữ cái nào, mà là hệ thống nên làm gì khi mạng đứt.',
    ],
  ),

  how_it_works: prose(
    [
      'The C in CAP is linearizability: the system behaves as if there were a single copy and every operation happened at one instant. It is not the C of ACID transactions, which is about keeping data valid under the application’s rules.',
      'A CP choice keeps answers correct by refusing some requests. Nodes on the minority side of a partition stop accepting writes, and often reads, because they cannot be sure they have the latest data. Coordination services such as ZooKeeper and etcd behave this way.',
      'An AP choice keeps answering on both sides and repairs the differences later. Both sides may accept conflicting writes, which must then be merged by last-write-wins, version vectors or data types designed to merge (CRDTs). Dynamo-style stores such as Cassandra lean this way.',
      'The PACELC extension adds the other half of the story: if there is a Partition, choose Availability or Consistency; Else, in normal operation, choose Latency or Consistency. Even with a healthy network, waiting for replicas to agree costs time on every request. Many databases also let you choose per operation, for example a strongly consistent read for a payment and a fast, possibly stale read for a product page.',
    ],
    [
      'Chữ C trong CAP là tính tuyến tính (linearizability): hệ thống cư xử như thể chỉ có một bản dữ liệu và mỗi thao tác xảy ra tại đúng một thời điểm. Nó không phải chữ C trong giao dịch ACID, vốn nói về việc giữ dữ liệu hợp lệ theo quy tắc của ứng dụng.',
      'Lựa chọn CP giữ câu trả lời đúng bằng cách từ chối một số yêu cầu. Các nút ở phía thiểu số của vùng bị chia cắt ngừng nhận ghi, và thường cả đọc, vì không chắc mình có dữ liệu mới nhất. Các dịch vụ điều phối như ZooKeeper và etcd hoạt động theo cách này.',
      'Lựa chọn AP tiếp tục trả lời ở cả hai phía và sửa chỗ khác biệt về sau. Cả hai phía có thể nhận những lần ghi mâu thuẫn, rồi phải hợp nhất bằng quy tắc ghi sau thắng (last-write-wins), vector phiên bản, hoặc các kiểu dữ liệu được thiết kế để hợp nhất (CRDT). Các kho kiểu Dynamo như Cassandra nghiêng về hướng này.',
      'Phần mở rộng PACELC bổ sung nửa còn lại: khi có chia cắt (Partition), chọn sẵn sàng (Availability) hay nhất quán (Consistency); còn lại (Else), lúc bình thường, chọn độ trễ (Latency) hay nhất quán. Ngay cả khi mạng ổn, chờ các bản sao đồng ý với nhau cũng tốn thời gian ở mỗi yêu cầu. Nhiều cơ sở dữ liệu còn cho chọn theo từng thao tác, chẳng hạn đọc nhất quán mạnh cho một khoản thanh toán và đọc nhanh, có thể cũ, cho trang sản phẩm.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Two markets face each other across a river and keep one shared price list, updated by messengers on the ferry. Then a flood stops the ferry: a partition. Each market now has a choice. It can stop selling rice until the ferry runs again, so no one ever pays a wrong price: that is CP, correct but closed. Or it can keep selling at the last price it knew and settle the books with the other bank after the water drops: that is AP, open but possibly inconsistent.',
      'Even on a calm day, a trader who insists on checking with the other bank before every sale makes each customer wait for the ferry. That everyday cost is the latency side of PACELC.',
    ],
    [
      'Hai chợ nằm hai bên bờ sông và dùng chung một bảng giá, được người đưa tin trên chuyến đò cập nhật. Rồi lũ về, đò ngừng chạy: mạng bị chia cắt. Lúc này mỗi chợ có một lựa chọn. Có thể ngừng bán gạo cho tới khi đò chạy lại, để không ai phải mua sai giá: đó là CP, đúng nhưng đóng cửa. Hoặc tiếp tục bán theo giá biết lần cuối và đối chiếu sổ sách với bờ bên kia khi nước rút: đó là AP, vẫn mở nhưng có thể lệch nhau.',
      'Ngay cả ngày nước êm, người bán nào cũng đòi hỏi ý bờ bên kia trước mỗi lần bán sẽ bắt từng khách chờ chuyến đò. Cái giá hằng ngày đó là vế độ trễ trong PACELC.',
    ],
  ),

  architecture: prose(
    [
      'A three-node cluster has been split: node 2 can no longer reach the others. Nodes 1 and 3 still form a majority, so in a CP design they keep accepting the write x = 2, while node 2 refuses requests until it rejoins. In an AP design node 2 would keep answering, possibly with the old value of x, and catch up afterwards.',
    ],
    [
      'Một cụm ba nút vừa bị chia cắt: nút 2 không còn liên lạc được với hai nút kia. Nút 1 và nút 3 vẫn là đa số, nên trong thiết kế CP chúng tiếp tục nhận lần ghi x = 2, còn nút 2 từ chối yêu cầu cho tới khi kết nối lại. Trong thiết kế AP, nút 2 vẫn trả lời, có thể bằng giá trị x cũ, rồi cập nhật bù sau.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'clientA', label: 'Client A', kind: 'client', x: 0, y: 0 },
      { id: 'clientB', label: 'Client B', kind: 'client', x: 0, y: 2 },
      { id: 'n1', label: 'Node 1', kind: 'database', x: 1.3, y: 0, detail: ['majority side'] },
      { id: 'n3', label: 'Node 3', kind: 'database', x: 2.6, y: 1, detail: ['majority side'] },
      { id: 'n2', label: 'Node 2', kind: 'database', x: 1.3, y: 2, detail: ['cut off'] },
    ],
    edges: [
      { from: 'clientA', to: 'n1', kind: 'request', label: 'write x = 2' },
      { from: 'clientB', to: 'n2', kind: 'request', label: 'read x' },
      { from: 'n1', to: 'n3', kind: 'replicates', label: 'ack' },
      { from: 'n1', to: 'n2', kind: 'replicates', label: 'link lost' },
      { from: 'n3', to: 'n2', kind: 'replicates', label: 'link lost' },
    ],
  },

  when_to_use: prose(
    [
      'Choose consistency when a wrong answer costs more than no answer: account balances, stock levels at checkout, unique usernames, leader election, locks.',
      'Choose availability when a stale or merged answer is acceptable and an error is not: shopping carts, likes and view counts, product catalogues, presence indicators. The application must then be ready to resolve conflicts.',
    ],
    [
      'Hãy chọn nhất quán khi một câu trả lời sai đắt hơn việc không trả lời: số dư tài khoản, tồn kho lúc thanh toán, tên người dùng duy nhất, bầu leader, khóa phân tán.',
      'Hãy chọn sẵn sàng khi câu trả lời cũ hoặc đã hợp nhất vẫn chấp nhận được còn báo lỗi thì không: giỏ hàng, lượt thích và lượt xem, danh mục sản phẩm, trạng thái trực tuyến. Khi đó ứng dụng phải sẵn sàng xử lý xung đột.',
    ],
  ),

  tradeoffs: [
    table(
      ['During a partition', 'Khi mạng bị chia cắt'],
      [['Aspect', 'Khía cạnh'], ['CP', 'CP'], ['AP', 'AP']],
      [
        [['Minority side', 'Phía thiểu số'], ['Returns errors or waits', 'Trả lỗi hoặc chờ'], ['Keeps answering', 'Vẫn tiếp tục trả lời']],
        [['Reads', 'Đọc'], ['Always the latest value', 'Luôn là giá trị mới nhất'], ['May be stale', 'Có thể là giá trị cũ']],
        [['After healing', 'Sau khi nối lại'], ['Nothing to reconcile', 'Không có gì phải đối chiếu'], ['Conflicts must be merged', 'Phải hợp nhất các xung đột']],
        [['Typical examples', 'Ví dụ điển hình'], ['etcd, ZooKeeper, Spanner', 'etcd, ZooKeeper, Spanner'], ['Cassandra, DynamoDB default reads, DNS', 'Cassandra, đọc mặc định của DynamoDB, DNS']],
      ],
    ),
    table(
      ['PACELC in normal operation', 'PACELC khi mạng bình thường'],
      [['Choice', 'Lựa chọn'], ['What happens', 'Điều xảy ra'], ['Cost', 'Cái giá']],
      [
        [['Latency (EL)', 'Độ trễ (EL)'], ['Answer from the nearest replica at once', 'Trả lời ngay từ bản sao gần nhất'], ['Readers may see slightly old data', 'Người đọc có thể thấy dữ liệu hơi cũ']],
        [['Consistency (EC)', 'Nhất quán (EC)'], ['Wait for a majority to agree', 'Chờ đa số đồng ý'], ['Every request pays at least one extra round trip', 'Mỗi yêu cầu tốn thêm ít nhất một vòng khứ hồi']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Claiming a distributed system is “CA”: if a partition can happen, the system will be forced to give up one of the two.',
      'Confusing CAP consistency with ACID consistency, which are unrelated properties.',
      'Treating the choice as global, when many stores let each read and write choose its own level.',
      'Picking AP without a conflict strategy, so last-write-wins silently drops updates, made worse by clock skew.',
      'Forgetting the latency cost of consistency when the network is healthy, which is where systems spend nearly all their time.',
    ]],
    [[
      'Tuyên bố một hệ thống phân tán là “CA”: nếu chia cắt có thể xảy ra thì hệ thống sẽ buộc phải bỏ một trong hai.',
      'Nhầm tính nhất quán trong CAP với tính nhất quán trong ACID, hai khái niệm không liên quan.',
      'Coi lựa chọn là áp cho toàn hệ thống, trong khi nhiều kho dữ liệu cho mỗi lần đọc, ghi tự chọn mức của nó.',
      'Chọn AP mà không có chiến lược xử lý xung đột, để quy tắc ghi sau thắng lặng lẽ đánh rơi cập nhật, càng tệ hơn khi đồng hồ các máy lệch nhau.',
      'Quên cái giá độ trễ của tính nhất quán khi mạng vẫn khỏe, mà đó lại là trạng thái hệ thống ở gần như mọi lúc.',
    ]],
  ),

  related: ['consistency-models', 'replication', 'consensus', 'availability', 'key-value-store'],
}

export default article
