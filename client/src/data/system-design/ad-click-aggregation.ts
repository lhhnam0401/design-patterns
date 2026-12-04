import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'An ad network charges advertisers per click, so every click is money. The aggregation system turns a firehose of raw click events into counts per ad per minute, fast enough for advertisers to watch their campaigns live and for the platform to stop serving an ad whose budget has run out, and exact enough to send invoices that will be audited.',
      'Those two needs pull in different directions: speed favours a streaming pipeline, correctness favours reprocessing complete data. The design below runs both over the same immutable log, for a network handling 10 billion clicks a day across two million active ads.',
    ],
    [
      'Mạng quảng cáo tính tiền nhà quảng cáo theo lượt nhấp, nên mỗi lượt nhấp đều là tiền. Hệ thống tổng hợp biến một dòng thác sự kiện nhấp thô thành số đếm cho từng quảng cáo theo từng phút, đủ nhanh để nhà quảng cáo theo dõi chiến dịch trực tiếp và để nền tảng ngừng phát một quảng cáo đã hết ngân sách, đồng thời đủ chính xác để gửi hóa đơn sẽ bị kiểm toán.',
      'Hai nhu cầu đó kéo về hai phía khác nhau: tốc độ nghiêng về một đường ống xử lý luồng, tính đúng đắn nghiêng về xử lý lại dữ liệu đầy đủ. Thiết kế dưới đây chạy cả hai trên cùng một log bất biến, cho một mạng xử lý 10 tỷ lượt nhấp mỗi ngày trên hai triệu quảng cáo đang chạy.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Record every click with ad ID, time, user and placement.',
        'Count clicks per ad per minute, with roll-ups per campaign, hour and day.',
        'Answer “top 100 ads by clicks in the last hour”.',
        'Feed budget control, so spending stops close to the limit.',
        'Filter duplicate and fraudulent clicks before they are billed.',
      ]],
      [[
        'Ghi nhận mọi lượt nhấp với mã quảng cáo, thời gian, người dùng và vị trí hiển thị.',
        'Đếm lượt nhấp cho từng quảng cáo theo từng phút, kèm tổng hợp theo chiến dịch, theo giờ và theo ngày.',
        'Trả lời “100 quảng cáo được nhấp nhiều nhất trong giờ qua”.',
        'Cung cấp số liệu cho kiểm soát ngân sách, để chi tiêu dừng gần đúng hạn mức.',
        'Lọc lượt nhấp trùng lặp và gian lận trước khi tính tiền.',
      ]],
    ),
    non_functional: prose(
      [[
        'Live counts visible within a minute of the click.',
        'Billing counts exact: no click lost, none counted twice.',
        'Tolerate late events, such as clicks from phones that were offline.',
        'Raw events kept long enough to recompute any day and to answer disputes.',
      ]],
      [[
        'Số đếm trực tiếp hiện ra trong vòng một phút sau lượt nhấp.',
        'Số đếm để tính tiền phải chính xác: không mất lượt nào, không đếm lượt nào hai lần.',
        'Chịu được sự kiện đến muộn, như lượt nhấp từ điện thoại đang ngoại tuyến.',
        'Sự kiện thô được giữ đủ lâu để tính lại bất kỳ ngày nào và trả lời khiếu nại.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Average click rate', 'Tốc độ nhấp trung bình'], ['~115,000 / s', '~115.000 / giây'], ['10 billion ÷ 86,400 s.', '10 tỷ ÷ 86.400 giây.']),
      figure(['Peak click rate', 'Tốc độ nhấp cao điểm'], ['~500,000 / s', '~500.000 / giây'], ['Evening peaks and big sports events, about 4× average.', 'Cao điểm buổi tối và các sự kiện thể thao lớn, khoảng 4 lần trung bình.']),
      figure(['Raw events per day', 'Sự kiện thô mỗi ngày'], ['~2 TB', '~2 TB'], ['10 billion × about 200 bytes.', '10 tỷ × khoảng 200 byte.']),
      figure(['Aggregated rows per day', 'Số dòng tổng hợp mỗi ngày'], ['up to ~2.9 billion', 'tới ~2,9 tỷ'], ['2 million ads × 1,440 minutes, far fewer in practice since most ads are idle most minutes.', '2 triệu quảng cáo × 1.440 phút, thực tế ít hơn nhiều vì phần lớn quảng cáo không có lượt nhấp trong phần lớn số phút.']),
    ],
    notes: prose(
      [
        'Raw events are too many to query directly for dashboards, but the aggregated minute counts are small. The pipeline’s job is to collapse 500,000 events a second into a few thousand counter updates, without losing or doubling any of them, and to keep the raw log for reprocessing.',
      ],
      [
        'Sự kiện thô quá nhiều để truy vấn trực tiếp cho bảng điều khiển, nhưng số đếm theo phút đã tổng hợp thì nhỏ. Việc của đường ống là gom 500.000 sự kiện mỗi giây thành vài nghìn lần cập nhật bộ đếm, không làm mất hay nhân đôi sự kiện nào, và giữ log thô để xử lý lại.',
      ],
    ),
  },

  api: [
    { signature: 'GET /c/{click_token} → 302 Location: landing_url', purpose: text(['The click endpoint: logs the event and redirects at once; the token carries a signed ad and impression ID.', 'Điểm nhận lượt nhấp: ghi sự kiện rồi chuyển hướng ngay; mã token mang mã quảng cáo và mã lượt hiển thị đã được ký.']) },
    { signature: 'GET /v1/ads/{id}/clicks?from&to&granularity=minute|hour|day', purpose: text(['Counts for dashboards and invoices.', 'Số đếm cho bảng điều khiển và hóa đơn.']) },
    { signature: 'GET /v1/ads/top?window=1h&n=100', purpose: text(['The most-clicked ads in a recent window.', 'Những quảng cáo được nhấp nhiều nhất trong một khoảng gần đây.']) },
  ],

  data_model: [
    {
      name: 'ClickEvent',
      fields: ['click_id (from the impression)', 'ad_id', 'event_time', 'user_hash', 'ip', 'placement'],
      note: text(['Appended to Kafka partitioned by ad_id and archived to object storage by hour.', 'Ghi nối vào Kafka, phân vùng theo ad_id, và lưu trữ sang kho đối tượng theo từng giờ.']),
    },
    {
      name: 'AdMinuteCount',
      fields: ['ad_id', 'minute', 'clicks', 'source (stream | batch)', 'PRIMARY KEY (ad_id, minute)'],
      note: text(['Written by upsert, so a replayed window overwrites rather than adds.', 'Được ghi bằng upsert, nên một cửa sổ được xử lý lại sẽ ghi đè chứ không cộng thêm.']),
    },
  ],

  architecture: prose(
    [
      'Click servers log each click to Kafka and redirect the user. A Flink job deduplicates by click ID, filters obvious fraud, counts per ad per one-minute window by event time, and upserts the counts into an OLAP store; it also feeds a top-K view and the budget service. Kafka archives raw events to object storage, where an hourly and a nightly Spark job recount from complete data, apply slower fraud models, and overwrite the stream’s numbers. Invoices are produced only from the batch results.',
    ],
    [
      'Máy chủ nhận lượt nhấp ghi mỗi lượt vào Kafka rồi chuyển hướng người dùng. Một tác vụ Flink khử trùng lặp theo mã lượt nhấp, lọc gian lận lộ liễu, đếm theo từng quảng cáo trong cửa sổ một phút dựa trên thời gian sự kiện, rồi upsert số đếm vào một kho OLAP; nó cũng cấp dữ liệu cho khung nhìn top K và dịch vụ ngân sách. Kafka lưu trữ sự kiện thô sang kho đối tượng, nơi các tác vụ Spark chạy mỗi giờ và mỗi đêm đếm lại từ dữ liệu đầy đủ, áp các mô hình phát hiện gian lận chậm hơn, và ghi đè con số của luồng. Hóa đơn chỉ được lập từ kết quả theo lô.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Browsers', kind: 'client', x: 0, y: 1 },
      { id: 'click', label: 'Click servers', kind: 'service', x: 1.2, y: 1, detail: ['log, then 302'] },
      { id: 'kafka', label: 'Kafka', kind: 'queue', x: 2.4, y: 1, detail: ['by ad_id'] },
      { id: 'flink', label: 'Flink aggregator', kind: 'service', x: 3.6, y: 0, detail: ['dedupe, 1-min windows'] },
      { id: 'lake', label: 'Raw click archive', kind: 'storage', x: 3.6, y: 2.2 },
      { id: 'spark', label: 'Batch recount', kind: 'service', x: 4.9, y: 2.2, detail: ['hourly and nightly'] },
      { id: 'olap', label: 'OLAP store', kind: 'database', x: 4.9, y: 1, detail: ['ad × minute'] },
      { id: 'budget', label: 'Budget service', kind: 'service', x: 4.9, y: -0.2 },
    ],
    edges: [
      { from: 'users', to: 'click', kind: 'request', label: 'click' },
      { from: 'click', to: 'kafka', kind: 'async' },
      { from: 'kafka', to: 'flink', kind: 'async' },
      { from: 'kafka', to: 'lake', kind: 'data', label: 'archive' },
      { from: 'flink', to: 'olap', kind: 'data', label: 'upsert' },
      { from: 'flink', to: 'budget', kind: 'async' },
      { from: 'lake', to: 'spark', kind: 'data' },
      { from: 'spark', to: 'olap', kind: 'data', label: 'corrected' },
    ],
  },

  deep_dives: [
    {
      title: text(['Exactly-once counting', 'Đếm đúng một lần']),
      body: prose(
        [
          'Duplicates enter at every stage: a browser retries, a click server resends after a timeout, a stream job restarts from a checkpoint. Each layer has its defence. Every click carries a click ID derived from the impression, and the stream job keeps a deduplication set of recent IDs in its state, so a second copy is dropped. Checkpoints snapshot the Kafka offsets together with the windows’ state, so after a crash the job resumes where its counts left off. Finally, results are written by upsert keyed on ad and minute, so reprocessing a window replaces its count instead of adding to it.',
        ],
        [
          'Bản trùng lọt vào ở mọi tầng: trình duyệt thử lại, máy chủ nhận lượt nhấp gửi lại sau khi hết thời gian chờ, tác vụ luồng khởi động lại từ một checkpoint. Mỗi tầng có cách phòng riêng. Mỗi lượt nhấp mang một mã lượt nhấp suy ra từ lượt hiển thị, và tác vụ luồng giữ trong trạng thái của mình một tập các mã gần đây để khử trùng lặp, nên bản thứ hai bị bỏ. Checkpoint chụp vị trí đọc Kafka cùng với trạng thái của các cửa sổ, nên sau sự cố tác vụ tiếp tục đúng chỗ số đếm đã dừng. Cuối cùng, kết quả được ghi bằng upsert theo khóa quảng cáo và phút, nên xử lý lại một cửa sổ sẽ thay số đếm của nó chứ không cộng thêm.',
        ],
      ),
    },
    {
      title: text(['Late events and watermarks', 'Sự kiện đến muộn và watermark']),
      body: prose(
        [
          'Clicks are counted by when they happened, not when they arrived. The job uses a watermark that trails the latest event time by, say, 30 seconds; when it passes the end of a minute, that minute’s count is published. Clicks arriving later but within an allowed lateness of a few minutes update the published count again. Anything later still, such as a phone that was offline for a day, is left to the batch job, which sees everything.',
          'Choosing the watermark is a trade between freshness and completeness. A tighter delay shows counts sooner but republishes more of them later; a looser one makes dashboards lag. Measuring the real distribution of delays, per platform, gives a delay that covers about 99% of clicks.',
        ],
        [
          'Lượt nhấp được đếm theo lúc nó xảy ra, không phải lúc nó tới. Tác vụ dùng một watermark đi sau thời gian sự kiện mới nhất, chẳng hạn 30 giây; khi watermark vượt qua cuối một phút, số đếm của phút đó được công bố. Lượt nhấp tới muộn hơn nhưng vẫn trong độ trễ cho phép vài phút sẽ cập nhật lại số đã công bố. Muộn hơn nữa, như một chiếc điện thoại ngoại tuyến suốt một ngày, thì để cho tác vụ theo lô, nơi thấy được mọi thứ.',
          'Chọn watermark là cân nhắc giữa độ tươi và độ đầy đủ. Độ trễ chặt hơn cho thấy số đếm sớm hơn nhưng phải công bố lại nhiều hơn về sau; độ trễ lỏng hơn khiến bảng điều khiển chậm theo. Đo phân bố độ trễ thật theo từng nền tảng sẽ cho ra một độ trễ bao được khoảng 99% lượt nhấp.',
        ],
      ),
    },
    {
      title: text(['Hot ads and reconciliation', 'Quảng cáo nóng và đối soát']),
      body: prose(
        [
          'Partitioning by ad ID keeps each ad’s counting on one worker, but a viral ad can overload its partition. The fix is to split hot keys: append a small random suffix, count the pieces in parallel, and add them in a second step.',
          'Reconciliation closes the loop. Every hour the batch counts are compared with the stream counts; small differences are expected from late events and fraud filtering, while large ones raise an alert, because they usually mean a bug or lost data. Invoices use the batch numbers, and the comparison report is kept for auditors.',
        ],
        [
          'Phân vùng theo mã quảng cáo giữ việc đếm của mỗi quảng cáo trên một worker, nhưng một quảng cáo lan truyền mạnh có thể làm quá tải phân vùng của nó. Cách sửa là tách khóa nóng: thêm một hậu tố ngẫu nhiên nhỏ, đếm song song các mảnh, rồi cộng lại ở bước thứ hai.',
          'Đối soát khép kín vòng lặp. Mỗi giờ, số đếm theo lô được so với số đếm theo luồng; chênh lệch nhỏ là bình thường do sự kiện đến muộn và lọc gian lận, còn chênh lệch lớn sẽ phát cảnh báo, vì thường nó có nghĩa là có lỗi hoặc mất dữ liệu. Hóa đơn dùng con số theo lô, và báo cáo so sánh được giữ lại cho kiểm toán viên.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'At a river ferry crossing, the ferry company needs to know how many passengers crossed each hour, both to plan extra boats and to settle accounts with the commune. A ticket seller at the landing tallies each passenger on a board as they board, hour by hour, and anyone can glance at it: that is the stream count.',
      'Every ticket also has a stub kept in a box. At night the accountant counts the stubs carefully, removes the ones torn in two by mistake and counted twice, and adds the passengers who boarded late at the far landing. Where the board and the stubs disagree, the stubs win, and a big gap sends someone to ask what went wrong. That is the batch recount and reconciliation.',
    ],
    [
      'Ở một bến phà qua sông, công ty phà cần biết mỗi giờ có bao nhiêu khách qua sông, vừa để tính thêm chuyến vừa để quyết toán với xã. Người bán vé ở bến đánh dấu từng khách lên bảng khi họ lên phà, theo từng giờ, và ai cũng có thể liếc nhìn: đó là số đếm theo luồng.',
      'Mỗi vé còn có một cuống được giữ trong hộp. Buổi tối, kế toán đếm cuống thật cẩn thận, bỏ những cuống bị xé đôi nhầm và đếm hai lần, rồi cộng thêm những khách lên phà muộn ở bến bên kia. Chỗ nào bảng và cuống vé không khớp thì tin cuống vé, và một chênh lệch lớn sẽ khiến có người đi hỏi xem chuyện gì đã xảy ra. Đó là đếm lại theo lô và đối soát.',
    ],
  ),

  tradeoffs: [
    table(
      ['Counting clicks', 'Cách đếm lượt nhấp'],
      [['Approach', 'Cách làm'], ['Freshness', 'Độ tươi'], ['Accuracy', 'Độ chính xác'], ['Cost', 'Chi phí']],
      [
        [['Increment a database counter per click', 'Tăng bộ đếm trong cơ sở dữ liệu mỗi lượt nhấp'], ['Immediate', 'Tức thì'], ['Retries double-count', 'Thử lại sẽ đếm đôi'], ['Hot rows at high volume', 'Dòng nóng khi lưu lượng cao']],
        [['Stream only', 'Chỉ xử lý theo luồng'], ['Seconds', 'Vài giây'], ['Good, misses very late events', 'Tốt, sót sự kiện rất muộn'], ['One pipeline', 'Một đường ống']],
        [['Batch only', 'Chỉ xử lý theo lô'], ['Hours', 'Vài giờ'], ['Exact', 'Chính xác'], ['Cheap, but no live view', 'Rẻ, nhưng không có số liệu trực tiếp']],
        [['Stream plus batch reconciliation', 'Luồng cộng đối soát theo lô'], ['Seconds, then corrected', 'Vài giây, rồi được sửa lại'], ['Exact for billing', 'Chính xác cho tính tiền'], ['Two pipelines to keep in step', 'Hai đường ống phải giữ đồng bộ']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Writing to the click log after the redirect, or skipping it on errors, so clicks vanish before they are counted.',
      'Windowing by arrival time, so a delayed partition moves clicks into the wrong minute and the wrong invoice.',
      'Billing from the stream and never reconciling, so a silent bug costs money for weeks.',
      'Deduplicating with an unbounded set of every click ID ever seen; expire IDs after the allowed lateness.',
    ]],
    [[
      'Ghi vào log lượt nhấp sau khi đã chuyển hướng, hoặc bỏ qua khi có lỗi, khiến lượt nhấp biến mất trước khi được đếm.',
      'Chia cửa sổ theo thời gian tới nơi, khiến một phân vùng bị trễ đẩy lượt nhấp sang sai phút và sai hóa đơn.',
      'Tính tiền từ số liệu theo luồng mà không bao giờ đối soát, khiến một lỗi âm thầm gây thiệt hại nhiều tuần.',
      'Khử trùng lặp bằng một tập không giới hạn chứa mọi mã lượt nhấp từng thấy; hãy cho mã hết hạn sau độ trễ cho phép.',
    ]],
  ),

  related: ['batch-stream-processing', 'event-streaming', 'idempotency', 'cardinality-sketches', 'payment-system'],
}

export default article
