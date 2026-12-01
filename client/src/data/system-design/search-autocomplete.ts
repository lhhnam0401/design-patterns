import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/search-autocomplete.py?raw'
import typescript from './code/search-autocomplete.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'Search autocomplete suggests completions while the user is still typing: after “ph” it offers “phở bò”, “phở gà” and “phố cổ hà nội”. Suggestions must appear between keystrokes, so the whole round trip has a budget of about 100 ms, and the service answers far more requests than search itself, since every pause while typing can trigger one.',
      'The usual design precomputes the answers. Query logs are aggregated offline into popularity counts, a trie is built in which every prefix already knows its best completions, and the online service only has to walk a few characters down that trie in memory.',
    ],
    [
      'Gợi ý tìm kiếm (autocomplete) đưa ra các cụm hoàn chỉnh trong lúc người dùng còn đang gõ: sau “ph” nó gợi ý “phở bò”, “phở gà” và “phố cổ hà nội”. Gợi ý phải hiện ra giữa hai lần gõ phím, nên cả vòng khứ hồi chỉ có khoảng 100 ms, và dịch vụ này trả lời nhiều yêu cầu hơn hẳn chính chức năng tìm kiếm, vì mỗi lần ngừng gõ đều có thể kích hoạt một yêu cầu.',
      'Thiết kế thường gặp là tính sẵn câu trả lời. Log truy vấn được tổng hợp ngoại tuyến thành số đếm mức độ phổ biến, một cây trie được dựng sao cho mỗi tiền tố đã biết sẵn những cụm hoàn chỉnh tốt nhất của nó, và dịch vụ trực tuyến chỉ cần đi xuống vài ký tự trên cây đó ngay trong bộ nhớ.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Return the five most popular completions for a prefix.',
        'Rank by how often each query was searched recently.',
        'Work with and without Vietnamese diacritics: “pho” should suggest “phở”.',
        'Never suggest offensive or blocked phrases.',
      ]],
      [[
        'Trả về năm cụm hoàn chỉnh phổ biến nhất cho một tiền tố.',
        'Xếp hạng theo số lần mỗi truy vấn được tìm gần đây.',
        'Hoạt động với cả chữ có dấu và không dấu: gõ “pho” phải gợi ý được “phở”.',
        'Không bao giờ gợi ý những cụm từ phản cảm hoặc bị chặn.',
      ]],
    ),
    non_functional: prose(
      [[
        'Server latency under 20 ms at p99, so the round trip stays near 100 ms.',
        'High availability; if suggestions fail, search must still work.',
        'New popular queries appear within an hour.',
        'Scales to tens of thousands of requests a second.',
      ]],
      [[
        'Độ trễ phía máy chủ dưới 20 ms ở p99, để cả vòng khứ hồi quanh mức 100 ms.',
        'Tính sẵn sàng cao; gợi ý có lỗi thì tìm kiếm vẫn phải chạy.',
        'Truy vấn mới nổi xuất hiện trong vòng một giờ.',
        'Mở rộng tới hàng chục nghìn yêu cầu mỗi giây.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Suggestion requests', 'Yêu cầu gợi ý'], ['6,000 / s', '6.000 / giây'], ['10 million users × 10 searches × 6 requests ÷ 10⁵ s; 12,000 / s at peak.', '10 triệu người dùng × 10 lần tìm × 6 yêu cầu ÷ 10⁵ giây; 12.000 / giây lúc cao điểm.']),
      figure(['Distinct queries kept', 'Số truy vấn riêng biệt được giữ'], ['~10 million', '~10 triệu'], ['Rare queries below a minimum count are dropped.', 'Truy vấn hiếm dưới một ngưỡng tối thiểu bị bỏ.']),
      figure(['Trie in memory', 'Cây trie trong bộ nhớ'], ['a few GB', 'vài GB'], ['Small enough for every server to hold a full copy.', 'Đủ nhỏ để mỗi máy chủ giữ trọn một bản.']),
      figure(['Query log', 'Log truy vấn'], ['~5 GB / day', '~5 GB / ngày'], ['100 million searches × 50 bytes.', '100 triệu lượt tìm × 50 byte.']),
    ],
    notes: prose(
      [
        'Six requests per search assumes the client waits for a short pause before asking; without it, every keystroke would be a request and the load would double. The trie fits in memory on each server, so the service scales simply by adding identical replicas behind a load balancer.',
      ],
      [
        'Sáu yêu cầu cho mỗi lượt tìm là với giả định client chờ một khoảng ngừng ngắn rồi mới hỏi; không có điều đó, mỗi lần gõ phím là một yêu cầu và tải sẽ tăng gấp đôi. Cây trie vừa bộ nhớ của mỗi máy chủ, nên dịch vụ mở rộng đơn giản bằng cách thêm các bản sao giống hệt nhau sau bộ cân bằng tải.',
      ],
    ),
  },

  api: [
    { signature: 'GET /v1/suggest?q=ph&limit=5 → { suggestions[] }', purpose: text(['Returns completions for the prefix; cacheable for a few minutes.', 'Trả về các cụm hoàn chỉnh cho tiền tố; được phép cache vài phút.']) },
    { signature: 'POST /v1/suggest/blocklist { phrase }', purpose: text(['Removes a phrase from suggestions at once, without waiting for a rebuild.', 'Gỡ một cụm khỏi gợi ý ngay lập tức, không phải chờ dựng lại.']) },
  ],

  data_model: [
    {
      name: 'QueryCount',
      fields: ['query TEXT', 'normalized TEXT (lowercase, no diacritics)', 'count_7d BIGINT', 'updated_at TIMESTAMP'],
      note: text(['Aggregated from the query log by an hourly job; recent searches weigh more.', 'Được một tác vụ hằng giờ tổng hợp từ log truy vấn; lượt tìm gần đây có trọng số cao hơn.']),
    },
    {
      name: 'Trie snapshot',
      fields: ['prefix → top 5 (query, count)', 'version', 'built_at'],
      note: text(['Built offline, stored as a file in object storage, loaded whole into memory.', 'Được dựng ngoại tuyến, lưu thành tệp trong kho đối tượng, nạp nguyên vào bộ nhớ.']),
    },
  ],

  architecture: prose(
    [
      'Online, the browser waits for a short pause and asks for suggestions. Popular short prefixes are answered by the CDN; everything else reaches suggestion servers that hold the trie in memory and walk it in microseconds.',
      'Offline, every search is appended to a query log. An aggregator counts queries per hour with a time decay, a builder turns the counts into a new trie, and the trie is saved as a versioned snapshot in object storage. Suggestion servers load the new snapshot alongside the old one and switch over atomically, so no request ever sees a half-built trie.',
    ],
    [
      'Ở luồng trực tuyến, trình duyệt chờ một khoảng ngừng ngắn rồi xin gợi ý. Những tiền tố ngắn phổ biến được CDN trả lời; mọi thứ khác tới máy chủ gợi ý, nơi giữ cây trie trong bộ nhớ và đi trên cây chỉ trong vài micro giây.',
      'Ở luồng ngoại tuyến, mọi lượt tìm kiếm được ghi nối vào log truy vấn. Bộ tổng hợp đếm truy vấn theo giờ có tính độ suy giảm theo thời gian, bộ dựng biến số đếm thành một cây trie mới, và cây được lưu thành một bản chụp có phiên bản trong kho đối tượng. Máy chủ gợi ý nạp bản chụp mới song song với bản cũ rồi chuyển sang một cách nguyên tử, nên không yêu cầu nào thấy một cây đang dựng dở.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'user', label: 'Browser', kind: 'client', x: 0, y: 0, detail: ['waits 100 ms'] },
      { id: 'cdn', label: 'CDN', kind: 'cdn', x: 1.3, y: 0, detail: ['short prefixes'] },
      { id: 'suggest', label: 'Suggestion servers', kind: 'service', x: 2.6, y: 0, detail: ['trie in memory'] },
      { id: 'snapshot', label: 'Trie snapshots', kind: 'storage', x: 2.6, y: 1.2 },
      { id: 'builder', label: 'Trie builder', kind: 'service', x: 3.9, y: 1.2 },
      { id: 'counter', label: 'Aggregator', kind: 'service', x: 3.9, y: 2.4, detail: ['hourly, time decay'] },
      { id: 'log', label: 'Query log', kind: 'queue', x: 2.6, y: 2.4 },
      { id: 'search', label: 'Search service', kind: 'service', x: 1.3, y: 2.4 },
    ],
    edges: [
      { from: 'user', to: 'cdn', kind: 'request', label: 'q=ph' },
      { from: 'cdn', to: 'suggest', kind: 'request', label: 'miss' },
      { from: 'snapshot', to: 'suggest', kind: 'async', label: 'load new version' },
      { from: 'builder', to: 'snapshot', kind: 'data' },
      { from: 'counter', to: 'builder', kind: 'async' },
      { from: 'log', to: 'counter', kind: 'async' },
      { from: 'search', to: 'log', kind: 'async', label: 'every search' },
      { from: 'user', to: 'search', kind: 'request', label: 'search' },
    ],
  },

  deep_dives: [
    {
      title: text(['A trie with answers stored at every node', 'Cây trie lưu sẵn câu trả lời ở mọi nút']),
      body: prose(
        [
          'A trie stores queries character by character, so all queries sharing a prefix share a path. Finding the most popular completions of “ph” by visiting every query below that node would be far too slow for short prefixes, which have millions of descendants.',
          'Instead each node stores its own top five, computed when the trie is built. A lookup walks down one node per character typed and returns the list stored there: the cost depends on the length of the prefix, not on how many queries exist. The price is memory, five entries per node, and the need to rebuild rather than update in place, both acceptable for a structure rebuilt every hour. The code sample builds exactly this.',
        ],
        [
          'Cây trie lưu truy vấn theo từng ký tự, nên mọi truy vấn có chung tiền tố dùng chung một đường đi. Tìm những cụm phổ biến nhất bắt đầu bằng “ph” bằng cách duyệt mọi truy vấn dưới nút đó sẽ quá chậm với tiền tố ngắn, vốn có hàng triệu nút con cháu.',
          'Thay vào đó, mỗi nút giữ sẵn top năm của riêng nó, được tính khi dựng cây. Một lần tra chỉ đi xuống mỗi ký tự một nút rồi trả về danh sách lưu ở đó: chi phí phụ thuộc độ dài tiền tố, không phụ thuộc có bao nhiêu truy vấn. Cái giá là bộ nhớ, năm mục cho mỗi nút, và việc phải dựng lại thay vì sửa tại chỗ, cả hai đều chấp nhận được với một cấu trúc được dựng lại mỗi giờ. Đoạn mã mẫu dựng đúng cấu trúc này.',
        ],
      ),
    },
    {
      title: text(['Counting popularity and keeping it fresh', 'Đếm mức độ phổ biến và giữ cho nó mới']),
      body: prose(
        [
          'Raw all-time counts would keep last year’s trends at the top forever. Counts are therefore weighted by age, for example halving the weight of searches every week, so new interests rise quickly and old ones fade.',
          'For sudden events, such as a storm warning or a match result, an hourly rebuild may be too slow. A small streaming job can track queries rising sharply in the last few minutes and merge them into the suggestions at read time, without rebuilding the whole trie.',
        ],
        [
          'Số đếm từ trước tới nay sẽ giữ xu hướng của năm ngoái ở trên cùng mãi mãi. Vì vậy số đếm được gán trọng số theo độ cũ, chẳng hạn trọng số của lượt tìm giảm một nửa sau mỗi tuần, để mối quan tâm mới nổi lên nhanh còn mối quan tâm cũ nhạt dần.',
          'Với những sự kiện bất ngờ, như cảnh báo bão hay kết quả một trận đấu, dựng lại mỗi giờ có thể quá chậm. Một tác vụ xử lý luồng nhỏ có thể theo dõi những truy vấn tăng vọt trong vài phút qua và trộn chúng vào gợi ý lúc đọc, mà không phải dựng lại cả cây.',
        ],
      ),
    },
    {
      title: text(['Vietnamese diacritics', 'Dấu tiếng Việt']),
      body: prose(
        [
          'Many people type Vietnamese without diacritics, or the input method adds them only after a few keystrokes: “pho” may be on its way to becoming “phở”. The trie is therefore keyed on a normalised form, lowercase with diacritics removed and “đ” mapped to “d”, while each stored entry keeps the original spelling to display.',
          'When a prefix already contains diacritics, the service can prefer completions that match them exactly, so typing “phố” favours “phố cổ hà nội” over “phở bò”. All text should be normalised to one Unicode form before comparison, because the same letter can be encoded in more than one way.',
        ],
        [
          'Nhiều người gõ tiếng Việt không dấu, hoặc bộ gõ chỉ thêm dấu sau vài lần gõ phím: “pho” có thể đang trên đường trở thành “phở”. Vì vậy cây trie dùng khóa ở dạng đã chuẩn hóa, viết thường, bỏ dấu và chuyển “đ” thành “d”, trong khi mỗi mục được lưu vẫn giữ cách viết gốc để hiển thị.',
          'Khi tiền tố đã có dấu, dịch vụ có thể ưu tiên những cụm khớp đúng dấu ấy, nên gõ “phố” sẽ ưu tiên “phố cổ hà nội” hơn “phở bò”. Mọi văn bản nên được chuẩn hóa về một dạng Unicode trước khi so sánh, vì cùng một chữ cái có thể được mã hóa theo nhiều cách.',
        ],
      ),
    },
    {
      title: text(['Keeping suggestions safe', 'Giữ gợi ý luôn an toàn']),
      body: prose(
        [
          'Suggestions are words the product puts in front of users, so they need curation. Queries containing blocked terms are removed when the trie is built, and a small blocklist checked at read time removes anything urgent before the next build. Queries that look personal, such as phone numbers or full names typed by only a handful of people, are dropped by requiring a minimum count from many different users.',
        ],
        [
          'Gợi ý là những từ ngữ mà sản phẩm đặt trước mắt người dùng, nên cần được chọn lọc. Truy vấn chứa từ bị chặn được loại bỏ khi dựng cây, và một danh sách chặn nhỏ được kiểm tra lúc đọc để gỡ ngay những gì khẩn cấp trước lần dựng tiếp theo. Truy vấn trông như thông tin cá nhân, như số điện thoại hay họ tên đầy đủ chỉ một vài người gõ, bị loại bằng cách đòi hỏi số đếm tối thiểu đến từ nhiều người dùng khác nhau.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'In Vietnamese conversation, someone says the first half of a proverb, “Uống nước…”, and everyone listening finishes it: “…nhớ nguồn”, remember the source when you drink the water. Listeners can do that instantly because the saying is popular and they have heard it many times; nobody searches their memory through every proverb they know. That is a trie with the best completions already stored at each prefix.',
      'The more often a saying is used, the faster people complete it, and a brand-new expression takes a while before everyone can finish it, just as a new query needs a rebuild before it appears in suggestions.',
    ],
    [
      'Trong trò chuyện, một người nói nửa đầu câu tục ngữ, “Uống nước…”, và ai nghe cũng nối được: “…nhớ nguồn”. Người nghe làm được ngay vì câu ấy phổ biến và họ đã nghe nhiều lần; chẳng ai lục trí nhớ qua mọi câu tục ngữ mình biết. Đó là cây trie đã lưu sẵn những cụm hoàn chỉnh tốt nhất ở mỗi tiền tố.',
      'Câu nói càng hay được dùng thì người ta càng nối nhanh, còn một cách nói mới toanh phải mất một thời gian mới ai cũng nối được, cũng như một truy vấn mới cần một lần dựng lại mới xuất hiện trong gợi ý.',
    ],
  ),

  tradeoffs: [
    table(
      ['Where the top completions come from', 'Top gợi ý lấy từ đâu'],
      [['Approach', 'Cách làm'], ['Lookup cost', 'Chi phí tra cứu'], ['Freshness', 'Độ mới'], ['Memory', 'Bộ nhớ']],
      [
        [['Scan the subtree per request', 'Quét cây con ở mỗi yêu cầu'], ['High for short prefixes', 'Cao với tiền tố ngắn'], ['Immediate', 'Tức thì'], ['Lowest', 'Thấp nhất']],
        [['Top-k stored at every node', 'Lưu top-k ở mọi nút'], ['Prefix length only', 'Chỉ theo độ dài tiền tố'], ['At each rebuild', 'Theo mỗi lần dựng lại'], ['Higher', 'Cao hơn']],
        [['Top-k plus a trending overlay', 'Top-k cộng lớp xu hướng'], ['Prefix length plus a small merge', 'Theo độ dài tiền tố cộng một lần trộn nhỏ'], ['Minutes for trending queries', 'Vài phút với truy vấn đang nổi'], ['Higher', 'Cao hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Sending a request on every keystroke without waiting for a pause, doubling the load for no benefit.',
      'Updating the live trie in place, which needs locks on the hottest path; build a new one and swap.',
      'Treating “pho” and “phở” as unrelated strings.',
      'Suggesting rare queries that reveal someone’s personal search.',
      'Caching suggestions for hours during a breaking news event, so the trend never shows.',
    ]],
    [[
      'Gửi yêu cầu ở mỗi lần gõ phím mà không chờ khoảng ngừng, tăng gấp đôi tải mà chẳng được gì.',
      'Sửa trực tiếp cây trie đang chạy, việc cần khóa ngay trên luồng nóng nhất; hãy dựng cây mới rồi tráo.',
      'Coi “pho” và “phở” là hai chuỗi không liên quan.',
      'Gợi ý những truy vấn hiếm làm lộ nội dung tìm kiếm riêng tư của ai đó.',
      'Cache gợi ý hàng giờ giữa lúc có tin nóng, khiến xu hướng không bao giờ hiện ra.',
    ]],
  ),

  related: ['indexing', 'caching', 'cdn', 'event-streaming', 'web-crawler'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
