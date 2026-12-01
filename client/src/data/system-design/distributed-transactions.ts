import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/distributed-transactions.py?raw'
import typescript from './code/distributed-transactions.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A distributed transaction is a business operation that changes data owned by several services or databases and must not stop halfway. Placing an order may need to record the order, charge the card, reserve stock and book a courier, each in a different service with its own database. No single database transaction can cover them all.',
      'There are two main answers. Two-phase commit makes all the changes happen atomically, at the price of locking and blocking. Sagas give up atomicity: they run a sequence of local transactions and, if one fails, undo the earlier ones with compensating actions.',
    ],
    [
      'Giao dịch phân tán là một thao tác nghiệp vụ thay đổi dữ liệu thuộc nhiều dịch vụ hoặc nhiều cơ sở dữ liệu, và không được dừng giữa chừng. Đặt một đơn hàng có thể phải ghi đơn, trừ tiền thẻ, giữ hàng trong kho và đặt người giao, mỗi việc ở một dịch vụ khác với cơ sở dữ liệu riêng. Không một giao dịch cơ sở dữ liệu đơn lẻ nào bao trọn được tất cả.',
      'Có hai lời giải chính. Commit hai pha khiến mọi thay đổi xảy ra một cách nguyên tử, đổi bằng khóa và nguy cơ bị chặn. Saga từ bỏ tính nguyên tử: nó chạy một chuỗi giao dịch cục bộ và, nếu một bước thất bại, hoàn tác các bước trước bằng hành động bù trừ.',
    ],
  ),

  how_it_works: prose(
    [
      'In two-phase commit (2PC), a coordinator first asks every participant to prepare: each writes the change durably, locks the affected rows and votes yes or no. If all vote yes, the coordinator tells them to commit; otherwise to abort. The weakness is the gap between the phases: a participant that has voted yes must hold its locks until it hears the decision, so if the coordinator crashes there, participants are stuck.',
      'A saga splits the operation into steps, each a local transaction in one service, and gives every step a compensating action: refund the payment, release the stock, cancel the booking. If step three fails, the saga runs the compensations for steps two and one, in reverse order. The outcome is consistent eventually, but other requests may see the intermediate state, so steps usually mark records as pending.',
      [
        'Orchestration: a central saga coordinator tells each service what to do next and tracks progress. Easy to follow and to change.',
        'Choreography: each service reacts to the previous service’s event and publishes its own. No central component, but the flow is spread across many services.',
      ],
      'Either way, a service must update its database and publish its event together. The transactional outbox pattern writes the event into an outbox table in the same local transaction, and a relay publishes it afterwards, so neither can happen without the other.',
    ],
    [
      'Trong commit hai pha (2PC), bộ điều phối trước hết yêu cầu mọi bên tham gia chuẩn bị: mỗi bên ghi bền thay đổi, khóa các dòng liên quan và bỏ phiếu đồng ý hay không. Nếu tất cả đồng ý, bộ điều phối bảo họ commit; ngược lại thì hủy. Điểm yếu nằm ở khoảng giữa hai pha: bên đã bỏ phiếu đồng ý phải giữ khóa cho tới khi nghe được quyết định, nên nếu bộ điều phối sập đúng lúc ấy, các bên bị kẹt.',
      'Saga chia thao tác thành các bước, mỗi bước là một giao dịch cục bộ trong một dịch vụ, và cho mỗi bước một hành động bù trừ: hoàn tiền, nhả hàng trong kho, hủy đặt chỗ. Nếu bước ba thất bại, saga chạy bù trừ cho bước hai rồi bước một, theo thứ tự ngược. Kết quả cuối cùng nhất quán, nhưng các yêu cầu khác có thể thấy trạng thái dở dang, nên các bước thường đánh dấu bản ghi là đang chờ.',
      [
        'Điều phối tập trung (orchestration): một bộ điều phối saga bảo từng dịch vụ việc tiếp theo và theo dõi tiến độ. Dễ theo dõi và dễ thay đổi.',
        'Biên đạo (choreography): mỗi dịch vụ phản ứng với sự kiện của dịch vụ trước và phát sự kiện của riêng mình. Không có thành phần trung tâm, nhưng luồng xử lý bị trải khắp nhiều dịch vụ.',
      ],
      'Dù theo cách nào, một dịch vụ cũng phải cập nhật cơ sở dữ liệu và phát sự kiện cùng nhau. Mẫu outbox giao dịch ghi sự kiện vào một bảng outbox trong cùng giao dịch cục bộ, rồi một tiến trình chuyển tiếp phát nó đi sau, nên không việc nào có thể xảy ra mà thiếu việc kia.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A Vietnamese marriage proceeds in stages between two families: the first visit, the dạm ngõ; the engagement, the ăn hỏi, with its trays of betrothal gifts; then the wedding itself. Each stage is a separate agreement between the families, completed and celebrated on its own day, just as each step of a saga is a local transaction.',
      'If plans fall apart after the engagement, nobody pretends the engagement never happened. The families take steps to set things right, such as returning the gifts: a compensation, not a rollback. Two-phase commit would be both families and the matchmaker keeping everything frozen until all agree at the same instant, and waiting indefinitely if the matchmaker disappears in between.',
    ],
    [
      'Một cuộc hôn nhân Việt diễn ra qua nhiều lễ giữa hai họ: lễ dạm ngõ, lễ ăn hỏi với những mâm quả sính lễ, rồi tới lễ cưới. Mỗi lễ là một thỏa thuận riêng giữa hai gia đình, được hoàn tất và ăn mừng vào ngày của nó, cũng như mỗi bước của saga là một giao dịch cục bộ.',
      'Nếu mọi chuyện đổ vỡ sau lễ ăn hỏi, không ai giả vờ lễ ăn hỏi chưa từng diễn ra. Hai nhà làm những việc để vãn hồi, chẳng hạn trả lại lễ vật: đó là bù trừ, không phải hoàn tác. Commit hai pha sẽ giống như cả hai họ cùng ông bà mối giữ nguyên mọi thứ đóng băng cho tới khi tất cả đồng ý trong cùng một khoảnh khắc, và cứ chờ mãi nếu ông bà mối biến mất giữa chừng.',
    ],
  ),

  architecture: prose(
    [
      'An orchestrator runs the order saga. It first records the order as pending, together with an outbox event, then calls payments, inventory and shipping in turn. If shipping cannot book a courier, the orchestrator releases the stock, refunds the payment and marks the order cancelled, recording every step so it can resume after a crash.',
    ],
    [
      'Một bộ điều phối chạy saga đặt hàng. Trước hết nó ghi đơn ở trạng thái chờ, kèm một sự kiện outbox, rồi lần lượt gọi thanh toán, kho và giao hàng. Nếu dịch vụ giao hàng không đặt được người giao, bộ điều phối nhả hàng trong kho, hoàn tiền và đánh dấu đơn là đã hủy, ghi lại từng bước để có thể chạy tiếp sau khi sập.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Checkout', kind: 'client', x: 0, y: 1 },
      { id: 'saga', label: 'Order saga', kind: 'service', x: 1.4, y: 1, detail: ['orchestrator'] },
      { id: 'db', label: 'Orders DB', kind: 'database', x: 1.4, y: 2.3, detail: ['order + outbox'] },
      { id: 'pay', label: 'Payments', kind: 'service', x: 2.9, y: 0 },
      { id: 'stock', label: 'Inventory', kind: 'service', x: 2.9, y: 1 },
      { id: 'ship', label: 'Shipping', kind: 'service', x: 2.9, y: 2 },
    ],
    edges: [
      { from: 'client', to: 'saga', kind: 'request' },
      { from: 'saga', to: 'db', kind: 'data', label: '1. PENDING' },
      { from: 'saga', to: 'pay', kind: 'request', label: '2. charge' },
      { from: 'saga', to: 'stock', kind: 'request', label: '3. reserve' },
      { from: 'saga', to: 'ship', kind: 'request', label: '4. book courier' },
    ],
  },

  when_to_use: prose(
    [
      'First try to avoid the problem: if the data that must change together can live in one service and one database, a local transaction is far simpler. Use two-phase commit within a single database system that supports it, or across a few tightly coupled resources inside one datacenter. Use sagas for long-running business processes across independently deployed services, where holding locks for seconds or minutes is not acceptable.',
    ],
    [
      'Trước hết hãy tìm cách tránh bài toán: nếu dữ liệu phải thay đổi cùng nhau có thể nằm trong một dịch vụ và một cơ sở dữ liệu, giao dịch cục bộ đơn giản hơn nhiều. Hãy dùng commit hai pha bên trong một hệ cơ sở dữ liệu có hỗ trợ, hoặc giữa vài tài nguyên gắn chặt với nhau trong cùng một trung tâm dữ liệu. Hãy dùng saga cho các quy trình nghiệp vụ kéo dài qua những dịch vụ được triển khai độc lập, nơi giữ khóa hàng giây hay hàng phút là không chấp nhận được.',
    ],
  ),

  tradeoffs: [
    table(
      ['Two-phase commit or saga', 'Chọn commit hai pha hay saga'],
      [['Aspect', 'Khía cạnh'], ['Two-phase commit', 'Commit hai pha'], ['Saga', 'Saga']],
      [
        [['Atomicity', 'Tính nguyên tử'], ['All or nothing', 'Tất cả hoặc không gì cả'], ['Eventually consistent through compensation', 'Nhất quán cuối cùng nhờ bù trừ']],
        [['Isolation', 'Tính cô lập'], ['Locks hide intermediate state', 'Khóa che trạng thái dở dang'], ['Intermediate state is visible', 'Trạng thái dở dang lộ ra ngoài']],
        [['Failure of the coordinator', 'Khi bộ điều phối hỏng'], ['Participants can be blocked', 'Các bên tham gia có thể bị kẹt'], ['Resumes from its log', 'Chạy tiếp từ nhật ký']],
        [['Fits', 'Phù hợp'], ['Short operations, one datacenter', 'Thao tác ngắn, một trung tâm dữ liệu'], ['Long business flows across services', 'Luồng nghiệp vụ dài qua nhiều dịch vụ']],
      ],
    ),
    table(
      ['Orchestration or choreography', 'Điều phối tập trung hay biên đạo'],
      [['Aspect', 'Khía cạnh'], ['Orchestration', 'Điều phối tập trung'], ['Choreography', 'Biên đạo']],
      [
        [['Where the flow lives', 'Luồng xử lý nằm ở'], ['One orchestrator', 'Một bộ điều phối'], ['Spread across services', 'Rải khắp các dịch vụ']],
        [['Coupling', 'Mức gắn kết'], ['Orchestrator knows every step', 'Bộ điều phối biết mọi bước'], ['Services know only events', 'Dịch vụ chỉ biết sự kiện']],
        [['Debugging', 'Gỡ lỗi'], ['Easier', 'Dễ hơn'], ['Harder as steps grow', 'Khó dần khi số bước tăng']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Compensations that can themselves fail and are never retried; make them idempotent and keep retrying.',
      'Irreversible steps, such as sending an email, placed early in the saga; put them last.',
      'Dual writes, updating the database and publishing an event as two separate operations; use an outbox.',
      'Ignoring the lack of isolation, so two sagas both sell the last item; reserve explicitly with pending states.',
      'Running two-phase commit across services over the internet, where any slow participant stalls the rest.',
    ]],
    [[
      'Hành động bù trừ có thể tự thất bại mà không bao giờ được thử lại; hãy làm chúng idempotent và thử lại liên tục.',
      'Đặt những bước không thể đảo ngược, như gửi email, ở đầu saga; hãy đưa chúng xuống cuối.',
      'Ghi kép: cập nhật cơ sở dữ liệu và phát sự kiện thành hai thao tác riêng; hãy dùng outbox.',
      'Bỏ qua việc thiếu tính cô lập, để hai saga cùng bán món hàng cuối cùng; hãy giữ chỗ rõ ràng bằng trạng thái chờ.',
      'Chạy commit hai pha giữa các dịch vụ qua internet, nơi bất kỳ bên chậm chạp nào cũng làm cả nhóm đứng lại.',
    ]],
  ),

  related: ['idempotency', 'message-queues', 'consensus', 'payment-system', 'ticket-booking'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
