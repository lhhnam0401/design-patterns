import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A notification system is the shared service that every other team calls to reach users: push notifications to phones, SMS and email. The order service asks it to confirm a purchase, the login service to send a one-time code, the marketing team to announce a sale.',
      'The hard parts are not sending a message but sending it well: exactly once in the user’s eyes, through the channel they prefer, at an acceptable hour, without letting a million-user campaign delay a login code, and while every outside provider imposes its own limits and occasionally fails.',
    ],
    [
      'Hệ thống thông báo là dịch vụ dùng chung mà mọi đội khác gọi tới để liên lạc với người dùng: thông báo đẩy tới điện thoại, SMS và email. Dịch vụ đơn hàng nhờ nó xác nhận một lần mua, dịch vụ đăng nhập nhờ nó gửi mã dùng một lần, đội marketing nhờ nó báo tin khuyến mãi.',
      'Phần khó không phải là gửi một tin mà là gửi cho tốt: đúng một lần trong mắt người dùng, qua kênh họ thích, vào giờ chấp nhận được, không để một chiến dịch gửi một triệu người làm chậm một mã đăng nhập, trong khi nhà cung cấp bên ngoài nào cũng có giới hạn riêng và thỉnh thoảng gặp sự cố.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Send through push (APNs, FCM), SMS and email.',
        'Templates in Vietnamese and English, filled with parameters.',
        'User preferences: opt-out per channel and per category, and quiet hours.',
        'Scheduled and bulk sends for campaigns.',
        'Delivery status for each notification.',
      ]],
      [[
        'Gửi qua thông báo đẩy (APNs, FCM), SMS và email.',
        'Mẫu tin bằng tiếng Việt và tiếng Anh, điền tham số vào.',
        'Tùy chọn người dùng: từ chối theo từng kênh và từng loại tin, cùng giờ yên lặng.',
        'Gửi theo lịch và gửi hàng loạt cho các chiến dịch.',
        'Trạng thái giao nhận của từng thông báo.',
      ]],
    ),
    non_functional: prose(
      [[
        'No notification lost once accepted, and no duplicates for the user.',
        'Urgent messages such as login codes delivered within seconds, whatever else is queued.',
        'Never exceed provider rate limits; survive a provider outage.',
        'Horizontally scalable for campaign bursts.',
      ]],
      [[
        'Không thông báo nào bị mất một khi đã được nhận, và người dùng không nhận bản trùng.',
        'Tin khẩn như mã đăng nhập phải tới trong vài giây, bất kể đang có gì khác trong hàng đợi.',
        'Không bao giờ vượt giới hạn tốc độ của nhà cung cấp; chịu được khi một nhà cung cấp gặp sự cố.',
        'Mở rộng theo chiều ngang để gánh các đợt chiến dịch.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Notifications a day', 'Số thông báo mỗi ngày'], ['16 million', '16 triệu'], ['10 million push, 5 million email, 1 million SMS.', '10 triệu thông báo đẩy, 5 triệu email, 1 triệu SMS.']),
      figure(['Average rate', 'Tốc độ trung bình'], ['160 / s', '160 / giây'], ['16 million ÷ 10⁵ s.', '16 triệu ÷ 10⁵ giây.']),
      figure(['Campaign burst', 'Đợt chiến dịch'], ['~1,700 / s', '~1.700 / giây'], ['One million users in ten minutes.', 'Một triệu người dùng trong mười phút.']),
      figure(['Status log', 'Nhật ký trạng thái'], ['8 GB / day', '8 GB / ngày'], ['16 million records × 500 bytes.', '16 triệu bản ghi × 500 byte.']),
    ],
    notes: prose(
      [
        'The average rate is modest; the design is shaped by bursts and by priorities. A campaign can be ten times the average for minutes, and every one of those messages must wait behind the login codes, never in front of them. SMS is the costly channel, so it is used only for what really needs it.',
      ],
      [
        'Tốc độ trung bình khá khiêm tốn; thiết kế được định hình bởi các đợt dồn và độ ưu tiên. Một chiến dịch có thể gấp mười lần mức trung bình trong vài phút, và mọi tin trong đó phải xếp sau mã đăng nhập, không bao giờ chen lên trước. SMS là kênh tốn tiền, nên chỉ dùng cho những gì thực sự cần.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/notifications { user_id, template, params, category, priority, idempotency_key } → 202 { id }', purpose: text(['Accepts a notification for delivery; the same key never sends twice.', 'Nhận một thông báo để gửi; cùng một khóa không bao giờ gửi hai lần.']) },
    { signature: 'POST /v1/campaigns { segment_id, template, send_at }', purpose: text(['Schedules a bulk send to a user segment.', 'Lên lịch gửi hàng loạt cho một nhóm người dùng.']) },
    { signature: 'GET /v1/notifications/{id} → { status, channel, attempts }', purpose: text(['Delivery status for support and debugging.', 'Trạng thái giao nhận cho bộ phận hỗ trợ và gỡ lỗi.']) },
    { signature: 'PUT /v1/users/{id}/preferences { channels, categories, quiet_hours }', purpose: text(['Lets users choose what reaches them, and when.', 'Cho người dùng chọn những gì tới tay mình, và vào lúc nào.']) },
  ],

  data_model: [
    {
      name: 'Notification',
      fields: ['id BIGINT', 'idempotency_key TEXT UNIQUE', 'user_id BIGINT', 'template TEXT', 'channel TEXT', 'priority TEXT', 'status TEXT', 'attempts INT', 'created_at TIMESTAMP'],
    },
    {
      name: 'Preference',
      fields: ['user_id', 'channel', 'category', 'enabled BOOLEAN', 'quiet_from TIME', 'quiet_to TIME'],
    },
    {
      name: 'DeviceToken',
      fields: ['user_id', 'platform (ios, android)', 'token TEXT', 'last_seen TIMESTAMP'],
      note: text(['Tokens the push platforms report as invalid are deleted at once.', 'Token mà nền tảng đẩy báo là không hợp lệ sẽ bị xóa ngay.']),
    },
  ],

  architecture: prose(
    [
      'Callers send requests to the notification API, which checks the idempotency key, looks up the user’s preferences and quiet hours, renders the template and writes a record. It then places the message on one of two queues: urgent for login codes and alerts, bulk for everything else.',
      'Channel workers always drain the urgent queue first. They call the providers within each provider’s rate limit, retry temporary failures with backoff, switch to a backup SMS provider if the main one is down, and move messages that keep failing to a dead-letter queue. Providers report delivery back through callbacks that update the status.',
    ],
    [
      'Bên gọi gửi yêu cầu tới API thông báo, nơi kiểm tra khóa idempotency, tra tùy chọn và giờ yên lặng của người dùng, điền mẫu tin và ghi một bản ghi. Sau đó tin được đặt vào một trong hai hàng đợi: khẩn cho mã đăng nhập và cảnh báo, hàng loạt cho mọi thứ còn lại.',
      'Các tiến trình theo kênh luôn xử lý hết hàng đợi khẩn trước. Chúng gọi nhà cung cấp trong giới hạn tốc độ của từng bên, thử lại lỗi tạm thời có giãn cách, chuyển sang nhà cung cấp SMS dự phòng nếu bên chính sập, và đưa tin cứ lỗi mãi vào hàng đợi thư chết. Nhà cung cấp báo kết quả giao nhận qua callback để cập nhật trạng thái.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'callers', label: 'Other services', kind: 'client', x: 0, y: 1, detail: ['orders, login, marketing'] },
      { id: 'api', label: 'Notification API', kind: 'service', x: 1.4, y: 1, detail: ['dedup, preferences'] },
      { id: 'prefs', label: 'Preferences DB', kind: 'database', x: 1.4, y: 2.4 },
      { id: 'urgent', label: 'Urgent queue', kind: 'queue', x: 2.8, y: 0.3 },
      { id: 'bulk', label: 'Bulk queue', kind: 'queue', x: 2.8, y: 1.7 },
      { id: 'workers', label: 'Channel workers', kind: 'service', x: 4.2, y: 1, detail: ['rate limits, retries'] },
      { id: 'providers', label: 'Providers', kind: 'external', x: 5.6, y: 1, detail: ['APNs, FCM, SMS, email'] },
    ],
    edges: [
      { from: 'callers', to: 'api', kind: 'request', label: 'POST + key' },
      { from: 'api', to: 'prefs', kind: 'data' },
      { from: 'api', to: 'urgent', kind: 'async', label: 'OTP, alerts' },
      { from: 'api', to: 'bulk', kind: 'async', label: 'campaigns' },
      { from: 'urgent', to: 'workers', kind: 'async', label: 'first' },
      { from: 'bulk', to: 'workers', kind: 'async' },
      { from: 'workers', to: 'providers', kind: 'request' },
    ],
  },

  deep_dives: [
    {
      title: text(['Reliable without being repetitive', 'Tin cậy mà không lặp lại']),
      body: prose(
        [
          'Every step between the caller and the user can fail, so delivery is at least once: queues redeliver, workers retry. To keep that from becoming “twice” in the user’s eyes, the caller supplies an idempotency key, such as “order-1042-confirmed”, and the API rejects a second request with the same key. Workers record the provider’s message ID before acknowledging the queue, so a worker that crashes after sending does not send again.',
          'Retries use exponential backoff with jitter and stop after a few attempts; anything still failing goes to a dead-letter queue for inspection. A circuit breaker on each provider detects outages quickly and switches SMS to a backup provider instead of retrying into a dead one.',
        ],
        [
          'Mọi bước giữa bên gọi và người dùng đều có thể hỏng, nên việc giao nhận là ít nhất một lần: hàng đợi giao lại, tiến trình thử lại. Để điều đó không thành “hai lần” trong mắt người dùng, bên gọi cung cấp một khóa idempotency, như “order-1042-confirmed”, và API từ chối yêu cầu thứ hai có cùng khóa. Tiến trình ghi lại mã tin của nhà cung cấp trước khi xác nhận với hàng đợi, nên tiến trình sập sau khi gửi sẽ không gửi lại lần nữa.',
          'Việc thử lại dùng giãn cách lũy thừa kèm độ nhiễu và dừng sau vài lần; tin nào vẫn lỗi được đưa vào hàng đợi thư chết để kiểm tra. Một circuit breaker trên mỗi nhà cung cấp phát hiện sự cố nhanh và chuyển SMS sang nhà cung cấp dự phòng thay vì cứ thử lại vào một bên đã chết.',
        ],
      ),
    },
    {
      title: text(['Priorities and rate limits', 'Độ ưu tiên và giới hạn tốc độ']),
      body: prose(
        [
          'A single queue would put a login code behind a million campaign emails. Separate queues, with workers that always take urgent work first, keep codes fast even during the biggest sale. Campaigns are also released gradually, segment by segment, so they never use the whole provider quota at once.',
          'There are two kinds of limit. Provider limits cap how fast you may call each provider, and a token bucket per provider enforces them. User limits cap how often one person is contacted, for example at most three marketing pushes a day, so that the product does not train people to switch notifications off.',
        ],
        [
          'Một hàng đợi duy nhất sẽ đặt mã đăng nhập sau một triệu email chiến dịch. Các hàng đợi riêng, với tiến trình luôn lấy việc khẩn trước, giữ cho mã đăng nhập luôn nhanh ngay cả trong đợt khuyến mãi lớn nhất. Chiến dịch cũng được phát dần, từng nhóm người dùng một, để không bao giờ dùng hết hạn mức của nhà cung cấp trong một lúc.',
          'Có hai loại giới hạn. Giới hạn nhà cung cấp chặn tốc độ bạn được gọi từng nhà cung cấp, và một thùng token cho mỗi nhà cung cấp bảo đảm điều đó. Giới hạn người dùng chặn số lần một người bị làm phiền, chẳng hạn tối đa ba thông báo marketing mỗi ngày, để sản phẩm không vô tình dạy mọi người tắt thông báo đi.',
        ],
      ),
    },
    {
      title: text(['Preferences, quiet hours and templates', 'Tùy chọn, giờ yên lặng và mẫu tin']),
      body: prose(
        [
          'Preferences are checked again just before sending, not only when the request is accepted, because a user may opt out while a campaign is queued. Quiet hours depend on the user’s time zone; non-urgent messages that fall inside them are delayed until morning rather than dropped. Login codes and security alerts ignore quiet hours.',
          'Templates are versioned and stored per language, and rendered with the user’s language and the parameters supplied. Every marketing message carries an unsubscribe link, which is a legal requirement in many places as well as basic courtesy.',
        ],
        [
          'Tùy chọn được kiểm tra lại ngay trước khi gửi, không chỉ lúc nhận yêu cầu, vì người dùng có thể từ chối trong khi chiến dịch còn nằm trong hàng đợi. Giờ yên lặng phụ thuộc múi giờ của người dùng; tin không khẩn rơi vào khoảng đó được hoãn tới sáng thay vì bỏ đi. Mã đăng nhập và cảnh báo bảo mật thì bỏ qua giờ yên lặng.',
          'Mẫu tin có phiên bản, được lưu theo từng ngôn ngữ và được điền theo ngôn ngữ của người dùng cùng các tham số được cung cấp. Mọi tin marketing đều kèm đường dẫn hủy đăng ký, vừa là yêu cầu pháp lý ở nhiều nơi vừa là phép lịch sự tối thiểu.',
        ],
      ),
    },
    {
      title: text(['Knowing what actually arrived', 'Biết tin nào thực sự tới nơi']),
      body: prose(
        [
          'A provider accepting a message is not the same as a person receiving it. Each notification therefore moves through states, from accepted to sent, delivered and opened, and each change is recorded from provider callbacks, email bounce reports and the app reporting that a push was opened.',
          'These records answer support questions such as “why did I not get my code?” and feed dashboards per channel and per provider. A falling delivery rate is often the first sign that a provider is throttling, that a sender address has landed on a spam list, or that an app release broke push registration.',
        ],
        [
          'Nhà cung cấp nhận tin không có nghĩa là người dùng đã nhận được. Vì vậy mỗi thông báo đi qua các trạng thái, từ đã nhận, đã gửi, đã tới cho tới đã mở, và mỗi thay đổi được ghi lại từ callback của nhà cung cấp, báo cáo email bị trả lại và việc ứng dụng báo rằng thông báo đẩy đã được mở.',
          'Những bản ghi này trả lời các câu hỏi của bộ phận hỗ trợ như “sao tôi không nhận được mã?” và nuôi các bảng điều khiển theo từng kênh, từng nhà cung cấp. Tỉ lệ tới nơi giảm thường là dấu hiệu đầu tiên cho thấy nhà cung cấp đang bóp băng thông, địa chỉ gửi đã lọt vào danh sách thư rác, hoặc một bản phát hành ứng dụng đã làm hỏng việc đăng ký thông báo đẩy.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'In old villages the crier, the mõ làng, walked the lanes beating a wooden clapper and calling out the news. A flood warning went out first and at once, whatever else was planned; the notice about next month’s tax collection could wait until the afternoon round. That is two queues with priorities.',
      'He did not call out in the middle of the night unless the dike was breaking, which is quiet hours with an exception for urgent messages. Houses that had asked not to be disturbed were passed by, which is preferences. And if nobody was home, he came back on his next round rather than shouting the same news ten times at the gate: retries with backoff and no duplicates.',
    ],
    [
      'Ở làng xưa, thằng mõ đi khắp các ngõ, gõ mõ và rao tin. Tin báo lũ được rao trước tiên và ngay lập tức, bất kể đang định rao gì khác; thông báo về đợt thu thuế tháng sau thì chờ tới vòng rao buổi chiều cũng được. Đó là hai hàng đợi có độ ưu tiên.',
      'Mõ không rao giữa đêm trừ khi đê sắp vỡ, đó là giờ yên lặng có ngoại lệ cho tin khẩn. Những nhà đã dặn đừng làm phiền thì được đi qua, đó là tùy chọn người dùng. Và nếu nhà không có ai, mõ quay lại ở vòng sau chứ không đứng ở cổng rao cùng một tin mười lần: đó là thử lại có giãn cách và không gửi trùng.',
    ],
  ),

  tradeoffs: [
    table(
      ['Choosing a channel', 'Chọn kênh gửi'],
      [['Channel', 'Kênh'], ['Speed', 'Tốc độ'], ['Cost', 'Chi phí'], ['Best for', 'Hợp với']],
      [
        [['Push', 'Thông báo đẩy'], ['Seconds', 'Vài giây'], ['Almost free', 'Gần như miễn phí'], ['Activity and reminders for app users', 'Hoạt động và nhắc nhở cho người dùng ứng dụng']],
        [['SMS', 'SMS'], ['Seconds', 'Vài giây'], ['Paid per message', 'Trả tiền theo từng tin'], ['Login codes, critical alerts', 'Mã đăng nhập, cảnh báo quan trọng']],
        [['Email', 'Email'], ['Seconds to minutes', 'Vài giây tới vài phút'], ['Very low', 'Rất thấp'], ['Receipts, long content, newsletters', 'Biên nhận, nội dung dài, bản tin']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'One queue for everything, so a campaign delays every login code behind it.',
      'Retries without an idempotency key, so a timeout sends the same message two or three times.',
      'Never deleting device tokens that the push platforms report as invalid.',
      'Ignoring provider rate limits until the provider throttles or blocks the account.',
      'Checking preferences only when the request arrives, so people who just opted out still receive the campaign.',
    ]],
    [[
      'Một hàng đợi cho mọi thứ, để một chiến dịch làm mọi mã đăng nhập phía sau phải chờ.',
      'Thử lại mà không có khóa idempotency, khiến một lần hết thời gian chờ gửi cùng một tin hai ba lần.',
      'Không bao giờ xóa những token thiết bị mà nền tảng đẩy báo là không hợp lệ.',
      'Bỏ qua giới hạn tốc độ của nhà cung cấp cho tới khi họ bóp băng thông hoặc khóa tài khoản.',
      'Chỉ kiểm tra tùy chọn khi yêu cầu vừa tới, nên người vừa từ chối vẫn nhận được chiến dịch.',
    ]],
  ),

  related: ['message-queues', 'rate-limiting', 'idempotency', 'resilience', 'chat'],
}

export default article
