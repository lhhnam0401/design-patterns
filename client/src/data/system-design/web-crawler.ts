import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A web crawler downloads pages, extracts their links and follows them to find more pages, building the collection that a search engine indexes. The loop itself fits on a napkin: take a URL, fetch it, store it, add its links to the list. Doing it for a billion pages a month is a different matter.',
      'At that scale the crawler must be polite to the sites it visits, avoid fetching the same content twice, escape traps that generate endless URLs, decide what to fetch first and what to revisit, and keep thousands of fetches in flight without overwhelming its own infrastructure.',
    ],
    [
      'Trình thu thập web (web crawler) tải các trang, rút ra liên kết rồi lần theo chúng để tìm thêm trang, tạo nên bộ sưu tập mà công cụ tìm kiếm đánh chỉ mục. Bản thân vòng lặp đơn giản tới mức viết vừa một tờ giấy: lấy một URL, tải về, lưu lại, thêm các liên kết của nó vào danh sách. Làm việc đó cho một tỷ trang mỗi tháng lại là chuyện khác hẳn.',
      'Ở quy mô ấy, trình thu thập phải lịch sự với những trang nó ghé, tránh tải cùng một nội dung hai lần, thoát khỏi những cái bẫy sinh URL vô tận, quyết định tải gì trước và ghé lại trang nào, đồng thời giữ hàng nghìn lượt tải chạy song song mà không làm quá tải chính hạ tầng của mình.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Start from seed URLs and follow links to discover new pages.',
        'Store the HTML of each page for the indexer.',
        'Obey robots.txt and crawl-delay rules.',
        'Revisit pages according to how often they change.',
        'Skip pages whose content has already been stored under another URL.',
      ]],
      [[
        'Bắt đầu từ các URL gốc và lần theo liên kết để tìm trang mới.',
        'Lưu HTML của mỗi trang cho bộ đánh chỉ mục.',
        'Tuân thủ robots.txt và quy định về khoảng nghỉ giữa các lượt tải.',
        'Ghé lại các trang theo mức độ chúng thay đổi.',
        'Bỏ qua những trang có nội dung đã được lưu dưới một URL khác.',
      ]],
    ),
    non_functional: prose(
      [[
        'One billion pages a month.',
        'At most one request per second to any single host by default.',
        'Robust to malformed HTML, slow servers, redirects and crawler traps.',
        'Easy to add new processing steps, such as image extraction.',
      ]],
      [[
        'Một tỷ trang mỗi tháng.',
        'Mặc định nhiều nhất một yêu cầu mỗi giây tới bất kỳ máy chủ nào.',
        'Chịu được HTML sai cấu trúc, máy chủ chậm, chuyển hướng và bẫy thu thập.',
        'Dễ thêm các bước xử lý mới, như trích xuất hình ảnh.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Pages fetched', 'Số trang được tải'], ['~330 / s', '~330 / giây'], ['1 billion ÷ (30 × 10⁵ s); plan for ~700 / s at peak.', '1 tỷ ÷ (30 × 10⁵ giây); tính khoảng 700 / giây lúc cao điểm.']),
      figure(['Download bandwidth', 'Băng thông tải về'], ['~33 MB / s', '~33 MB / giây'], ['330 pages × 100 KB; about 260 Mbit/s.', '330 trang × 100 KB; khoảng 260 Mbit/giây.']),
      figure(['Storage a month', 'Dung lượng mỗi tháng'], ['100 TB', '100 TB'], ['1 billion pages × 100 KB of HTML.', '1 tỷ trang × 100 KB HTML.']),
      figure(['URLs known', 'Số URL đã biết'], ['~10 billion', '~10 tỷ'], ['Far more links are discovered than pages are fetched.', 'Số liên kết được phát hiện nhiều hơn hẳn số trang được tải.']),
    ],
    notes: prose(
      [
        'Bandwidth and storage are large but straightforward. The real constraint is politeness: with at most one request per second per host, 330 pages a second means fetching from at least several hundred different hosts at any moment, so the crawler needs a very wide spread of work, not just fast machines.',
      ],
      [
        'Băng thông và dung lượng tuy lớn nhưng dễ tính. Ràng buộc thật nằm ở sự lịch sự: với nhiều nhất một yêu cầu mỗi giây cho mỗi máy chủ, 330 trang mỗi giây nghĩa là lúc nào cũng phải tải từ ít nhất vài trăm máy chủ khác nhau, nên trình thu thập cần công việc trải rất rộng, chứ không chỉ cần máy nhanh.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/seeds { urls[], priority }', purpose: text(['Adds starting points or pages that must be fetched soon.', 'Thêm điểm xuất phát hoặc những trang cần tải sớm.']) },
    { signature: 'GET /v1/pages/{url_hash} → { url, fetched_at, html_location }', purpose: text(['Returns the latest stored copy for the indexer.', 'Trả về bản lưu mới nhất cho bộ đánh chỉ mục.']) },
    { signature: 'GET /v1/hosts/{host} → { robots_rules, next_allowed_at, error_rate }', purpose: text(['Shows how the crawler is treating one site.', 'Cho biết trình thu thập đang đối xử với một trang web ra sao.']) },
  ],

  data_model: [
    {
      name: 'UrlRecord',
      fields: ['url_hash BYTES PRIMARY KEY', 'url TEXT', 'host TEXT', 'last_fetched TIMESTAMP', 'next_fetch TIMESTAMP', 'content_hash BYTES', 'status INT'],
    },
    {
      name: 'HostState',
      fields: ['host TEXT', 'robots_rules TEXT', 'robots_fetched_at TIMESTAMP', 'next_allowed_at TIMESTAMP', 'error_rate REAL'],
    },
    {
      name: 'PageSnapshot',
      fields: ['url_hash', 'fetched_at', 'object key of the compressed HTML'],
      note: text(['The HTML itself lives in object storage; only metadata goes in the database.', 'Bản thân HTML nằm trong kho đối tượng; cơ sở dữ liệu chỉ giữ siêu dữ liệu.']),
    },
  ],

  architecture: prose(
    [
      'Seed URLs enter the URL frontier, which decides what to fetch next and when each host may be contacted again. Fetchers take URLs from the frontier, resolve hosts through a DNS cache, check robots.txt and download each page from its website.',
      'Parsers extract the text and links and store the compressed HTML in object storage. Each new link is normalised and checked against the seen-URL filter; only URLs never seen before go back into the frontier, closing the loop.',
    ],
    [
      'URL gốc đi vào hàng đợi URL (frontier), nơi quyết định tải gì tiếp theo và khi nào mỗi máy chủ được liên lạc lại. Các tiến trình tải lấy URL từ frontier, phân giải tên máy chủ qua cache DNS, kiểm tra robots.txt rồi tải trang từ trang web.',
      'Bộ phân tích rút ra chữ và liên kết, rồi lưu HTML đã nén vào kho đối tượng. Mỗi liên kết mới được chuẩn hóa và đối chiếu với bộ lọc URL đã thấy; chỉ những URL chưa từng thấy mới quay lại frontier, khép kín vòng lặp.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'seeds', label: 'Seed URLs', kind: 'client', x: 0, y: 1 },
      { id: 'frontier', label: 'URL frontier', kind: 'queue', x: 1.3, y: 1, detail: ['priority + per-host'] },
      { id: 'fetchers', label: 'Fetchers', kind: 'service', x: 2.6, y: 1, detail: ['1 req/s per host'] },
      { id: 'web', label: 'Websites', kind: 'external', x: 2.6, y: 0 },
      { id: 'dns', label: 'DNS cache', kind: 'cache', x: 3.9, y: 0 },
      { id: 'parser', label: 'Parsers', kind: 'service', x: 3.9, y: 1, detail: ['links, content hash'] },
      { id: 'html', label: 'HTML store', kind: 'storage', x: 5.2, y: 1 },
      { id: 'seen', label: 'Seen-URL filter', kind: 'cache', x: 2.6, y: 2.2, detail: ['Bloom filter'] },
    ],
    edges: [
      { from: 'seeds', to: 'frontier', kind: 'async' },
      { from: 'frontier', to: 'fetchers', kind: 'async', label: 'next URL' },
      { from: 'fetchers', to: 'web', kind: 'request', label: 'GET page' },
      { from: 'fetchers', to: 'dns', kind: 'data' },
      { from: 'fetchers', to: 'parser', kind: 'async' },
      { from: 'parser', to: 'html', kind: 'data', label: 'compressed' },
      { from: 'parser', to: 'seen', kind: 'data', label: 'new links' },
      { from: 'seen', to: 'frontier', kind: 'async', label: 'unseen only' },
    ],
  },

  deep_dives: [
    {
      title: text(['The frontier: priority and politeness', 'Frontier: độ ưu tiên và sự lịch sự']),
      body: prose(
        [
          'The frontier has two layers. Front queues hold URLs by priority, computed from signals such as how important the site is, how often that URL changes and how long since it was fetched. Back queues are one per host, and a heap orders them by the earliest time each host may be contacted again.',
          'A fetcher asks the heap for a host whose turn has come, takes its next URL and puts the host back with a new earliest time, typically one second later or longer if robots.txt asks for it or the site is responding slowly. This simple structure keeps hundreds of hosts busy in parallel while never hitting any single one hard.',
        ],
        [
          'Frontier có hai tầng. Hàng đợi phía trước giữ URL theo độ ưu tiên, tính từ những tín hiệu như mức quan trọng của trang web, tần suất trang thay đổi và thời gian từ lần tải trước. Hàng đợi phía sau mỗi máy chủ một hàng, và một cấu trúc heap sắp chúng theo thời điểm sớm nhất mỗi máy chủ được liên lạc lại.',
          'Tiến trình tải xin heap một máy chủ đã tới lượt, lấy URL kế tiếp của nó, rồi đặt máy chủ trở lại với thời điểm sớm nhất mới, thường là một giây sau, hoặc lâu hơn nếu robots.txt yêu cầu hay trang đang phản hồi chậm. Cấu trúc đơn giản này giữ hàng trăm máy chủ cùng bận rộn song song mà không bao giờ dồn ép một máy nào.',
        ],
      ),
    },
    {
      title: text(['Avoiding duplicates and traps', 'Tránh trùng lặp và bẫy']),
      body: prose(
        [
          'The same page hides behind many URLs: with and without “www”, with tracking parameters, with different letter case. Normalising URLs before checking them removes most duplicates. Checking ten billion URLs against a database would be slow, so a Bloom filter answers “definitely new” or “probably seen” from memory, at the cost of skipping a tiny share of genuinely new URLs.',
          'Identical content under different URLs is caught by hashing each page’s text; near-duplicates, such as the same article with a different sidebar, by similarity hashes such as SimHash. Crawler traps, such as calendars with a “next month” link that never ends, are stopped with limits on URL length, path depth and pages per host.',
        ],
        [
          'Cùng một trang có thể ẩn sau nhiều URL: có hoặc không có “www”, kèm tham số theo dõi, khác chữ hoa chữ thường. Chuẩn hóa URL trước khi kiểm tra loại được phần lớn trùng lặp. Đối chiếu mười tỷ URL với một cơ sở dữ liệu thì quá chậm, nên bộ lọc Bloom trả lời “chắc chắn mới” hoặc “có lẽ đã thấy” ngay từ bộ nhớ, đổi lại bỏ lỡ một phần rất nhỏ URL thực sự mới.',
          'Nội dung giống hệt dưới những URL khác nhau được phát hiện bằng cách băm phần chữ của trang; nội dung gần giống, như cùng một bài viết với thanh bên khác, được phát hiện bằng băm tương đồng như SimHash. Bẫy thu thập, như lịch có liên kết “tháng sau” không bao giờ hết, được chặn bằng giới hạn độ dài URL, độ sâu đường dẫn và số trang trên mỗi máy chủ.',
        ],
      ),
    },
    {
      title: text(['Keeping the collection fresh', 'Giữ bộ sưu tập luôn mới']),
      body: prose(
        [
          'Pages change at very different rates: a news homepage every few minutes, an old blog post almost never. The crawler records whether a page changed between fetches and adjusts its revisit interval, shorter for pages that keep changing and longer for pages that do not.',
          'Revisits are cheap when servers support conditional requests. Sending If-Modified-Since or the ETag from the last fetch lets the server answer “304 Not Modified” without sending the content again, saving bandwidth on both sides.',
        ],
        [
          'Các trang thay đổi với tốc độ rất khác nhau: trang chủ báo điện tử vài phút một lần, một bài blog cũ thì gần như không bao giờ. Trình thu thập ghi lại trang có thay đổi giữa hai lần tải hay không và điều chỉnh khoảng thời gian ghé lại, ngắn hơn cho trang thay đổi liên tục và dài hơn cho trang đứng yên.',
          'Việc ghé lại rất rẻ khi máy chủ hỗ trợ yêu cầu có điều kiện. Gửi If-Modified-Since hoặc ETag của lần tải trước cho phép máy chủ trả lời “304 Not Modified” mà không gửi lại trang, tiết kiệm băng thông cho cả hai bên.',
        ],
      ),
    },
    {
      title: text(['Scaling the workers', 'Mở rộng các tiến trình']),
      body: prose(
        [
          'Fetching is mostly waiting on the network, so each fetcher keeps hundreds of downloads in flight with asynchronous I/O. URLs are partitioned by host across fetcher machines, so all politeness decisions for one host are made in one place and no two machines hit the same site.',
          'DNS lookups would otherwise become a bottleneck, so every fetcher keeps a local DNS cache. Parsing is CPU-heavy and runs in a separate pool that scales on its own, connected to fetchers by a queue.',
        ],
        [
          'Việc tải chủ yếu là chờ mạng, nên mỗi tiến trình tải giữ hàng trăm lượt tải cùng chạy bằng I/O bất đồng bộ. URL được chia cho các máy tải theo máy chủ đích, để mọi quyết định về sự lịch sự với một máy chủ được đưa ra ở một nơi và không có hai máy cùng gõ cửa một trang.',
          'Tra cứu DNS sẽ thành nút thắt nếu không có biện pháp, nên mỗi tiến trình tải giữ một cache DNS riêng. Việc phân tích tốn nhiều CPU và chạy trong một nhóm riêng, tự mở rộng độc lập, nối với tiến trình tải bằng một hàng đợi.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Folklorists who collected Vietnamese folk songs travelled from village to village, writing down the ca dao and dân ca people sang. In each village, singers mentioned songs from neighbouring villages: those are links, and the collector’s list of villages still to visit is the frontier.',
      'A good collector did not descend on the same village every day, which is politeness, and kept a notebook of songs already recorded so that a song sung under a different title was not written down twice, which is deduplication. Villages where new songs kept appearing were revisited more often: freshness. And a village that asked not to be visited was respected, as robots.txt is.',
    ],
    [
      'Những nhà nghiên cứu văn hóa dân gian sưu tầm dân ca Việt Nam đi từ làng này sang làng khác, chép lại những câu ca dao, bài dân ca người dân hát. Ở mỗi làng, người hát nhắc tới những bài của làng bên: đó là liên kết, và danh sách những làng còn phải tới của người sưu tầm chính là frontier.',
      'Người sưu tầm giỏi không đổ về cùng một làng mỗi ngày, đó là sự lịch sự, và giữ một cuốn sổ ghi những bài đã chép để một bài được hát dưới tên khác không bị chép hai lần, đó là khử trùng lặp. Những làng liên tục có bài mới thì được ghé lại thường xuyên hơn: đó là độ mới. Còn làng nào ngỏ ý không muốn tiếp khách thì được tôn trọng, như robots.txt.',
    ],
  ),

  tradeoffs: [
    table(
      ['Checking whether a URL is new', 'Kiểm tra một URL có mới hay không'],
      [['Method', 'Cách'], ['Speed', 'Tốc độ'], ['Accuracy', 'Độ chính xác'], ['Memory', 'Bộ nhớ']],
      [
        [['Database lookup', 'Tra cơ sở dữ liệu'], ['Slow at billions of URLs', 'Chậm khi có hàng tỷ URL'], ['Exact', 'Chính xác'], ['On disk', 'Trên đĩa']],
        [['Hash set in memory', 'Tập băm trong bộ nhớ'], ['Fast', 'Nhanh'], ['Exact', 'Chính xác'], ['Hundreds of GB', 'Hàng trăm GB']],
        [['Bloom filter', 'Bộ lọc Bloom'], ['Fast', 'Nhanh'], ['Rare false “seen”', 'Hiếm khi báo nhầm là đã thấy'], ['About 10 bits per URL', 'Khoảng 10 bit mỗi URL']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Sending many parallel requests to one site, which gets the crawler blocked and harms the site.',
      'No limits on URL depth or pages per host, so a calendar trap absorbs the whole crawl.',
      'Comparing raw URLs without normalising them, storing the same page under dozens of addresses.',
      'Resolving DNS for every request, turning the resolver into the bottleneck.',
      'Assuming every page is valid UTF-8 HTML; real pages bring every encoding and every kind of broken markup.',
    ]],
    [[
      'Gửi nhiều yêu cầu song song tới cùng một trang, khiến trình thu thập bị chặn và gây hại cho trang đó.',
      'Không giới hạn độ sâu URL hay số trang mỗi máy chủ, để một cái bẫy lịch nuốt trọn cả đợt thu thập.',
      'So sánh URL thô mà không chuẩn hóa, lưu cùng một trang dưới hàng chục địa chỉ.',
      'Phân giải DNS cho mọi yêu cầu, biến máy phân giải thành nút thắt.',
      'Cho rằng mọi trang đều là HTML UTF-8 hợp lệ; trang thật mang đủ mọi kiểu mã hóa và mọi kiểu lỗi cú pháp.',
    ]],
  ),

  related: ['message-queues', 'object-storage', 'rate-limiting', 'search-autocomplete', 'indexing'],
}

export default article
