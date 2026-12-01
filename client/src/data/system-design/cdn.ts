import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A content delivery network (CDN) is a fleet of servers spread across many cities, called points of presence or edges, that keep copies of content close to users. A user in Hà Nội fetching an image from a server in Singapore pays a long round trip for every request; fetched from an edge in Hà Nội, the same image arrives in a fraction of the time.',
      'A CDN also protects the origin. When most requests are answered at the edge, the origin serves only the misses, absorbs traffic spikes far more easily and is shielded from many attacks.',
    ],
    [
      'Mạng phân phối nội dung (CDN) là một mạng lưới máy chủ đặt ở nhiều thành phố, gọi là điểm hiện diện (point of presence) hay điểm biên (edge), giữ bản sao nội dung ở gần người dùng. Một người ở Hà Nội tải ảnh từ máy chủ ở Singapore phải trả một vòng khứ hồi dài cho mỗi yêu cầu; lấy từ điểm biên ngay tại Hà Nội, cùng tấm ảnh ấy tới nơi chỉ trong một phần nhỏ thời gian.',
      'CDN còn bảo vệ máy chủ gốc (origin). Khi phần lớn yêu cầu được trả lời ở điểm biên, máy chủ gốc chỉ phục vụ những lần trượt, chịu được các đợt tăng tải dễ hơn nhiều và được che chắn khỏi nhiều cuộc tấn công.',
    ],
  ),

  how_it_works: prose(
    [
      'DNS or anycast routing sends each user to a nearby edge. The edge checks its cache: on a hit it answers at once; on a miss it fetches from the origin, often through a regional shield that collects misses from many edges, stores the response and returns it.',
      'How long a response may be cached is controlled by the origin through HTTP headers such as Cache-Control and by the cache key, which normally includes the host, the path and selected headers or query parameters.',
      'There are two ways to fill a CDN. With pull, the edge fetches content the first time someone asks for it; this is the common default. With push, the publisher uploads content to the CDN in advance, which suits large files such as a game update released at a set time.',
      'Removing stale content is the hard part. A purge tells every edge to drop a URL, but takes time to reach them all. The robust alternative is to put a version or hash in the file name, such as app.3f9a.js, cache it for a year, and change the name when the content changes.',
    ],
    [
      'Định tuyến DNS hoặc anycast đưa mỗi người dùng tới một điểm biên gần đó. Điểm biên kiểm tra cache: nếu trúng thì trả lời ngay; nếu trượt thì lấy từ máy chủ gốc, thường qua một tầng che chắn khu vực (shield) gom các lần trượt của nhiều điểm biên, lưu lại phản hồi rồi trả về.',
      'Một phản hồi được lưu bao lâu do máy chủ gốc quyết định qua các tiêu đề HTTP như Cache-Control, và do khóa cache, thường gồm tên miền, đường dẫn cùng một số tiêu đề hoặc tham số truy vấn được chọn.',
      'Có hai cách nạp dữ liệu cho CDN. Với cách kéo (pull), điểm biên lấy nội dung ở lần đầu có người hỏi; đây là mặc định phổ biến. Với cách đẩy (push), bên phát hành tải nội dung lên CDN từ trước, hợp với tệp lớn như bản cập nhật trò chơi phát hành vào một giờ định sẵn.',
      'Phần khó là gỡ nội dung cũ. Lệnh xóa (purge) bảo mọi điểm biên bỏ một URL, nhưng cần thời gian mới tới được hết. Cách chắc chắn hơn là đưa phiên bản hoặc mã băm vào tên tệp, như app.3f9a.js, cho lưu một năm, và đổi tên khi nội dung thay đổi.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A regional specialty, say fish sauce from Phú Quốc or tea from Thái Nguyên, is made in one place. Rather than every buyer travelling there, merchants keep stock at provincial markets, so people buy close to home. The producer is the origin, the provincial markets are the edges, and the short trip to the local market is the low latency.',
      'When a market runs out, it orders more from the producer the next time someone asks: pull. For a big seasonal launch the producer ships stock to every market beforehand: push. And a recalled batch must be taken off every shelf, which is far easier when each bottle carries its batch date, just as versioned file names make purging unnecessary.',
    ],
    [
      'Một đặc sản vùng miền, như nước mắm Phú Quốc hay chè Thái Nguyên, được làm ở một nơi. Thay vì để mọi người mua phải đi tận nơi, thương lái bày sẵn hàng ở chợ các tỉnh, nên ai cũng mua được ngay gần nhà. Nơi sản xuất là máy chủ gốc, chợ tỉnh là điểm biên, còn quãng đường ngắn ra chợ chính là độ trễ thấp.',
      'Khi một chợ hết hàng, lần tới có người hỏi thì chợ mới đặt thêm từ nơi sản xuất: đó là kéo. Với đợt hàng lớn theo mùa, nơi sản xuất gửi hàng tới mọi chợ từ trước: đó là đẩy. Còn một lô hàng bị thu hồi phải gỡ khỏi mọi kệ, việc dễ hơn hẳn khi mỗi chai có in ngày lô, cũng như tên tệp có phiên bản khiến việc xóa cache trở nên không cần thiết.',
    ],
  ),

  architecture: prose(
    [
      'Users in Hà Nội and Ho Chi Minh City reach their nearest edge. Misses at either edge go to a regional shield, so the origin sees one request per object rather than one per edge. The origin server builds pages and reads static files from object storage.',
    ],
    [
      'Người dùng ở Hà Nội và TP. Hồ Chí Minh tới điểm biên gần mình nhất. Lần trượt ở điểm biên nào cũng đi qua tầng che chắn khu vực, nên máy chủ gốc chỉ nhận một yêu cầu cho mỗi đối tượng thay vì một yêu cầu cho mỗi điểm biên. Máy chủ gốc dựng trang và đọc tệp tĩnh từ kho đối tượng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'hn', label: 'Users in Hà Nội', kind: 'client', x: 0, y: 0 },
      { id: 'sg', label: 'Users in TP.HCM', kind: 'client', x: 0, y: 2 },
      { id: 'edgeHn', label: 'Edge, Hà Nội', kind: 'cdn', x: 1.2, y: 0, detail: ['cache hit ~95%'] },
      { id: 'edgeSg', label: 'Edge, TP.HCM', kind: 'cdn', x: 1.2, y: 2, detail: ['cache hit ~95%'] },
      { id: 'shield', label: 'Regional shield', kind: 'cdn', x: 2.4, y: 1 },
      { id: 'origin', label: 'Origin server', kind: 'service', x: 3.6, y: 1 },
      { id: 'files', label: 'Static files', kind: 'storage', x: 4.8, y: 1 },
    ],
    edges: [
      { from: 'hn', to: 'edgeHn', kind: 'request', label: '~10 ms' },
      { from: 'sg', to: 'edgeSg', kind: 'request', label: '~10 ms' },
      { from: 'edgeHn', to: 'shield', kind: 'request', label: 'miss' },
      { from: 'edgeSg', to: 'shield', kind: 'request', label: 'miss' },
      { from: 'shield', to: 'origin', kind: 'request', label: 'miss' },
      { from: 'origin', to: 'files', kind: 'data' },
    ],
  },

  when_to_use: prose(
    [
      'Put content behind a CDN when:',
      [
        'it is static or changes rarely: images, scripts, stylesheets, fonts, downloads, video segments;',
        'users are spread far from the origin;',
        'traffic arrives in spikes, such as a sale, a release or a news event;',
        'API responses are public and cacheable for even a few seconds.',
      ],
      'Fully personalised responses gain little from caching, though they still benefit from the CDN ending TLS close to the user and reusing fast connections back to the origin.',
    ],
    [
      'Hãy đặt nội dung sau CDN khi:',
      [
        'nội dung tĩnh hoặc hiếm khi đổi: ảnh, mã script, tệp CSS, phông chữ, tệp tải về, các đoạn video;',
        'người dùng ở xa máy chủ gốc;',
        'lưu lượng tới theo từng đợt dồn dập, như đợt khuyến mãi, ra mắt hay một tin nóng;',
        'phản hồi API là công khai và được phép lưu dù chỉ vài giây.',
      ],
      'Phản hồi cá nhân hóa hoàn toàn được lợi ít từ cache, dù vẫn hưởng lợi khi CDN kết thúc TLS ngay gần người dùng và tái sử dụng kết nối nhanh về máy chủ gốc.',
    ],
  ),

  figures: [
    figure(['Round trip to another continent', 'Khứ hồi sang châu lục khác'], ['~150 ms', '~150 ms']),
    figure(['Round trip to a nearby edge', 'Khứ hồi tới điểm biên gần'], ['~10–30 ms', '~10–30 ms']),
    figure(['Origin load at a 95% hit ratio', 'Tải máy chủ gốc với tỉ lệ trúng 95%'], ['5% of requests', '5% số yêu cầu'], ['Twenty times fewer requests than without a CDN.', 'Ít hơn hai mươi lần so với khi không có CDN.']),
  ],

  tradeoffs: [
    table(
      ['Filling the edges', 'Cách nạp dữ liệu cho điểm biên'],
      [['Approach', 'Cách làm'], ['Strengths', 'Điểm mạnh'], ['Weaknesses', 'Điểm yếu']],
      [
        [['Pull', 'Kéo'], ['No upload step; only requested content is stored', 'Không cần tải lên; chỉ lưu nội dung có người hỏi'], ['The first user in each region waits for a miss', 'Người đầu tiên ở mỗi khu vực phải chờ một lần trượt']],
        [['Push', 'Đẩy'], ['Content is ready before the first request', 'Nội dung sẵn sàng trước yêu cầu đầu tiên'], ['You manage uploads and pay to store everything', 'Phải tự quản lý việc tải lên và trả tiền lưu mọi thứ']],
      ],
    ),
    table(
      ['Getting rid of stale content', 'Cách gỡ nội dung cũ'],
      [['Method', 'Cách'], ['Speed', 'Tốc độ'], ['Notes', 'Ghi chú']],
      [
        [['Wait for the TTL', 'Chờ hết TTL'], ['As slow as the TTL', 'Chậm đúng bằng TTL'], ['Fine for content that may be a little old', 'Ổn với nội dung cũ một chút cũng được']],
        [['Purge', 'Xóa (purge)'], ['Seconds to minutes', 'Vài giây tới vài phút'], ['A purge-all can flood the origin with misses', 'Xóa toàn bộ có thể làm máy chủ gốc ngập lần trượt']],
        [['Versioned file names', 'Tên tệp có phiên bản'], ['Immediate', 'Tức thì'], ['Needs the build to rename files and update links', 'Quy trình build phải đổi tên tệp và cập nhật liên kết']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Caching a personalised response, such as a page with a user’s name or a Set-Cookie header, and serving it to strangers.',
      'Cache keys that ignore a header the response depends on, such as language, so users get pages in the wrong language.',
      'Long TTLs on file names that never change, which leaves users with old scripts for days.',
      'Purging everything at once, which turns every edge into a miss at the same moment.',
      'Caching error pages for as long as real content.',
    ]],
    [[
      'Lưu cache một phản hồi cá nhân hóa, như trang có tên người dùng hay tiêu đề Set-Cookie, rồi phục vụ nó cho người lạ.',
      'Khóa cache bỏ qua một tiêu đề mà phản hồi phụ thuộc vào, như ngôn ngữ, khiến người dùng nhận trang sai ngôn ngữ.',
      'Đặt TTL dài cho những tệp không bao giờ đổi tên, khiến người dùng dùng mã script cũ hàng ngày trời.',
      'Xóa toàn bộ cache một lúc, khiến mọi điểm biên cùng trượt một lúc.',
      'Lưu trang lỗi lâu như nội dung thật.',
    ]],
  ),

  related: ['caching', 'dns', 'video-streaming', 'object-storage', 'load-balancer'],
}

export default article
