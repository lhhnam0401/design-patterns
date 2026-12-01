import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A news feed shows each user the recent posts of the people they follow, newest or most relevant first. It is the home screen of most social apps, so it is read constantly: far more often than anyone posts.',
      'The central question is when to assemble each feed. Building it at read time is simple but slow for users who follow many accounts; building it at write time is fast to read but explodes when someone with millions of followers posts. Real systems combine both.',
    ],
    [
      'Bảng tin (news feed) cho mỗi người dùng thấy các bài đăng gần đây của những người họ theo dõi, mới nhất hoặc liên quan nhất lên trước. Đó là màn hình chính của phần lớn ứng dụng mạng xã hội, nên được đọc liên tục: thường xuyên hơn hẳn việc ai đó đăng bài.',
      'Câu hỏi trung tâm là dựng bảng tin vào lúc nào. Dựng lúc đọc thì đơn giản nhưng chậm với người theo dõi nhiều tài khoản; dựng lúc ghi thì đọc nhanh nhưng bùng nổ khi một người có hàng triệu người theo dõi đăng bài. Hệ thống thật kết hợp cả hai.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Publish a post with text and images.',
        'Show a home feed of posts from followed accounts, paginated as the user scrolls.',
        'Follow and unfollow accounts.',
        'Rank by recency, with room for relevance ranking later.',
      ]],
      [[
        'Đăng bài kèm chữ và ảnh.',
        'Hiển thị bảng tin gồm bài đăng của các tài khoản đang theo dõi, phân trang khi người dùng cuộn.',
        'Theo dõi và bỏ theo dõi tài khoản.',
        'Xếp theo độ mới, chừa chỗ để sau này xếp theo mức liên quan.',
      ]],
    ),
    non_functional: prose(
      [[
        'Feed loads within 300 ms at p99.',
        'A new post appears in followers’ feeds within a few seconds.',
        'Feeds may be eventually consistent; a post showing up a little late is acceptable.',
        'Highly available: a broken home screen is a broken app.',
      ]],
      [[
        'Bảng tin tải xong trong 300 ms ở p99.',
        'Bài mới xuất hiện trong bảng tin của người theo dõi sau vài giây.',
        'Bảng tin được phép nhất quán cuối cùng; bài đăng hiện ra muộn một chút là chấp nhận được.',
        'Tính sẵn sàng cao: màn hình chính hỏng là cả ứng dụng hỏng.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Feed reads', 'Lượt đọc bảng tin'], ['5,000 / s', '5.000 / giây'], ['50 million daily users × 10 opens ÷ 10⁵ s; 10,000 / s at peak.', '50 triệu người dùng mỗi ngày × 10 lần mở ÷ 10⁵ giây; 10.000 / giây lúc cao điểm.']),
      figure(['New posts', 'Bài đăng mới'], ['100 / s', '100 / giây'], ['10 million a day.', '10 triệu mỗi ngày.']),
      figure(['Feed inserts with fan-out on write', 'Lượt chèn bảng tin khi fan-out lúc ghi'], ['20,000 / s', '20.000 / giây'], ['10 million posts × 200 followers on average.', '10 triệu bài × trung bình 200 người theo dõi.']),
      figure(['Feed cache', 'Cache bảng tin'], ['~200 GB', '~200 GB'], ['500 post IDs × 8 bytes for each of 50 million users.', '500 mã bài × 8 byte cho mỗi người trong 50 triệu người dùng.']),
    ],
    notes: prose(
      [
        'Reads outnumber posts fifty to one, so the design should make reading cheap even if writing becomes more expensive. Storing only post IDs in each feed keeps the cache small enough to hold every active user’s feed in memory.',
      ],
      [
        'Lượt đọc gấp năm mươi lần số bài đăng, nên thiết kế phải làm cho việc đọc thật rẻ, kể cả khi việc ghi đắt hơn. Chỉ lưu mã bài trong mỗi bảng tin giúp cache đủ nhỏ để giữ bảng tin của mọi người dùng đang hoạt động trong bộ nhớ.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/posts { text, media_ids[] } → 201 { post_id }', purpose: text(['Publishes a post; images are uploaded first and referenced by ID.', 'Đăng một bài; ảnh được tải lên trước rồi tham chiếu theo mã.']) },
    { signature: 'GET /v1/feed?cursor={opaque} → { posts[], next_cursor }', purpose: text(['Returns the next page of the home feed.', 'Trả về trang tiếp theo của bảng tin.']) },
    { signature: 'PUT /v1/users/{id}/followers/me', purpose: text(['Follows an account; DELETE on the same path unfollows.', 'Theo dõi một tài khoản; DELETE trên cùng đường dẫn để bỏ theo dõi.']) },
  ],

  data_model: [
    {
      name: 'Post',
      fields: ['post_id BIGINT (time-ordered)', 'author_id BIGINT', 'text TEXT', 'media_urls TEXT[]', 'created_at TIMESTAMP'],
    },
    {
      name: 'Follow',
      fields: ['follower_id BIGINT', 'followee_id BIGINT', 'created_at TIMESTAMP'],
      note: text(['Indexed both ways: who I follow, and who follows me.', 'Đánh chỉ mục theo cả hai chiều: tôi theo dõi ai, và ai theo dõi tôi.']),
    },
    {
      name: 'Feed (cache)',
      fields: ['user_id → list of post_id, newest first, capped at 500'],
      note: text(['Only IDs; the posts themselves are fetched from the post cache when a page is shown.', 'Chỉ chứa mã; nội dung bài được lấy từ cache bài viết khi hiển thị trang.']),
    },
  ],

  architecture: prose(
    [
      'Writing: the post service saves the post and publishes a “new post” event. Fan-out workers look up the author’s followers in the follow graph and push the post ID onto each follower’s feed list in the cache, skipping authors with huge followings.',
      'Reading: the feed service takes the user’s cached list of IDs, merges in recent posts from any very popular accounts they follow, fetches the posts from the post cache and returns one page with a cursor for the next.',
    ],
    [
      'Luồng ghi: dịch vụ bài viết lưu bài rồi phát sự kiện “có bài mới”. Các tiến trình fan-out tra người theo dõi của tác giả trong đồ thị theo dõi và đẩy mã bài vào danh sách bảng tin của từng người theo dõi trong cache, bỏ qua những tác giả có lượng người theo dõi khổng lồ.',
      'Luồng đọc: dịch vụ bảng tin lấy danh sách mã đã lưu sẵn của người dùng, trộn thêm bài mới của những tài khoản rất nổi tiếng mà họ theo dõi, lấy nội dung bài từ cache bài viết rồi trả về một trang kèm con trỏ (cursor) cho trang sau.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'author', label: 'Author', kind: 'client', x: 0, y: 0 },
      { id: 'posts', label: 'Post service', kind: 'service', x: 1.3, y: 0 },
      { id: 'postsDb', label: 'Posts DB', kind: 'database', x: 2.6, y: 0 },
      { id: 'events', label: 'New posts', kind: 'queue', x: 1.3, y: 1.1 },
      { id: 'fanout', label: 'Fan-out workers', kind: 'service', x: 2.6, y: 1.1 },
      { id: 'graph', label: 'Follow graph', kind: 'database', x: 3.9, y: 1.1 },
      { id: 'reader', label: 'Reader', kind: 'client', x: 0, y: 2.2 },
      { id: 'feed', label: 'Feed service', kind: 'service', x: 1.3, y: 2.2 },
      { id: 'feedCache', label: 'Feed cache', kind: 'cache', x: 2.6, y: 2.2, detail: ['user → post IDs'] },
    ],
    edges: [
      { from: 'author', to: 'posts', kind: 'request', label: 'POST /posts' },
      { from: 'posts', to: 'postsDb', kind: 'data' },
      { from: 'posts', to: 'events', kind: 'async' },
      { from: 'events', to: 'fanout', kind: 'async' },
      { from: 'fanout', to: 'graph', kind: 'data', label: 'followers' },
      { from: 'fanout', to: 'feedCache', kind: 'data', label: 'push IDs' },
      { from: 'reader', to: 'feed', kind: 'request', label: 'GET /feed' },
      { from: 'feed', to: 'feedCache', kind: 'data' },
    ],
  },

  deep_dives: [
    {
      title: text(['Fan-out on write or on read', 'Fan-out lúc ghi hay lúc đọc']),
      body: prose(
        [
          'With fan-out on write, publishing a post inserts its ID into every follower’s feed. Reading is then a single cache lookup, but an account with ten million followers turns one post into ten million inserts, and most of those followers may never open the app that day.',
          'With fan-out on read, nothing happens at publish time; the feed is assembled on request by fetching recent posts from every followed account and merging them. Writes are cheap, but a user following two thousand accounts makes every feed load slow.',
          'The hybrid uses push for ordinary accounts and pull for the few accounts above a follower threshold. At read time the service merges the precomputed list with the latest posts of the celebrities the user follows, which are few and heavily cached.',
        ],
        [
          'Với fan-out lúc ghi, đăng một bài nghĩa là chèn mã bài vào bảng tin của mọi người theo dõi. Khi đó đọc chỉ là một lần tra cache, nhưng một tài khoản có mười triệu người theo dõi biến một bài thành mười triệu lượt chèn, mà phần lớn những người đó có khi không mở ứng dụng trong ngày.',
          'Với fan-out lúc đọc, không có gì xảy ra lúc đăng; bảng tin được ghép khi có yêu cầu bằng cách lấy bài mới của mọi tài khoản đang theo dõi rồi trộn lại. Ghi thì rẻ, nhưng một người theo dõi hai nghìn tài khoản sẽ khiến mỗi lần tải bảng tin đều chậm.',
          'Cách lai dùng đẩy cho tài khoản bình thường và kéo cho số ít tài khoản vượt một ngưỡng người theo dõi. Lúc đọc, dịch vụ trộn danh sách đã tính sẵn với bài mới nhất của những người nổi tiếng mà người dùng theo dõi, vốn ít và được cache rất kỹ.',
        ],
      ),
    },
    {
      title: text(['Pagination that stays stable', 'Phân trang không bị xô lệch']),
      body: prose(
        [
          'Offset pagination, “give me items 20 to 40”, breaks on a live feed: new posts push everything down, so the next page repeats items the user just saw. Instead each page returns an opaque cursor that encodes the last post ID shown; the next request asks for posts older than that ID. Because post IDs are time-ordered, this is a fast range read and never repeats or skips a post.',
        ],
        [
          'Phân trang theo vị trí, kiểu “cho tôi mục 20 tới 40”, hỏng trên một bảng tin đang chạy: bài mới đẩy mọi thứ xuống dưới, nên trang sau lặp lại những mục người dùng vừa xem. Thay vào đó, mỗi trang trả về một con trỏ mờ chứa mã của bài cuối cùng đã hiển thị; yêu cầu tiếp theo xin những bài cũ hơn mã đó. Vì mã bài sắp theo thời gian, đây là một lần đọc theo khoảng rất nhanh và không bao giờ lặp hay bỏ sót bài nào.',
        ],
      ),
    },
    {
      title: text(['Keeping the read path fast', 'Giữ luồng đọc luôn nhanh']),
      body: prose(
        [
          'A page needs about twenty posts, so the feed service fetches them from the post cache in one batched request rather than twenty separate ones. Images are served from a CDN in several sizes, so a phone never downloads a desktop-sized photo.',
          'Feeds of users who have not opened the app for weeks are dropped from the cache and rebuilt by pulling on their next visit, which keeps memory focused on active users.',
        ],
        [
          'Một trang cần khoảng hai mươi bài, nên dịch vụ bảng tin lấy chúng từ cache bài viết trong một yêu cầu gộp thay vì hai mươi yêu cầu riêng. Ảnh được phục vụ qua CDN với nhiều kích thước, để điện thoại không bao giờ phải tải ảnh cỡ màn hình máy tính.',
          'Bảng tin của những người đã nhiều tuần không mở ứng dụng bị bỏ khỏi cache và được dựng lại bằng cách kéo ở lần ghé tiếp theo, giúp bộ nhớ chỉ dành cho người dùng đang hoạt động.',
        ],
      ),
    },
    {
      title: text(['Ranking beyond recency', 'Xếp hạng không chỉ theo độ mới']),
      body: prose(
        [
          'A purely chronological feed is easy to explain but buries posts from close friends under a flood from busy accounts. Ranking adds a scoring step at read time: take a few hundred candidate posts from the precomputed list, score each with signals such as the reader’s past interactions with the author, the post’s early engagement and its age, then return the best twenty.',
          'Because scoring runs on every feed load, the model must be cheap, and the features it needs should be precomputed and cached. Keeping the candidate list the same as for the chronological feed means ranking can be switched on gradually and compared against it.',
        ],
        [
          'Bảng tin thuần theo thời gian thì dễ giải thích, nhưng chôn vùi bài của bạn thân dưới cơn lũ bài từ những tài khoản đăng liên tục. Xếp hạng thêm một bước chấm điểm lúc đọc: lấy vài trăm bài ứng viên từ danh sách đã tính sẵn, chấm điểm từng bài bằng các tín hiệu như mức người đọc từng tương tác với tác giả, lượt tương tác sớm của bài và độ cũ của bài, rồi trả về hai mươi bài tốt nhất.',
          'Vì việc chấm điểm chạy ở mỗi lần tải bảng tin, mô hình phải rẻ, và các đặc trưng nó cần nên được tính sẵn và cache. Giữ danh sách ứng viên giống hệt bảng tin theo thời gian giúp bật dần việc xếp hạng và so sánh được với cách cũ.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'Villages once posted news on a board at the communal house, and anyone passing by read whatever had been pinned since their last visit, newest on top. Now imagine messengers who copy each notice onto a small board at every subscriber’s gate: reading becomes instant, because the news is already at home. That is fan-out on write.',
      'For the village chief, whose notices every household wants, running to every gate is impossible, so his notices stay on the board at the communal house and everyone glances at it on the way past: fan-out on read for celebrity accounts. A household’s own board shows both, which is exactly the hybrid feed.',
    ],
    [
      'Ngày xưa, làng dán tin trên bảng ở đình, và ai đi ngang qua thì đọc những gì đã được dán từ lần trước mình ghé, tin mới nhất ở trên cùng. Giờ hãy hình dung những người đưa tin chép từng thông báo lên một tấm bảng nhỏ ở cổng nhà mỗi người đăng ký: đọc trở nên tức thì, vì tin đã có sẵn ở nhà. Đó là fan-out lúc ghi.',
      'Với ông trưởng làng, người mà nhà nào cũng muốn đọc thông báo, chạy tới từng cổng là điều không thể, nên thông báo của ông vẫn dán trên bảng ở đình và mọi người liếc qua khi đi ngang: đó là fan-out lúc đọc cho tài khoản nổi tiếng. Tấm bảng của mỗi nhà hiện cả hai loại, đúng như bảng tin kiểu lai.',
    ],
  ),

  tradeoffs: [
    table(
      ['Fan-out strategies', 'Các chiến lược fan-out'],
      [['Strategy', 'Chiến lược'], ['Reads', 'Đọc'], ['Writes', 'Ghi'], ['Weak spot', 'Điểm yếu']],
      [
        [['On write (push)', 'Lúc ghi (đẩy)'], ['One cache lookup', 'Một lần tra cache'], ['One insert per follower', 'Mỗi người theo dõi một lượt chèn'], ['Celebrity posts', 'Bài của người nổi tiếng']],
        [['On read (pull)', 'Lúc đọc (kéo)'], ['Merge many accounts', 'Trộn bài của nhiều tài khoản'], ['One insert', 'Một lượt chèn'], ['Users who follow thousands', 'Người theo dõi hàng nghìn tài khoản']],
        [['Hybrid', 'Lai'], ['Cached list plus a few pulls', 'Danh sách có sẵn cộng vài lần kéo'], ['Push for most accounts', 'Đẩy cho phần lớn tài khoản'], ['Two code paths to maintain', 'Phải duy trì hai luồng mã']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Pushing a celebrity’s post into tens of millions of feeds, flooding the fan-out workers for hours.',
      'Offset-based pagination, which repeats or skips posts as new ones arrive.',
      'Storing whole posts in every feed instead of IDs, multiplying storage by the follower count.',
      'Fetching each post of a page with its own query instead of one batched lookup.',
      'Forgetting deletions and privacy changes, so a removed post lingers in cached feeds.',
    ]],
    [[
      'Đẩy bài của người nổi tiếng vào hàng chục triệu bảng tin, làm ngập các tiến trình fan-out hàng giờ liền.',
      'Phân trang theo vị trí, lặp lại hoặc bỏ sót bài khi có bài mới tới.',
      'Lưu nguyên bài trong mỗi bảng tin thay vì chỉ lưu mã, nhân dung lượng lên theo số người theo dõi.',
      'Lấy từng bài của một trang bằng một truy vấn riêng thay vì một lần tra gộp.',
      'Quên việc xóa bài và đổi quyền riêng tư, để một bài đã gỡ vẫn nằm trong các bảng tin đã cache.',
    ]],
  ),

  related: ['message-queues', 'caching', 'consistency-models', 'cdn', 'notification-system'],
}

export default article
