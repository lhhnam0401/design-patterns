import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A video platform lets creators upload videos and lets millions of viewers watch them on phones, laptops and televisions, over connections that range from fibre to a crowded mobile network. Playback should start within a couple of seconds and continue without stalling, adjusting quality as the network changes.',
      'Two very different workloads meet here. Processing is heavy and slow but happens once per upload: every video is transcoded into many sizes and bitrates. Delivery is light per request but enormous in total, and almost all of it is served by CDNs, which makes bandwidth the largest cost of the whole system.',
    ],
    [
      'Nền tảng video cho người sáng tạo tải video lên và cho hàng triệu người xem trên điện thoại, máy tính và tivi, qua những đường truyền từ cáp quang tới mạng di động đông nghẹt. Video phải bắt đầu phát trong vài giây và chạy liền mạch, tự đổi chất lượng khi mạng thay đổi.',
      'Hai kiểu tải rất khác nhau gặp nhau ở đây. Việc xử lý nặng và chậm nhưng mỗi video chỉ làm một lần: video nào cũng được chuyển mã thành nhiều kích thước và mức bitrate. Việc phân phối nhẹ trên mỗi yêu cầu nhưng khổng lồ về tổng thể, và gần như toàn bộ do CDN gánh, khiến băng thông trở thành khoản chi lớn nhất của cả hệ thống.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Upload videos of up to several gigabytes, resumable after a dropped connection.',
        'Process each upload into several resolutions and bitrates.',
        'Stream with quality that adapts to the viewer’s bandwidth.',
        'Resume playback where the viewer stopped, on any device.',
        'Count views.',
      ]],
      [[
        'Tải lên video tới vài gigabyte, tiếp tục được sau khi rớt mạng.',
        'Xử lý mỗi video tải lên thành nhiều độ phân giải và mức bitrate.',
        'Phát với chất lượng tự thích ứng theo băng thông của người xem.',
        'Xem tiếp từ chỗ đã dừng, trên mọi thiết bị.',
        'Đếm lượt xem.',
      ]],
    ),
    non_functional: prose(
      [[
        'Playback starts within 2 seconds.',
        'Rebuffering is rare: under 1% of viewing time.',
        'Originals are never lost.',
        'Delivery scales to hundreds of gigabits per second at peak.',
      ]],
      [[
        'Video bắt đầu phát trong vòng 2 giây.',
        'Hiếm khi phải dừng để tải: dưới 1% thời gian xem.',
        'Bản gốc không bao giờ bị mất.',
        'Việc phân phối mở rộng tới hàng trăm gigabit mỗi giây lúc cao điểm.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Average concurrent viewers', 'Số người xem đồng thời trung bình'], ['~100,000', '~100.000'], ['5 million daily viewers × 30 minutes ÷ 1,440 minutes a day.', '5 triệu người xem mỗi ngày × 30 phút ÷ 1.440 phút mỗi ngày.']),
      figure(['Peak delivery', 'Băng thông phân phối lúc cao điểm'], ['~400 Gbit / s', '~400 Gbit / giây'], ['Twice the average, at 2 Mbit/s per viewer.', 'Gấp đôi trung bình, 2 Mbit/giây cho mỗi người xem.']),
      figure(['New originals', 'Bản gốc mới'], ['25 TB / day', '25 TB / ngày'], ['50,000 uploads a day × 500 MB.', '50.000 video mỗi ngày × 500 MB.']),
      figure(['Storage growth', 'Mức tăng dung lượng'], ['~14 PB / year', '~14 PB / năm'], ['Originals plus renditions, about 1.5 × the originals.', 'Bản gốc cộng các bản chuyển mã, khoảng 1,5 lần bản gốc.']),
    ],
    notes: prose(
      [
        'Delivery dwarfs everything else: 400 Gbit/s cannot come from a few origin servers, so the design assumes that nearly every byte watched is served by a CDN edge. Transcoding is the second cost, since each upload is encoded several times, and it determines how long a creator waits before the video goes live.',
      ],
      [
        'Phân phối lấn át mọi thứ khác: 400 Gbit/giây không thể đến từ vài máy chủ gốc, nên thiết kế mặc định rằng gần như mọi byte được xem đều do điểm biên CDN phục vụ. Chuyển mã là khoản chi thứ hai, vì mỗi video được mã hóa nhiều lần, và nó quyết định người sáng tạo phải chờ bao lâu video mới lên sóng.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/videos { title, size } → { video_id, upload_url }', purpose: text(['Creates the video record and a signed multipart upload URL.', 'Tạo bản ghi video và một URL tải lên nhiều phần đã được ký.']) },
    { signature: 'GET /v1/videos/{id} → { title, status, duration, manifest_url }', purpose: text(['Metadata and the manifest address once processing is done.', 'Siêu dữ liệu và địa chỉ manifest khi đã xử lý xong.']) },
    { signature: 'GET {cdn}/videos/{id}/720p/segment-00042.ts', purpose: text(['One segment of a few seconds, fetched by the player from the CDN.', 'Một đoạn dài vài giây, trình phát tải từ CDN.']) },
    { signature: 'PUT /v1/videos/{id}/progress { position_s }', purpose: text(['Saves where the viewer stopped, sent every few seconds.', 'Lưu chỗ người xem đã dừng, gửi vài giây một lần.']) },
  ],

  data_model: [
    {
      name: 'Video',
      fields: ['video_id BIGINT', 'owner_id BIGINT', 'title TEXT', 'status (uploading, processing, ready, failed)', 'duration_s INT', 'manifest_url TEXT', 'created_at TIMESTAMP'],
    },
    {
      name: 'Rendition',
      fields: ['video_id', 'resolution (240p … 1080p)', 'bitrate_kbps INT', 'codec TEXT', 'segment_prefix TEXT'],
    },
    {
      name: 'WatchProgress',
      fields: ['user_id', 'video_id', 'position_s INT', 'updated_at TIMESTAMP'],
      note: text(['Written often and read rarely, so it suits a key-value store.', 'Được ghi thường xuyên và hiếm khi đọc, nên hợp với kho key-value.']),
    },
  ],

  architecture: prose(
    [
      'A creator asks the upload API for a signed URL and sends the file straight to object storage in parts. When the upload completes, an event goes onto a queue; transcoding workers split the video into chunks, encode each chunk at every rendition in parallel, package the results into short segments with manifests and write them to segment storage.',
      'Viewers never touch the processing side. The player fetches the manifest and then segments from the nearest CDN edge, which pulls from segment storage only on a miss. The upload API records the video and its status in the metadata database, which the watch page reads.',
    ],
    [
      'Người sáng tạo xin API tải lên một URL đã ký rồi gửi thẳng tệp tới kho đối tượng theo từng phần. Khi tải xong, một sự kiện được đưa vào hàng đợi; các tiến trình chuyển mã chia video thành nhiều khúc, mã hóa song song mỗi khúc ở mọi phiên bản, đóng gói kết quả thành những đoạn ngắn kèm manifest rồi ghi vào kho đoạn video.',
      'Người xem không bao giờ chạm tới phía xử lý. Trình phát lấy manifest rồi lấy từng đoạn từ điểm biên CDN gần nhất, nơi chỉ kéo từ kho đoạn video khi trượt cache. API tải lên ghi video và trạng thái của nó vào cơ sở dữ liệu siêu dữ liệu, nơi trang xem video đọc ra.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'creator', label: 'Creator', kind: 'client', x: 0, y: 0 },
      { id: 'upload', label: 'Upload API', kind: 'service', x: 1.3, y: 0 },
      { id: 'meta', label: 'Video metadata', kind: 'database', x: 2.6, y: 0 },
      { id: 'originals', label: 'Originals', kind: 'storage', x: 1.3, y: 1.2 },
      { id: 'jobs', label: 'Transcode jobs', kind: 'queue', x: 2.6, y: 1.2 },
      { id: 'workers', label: 'Transcoders', kind: 'service', x: 3.9, y: 1.2, detail: ['chunks × renditions'] },
      { id: 'segments', label: 'Segments', kind: 'storage', x: 3.9, y: 2.4, detail: ['HLS / DASH'] },
      { id: 'cdn', label: 'CDN', kind: 'cdn', x: 2.6, y: 2.4 },
      { id: 'viewer', label: 'Viewers', kind: 'client', x: 1.3, y: 2.4 },
    ],
    edges: [
      { from: 'creator', to: 'upload', kind: 'request', label: 'get upload URL' },
      { from: 'upload', to: 'meta', kind: 'data' },
      { from: 'creator', to: 'originals', kind: 'request', label: 'multipart upload' },
      { from: 'originals', to: 'jobs', kind: 'async', label: 'uploaded' },
      { from: 'jobs', to: 'workers', kind: 'async' },
      { from: 'workers', to: 'segments', kind: 'data' },
      { from: 'cdn', to: 'segments', kind: 'request', label: 'on miss' },
      { from: 'viewer', to: 'cdn', kind: 'request', label: 'segments' },
    ],
  },

  deep_dives: [
    {
      title: text(['The transcoding pipeline', 'Dây chuyền chuyển mã']),
      body: prose(
        [
          'Encoding a two-hour film into six renditions on one machine could take many hours. Splitting the original into chunks of a few seconds at keyframes lets hundreds of workers encode in parallel, so the video is ready in minutes. The steps form a small graph: inspect the file, split it, encode each chunk for each rendition, check the results, then package and publish.',
          'Each step is a retryable job on a queue, so a crashed worker only costs the chunk it was working on. Popular formats are produced up front; rarely watched renditions, such as 4K for a video with a hundred views, can be created on demand or skipped.',
        ],
        [
          'Mã hóa một bộ phim hai giờ thành sáu phiên bản trên một máy có thể mất nhiều giờ. Chia bản gốc thành các khúc vài giây tại khung hình khóa cho phép hàng trăm tiến trình mã hóa song song, nên video sẵn sàng chỉ sau vài phút. Các bước tạo thành một đồ thị nhỏ: kiểm tra tệp, cắt khúc, mã hóa mỗi khúc cho mỗi phiên bản, kiểm tra kết quả, rồi đóng gói và phát hành.',
          'Mỗi bước là một tác vụ có thể thử lại trên hàng đợi, nên tiến trình nào sập cũng chỉ mất đúng khúc nó đang làm. Những định dạng phổ biến được tạo sẵn từ đầu; phiên bản hiếm khi được xem, như 4K của một video chỉ có trăm lượt xem, có thể tạo khi cần hoặc bỏ qua.',
        ],
      ),
    },
    {
      title: text(['Adaptive bitrate streaming', 'Phát với bitrate thích ứng']),
      body: prose(
        [
          'Instead of one large file, each rendition is cut into segments of two to six seconds, and a manifest lists them along with the bitrate of each rendition. HLS and DASH are the two common formats.',
          'The player measures how fast recent segments downloaded and how many seconds of video it has buffered, and picks the rendition for the next segment accordingly: higher on good Wi-Fi, lower on a train going through a tunnel. Starting at a modest quality and climbing makes the first frame appear quickly, which matters more to viewers than perfect sharpness in the first seconds.',
        ],
        [
          'Thay vì một tệp lớn, mỗi phiên bản được cắt thành các đoạn dài hai tới sáu giây, và một manifest liệt kê chúng cùng bitrate của từng phiên bản. HLS và DASH là hai định dạng phổ biến.',
          'Trình phát đo xem các đoạn gần đây tải nhanh tới đâu và đã đệm được bao nhiêu giây video, rồi chọn phiên bản cho đoạn tiếp theo cho phù hợp: cao hơn khi Wi-Fi tốt, thấp hơn khi tàu đi qua đường hầm. Bắt đầu ở chất lượng vừa phải rồi tăng dần khiến khung hình đầu tiên hiện ra nhanh, điều mà người xem để ý hơn nhiều so với độ nét hoàn hảo trong vài giây đầu.',
        ],
      ),
    },
    {
      title: text(['Delivery and cost', 'Phân phối và chi phí']),
      body: prose(
        [
          'Viewing is extremely skewed: a small share of videos receives most of the views. Those segments stay hot in every CDN edge, while the long tail of rarely watched videos is fetched from a regional shield or from storage on demand. A new video from a very popular creator can be pushed to edges before it is published, so the first wave of viewers does not all miss at once.',
          'Because delivery is the biggest bill, efficient codecs pay for themselves: a codec that needs 30% fewer bits for the same quality cuts the largest cost by almost a third, at the price of more encoding work and support only on newer devices.',
        ],
        [
          'Lượt xem phân bố cực kỳ lệch: một phần nhỏ video nhận phần lớn lượt xem. Các đoạn của chúng luôn nằm nóng trong mọi điểm biên CDN, còn phần đuôi dài gồm những video hiếm khi được xem thì được lấy từ tầng che chắn khu vực hoặc từ kho lưu trữ khi cần. Video mới của một người sáng tạo rất nổi tiếng có thể được đẩy tới các điểm biên trước khi công bố, để làn sóng người xem đầu tiên không cùng trượt cache một lúc.',
          'Vì phân phối là hóa đơn lớn nhất, codec hiệu quả tự trả được chi phí của nó: một codec cần ít hơn 30% số bit cho cùng chất lượng sẽ cắt khoản chi lớn nhất đi gần một phần ba, đổi lại tốn công mã hóa hơn và chỉ thiết bị đời mới hỗ trợ.',
        ],
      ),
    },
    {
      title: text(['Uploads and view counts', 'Tải lên và đếm lượt xem']),
      body: prose(
        [
          'Large uploads over home or mobile connections fail halfway. Multipart upload to object storage lets the client send parts in parallel and retry only the parts that failed, and resume the next day if needed.',
          'View counts are written by millions of players. Rather than updating a database row on every view, players send events to a stream; a job aggregates them per video every minute and writes the totals, with simple checks to discard obvious repeat or bot views.',
        ],
        [
          'Tải lên tệp lớn qua mạng gia đình hay di động hay hỏng giữa chừng. Tải lên nhiều phần vào kho đối tượng cho phép client gửi các phần song song, chỉ gửi lại phần bị lỗi, và tiếp tục vào hôm sau nếu cần.',
          'Lượt xem được hàng triệu trình phát ghi lại. Thay vì cập nhật một dòng trong cơ sở dữ liệu ở mỗi lượt xem, trình phát gửi sự kiện vào một luồng; một tác vụ tổng hợp chúng theo từng video mỗi phút rồi ghi con số tổng, kèm vài kiểm tra đơn giản để loại những lượt xem lặp lại hay do bot rõ ràng.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'For decades, travelling film teams carried projectors and reels from village to village and showed films on a white sheet hung in the commune yard. The film studio made one master print; copies of the reels were sent out to provincial teams, so no village had to send someone to the capital to see a film. The studio is the origin, the provincial teams are CDN edges.',
      'A film came on several reels, changed one after another during the show, just as a stream is a sequence of segments. And a team going to a village with a weak generator brought simpler equipment than one going to the district town: adapting the quality to the conditions on the ground.',
    ],
    [
      'Suốt nhiều thập kỷ, các đội chiếu bóng lưu động mang máy chiếu và cuộn phim đi từ làng này sang làng khác, chiếu phim trên tấm vải trắng căng giữa sân hợp tác xã. Hãng phim làm một bản gốc; các bản sao cuộn phim được gửi tới đội chiếu của từng tỉnh, nên không làng nào phải cử người lên tận thủ đô xem phim. Hãng phim là máy chủ gốc, các đội chiếu tỉnh là điểm biên CDN.',
      'Một bộ phim gồm nhiều cuộn, được thay lần lượt trong buổi chiếu, cũng như một luồng phát là chuỗi các đoạn ngắn. Và đội nào về làng có máy phát điện yếu thì mang thiết bị đơn giản hơn đội về thị trấn huyện: đó là điều chỉnh chất lượng theo điều kiện thực tế.',
    ],
  ),

  tradeoffs: [
    table(
      ['Segment length', 'Độ dài mỗi đoạn'],
      [['Length', 'Độ dài'], ['Start-up and switching', 'Khởi động và chuyển chất lượng'], ['Requests and efficiency', 'Số yêu cầu và hiệu suất']],
      [
        [['2 seconds', '2 giây'], ['Fast start, quick adaptation', 'Khởi động nhanh, thích ứng nhanh'], ['Many requests, slightly worse compression', 'Nhiều yêu cầu, nén kém hơn một chút']],
        [['6 seconds', '6 giây'], ['Slower start and adaptation', 'Khởi động và thích ứng chậm hơn'], ['Fewer requests, better compression', 'Ít yêu cầu hơn, nén tốt hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Transcoding the whole file on one machine, so long videos take hours to appear.',
      'Serving segments from the origin, which collapses at the first popular video.',
      'Uploads that must restart from zero after a dropped connection.',
      'Updating a view-count row on every play, turning the most popular video into a write hot spot.',
      'Producing every rendition for every video, paying to store qualities nobody watches.',
    ]],
    [[
      'Chuyển mã cả tệp trên một máy, khiến video dài phải nhiều giờ mới xuất hiện.',
      'Phục vụ các đoạn từ máy chủ gốc, thứ sẽ sập ngay khi có video đầu tiên nổi tiếng.',
      'Tải lên phải làm lại từ đầu sau mỗi lần rớt mạng.',
      'Cập nhật dòng đếm lượt xem ở mỗi lần phát, biến video nổi tiếng nhất thành điểm nóng ghi.',
      'Tạo mọi phiên bản cho mọi video, trả tiền lưu những mức chất lượng chẳng ai xem.',
    ]],
  ),

  related: ['cdn', 'object-storage', 'message-queues', 'network-protocols', 'estimation'],
}

export default article
