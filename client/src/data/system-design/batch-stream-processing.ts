import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Most data is produced as a stream of events, such as clicks, payments or sensor readings, but it can be processed in two ways. Batch processing waits until a large, bounded chunk has piled up, say yesterday’s logs, and runs a job over all of it. Stream processing handles each event, or a small window of events, within seconds of its arrival and keeps running forever.',
      'Batch is simpler, cheaper per record and easy to rerun when the code changes. Streaming gives fresh answers but has to cope with events that arrive late or out of order, and with state that must survive crashes. Many systems run both over the same events.',
    ],
    [
      'Phần lớn dữ liệu được sinh ra như một luồng sự kiện, chẳng hạn lượt nhấp, khoản thanh toán hay số đo cảm biến, nhưng có hai cách xử lý. Xử lý theo lô (batch) chờ cho tới khi dồn đủ một khối lớn có giới hạn, như log của ngày hôm qua, rồi chạy một tác vụ trên toàn bộ khối đó. Xử lý theo luồng (stream) xử lý từng sự kiện, hoặc một cửa sổ nhỏ các sự kiện, trong vòng vài giây sau khi chúng đến và chạy mãi không dừng.',
      'Xử lý theo lô đơn giản hơn, rẻ hơn trên mỗi bản ghi và dễ chạy lại khi mã thay đổi. Xử lý theo luồng cho câu trả lời tươi mới nhưng phải đối phó với sự kiện đến muộn hoặc sai thứ tự, và với trạng thái phải sống sót qua sự cố. Nhiều hệ thống chạy cả hai trên cùng các sự kiện.',
    ],
  ),

  how_it_works: prose(
    [
      'A batch job reads immutable input files from object storage, splits them into partitions, processes the partitions in parallel, and writes new output files. MapReduce made the shape famous: map each record to key-value pairs, shuffle so that equal keys meet on one machine, and reduce each group. Spark keeps intermediate data in memory and is much faster. Because the input never changes, a failed task is simply rerun, and a fixed bug is fixed for history by rerunning the job.',
      'A stream processor, such as Flink or Kafka Streams, reads from a log like Kafka and keeps per-key state in local storage that is checkpointed regularly. Its key concepts:',
      [
        'Event time versus processing time: when the event happened, as stamped by the device, versus when the processor saw it. Results grouped by event time are correct even when events arrive late.',
        'Windows: tumbling windows split time into fixed, non-overlapping buckets such as one minute; sliding windows overlap; session windows close after a gap of inactivity.',
        'Watermarks: a running estimate that “events older than T have all arrived”. When the watermark passes the end of a window, the window can be emitted. Events that come later still can update the result, go to a side output, or be dropped.',
        'Checkpoints: periodic consistent snapshots of all state and input offsets. After a crash, the job restarts from the last checkpoint, which together with transactional or idempotent sinks gives effectively-once results.',
      ],
    ],
    [
      'Một tác vụ theo lô đọc các tệp đầu vào bất biến từ kho đối tượng, chia chúng thành các phân vùng, xử lý song song các phân vùng, rồi ghi ra các tệp kết quả mới. MapReduce làm hình mẫu này nổi tiếng: ánh xạ (map) mỗi bản ghi thành các cặp khóa và giá trị, xáo trộn (shuffle) để các khóa giống nhau gặp nhau trên cùng một máy, rồi rút gọn (reduce) từng nhóm. Spark giữ dữ liệu trung gian trong bộ nhớ nên nhanh hơn nhiều. Vì đầu vào không bao giờ đổi, một tác vụ con hỏng chỉ việc chạy lại, và sửa một lỗi thì chạy lại tác vụ là lịch sử cũng được sửa theo.',
      'Một bộ xử lý luồng, như Flink hay Kafka Streams, đọc từ một log như Kafka và giữ trạng thái theo từng khóa trong bộ nhớ cục bộ, được chụp lại (checkpoint) định kỳ. Các khái niệm chính:',
      [
        'Thời gian sự kiện và thời gian xử lý: lúc sự kiện xảy ra, do thiết bị đóng dấu, so với lúc bộ xử lý nhìn thấy nó. Kết quả gom theo thời gian sự kiện vẫn đúng ngay cả khi sự kiện đến muộn.',
        'Cửa sổ: cửa sổ lật (tumbling) chia thời gian thành các ô cố định không chồng nhau, như từng phút; cửa sổ trượt (sliding) chồng lên nhau; cửa sổ phiên (session) đóng lại sau một khoảng không có hoạt động.',
        'Watermark: một ước lượng liên tục rằng “mọi sự kiện cũ hơn T đã tới đủ”. Khi watermark vượt qua điểm cuối của một cửa sổ, cửa sổ đó có thể được xuất kết quả. Sự kiện đến muộn hơn nữa vẫn có thể cập nhật kết quả, được chuyển sang một đầu ra phụ, hoặc bị bỏ.',
        'Checkpoint: những ảnh chụp nhất quán định kỳ của toàn bộ trạng thái và vị trí đọc đầu vào. Sau sự cố, tác vụ khởi động lại từ checkpoint gần nhất, cùng với đích ghi có giao dịch hoặc lũy đẳng, cho kết quả về thực chất đúng một lần.',
      ],
    ],
  ),

  metaphor_explained: prose(
    [
      'A rice farmer works in two rhythms. Harvest comes by the season: the whole field is cut, threshed and counted at once, the work is heavy but orderly, and if the count looks wrong it can be redone from the stored grain. That is batch processing over a bounded input.',
      'Water in the irrigation canal is a different rhythm: it never stops, and the farmer opens and closes the sluice gates continuously as it flows past, field by field. Some water arrives late from upstream after a rain, so the farmer waits a little before deciding a field has had its share, which is the watermark. Streaming is the canal, always flowing, always slightly uncertain.',
    ],
    [
      'Người nông dân trồng lúa làm việc theo hai nhịp. Gặt thì theo vụ: cả cánh đồng được cắt, tuốt và đong cùng lúc, việc nặng nhưng có trật tự, và nếu đong thấy sai thì có thể đong lại từ thóc đã cất. Đó là xử lý theo lô trên một đầu vào có giới hạn.',
      'Nước trong mương là một nhịp khác: nó không bao giờ dừng, và người nông dân liên tục đóng mở cửa cống khi nước chảy qua, hết ruộng này tới ruộng khác. Sau cơn mưa, có phần nước từ thượng nguồn về muộn, nên người nông dân chờ thêm một chút rồi mới quyết định ruộng nào đã đủ nước, đó là watermark. Xử lý theo luồng là con mương, luôn chảy, và luôn có chút không chắc chắn.',
    ],
  ),

  architecture: prose(
    [
      'Events land in Kafka. A Flink job reads them, counts per minute by event time, and writes results to a serving store within seconds. Kafka also archives every event to object storage, where a nightly Spark job recomputes the same figures over the full day, catches the very late events, and overwrites the day’s results with the authoritative numbers.',
    ],
    [
      'Sự kiện đổ vào Kafka. Một tác vụ Flink đọc chúng, đếm theo từng phút dựa trên thời gian sự kiện, và ghi kết quả vào kho phục vụ trong vòng vài giây. Kafka cũng lưu trữ mọi sự kiện sang kho đối tượng, nơi một tác vụ Spark chạy mỗi đêm tính lại đúng những con số đó trên trọn một ngày, bắt được cả những sự kiện đến rất muộn, rồi ghi đè kết quả của ngày bằng những con số chính thức.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'apps', label: 'Apps', kind: 'client', x: 0, y: 1 },
      { id: 'kafka', label: 'Kafka', kind: 'queue', x: 1, y: 1, detail: ['event log'] },
      { id: 'flink', label: 'Flink job', kind: 'service', x: 2.2, y: 0, detail: ['1-min windows', 'watermark 30 s'] },
      { id: 'lake', label: 'Object storage', kind: 'storage', x: 2.2, y: 2, detail: ['raw events by hour'] },
      { id: 'spark', label: 'Nightly Spark job', kind: 'service', x: 3.4, y: 2, detail: ['full-day recount'] },
      { id: 'serve', label: 'Serving store', kind: 'database', x: 3.4, y: 0.8 },
    ],
    edges: [
      { from: 'apps', to: 'kafka', kind: 'async', label: 'events' },
      { from: 'kafka', to: 'flink', kind: 'async' },
      { from: 'kafka', to: 'lake', kind: 'data', label: 'archive' },
      { from: 'flink', to: 'serve', kind: 'data', label: 'fresh results' },
      { from: 'lake', to: 'spark', kind: 'data' },
      { from: 'spark', to: 'serve', kind: 'data', label: 'corrected' },
    ],
  },

  when_to_use: prose(
    [
      'Choose batch when answers can wait hours: billing, reports, training data, backfills and any computation over all of history. Choose streaming when the value of an answer decays in seconds or minutes: fraud checks, live dashboards, alerts, recommendations based on what a user just did.',
      'Running both, often called the lambda architecture, gives fast approximate answers and slower exact ones, at the cost of maintaining two code paths. The kappa alternative uses only a stream processor and reprocesses history by replaying the log.',
    ],
    [
      'Chọn xử lý theo lô khi câu trả lời có thể chờ vài giờ: tính tiền, báo cáo, dữ liệu huấn luyện, tính bù dữ liệu cũ, và mọi phép tính trên toàn bộ lịch sử. Chọn xử lý theo luồng khi giá trị của câu trả lời giảm dần sau vài giây hay vài phút: kiểm tra gian lận, bảng điều khiển trực tiếp, cảnh báo, gợi ý dựa trên việc người dùng vừa làm.',
      'Chạy cả hai, thường gọi là kiến trúc lambda, cho câu trả lời nhanh mà gần đúng cùng câu trả lời chậm mà chính xác, đổi lại phải duy trì hai luồng mã. Phương án kappa chỉ dùng một bộ xử lý luồng và xử lý lại lịch sử bằng cách đọc lại log từ đầu.',
    ],
  ),

  figures: [
    figure(['Typical batch latency', 'Độ trễ thường gặp của xử lý theo lô'], ['Hours', 'Vài giờ'], ['Wait for the input to close, then run the job.', 'Chờ đầu vào khép lại rồi mới chạy tác vụ.']),
    figure(['Typical stream latency', 'Độ trễ thường gặp của xử lý theo luồng'], ['Seconds', 'Vài giây'], ['Window length plus the watermark delay.', 'Độ dài cửa sổ cộng độ trễ watermark.']),
  ],

  tradeoffs: [
    table(
      ['Batch and stream processing', 'Xử lý theo lô và theo luồng'],
      [['Aspect', 'Khía cạnh'], ['Batch', 'Theo lô'], ['Stream', 'Theo luồng']],
      [
        [['Input', 'Đầu vào'], ['Bounded files', 'Các tệp có giới hạn'], ['Unbounded log', 'Log không có điểm dừng']],
        [['Freshness', 'Độ tươi'], ['Hours', 'Vài giờ'], ['Seconds', 'Vài giây']],
        [['Late events', 'Sự kiện đến muộn'], ['Simply included in the next run', 'Chỉ việc được tính trong lần chạy sau'], ['Need watermarks and a policy', 'Cần watermark và một chính sách xử lý']],
        [['Recovery', 'Khôi phục'], ['Rerun the failed task', 'Chạy lại tác vụ con bị hỏng'], ['Restore a checkpoint and replay', 'Khôi phục checkpoint rồi đọc lại']],
        [['Cost per record', 'Chi phí mỗi bản ghi'], ['Low', 'Thấp'], ['Higher, always running', 'Cao hơn, luôn chạy']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Windowing by processing time: a consumer that falls behind and catches up crams an hour of events into one minute’s window.',
        'A watermark that is too tight drops many late events; one that is too loose delays every result.',
        'Sinks that are not idempotent: replaying after a crash then double-counts everything since the last checkpoint.',
        'Letting the batch and streaming code drift apart, so the nightly numbers never match the live dashboard and nobody knows which is right.',
      ],
    ],
    [
      [
        'Chia cửa sổ theo thời gian xử lý: một bên đọc bị tụt lại rồi đuổi kịp sẽ nhồi sự kiện của cả giờ vào cửa sổ của một phút.',
        'Watermark quá chặt làm rơi nhiều sự kiện đến muộn; quá lỏng thì kết quả nào cũng bị trễ.',
        'Đích ghi không lũy đẳng: đọc lại sau sự cố sẽ đếm đôi mọi thứ kể từ checkpoint gần nhất.',
        'Để mã theo lô và mã theo luồng lệch nhau dần, khiến con số mỗi đêm không bao giờ khớp với bảng điều khiển trực tiếp và chẳng ai biết bên nào đúng.',
      ],
    ],
  ),

  related: ['event-streaming', 'message-queues', 'ad-click-aggregation', 'cardinality-sketches', 'object-storage', 'idempotency'],
  cross: [{ track: 'software-architecture', slug: 'pipes-and-filters' }],
}

export default article
