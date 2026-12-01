import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A message queue lets one part of a system hand work to another without waiting for it. The producer puts a message on the queue and moves on; consumers take messages off and process them when they can. The two sides no longer need to be running, fast or healthy at the same moment.',
      'That decoupling is the point. A burst of orders waits in the queue instead of overwhelming the email service; a slow consumer falls behind for a while instead of failing; and new consumers can be added to work through a backlog.',
    ],
    [
      'Hàng đợi thông điệp (message queue) cho phép một phần của hệ thống giao việc cho phần khác mà không phải chờ. Bên gửi (producer) đặt thông điệp vào hàng đợi rồi đi tiếp; bên nhận (consumer) lấy thông điệp ra và xử lý khi có thể. Hai bên không còn cần chạy, nhanh hay khỏe mạnh vào cùng một lúc.',
      'Sự tách rời ấy chính là mục đích. Một đợt đơn hàng dồn dập chờ trong hàng đợi thay vì đè bẹp dịch vụ gửi email; một consumer chậm tụt lại một lúc thay vì sập; và có thể thêm consumer để xử lý dần phần tồn đọng.',
    ],
  ),

  how_it_works: prose(
    [
      'There are two basic shapes. In a work queue, each message goes to exactly one of several competing consumers, which share the load. In publish/subscribe, a message published to a topic is copied to every subscription, so the email, inventory and analytics services each get their own copy and process it independently.',
      'Delivery is made reliable with acknowledgements. A consumer takes a message, which becomes invisible to others for a timeout, processes it and then acknowledges it, and only then is it deleted. If the consumer crashes first, the timeout expires and the message is delivered again. This is at-least-once delivery, so consumers must cope with duplicates.',
      'Other details matter in practice:',
      [
        'A message that keeps failing is moved to a dead-letter queue after a few attempts, so it cannot block everything behind it.',
        'Ordering is usually guaranteed only within a partition or message group, not across the whole queue.',
        'When consumers cannot keep up, back pressure tells producers to slow down instead of letting the queue grow without limit.',
      ],
      'RabbitMQ, Amazon SQS and Google Pub/Sub are typical brokers. Log-based platforms such as Kafka work differently and are covered under event streaming.',
    ],
    [
      'Có hai hình dạng cơ bản. Với hàng đợi công việc (work queue), mỗi thông điệp tới đúng một trong nhiều consumer đang tranh nhau nhận việc, để chúng chia tải. Với xuất bản/đăng ký (publish/subscribe), một thông điệp gửi vào một chủ đề (topic) được sao cho mọi đăng ký, nên dịch vụ email, tồn kho và phân tích mỗi bên nhận một bản riêng và xử lý độc lập.',
      'Việc giao nhận được làm cho tin cậy bằng xác nhận (acknowledgement). Consumer lấy một thông điệp, thông điệp đó bị ẩn với các bên khác trong một khoảng thời gian chờ, consumer xử lý rồi xác nhận, và chỉ khi ấy thông điệp mới bị xóa. Nếu consumer sập trước đó, hết thời gian chờ thì thông điệp được giao lại. Đây là giao nhận ít nhất một lần (at-least-once), nên consumer phải chịu được thông điệp trùng.',
      'Vài chi tiết khác quan trọng trong thực tế:',
      [
        'Thông điệp cứ xử lý là lỗi sẽ được chuyển sang hàng đợi thư chết (dead-letter queue) sau vài lần thử, để nó không chặn mọi thứ phía sau.',
        'Thứ tự thường chỉ được bảo đảm trong một phân vùng hay một nhóm thông điệp, không phải trên cả hàng đợi.',
        'Khi consumer không theo kịp, cơ chế back pressure báo bên gửi chậm lại thay vì để hàng đợi phình mãi.',
      ],
      'RabbitMQ, Amazon SQS và Google Pub/Sub là những broker điển hình. Các nền tảng dựa trên log như Kafka hoạt động khác và được nói tới trong bài luồng sự kiện.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Under the Nguyễn dynasty, official dispatches travelled along the Mandarin Road through a chain of relay stations, the trạm. A courier carried the dispatch to the next station and handed it over, and a fresh courier carried it on. The court that sent the dispatch did not wait for the province to read it: that is asynchronous messaging, with the stations as the queue.',
      'When floods closed the road, dispatches waited safely at a station until it reopened, which is buffering. Each handover was recorded, which is acknowledgement. And a dispatch that could not be delivered was set aside for an official to look at rather than blocking every courier behind it: a dead-letter queue.',
    ],
    [
      'Dưới triều Nguyễn, công văn được chuyển dọc đường thiên lý qua một chuỗi trạm dịch. Người lính trạm mang công văn tới trạm kế tiếp và giao lại, rồi một người khác còn khỏe tiếp tục mang đi. Triều đình gửi công văn không ngồi chờ tỉnh đọc xong: đó là truyền thông điệp bất đồng bộ, với các trạm đóng vai hàng đợi.',
      'Khi lũ chặn đường, công văn nằm yên ở trạm cho tới khi đường thông, đó là việc đệm (buffering). Mỗi lần bàn giao đều được ghi sổ, đó là xác nhận. Còn công văn không thể chuyển tới nơi thì được để riêng cho quan trên xem xét thay vì chặn mọi người lính phía sau: đó là hàng đợi thư chết.',
    ],
  ),

  architecture: prose(
    [
      'Checkout publishes one order-placed message and returns to the customer at once. The topic copies it to three subscriptions. The email worker sends the receipt, the inventory worker updates stock and the analytics worker records the sale, each at its own pace. A message the email worker fails to process five times goes to the dead-letter queue for a person to inspect.',
    ],
    [
      'Dịch vụ thanh toán phát một thông điệp “đã đặt hàng” rồi trả lời khách ngay. Chủ đề sao thông điệp đó cho ba đăng ký. Tiến trình email gửi biên nhận, tiến trình tồn kho cập nhật số lượng hàng và tiến trình phân tích ghi nhận doanh số, mỗi bên theo nhịp riêng. Thông điệp mà tiến trình email xử lý lỗi năm lần sẽ vào hàng đợi thư chết để có người kiểm tra.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'checkout', label: 'Checkout API', kind: 'service', x: 0, y: 1 },
      { id: 'topic', label: 'order-placed', kind: 'queue', x: 1.3, y: 1, detail: ['topic, 3 subscriptions'] },
      { id: 'email', label: 'Email worker', kind: 'service', x: 2.6, y: 0 },
      { id: 'stock', label: 'Inventory worker', kind: 'service', x: 2.6, y: 1 },
      { id: 'stats', label: 'Analytics worker', kind: 'service', x: 2.6, y: 2 },
      { id: 'dlq', label: 'Dead letters', kind: 'queue', x: 3.9, y: 0 },
    ],
    edges: [
      { from: 'checkout', to: 'topic', kind: 'async', label: 'publish' },
      { from: 'topic', to: 'email', kind: 'async' },
      { from: 'topic', to: 'stock', kind: 'async' },
      { from: 'topic', to: 'stats', kind: 'async' },
      { from: 'email', to: 'dlq', kind: 'async', label: 'after 5 failures' },
    ],
  },

  when_to_use: prose(
    [
      'Put a queue between two parts of a system when:',
      [
        'the caller does not need the result to answer the user, such as sending email or resizing images;',
        'load arrives in bursts that the consumer could not absorb directly;',
        'several independent services must react to the same event;',
        'a downstream service is slow or unreliable and should not take the caller down with it.',
      ],
      'Keep synchronous calls for anything whose answer the user is waiting for right now.',
    ],
    [
      'Hãy đặt hàng đợi giữa hai phần của hệ thống khi:',
      [
        'bên gọi không cần kết quả để trả lời người dùng, như gửi email hay thu nhỏ ảnh;',
        'tải đến theo từng đợt mà consumer không thể hứng trực tiếp;',
        'nhiều dịch vụ độc lập phải phản ứng với cùng một sự kiện;',
        'một dịch vụ phía sau chậm hoặc chập chờn và không được kéo bên gọi sập theo.',
      ],
      'Hãy giữ lời gọi đồng bộ cho những gì người dùng đang chờ câu trả lời ngay lúc này.',
    ],
  ),

  tradeoffs: [
    table(
      ['Work queue or publish/subscribe', 'Hàng đợi công việc hay xuất bản/đăng ký'],
      [['Aspect', 'Khía cạnh'], ['Work queue', 'Hàng đợi công việc'], ['Publish/subscribe', 'Xuất bản/đăng ký']],
      [
        [['Who gets a message', 'Ai nhận thông điệp'], ['One consumer', 'Một consumer'], ['Every subscription', 'Mọi đăng ký']],
        [['Main use', 'Dùng chính'], ['Spreading work', 'Chia việc'], ['Broadcasting events', 'Phát sự kiện']],
        [['Adding a consumer', 'Thêm consumer'], ['Shares the existing load', 'Chia bớt tải hiện có'], ['Gets its own copy of new messages', 'Nhận bản riêng của các thông điệp mới']],
      ],
    ),
    table(
      ['Delivery guarantees', 'Các mức bảo đảm giao nhận'],
      [['Guarantee', 'Mức'], ['How', 'Cách làm'], ['Risk', 'Rủi ro']],
      [
        [['At most once', 'Nhiều nhất một lần'], ['Acknowledge before processing', 'Xác nhận trước khi xử lý'], ['Messages lost on a crash', 'Mất thông điệp khi sập']],
        [['At least once', 'Ít nhất một lần'], ['Acknowledge after processing', 'Xác nhận sau khi xử lý'], ['Duplicates on retry', 'Trùng lặp khi thử lại']],
        [['Effectively once', 'Thực chất đúng một lần'], ['At least once plus idempotent consumers', 'Ít nhất một lần cộng consumer idempotent'], ['Extra work to deduplicate', 'Tốn thêm công khử trùng lặp']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Consumers that are not idempotent, so a redelivered message charges, emails or ships twice.',
      'No dead-letter queue, so one malformed message is retried forever and blocks the rest.',
      'A queue that grows silently for hours because nobody alerts on its depth or the age of its oldest message.',
      'Assuming global ordering when the broker only orders messages within a partition.',
      'Putting large files in messages; store them in object storage and send a reference.',
    ]],
    [[
      'Consumer không idempotent, khiến một thông điệp được giao lại sẽ thu tiền, gửi email hay giao hàng hai lần.',
      'Không có hàng đợi thư chết, nên một thông điệp sai định dạng bị thử lại mãi và chặn những thông điệp còn lại.',
      'Hàng đợi lặng lẽ phình lên hàng giờ vì không ai đặt cảnh báo cho độ dài hàng đợi hay tuổi của thông điệp cũ nhất.',
      'Cho rằng có thứ tự toàn cục trong khi broker chỉ giữ thứ tự trong từng phân vùng.',
      'Nhét tệp lớn vào thông điệp; hãy lưu chúng trong kho đối tượng và chỉ gửi đường dẫn.',
    ]],
  ),

  related: ['event-streaming', 'idempotency', 'notification-system', 'latency-throughput', 'distributed-transactions'],
}

export default article
