import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/url-shortener.py?raw'
import typescript from './code/url-shortener.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A URL shortener turns a long link into a short one, such as sho.rt/5v1ymHu, and sends anyone who opens it to the original address. It looks trivial, but at scale it is a clean exercise in read-heavy design: a link is created once and opened many times, every redirect should feel instant, and a code must never lead to the wrong page.',
      'The design below is for a public service that creates 100 million links a month and keeps them for five years.',
    ],
    [
      'Dịch vụ rút gọn URL biến một liên kết dài thành liên kết ngắn, ví dụ sho.rt/5v1ymHu, và chuyển bất kỳ ai mở nó tới địa chỉ gốc. Bài toán trông đơn giản, nhưng ở quy mô lớn nó là một bài tập rất gọn về thiết kế cho lượng đọc lớn: liên kết được tạo một lần và mở rất nhiều lần, mỗi lần chuyển hướng phải gần như tức thì, và một mã không bao giờ được dẫn tới sai trang.',
      'Thiết kế dưới đây dành cho một dịch vụ công khai tạo 100 triệu liên kết mỗi tháng và giữ chúng trong năm năm.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Create a short code for a long URL, optionally with a custom alias.',
        'Redirect anyone who opens the short link to the long URL.',
        'Let a link expire on a chosen date, or be disabled by its owner.',
        'Count clicks per link and show them to the owner.',
      ]],
      [[
        'Tạo mã ngắn cho một URL dài, có thể kèm bí danh tự chọn.',
        'Chuyển bất kỳ ai mở liên kết ngắn tới URL dài.',
        'Cho phép liên kết hết hạn vào ngày đã chọn, hoặc bị chủ sở hữu vô hiệu hóa.',
        'Đếm lượt nhấp của từng liên kết và hiển thị cho chủ sở hữu.',
      ]],
    ),
    non_functional: prose(
      [[
        'Redirects answered within about 10 ms at the server.',
        'Very high availability: a redirect outage breaks every link ever shared.',
        'Codes are short, never reused while a link is alive, and not easy to enumerate.',
        'Reads outnumber writes by roughly 100 to 1.',
      ]],
      [[
        'Chuyển hướng được máy chủ trả lời trong khoảng 10 ms.',
        'Tính sẵn sàng rất cao: chuyển hướng ngừng hoạt động là mọi liên kết từng được chia sẻ đều hỏng.',
        'Mã ngắn, không bao giờ bị dùng lại khi liên kết còn sống, và không dễ dò ra lần lượt.',
        'Lượt đọc nhiều hơn lượt ghi khoảng 100 lần.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['New links', 'Liên kết mới'], ['~40 / s', '~40 / giây'], ['100 million a month ÷ (30 × 10⁵ s).', '100 triệu mỗi tháng ÷ (30 × 10⁵ giây).']),
      figure(['Redirects', 'Lượt chuyển hướng'], ['~4,000 / s', '~4.000 / giây'], ['100 reads per write; plan for 8,000 / s at peak.', '100 lượt đọc cho mỗi lượt ghi; tính 8.000 / giây lúc cao điểm.']),
      figure(['Links after five years', 'Số liên kết sau năm năm'], ['6 billion', '6 tỷ'], ['100 million × 12 months × 5 years.', '100 triệu × 12 tháng × 5 năm.']),
      figure(['Storage', 'Dung lượng lưu trữ'], ['~3 TB', '~3 TB'], ['6 billion links × about 500 bytes each.', '6 tỷ liên kết × khoảng 500 byte mỗi liên kết.']),
      figure(['Code length', 'Độ dài mã'], ['7 characters', '7 ký tự'], ['62⁷ ≈ 3.5 trillion codes, far more than 6 billion.', '62⁷ ≈ 3.500 tỷ mã, nhiều hơn hẳn 6 tỷ.']),
      figure(['Cache for popular links', 'Cache cho liên kết phổ biến'], ['~10 GB', '~10 GB'], ['20% of a month’s links × 500 bytes.', '20% số liên kết của một tháng × 500 byte.']),
    ],
    notes: prose(
      [
        'The write path is small: one database handles 40 inserts a second with room to spare. The read path is the real design problem: thousands of redirects a second, most of them for a small set of popular links. That skew is exactly what a cache is good at.',
      ],
      [
        'Luồng ghi rất nhỏ: một cơ sở dữ liệu xử lý 40 lượt chèn mỗi giây vẫn còn dư sức. Bài toán thiết kế thật nằm ở luồng đọc: hàng nghìn lượt chuyển hướng mỗi giây, phần lớn dồn vào một nhóm nhỏ liên kết phổ biến. Sự lệch đó chính là điều cache làm tốt nhất.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/links { long_url, alias?, expires_at? } → 201 { code, short_url }', purpose: text(['Creates a link. Returns the existing code if this owner has already shortened the same URL.', 'Tạo liên kết. Nếu chủ sở hữu này đã rút gọn đúng URL đó thì trả lại mã cũ.']) },
    { signature: 'GET /{code} → 302 Location: long_url', purpose: text(['Redirects. Answers 404 for an unknown code and 410 for an expired one.', 'Chuyển hướng. Trả 404 với mã không tồn tại và 410 với mã đã hết hạn.']) },
    { signature: 'GET /v1/links/{code}/stats → { clicks, by_day[] }', purpose: text(['Click counts for the owner, aggregated from the click log.', 'Số lượt nhấp cho chủ sở hữu, tổng hợp từ nhật ký lượt nhấp.']) },
    { signature: 'DELETE /v1/links/{code}', purpose: text(['Disables a link before it expires, for example after an abuse report.', 'Vô hiệu hóa liên kết trước khi hết hạn, chẳng hạn sau khi bị báo cáo lạm dụng.']) },
  ],

  data_model: [
    {
      name: 'Link',
      fields: ['code VARCHAR(7) PRIMARY KEY', 'long_url TEXT', 'owner_id BIGINT', 'created_at TIMESTAMP', 'expires_at TIMESTAMP NULL'],
      note: text(['Read only by its code, so it shards cleanly by code across a key-value store or SQL partitions.', 'Chỉ được đọc theo mã, nên chia phân mảnh theo mã rất gọn, dù dùng kho key-value hay bảng SQL phân vùng.']),
    },
    {
      name: 'ClickEvent',
      fields: ['code VARCHAR(7)', 'clicked_at TIMESTAMP', 'country CHAR(2)', 'referrer TEXT'],
      note: text(['Appended to a queue and counted later, never written on the redirect path.', 'Được ghi nối vào hàng đợi và đếm sau, không bao giờ ghi ngay trên luồng chuyển hướng.']),
    },
  ],

  architecture: prose(
    [
      'Two paths share one store. Creating a link goes through the load balancer to the link service, which takes the next ID from a block it reserved from the ID allocator, turns it into a code and inserts the row.',
      'A redirect goes to the redirect service, which looks the code up in Redis and falls back to the links database on a miss. It answers at once and drops a click event onto a queue; a separate worker counts clicks in the background, so analytics never slows a redirect down.',
    ],
    [
      'Hai luồng dùng chung một kho dữ liệu. Tạo liên kết đi qua bộ cân bằng tải tới dịch vụ liên kết; dịch vụ này lấy ID kế tiếp trong khối ID đã xin trước từ bộ cấp ID, đổi thành mã rồi chèn bản ghi.',
      'Chuyển hướng đi tới dịch vụ chuyển hướng, nơi tra mã trong Redis và chỉ đọc cơ sở dữ liệu liên kết khi trượt cache. Dịch vụ trả lời ngay rồi thả một sự kiện lượt nhấp vào hàng đợi; một tiến trình riêng đếm lượt nhấp ở phía sau, nên việc thống kê không bao giờ làm chậm chuyển hướng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Browsers', kind: 'client', x: 0, y: 1 },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1, y: 1 },
      { id: 'redirect', label: 'Redirect service', kind: 'service', x: 2, y: 1, detail: ['GET /{code}'] },
      { id: 'cache', label: 'Redis', kind: 'cache', x: 2, y: 0, detail: ['hot codes, LRU'] },
      { id: 'links', label: 'Link service', kind: 'service', x: 2, y: 2, detail: ['POST /v1/links'] },
      { id: 'db', label: 'Links DB', kind: 'database', x: 3.2, y: 1.5, detail: ['sharded by code'] },
      { id: 'ids', label: 'ID allocator', kind: 'service', x: 3.2, y: 2.6, detail: ['blocks of 10,000'] },
      { id: 'clicks', label: 'Click events', kind: 'queue', x: 3.2, y: 0 },
      { id: 'counter', label: 'Click counter', kind: 'service', x: 4.4, y: 0 },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request', label: 'GET /5v1ymHu' },
      { from: 'lb', to: 'redirect', kind: 'request' },
      { from: 'lb', to: 'links', kind: 'request', label: 'POST' },
      { from: 'redirect', to: 'cache', kind: 'data', label: 'code → URL' },
      { from: 'redirect', to: 'db', kind: 'data', label: 'on miss' },
      { from: 'redirect', to: 'clicks', kind: 'async', label: 'click' },
      { from: 'clicks', to: 'counter', kind: 'async' },
      { from: 'links', to: 'db', kind: 'data', label: 'insert' },
      { from: 'links', to: 'ids', kind: 'request', label: 'next block' },
    ],
  },

  deep_dives: [
    {
      title: text(['Generating codes', 'Sinh mã']),
      body: prose(
        [
          'The simplest safe source of codes is a counter. A central allocator hands each link-service instance a block of, say, 10,000 IDs; the instance uses them up locally and asks for another block, so the allocator sees a few requests a minute instead of 40 a second. Converting an ID to base 62 (digits, lowercase and uppercase letters) gives seven characters for anything up to 3.5 trillion.',
          'Raw counters produce neighbouring codes, which lets anyone walk through every link. Multiplying the ID by a large number that shares no factor with 62⁷ reorders the codes without ever creating a collision, as the code sample shows. This hides the order from a casual eye; if codes must be truly unguessable, use a keyed permutation such as a small Feistel cipher, or random codes with a uniqueness check.',
        ],
        [
          'Nguồn mã đơn giản mà an toàn nhất là một bộ đếm. Bộ cấp ID trung tâm giao cho mỗi phiên bản dịch vụ liên kết một khối, chẳng hạn 10.000 ID; phiên bản đó dùng dần tại chỗ rồi mới xin khối mới, nên bộ cấp chỉ nhận vài yêu cầu mỗi phút thay vì 40 yêu cầu mỗi giây. Đổi ID sang hệ 62 (chữ số, chữ thường và chữ hoa) cho ra bảy ký tự với mọi số tới 3.500 tỷ.',
          'Bộ đếm nguyên bản sinh ra các mã liền kề, khiến ai cũng có thể dò lần lượt mọi liên kết. Nhân ID với một số lớn không có ước chung với 62⁷ sẽ xáo thứ tự các mã mà không bao giờ gây trùng, như đoạn mã mẫu minh họa. Cách này che được thứ tự trước mắt người thường; nếu mã phải thật sự không đoán được, hãy dùng một hoán vị có khóa như mật mã Feistel nhỏ, hoặc mã ngẫu nhiên kèm kiểm tra trùng.',
        ],
      ),
    },
    {
      title: text(['301 or 302?', '301 hay 302?']),
      body: prose(
        [
          'A 301 (moved permanently) is cached by browsers, so a second click never reaches the service. That saves load and latency, but those clicks are never counted and the destination can never be changed for that browser.',
          'A 302 (found) sends every click through the service, which costs more but keeps analytics accurate and lets owners fix or disable a link. Most commercial shorteners choose 302 for that reason; a shortener used only internally may prefer 301.',
        ],
        [
          'Mã 301 (chuyển vĩnh viễn) được trình duyệt lưu lại, nên lần nhấp thứ hai không còn đi qua dịch vụ. Cách này đỡ tải và giảm độ trễ, nhưng những lượt nhấp đó không bao giờ được đếm và đích đến không thể đổi lại với trình duyệt ấy.',
          'Mã 302 (tìm thấy) đưa mọi lượt nhấp đi qua dịch vụ, tốn hơn nhưng giữ thống kê chính xác và cho chủ sở hữu sửa hoặc vô hiệu hóa liên kết. Phần lớn dịch vụ rút gọn thương mại chọn 302 vì lý do đó; dịch vụ chỉ dùng nội bộ có thể chọn 301.',
        ],
      ),
    },
    {
      title: text(['Keeping redirects fast', 'Giữ chuyển hướng luôn nhanh']),
      body: prose(
        [
          'Link popularity is heavily skewed: a few links are opened millions of times while most are opened once or twice. An LRU cache of about 10 GB therefore answers the large majority of redirects from memory. Because a link’s destination rarely changes, entries can live for hours, and an edit or takedown simply deletes the key.',
          'Unknown codes need care too. A scanner trying random codes would miss the cache every time and hammer the database, so cache the “not found” answer for a minute and rate-limit clients that produce many 404s.',
        ],
        [
          'Mức độ phổ biến của liên kết lệch rất mạnh: vài liên kết được mở hàng triệu lần trong khi đa số chỉ được mở một hai lần. Vì vậy một cache LRU khoảng 10 GB trả lời được phần lớn lượt chuyển hướng ngay từ bộ nhớ. Đích đến của liên kết hiếm khi đổi, nên mục cache có thể sống hàng giờ; khi sửa hay gỡ liên kết thì chỉ cần xóa khóa.',
          'Mã không tồn tại cũng cần để ý. Một công cụ dò mã ngẫu nhiên sẽ trượt cache mọi lần và dồn tải vào cơ sở dữ liệu, nên hãy lưu cả câu trả lời “không tìm thấy” trong một phút và giới hạn tốc độ những client gây ra nhiều lỗi 404.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Vietnamese writers often published under a pen name. Nguyễn Khắc Hiếu wrote as Tản Đà and Trần Tế Xương as Tú Xương. The short name is easy to remember and pass on, and anyone who hears it knows exactly whose work is meant. A short link works the same way: the code is the pen name, the long URL is the full name and address of the work, and the links table is the register that ties one to the other.',
      'A pen name must be unique among the writers of its time or readers send praise to the wrong person, just as two links must never share a code. The most famous pen names are recalled instantly without opening any register, which is the cache; an obscure one sends the reader to the library, which is the cache miss.',
    ],
    [
      'Nhiều nhà văn Việt Nam in tác phẩm dưới bút hiệu. Nguyễn Khắc Hiếu viết với tên Tản Đà, Trần Tế Xương được biết tới là Tú Xương. Tên ngắn dễ nhớ, dễ truyền miệng, và ai nghe cũng biết chính xác đó là tác phẩm của ai. Liên kết ngắn cũng vậy: mã là bút hiệu, URL dài là họ tên đầy đủ cùng địa chỉ của tác phẩm, còn bảng liên kết là cuốn sổ ghi ai ứng với ai.',
      'Một bút hiệu phải là duy nhất giữa các nhà văn cùng thời, nếu không người đọc sẽ khen nhầm người, cũng như hai liên kết không bao giờ được dùng chung một mã. Những bút hiệu nổi tiếng nhất được nhớ ra ngay mà không cần lật sổ, đó là cache; còn bút hiệu ít người biết buộc người đọc phải ra thư viện tra, đó là trượt cache.',
    ],
  ),

  tradeoffs: [
    table(
      ['Ways to generate a code', 'Các cách sinh mã'],
      [['Approach', 'Cách làm'], ['Strengths', 'Điểm mạnh'], ['Weaknesses', 'Điểm yếu']],
      [
        [['Counter + base 62', 'Bộ đếm + hệ 62'], ['Shortest codes, never collides', 'Mã ngắn nhất, không bao giờ trùng'], ['Needs an allocator; must be scrambled to hide the order', 'Cần bộ cấp ID; phải xáo trộn để giấu thứ tự']],
        [['Hash of the URL, first 7 characters', 'Băm URL, lấy 7 ký tự đầu'], ['Same URL gives the same code without a lookup', 'Cùng URL cho cùng mã mà không cần tra cứu'], ['Collisions are possible and must be detected and retried', 'Có thể trùng, phải phát hiện và thử lại']],
        [['Random 7 characters', '7 ký tự ngẫu nhiên'], ['Unguessable, no coordination', 'Không đoán được, không cần phối hợp'], ['Every insert must check for a collision', 'Mỗi lần chèn đều phải kiểm tra trùng']],
      ],
    ),
    table(
      ['Redirect status codes', 'Mã trạng thái chuyển hướng'],
      [['Status', 'Mã'], ['Browser behaviour', 'Trình duyệt xử lý'], ['Best for', 'Phù hợp khi']],
      [
        [['301 Moved Permanently', '301 Moved Permanently'], ['Remembers it and skips the service next time', 'Ghi nhớ và lần sau bỏ qua dịch vụ'], ['Lowest load when analytics do not matter', 'Cần tải thấp nhất và không cần thống kê']],
        [['302 Found', '302 Found'], ['Asks the service on every click', 'Hỏi dịch vụ ở mỗi lượt nhấp'], ['Accurate counts and editable links', 'Cần đếm chính xác và sửa được liên kết']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Exposing raw counter values as codes, so anyone can walk through every link, including private ones.',
      'Choosing 301 and later needing click analytics: browsers already remember the old redirect.',
      'Writing a click row to the database inside the redirect, which turns the busiest path into a write path.',
      'Ignoring abuse: shorteners hide phishing pages, so check destinations against block lists and support takedowns.',
      'Not caching misses, which lets a code scanner bypass the cache and hit the database on every request.',
    ]],
    [[
      'Dùng thẳng giá trị bộ đếm làm mã, khiến ai cũng dò được mọi liên kết, kể cả liên kết riêng tư.',
      'Chọn 301 rồi sau đó mới cần thống kê lượt nhấp: trình duyệt đã nhớ chuyển hướng cũ.',
      'Ghi một dòng lượt nhấp vào cơ sở dữ liệu ngay trong lúc chuyển hướng, biến luồng bận nhất thành luồng ghi.',
      'Bỏ qua chuyện lạm dụng: dịch vụ rút gọn hay bị dùng để giấu trang lừa đảo, nên cần đối chiếu đích đến với danh sách chặn và hỗ trợ gỡ bỏ.',
      'Không lưu cache cho lượt trượt, để công cụ dò mã vượt qua cache và đánh vào cơ sở dữ liệu ở mọi yêu cầu.',
    ]],
  ),

  related: ['unique-ids', 'caching', 'key-value-store', 'rate-limiting', 'sharding'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
