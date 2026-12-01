import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/ticket-booking.py?raw'
import typescript from './code/ticket-booking.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A ticket booking system sells a fixed number of seats: train journeys, concerts, flights. Most of the year that is routine. The design is defined by the few moments when demand dwarfs supply, such as train tickets home for Tết going on sale, when a million people arrive in the same minutes for a few hundred thousand seats.',
      'Two promises must hold under that pressure: a seat is never sold twice, and the system stays up and fair instead of collapsing in the first minute. Everything else, browsing and seat maps and confirmation emails, can bend.',
    ],
    [
      'Hệ thống đặt vé bán một số ghế cố định: chuyến tàu, buổi hòa nhạc, chuyến bay. Phần lớn thời gian trong năm, việc đó diễn ra bình thường. Thiết kế được định hình bởi vài thời khắc nhu cầu vượt xa nguồn cung, như lúc mở bán vé tàu về quê ăn Tết, khi cả triệu người cùng đổ tới trong vài phút để tranh vài trăm nghìn chỗ ngồi.',
      'Hai lời hứa phải đứng vững trước sức ép ấy: một ghế không bao giờ bị bán hai lần, và hệ thống vẫn chạy, vẫn công bằng chứ không sụp đổ ngay phút đầu. Mọi thứ khác, từ xem lịch tàu, sơ đồ ghế tới email xác nhận, đều có thể nới lỏng.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Search trains and see remaining seats by carriage.',
        'Choose a specific seat and hold it for 10 minutes while paying.',
        'Pay and receive a ticket tied to the passenger’s name.',
        'Release the seat automatically if payment does not finish in time.',
        'Queue users in a waiting room when demand exceeds capacity.',
      ]],
      [[
        'Tìm chuyến tàu và xem số ghế còn lại theo từng toa.',
        'Chọn một ghế cụ thể và giữ ghế trong 10 phút để thanh toán.',
        'Thanh toán và nhận vé gắn với tên hành khách.',
        'Tự động nhả ghế nếu thanh toán không xong kịp.',
        'Xếp người dùng vào phòng chờ khi nhu cầu vượt quá năng lực.',
      ]],
    ),
    non_functional: prose(
      [[
        'Never sell a seat twice; a held seat is either sold to its holder or released.',
        'Stay available at 100 times normal traffic during a sale opening.',
        'Seat availability shown to browsers may lag by a few seconds; holding a seat must be exact.',
        'First come, first served, with protection against bots.',
      ]],
      [[
        'Không bao giờ bán một ghế hai lần; ghế đang giữ hoặc được bán cho đúng người giữ, hoặc được nhả ra.',
        'Vẫn sẵn sàng khi lưu lượng gấp 100 lần bình thường lúc mở bán.',
        'Tình trạng ghế hiển thị khi xem được phép chậm vài giây; việc giữ ghế thì phải chính xác.',
        'Ai đến trước được phục vụ trước, có biện pháp chống bot.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Users at the opening', 'Người dùng lúc mở bán'], ['1 million', '1 triệu'], ['Arriving within the first ten minutes.', 'Đổ tới trong mười phút đầu.']),
      figure(['Availability page loads', 'Lượt tải trang tình trạng ghế'], ['~33,000 / s', '~33.000 / giây'], ['Each user refreshes about 20 times in 600 seconds.', 'Mỗi người tải lại khoảng 20 lần trong 600 giây.']),
      figure(['Hold attempts', 'Lượt thử giữ ghế'], ['~5,000 / s', '~5.000 / giây'], ['Many attempts fail because the seat was just taken.', 'Nhiều lượt thất bại vì ghế vừa bị người khác giữ.']),
      figure(['Seats for sale', 'Số ghế mở bán'], ['200,000', '200.000'], ['Most people who arrive will not get a seat.', 'Phần lớn người tới sẽ không có ghế.']),
    ],
    notes: prose(
      [
        'Reads outnumber holds almost seven to one, and the seat inventory itself is tiny: 200,000 rows. The challenge is not data volume but contention: thousands of requests a second fighting over the same few rows, while far more requests merely look. The answer is to keep lookers away from the inventory and let only a controlled flow of buyers touch it.',
      ],
      [
        'Lượt xem nhiều gần gấp bảy lần lượt giữ ghế, còn bản thân kho ghế rất nhỏ: 200.000 dòng. Thách thức không nằm ở khối lượng dữ liệu mà ở sự tranh chấp: hàng nghìn yêu cầu mỗi giây giành nhau cùng vài dòng, trong khi số yêu cầu chỉ để xem còn nhiều hơn hẳn. Lời giải là giữ người xem tránh xa kho ghế và chỉ cho một dòng người mua có kiểm soát chạm vào nó.',
      ],
    ),
  },

  api: [
    { signature: 'GET /v1/trains?from=HAN&to=SGN&date=2026-02-10', purpose: text(['Lists trains with seats remaining per class; served from cache.', 'Liệt kê chuyến tàu kèm số ghế còn theo hạng; được phục vụ từ cache.']) },
    { signature: 'GET /v1/trains/{id}/seats', purpose: text(['The seat map, refreshed every few seconds.', 'Sơ đồ ghế, làm mới vài giây một lần.']) },
    { signature: 'POST /v1/holds { train_id, seat_id, passenger } → 201 { hold_id, expires_at } | 409', purpose: text(['Holds a seat for 10 minutes, or 409 if someone else holds it.', 'Giữ một ghế trong 10 phút, hoặc trả 409 nếu người khác đang giữ.']) },
    { signature: 'POST /v1/holds/{id}/payment { idempotency_key } → { ticket_id }', purpose: text(['Pays for a valid hold and issues the ticket.', 'Thanh toán cho một chỗ giữ còn hiệu lực và xuất vé.']) },
  ],

  data_model: [
    {
      name: 'Seat',
      fields: ['train_id', 'seat_id', 'status (free, held, sold)', 'hold_id NULL', 'held_until TIMESTAMP NULL', 'version INT'],
      note: text(['Partitioned by train, so the rush on one train does not block others.', 'Phân vùng theo chuyến tàu, để cơn sốt ở một chuyến không chặn các chuyến khác.']),
    },
    {
      name: 'Hold',
      fields: ['hold_id', 'user_id', 'train_id, seat_id', 'passenger_name, id_number', 'expires_at'],
    },
    {
      name: 'Ticket',
      fields: ['ticket_id', 'hold_id', 'payment_id', 'issued_at'],
    },
  ],

  architecture: prose(
    [
      'Buyers first pass through a waiting room at the edge, which admits them to the booking service at a rate the database can sustain and shows everyone else their place in the queue. Seat maps come from a cache refreshed every two seconds, so browsing never touches the seat database.',
      'A hold is one conditional update on the seats table: set the seat to held for this customer only if it is free or its previous hold has expired. Payment goes through an idempotent payment call, and the seat becomes sold only if the hold is still valid. A background worker releases expired holds so the seat map stays accurate.',
    ],
    [
      'Người mua trước hết đi qua một phòng chờ ở rìa hệ thống, nơi cho họ vào dịch vụ đặt vé với tốc độ mà cơ sở dữ liệu chịu được và cho những người còn lại thấy thứ tự của mình trong hàng. Sơ đồ ghế lấy từ một cache làm mới hai giây một lần, nên việc xem không bao giờ chạm tới cơ sở dữ liệu ghế.',
      'Giữ ghế là một lệnh cập nhật có điều kiện trên bảng ghế: chỉ đặt ghế thành đang giữ cho khách này nếu ghế còn trống hoặc lần giữ trước đã hết hạn. Thanh toán đi qua một lời gọi thanh toán idempotent, và ghế chỉ thành đã bán nếu chỗ giữ vẫn còn hiệu lực. Một tiến trình nền nhả các chỗ giữ đã hết hạn để sơ đồ ghế luôn chính xác.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'buyers', label: 'Buyers', kind: 'client', x: 0, y: 1 },
      { id: 'waiting', label: 'Waiting room', kind: 'gateway', x: 1.3, y: 1, detail: ['admits 5,000 / s'] },
      { id: 'booking', label: 'Booking service', kind: 'service', x: 2.6, y: 1 },
      { id: 'seatCache', label: 'Seat map cache', kind: 'cache', x: 2.6, y: 0, detail: ['refreshed every 2 s'] },
      { id: 'payments', label: 'Payment provider', kind: 'external', x: 3.9, y: 0 },
      { id: 'seats', label: 'Seats DB', kind: 'database', x: 3.9, y: 1, detail: ['conditional updates'] },
      { id: 'expiry', label: 'Hold expiry worker', kind: 'service', x: 3.9, y: 2.2 },
    ],
    edges: [
      { from: 'buyers', to: 'waiting', kind: 'request' },
      { from: 'waiting', to: 'booking', kind: 'request', label: 'admitted' },
      { from: 'booking', to: 'seatCache', kind: 'data', label: 'seat map' },
      { from: 'booking', to: 'seats', kind: 'data', label: 'hold if free' },
      { from: 'booking', to: 'payments', kind: 'request', label: 'idempotent' },
      { from: 'expiry', to: 'seats', kind: 'data', label: 'release' },
    ],
  },

  deep_dives: [
    {
      title: text(['Never selling a seat twice', 'Không bao giờ bán một ghế hai lần']),
      body: prose(
        [
          'The classic bug is check-then-act: read that seat 12 is free, then write that it is held. Two requests can both read “free” before either writes, and both believe they won. The fix is to make the check and the write one atomic step: UPDATE seats SET status = held, hold_id = … WHERE seat_id = 12 AND (status = free OR held_until < now). The database guarantees only one such update succeeds; the loser sees zero rows changed and reports that the seat is taken.',
          'Holds expire. If a customer walks away, the seat becomes available again when the deadline passes, both because the condition above accepts expired holds and because a worker tidies them up. Payment is accepted only while the hold is valid, which the code sample shows: Bình’s late payment is refused, and he is not charged.',
        ],
        [
          'Lỗi kinh điển là kiểm tra rồi mới làm: đọc thấy ghế 12 còn trống, rồi ghi là đã giữ. Hai yêu cầu có thể cùng đọc thấy “trống” trước khi bên nào kịp ghi, và cả hai đều tin mình thắng. Cách sửa là gộp việc kiểm tra và việc ghi thành một bước nguyên tử: UPDATE seats SET status = held, hold_id = … WHERE seat_id = 12 AND (status = free OR held_until < now). Cơ sở dữ liệu bảo đảm chỉ một lệnh như vậy thành công; bên thua thấy không dòng nào thay đổi và báo rằng ghế đã có người giữ.',
          'Chỗ giữ có hạn. Nếu khách bỏ đi, ghế trở lại trạng thái trống khi hết hạn chót, vừa vì điều kiện ở trên chấp nhận chỗ giữ đã hết hạn, vừa vì có một tiến trình dọn dẹp chúng. Thanh toán chỉ được nhận khi chỗ giữ còn hiệu lực, như đoạn mã mẫu cho thấy: Bình trả tiền muộn nên bị từ chối, và không bị trừ tiền.',
        ],
      ),
    },
    {
      title: text(['Surviving the opening rush', 'Sống sót qua cơn sốt mở bán']),
      body: prose(
        [
          'No reasonable amount of hardware absorbs a million people pressing refresh at once, so the design shapes the traffic instead. A waiting room at the CDN edge gives each arriving user a place in line and admits them at a fixed rate; people see an honest estimate of their wait instead of error pages. Seat maps are cached for a couple of seconds, so a million refreshes become a handful of database reads.',
          'Behind the waiting room, inventory is partitioned by train, so the rush for the most popular trains does not slow down the others, and capacity is added ahead of announced sale times instead of reacting after the spike has begun.',
        ],
        [
          'Không lượng phần cứng hợp lý nào hứng nổi một triệu người cùng bấm tải lại, nên thiết kế nắn lại dòng lưu lượng. Một phòng chờ ở điểm biên CDN cho mỗi người tới một số thứ tự và cho vào với tốc độ cố định; mọi người thấy ước tính thời gian chờ trung thực thay vì trang báo lỗi. Sơ đồ ghế được cache vài giây, nên một triệu lượt tải lại chỉ còn vài lần đọc cơ sở dữ liệu.',
          'Phía sau phòng chờ, kho ghế được phân vùng theo chuyến tàu, để cơn sốt ở những chuyến được săn nhiều nhất không làm chậm các chuyến khác, và năng lực được bổ sung trước giờ mở bán đã công bố thay vì chạy theo khi đợt tăng tải đã bắt đầu.',
        ],
      ),
    },
    {
      title: text(['Fairness and bots', 'Công bằng và bot']),
      body: prose(
        [
          'When tickets are scarce, scripts that hold seats faster than people can type, and resell them, are a real threat. Tying each ticket to a passenger’s name and identity number, limiting how many seats one account may hold at once, and checking that a hold comes from a verified account all reduce the incentive. The waiting room helps too: a queue position is the same whether you click once or a hundred times.',
        ],
        [
          'Khi vé khan hiếm, những đoạn script giữ ghế nhanh hơn tốc độ gõ phím của con người rồi bán lại là một mối đe dọa có thật. Gắn mỗi vé với tên và số giấy tờ tùy thân của hành khách, giới hạn số ghế một tài khoản được giữ cùng lúc, và kiểm tra chỗ giữ đến từ một tài khoản đã xác minh đều làm giảm động cơ đó. Phòng chờ cũng giúp ích: vị trí trong hàng vẫn như nhau dù bạn bấm một lần hay một trăm lần.',
        ],
      ),
    },
    {
      title: text(['Payment and confirmation', 'Thanh toán và xác nhận']),
      body: prose(
        [
          'Payment talks to an outside provider and can time out without telling you whether money moved. Each payment request carries an idempotency key derived from the hold, so a retry never charges twice. The order of steps matters: confirm the seat is still held, take payment, then mark the seat sold in a single conditional update; if that final update fails because the hold expired at the last second, the payment is refunded automatically.',
        ],
        [
          'Thanh toán làm việc với một nhà cung cấp bên ngoài và có thể hết thời gian chờ mà không cho biết tiền đã chuyển hay chưa. Mỗi yêu cầu thanh toán mang một khóa idempotency sinh từ chỗ giữ, nên thử lại không bao giờ trừ tiền hai lần. Thứ tự các bước rất quan trọng: xác nhận ghế vẫn đang được giữ, thu tiền, rồi đánh dấu ghế đã bán trong một lệnh cập nhật có điều kiện duy nhất; nếu lệnh cuối thất bại vì chỗ giữ vừa hết hạn đúng giây cuối, khoản tiền được hoàn tự động.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Every year before Tết, millions of people want to go home at the same time, and train tickets for the busiest days sell out almost at once; in years past, queues at the stations stretched through the night. Picture the ticket hall: the clerk holds a seat for the customer at the window while they count out the money, and if they walk away, the seat goes back on sale. That is a hold with an expiry.',
      'Two clerks must never sell the same seat, so the seat book is marked at the moment of sale, not when the customer first asks: the conditional update. And when the crowd outside is too large, the station lets people into the hall in batches and hands out numbered tickets: the waiting room.',
    ],
    [
      'Năm nào trước Tết cũng có hàng triệu người muốn về quê cùng một lúc, và vé tàu những ngày cao điểm gần như hết ngay; những năm trước, hàng người ở ga xếp qua cả đêm. Hãy hình dung phòng bán vé: nhân viên giữ ghế cho người khách đứng ở cửa trong lúc họ đếm tiền, và nếu họ bỏ đi, ghế được bán lại. Đó là giữ chỗ có thời hạn.',
      'Hai nhân viên không bao giờ được bán cùng một ghế, nên sổ ghế được đánh dấu ngay lúc bán, chứ không phải lúc khách vừa hỏi: đó là lệnh cập nhật có điều kiện. Và khi đám đông bên ngoài quá lớn, nhà ga cho người vào phòng vé theo từng đợt và phát phiếu số thứ tự: đó là phòng chờ.',
    ],
  ),

  tradeoffs: [
    table(
      ['Ways to claim a seat', 'Các cách giành ghế'],
      [['Approach', 'Cách làm'], ['How it works', 'Hoạt động thế nào'], ['Under heavy contention', 'Khi tranh chấp nặng']],
      [
        [['Pessimistic lock', 'Khóa bi quan'], ['Lock the row, check, update, unlock', 'Khóa dòng, kiểm tra, cập nhật, mở khóa'], ['Requests queue on the lock; slow', 'Các yêu cầu xếp hàng chờ khóa; chậm']],
        [['Optimistic version check', 'Kiểm tra phiên bản lạc quan'], ['Update only if the version is unchanged', 'Chỉ cập nhật nếu phiên bản chưa đổi'], ['Most attempts fail and retry', 'Phần lớn lượt thử thất bại và phải thử lại']],
        [['Conditional update with holds', 'Cập nhật có điều kiện kèm giữ chỗ'], ['One atomic “hold if free”', 'Một lệnh nguyên tử “giữ nếu còn trống”'], ['Losers fail fast and pick another seat', 'Bên thua thất bại nhanh và chọn ghế khác']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Reading availability and then writing the hold in two steps, which sells the same seat twice under load.',
      'Holds with no expiry, so abandoned checkouts lock seats until the train leaves.',
      'Serving every seat-map refresh from the primary database.',
      'Charging the customer before confirming the seat, then having no automatic refund when the confirmation fails.',
      'Letting the opening rush reach the booking service unfiltered, so it fails for everyone instead of queuing them.',
    ]],
    [[
      'Đọc tình trạng ghế rồi mới ghi chỗ giữ thành hai bước, bán trùng ghế khi tải cao.',
      'Chỗ giữ không có hạn, khiến những lần thanh toán bỏ dở khóa ghế tới tận khi tàu chạy.',
      'Phục vụ mọi lần tải lại sơ đồ ghế từ cơ sở dữ liệu chính.',
      'Thu tiền khách trước khi xác nhận ghế, rồi không có cơ chế hoàn tiền tự động khi bước xác nhận thất bại.',
      'Để cơn sốt mở bán đổ thẳng vào dịch vụ đặt vé không qua sàng lọc, khiến nó sập với tất cả mọi người thay vì xếp hàng cho họ.',
    ]],
  ),

  related: ['distributed-transactions', 'idempotency', 'rate-limiting', 'caching', 'payment-system'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
