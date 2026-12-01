import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A chat system delivers messages between people in real time, one to one and in groups, shows who is online, confirms when a message has been delivered and read, and keeps history in sync across a phone, a laptop and a tablet.',
      'Its defining feature is the long-lived connection. Unlike a request-and-response API, every online user holds an open connection to a chat server, so the server can push a message the instant it arrives. Most of the design follows from keeping millions of these connections healthy and routing each message to the right one.',
    ],
    [
      'Hệ thống chat chuyển tin nhắn giữa mọi người theo thời gian thực, một-một và theo nhóm, cho biết ai đang trực tuyến, xác nhận khi tin nhắn đã được nhận và đã được đọc, và giữ lịch sử đồng bộ giữa điện thoại, máy tính xách tay và máy tính bảng.',
      'Đặc trưng của nó là kết nối sống lâu. Khác với API kiểu hỏi–đáp, mỗi người dùng đang trực tuyến giữ một kết nối mở tới máy chủ chat, để máy chủ đẩy tin nhắn đi ngay khi nó tới. Phần lớn thiết kế xuất phát từ việc giữ cho hàng triệu kết nối như vậy luôn khỏe và chuyển mỗi tin nhắn tới đúng kết nối.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'One-to-one chats and groups of up to 500 members.',
        'Delivered and read receipts.',
        'Online presence and “last seen”.',
        'Messages sent while a user is offline arrive when they reconnect.',
        'The same history on every device a user signs in to.',
      ]],
      [[
        'Chat một-một và nhóm tới 500 thành viên.',
        'Xác nhận đã nhận và đã đọc.',
        'Trạng thái trực tuyến và “hoạt động lần cuối”.',
        'Tin nhắn gửi khi người dùng ngoại tuyến sẽ tới khi họ kết nối lại.',
        'Cùng một lịch sử trên mọi thiết bị người dùng đăng nhập.',
      ]],
    ),
    non_functional: prose(
      [[
        'Under 200 ms from sender to recipient when both are online.',
        'No message is ever lost once the sender sees it as sent.',
        'Messages in a conversation appear in the same order for everyone.',
        'Survives the loss of any chat server without losing messages.',
      ]],
      [[
        'Dưới 200 ms từ người gửi tới người nhận khi cả hai đều trực tuyến.',
        'Không tin nhắn nào bị mất một khi người gửi đã thấy nó ở trạng thái đã gửi.',
        'Tin nhắn trong một cuộc trò chuyện hiện ra theo cùng thứ tự với mọi người.',
        'Chịu được việc mất bất kỳ máy chủ chat nào mà không mất tin nhắn.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Messages', 'Tin nhắn'], ['20,000 / s', '20.000 / giây'], ['50 million daily users × 40 messages ÷ 10⁵ s; 40,000 / s at peak.', '50 triệu người dùng mỗi ngày × 40 tin ÷ 10⁵ giây; 40.000 / giây lúc cao điểm.']),
      figure(['Open connections at peak', 'Số kết nối mở lúc cao điểm'], ['~10 million', '~10 triệu'], ['About one user in five online at once.', 'Khoảng một phần năm người dùng trực tuyến cùng lúc.']),
      figure(['Chat servers', 'Số máy chủ chat'], ['~100', '~100'], ['At 100,000 connections each, with headroom for a server failing.', 'Mỗi máy 100.000 kết nối, còn dư để chịu một máy hỏng.']),
      figure(['Message storage', 'Dung lượng tin nhắn'], ['~220 TB / year', '~220 TB / năm'], ['2 billion × 100 bytes a day, three replicas.', '2 tỷ × 100 byte mỗi ngày, ba bản sao.']),
    ],
    notes: prose(
      [
        'The message rate is high but each message is tiny; the expensive resource is the connections, which are long-lived and tie each online user to one particular server. Storage grows steadily and is written far more than it is read, which suits a wide-column store partitioned by conversation.',
      ],
      [
        'Tốc độ tin nhắn cao nhưng mỗi tin rất nhỏ; tài nguyên đắt đỏ là các kết nối, vốn sống lâu và gắn mỗi người dùng trực tuyến với một máy chủ cụ thể. Dung lượng lưu trữ tăng đều và được ghi nhiều hơn hẳn được đọc, hợp với một kho cột rộng phân vùng theo cuộc trò chuyện.',
      ],
    ),
  },

  api: [
    { signature: 'WS send { conversation_id, client_msg_id, body } → ack { message_id, seq }', purpose: text(['Sends a message over the open WebSocket; the ack confirms it is stored.', 'Gửi tin nhắn qua WebSocket đang mở; lời xác nhận cho biết tin đã được lưu.']) },
    { signature: 'WS event message { conversation_id, seq, sender_id, body }', purpose: text(['Pushed by the server to every online member.', 'Máy chủ đẩy tới mọi thành viên đang trực tuyến.']) },
    { signature: 'GET /v1/conversations/{id}/messages?after_seq=812', purpose: text(['Fetches messages missed while offline, in order.', 'Lấy các tin nhắn đã lỡ trong lúc ngoại tuyến, đúng thứ tự.']) },
    { signature: 'POST /v1/conversations/{id}/read { seq }', purpose: text(['Marks everything up to seq as read and notifies the sender.', 'Đánh dấu mọi tin tới seq là đã đọc và báo cho người gửi.']) },
  ],

  data_model: [
    {
      name: 'Message',
      fields: ['conversation_id BIGINT (partition key)', 'seq BIGINT (order within the conversation)', 'message_id BIGINT', 'sender_id BIGINT', 'client_msg_id UUID', 'body TEXT', 'created_at TIMESTAMP'],
      note: text(['One partition per conversation, sorted by seq, so loading recent history is one range read.', 'Mỗi cuộc trò chuyện một phân vùng, sắp theo seq, nên tải lịch sử gần đây chỉ là một lần đọc theo khoảng.']),
    },
    {
      name: 'Membership',
      fields: ['conversation_id', 'user_id', 'last_read_seq', 'joined_at'],
    },
    {
      name: 'Session (in Redis)',
      fields: ['user_id → chat server, device ids', 'expires after 60 s without a heartbeat'],
    },
  ],

  architecture: prose(
    [
      'Each client keeps a WebSocket to one chat server, reached through a load balancer. When An sends a message, her server assigns the next sequence number in the conversation, appends the message to the message store and acknowledges it to An.',
      'It then looks up where Bình is connected in the session registry. Servers exchange messages through a pub/sub channel, so Bình’s server receives it and pushes it down his socket. If Bình has no live connection, a push notification goes out through the phone platforms instead, and the message waits in the store until he opens the app.',
    ],
    [
      'Mỗi client giữ một WebSocket tới một máy chủ chat, kết nối qua bộ cân bằng tải. Khi An gửi tin, máy chủ của An gán số thứ tự tiếp theo trong cuộc trò chuyện, ghi nối tin vào kho tin nhắn rồi xác nhận với An.',
      'Sau đó máy chủ tra sổ phiên để biết Bình đang kết nối ở đâu. Các máy chủ trao đổi tin nhắn qua một kênh pub/sub, nên máy chủ của Bình nhận được và đẩy xuống socket của Bình. Nếu Bình không có kết nối nào đang sống, một thông báo đẩy được gửi qua nền tảng điện thoại thay thế, và tin nhắn nằm chờ trong kho tới khi Bình mở ứng dụng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'an', label: 'An', kind: 'client', x: 0, y: 0 },
      { id: 'binh', label: 'Bình', kind: 'client', x: 0, y: 2 },
      { id: 'serverA', label: 'Chat server 1', kind: 'service', x: 1.4, y: 0 },
      { id: 'serverB', label: 'Chat server 2', kind: 'service', x: 1.4, y: 2 },
      { id: 'bus', label: 'Server pub/sub', kind: 'queue', x: 1.4, y: 1 },
      { id: 'sessions', label: 'Session registry', kind: 'cache', x: 2.8, y: 0, detail: ['user → server'] },
      { id: 'store', label: 'Message store', kind: 'database', x: 2.8, y: 1, detail: ['by conversation, seq'] },
      { id: 'push', label: 'APNs / FCM', kind: 'external', x: 2.8, y: 2 },
    ],
    edges: [
      { from: 'an', to: 'serverA', kind: 'data', label: 'WebSocket' },
      { from: 'serverA', to: 'sessions', kind: 'data', label: 'where is Bình?' },
      { from: 'serverA', to: 'store', kind: 'data', label: 'append' },
      { from: 'serverA', to: 'bus', kind: 'async' },
      { from: 'bus', to: 'serverB', kind: 'async' },
      { from: 'serverB', to: 'binh', kind: 'data', label: 'WebSocket' },
      { from: 'serverB', to: 'push', kind: 'request', label: 'if offline' },
    ],
  },

  deep_dives: [
    {
      title: text(['Ordering and never losing a message', 'Giữ thứ tự và không bao giờ mất tin']),
      body: prose(
        [
          'Wall clocks on different phones and servers disagree, so they cannot order messages. Instead each conversation has a sequence number that only increases, assigned when the message is stored; every client displays messages by that number. Generating it per conversation, rather than globally, keeps it cheap and lets conversations be spread across machines.',
          'The client gives every message its own ID before sending. If the acknowledgement does not arrive, it simply resends; the server recognises the ID and returns the original acknowledgement instead of storing a duplicate. A message counts as sent only once it is in the replicated store, so a chat server crashing a moment later loses nothing.',
        ],
        [
          'Đồng hồ trên các điện thoại và máy chủ khác nhau không khớp nhau, nên không thể dùng để sắp thứ tự tin nhắn. Thay vào đó, mỗi cuộc trò chuyện có một số thứ tự chỉ tăng, được gán khi lưu tin; mọi client hiển thị tin theo số ấy. Sinh số theo từng cuộc trò chuyện, chứ không phải cho toàn hệ thống, giúp việc này rẻ và cho phép trải các cuộc trò chuyện lên nhiều máy.',
          'Client gán cho mỗi tin nhắn một mã riêng trước khi gửi. Nếu không nhận được xác nhận, nó chỉ việc gửi lại; máy chủ nhận ra mã đó và trả lại xác nhận cũ thay vì lưu thêm một bản trùng. Một tin chỉ được coi là đã gửi khi nó đã nằm trong kho được nhân bản, nên máy chủ chat có sập ngay sau đó cũng không mất gì.',
        ],
      ),
    },
    {
      title: text(['Connections, presence and reconnection', 'Kết nối, trạng thái trực tuyến và kết nối lại']),
      body: prose(
        [
          'Chat servers are stateful: each holds the sockets of the users connected to it. The session registry, an in-memory store, records which server each user is on and expires the entry if heartbeats stop. Presence is derived from the same heartbeats, and friends see “online” only through a periodic, batched update rather than an event for every blip.',
          'Mobile networks drop constantly. On reconnecting, the client tells the server the last sequence number it has for each conversation and receives everything newer, so nothing is missed. Deploying a new version means draining servers gradually, so millions of clients do not all reconnect in the same second.',
        ],
        [
          'Máy chủ chat có trạng thái: mỗi máy giữ socket của những người dùng đang kết nối vào nó. Sổ phiên, một kho trong bộ nhớ, ghi lại mỗi người dùng đang ở máy chủ nào và cho mục đó hết hạn nếu nhịp tim ngừng. Trạng thái trực tuyến được suy ra từ chính những nhịp tim đó, và bạn bè chỉ thấy “đang trực tuyến” qua một bản cập nhật gộp định kỳ thay vì một sự kiện cho mỗi lần chập chờn.',
          'Mạng di động rớt liên tục. Khi kết nối lại, client báo cho máy chủ số thứ tự cuối cùng nó có trong mỗi cuộc trò chuyện và nhận mọi thứ mới hơn, nên không bỏ sót gì. Triển khai phiên bản mới nghĩa là rút dần từng máy chủ, để hàng triệu client không cùng kết nối lại trong cùng một giây.',
        ],
      ),
    },
    {
      title: text(['Group chats', 'Chat nhóm']),
      body: prose(
        [
          'A message to a group is stored once in the conversation’s partition and then delivered to every online member through their servers. For groups of a few hundred, fanning out to each member is cheap. Very large channels with tens of thousands of members switch to a pull model, where clients fetch new messages when they open the channel instead of receiving every one as a push.',
          'Read receipts in groups are aggregated: storing each member’s last read sequence number is enough to show “read by 12”.',
        ],
        [
          'Tin nhắn gửi vào nhóm được lưu một lần trong phân vùng của cuộc trò chuyện rồi chuyển tới mọi thành viên đang trực tuyến qua máy chủ của họ. Với nhóm vài trăm người, fan-out tới từng thành viên là rẻ. Những kênh rất lớn với hàng chục nghìn thành viên chuyển sang mô hình kéo, nơi client lấy tin mới khi mở kênh thay vì nhận từng tin được đẩy tới.',
          'Xác nhận đã đọc trong nhóm được tổng hợp: chỉ cần lưu số thứ tự đã đọc cuối cùng của mỗi thành viên là đủ để hiện “12 người đã xem”.',
        ],
      ),
    },
    {
      title: text(['Keeping several devices in step', 'Giữ nhiều thiết bị cùng nhịp']),
      body: prose(
        [
          'A user signed in on a phone and a laptop has two connections, possibly on two different chat servers, and the session registry lists both. A new message is pushed to every connected device, and a message sent from the phone is also pushed to the laptop so both show the same conversation.',
          'Each device remembers, per conversation, the last sequence number it has stored locally. A device that was switched off for a week asks for everything after that number when it comes back, so syncing is a series of cheap range reads rather than a full download of history. Reading a message on one device updates the shared last-read number, which clears the unread badge everywhere.',
        ],
        [
          'Người dùng đăng nhập trên điện thoại và máy tính xách tay có hai kết nối, có thể nằm ở hai máy chủ chat khác nhau, và sổ phiên ghi lại cả hai. Tin nhắn mới được đẩy tới mọi thiết bị đang kết nối, và tin gửi từ điện thoại cũng được đẩy sang máy tính để cả hai hiện cùng một cuộc trò chuyện.',
          'Mỗi thiết bị nhớ, theo từng cuộc trò chuyện, số thứ tự cuối cùng nó đã lưu tại chỗ. Thiết bị tắt suốt một tuần khi bật lại sẽ xin mọi thứ sau số đó, nên việc đồng bộ chỉ là một loạt lần đọc theo khoảng rất rẻ chứ không phải tải lại toàn bộ lịch sử. Đọc tin trên một thiết bị sẽ cập nhật số đã đọc dùng chung, xóa biểu tượng chưa đọc ở mọi nơi.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'In call-and-response folk singing, two groups stand on opposite banks of a river and sing to each other, each verse answering the last. The singers stay at the water’s edge for the whole exchange instead of walking over for each verse: a persistent connection. Each verse must follow the one it answers, or the song makes no sense: ordering by sequence number.',
      'A wave of the hand from the far bank shows the verse was heard, which is the delivery receipt. And if a singer steps away for a moment, the verse is sung again when they return: offline messages delivered on reconnect.',
    ],
    [
      'Trong lối hát đối đáp, hai nhóm đứng hai bên bờ sông hát cho nhau nghe, câu sau đáp lại câu trước. Người hát đứng nguyên bên bờ suốt cuộc hát thay vì đi qua sông cho mỗi câu: đó là kết nối bền vững. Câu hát nào cũng phải đi sau câu mà nó đáp, nếu không bài hát chẳng còn nghĩa gì: đó là sắp thứ tự theo số thứ tự.',
      'Cái vẫy tay từ bờ bên kia cho biết câu hát đã được nghe, đó là xác nhận đã nhận. Và nếu một người hát tạm rời đi, câu hát sẽ được hát lại khi họ quay về: tin nhắn ngoại tuyến được chuyển khi kết nối lại.',
    ],
  ),

  tradeoffs: [
    table(
      ['Getting messages to the client', 'Cách đưa tin nhắn tới client'],
      [['Method', 'Cách'], ['Latency', 'Độ trễ'], ['Cost', 'Chi phí']],
      [
        [['WebSocket', 'WebSocket'], ['Instant', 'Tức thì'], ['One open connection per online device', 'Mỗi thiết bị trực tuyến một kết nối mở']],
        [['Long polling', 'Hỏi dài (long polling)'], ['Near instant', 'Gần như tức thì'], ['A new request after every message', 'Một yêu cầu mới sau mỗi tin nhắn']],
        [['Push notification', 'Thông báo đẩy'], ['Seconds', 'Vài giây'], ['Only a wake-up; the app still fetches', 'Chỉ để đánh thức; ứng dụng vẫn phải tự lấy tin']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Ordering messages by device clocks, so replies appear above the question they answer.',
      'No client-side message ID, so a retry after a lost acknowledgement shows the same message twice.',
      'Writing presence to the main database on every heartbeat.',
      'Restarting all chat servers at once, so every client reconnects in the same second.',
      'Pushing every message of a huge channel to every member, overwhelming servers and phones alike.',
    ]],
    [[
      'Sắp thứ tự tin nhắn theo đồng hồ thiết bị, khiến câu trả lời hiện lên trên cả câu hỏi.',
      'Không có mã tin nhắn phía client, nên một lần gửi lại sau khi mất xác nhận làm cùng một tin hiện hai lần.',
      'Ghi trạng thái trực tuyến vào cơ sở dữ liệu chính ở mỗi nhịp tim.',
      'Khởi động lại mọi máy chủ chat cùng lúc, khiến mọi client kết nối lại trong cùng một giây.',
      'Đẩy mọi tin nhắn của một kênh khổng lồ tới mọi thành viên, làm quá tải cả máy chủ lẫn điện thoại.',
    ]],
  ),

  related: ['api-styles', 'network-protocols', 'message-queues', 'notification-system', 'idempotency'],
}

export default article
