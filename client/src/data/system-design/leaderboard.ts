import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/leaderboard.py?raw'
import typescript from './code/leaderboard.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A real-time leaderboard ranks players by score while the scores keep changing. Showing the top ten is easy. The harder questions are the personal ones: “what is my rank among fifty million players?” and “who is just above and just below me?”, answered in milliseconds right after a match ends.',
      'The design below is for a mobile game with 50 million monthly players, a global all-time board, daily and weekly boards that reset, and boards per country and per group of friends.',
    ],
    [
      'Bảng xếp hạng thời gian thực xếp hạng người chơi theo điểm trong khi điểm liên tục thay đổi. Hiện mười người đứng đầu thì dễ. Những câu hỏi khó hơn là câu hỏi của từng người: “tôi đứng hạng mấy trong năm mươi triệu người chơi?” và “ai đứng ngay trên và ngay dưới tôi?”, phải trả lời trong vài mili giây ngay khi trận đấu vừa kết thúc.',
      'Thiết kế dưới đây dành cho một trò chơi di động có 50 triệu người chơi mỗi tháng, một bảng toàn cầu mọi thời đại, các bảng ngày và bảng tuần được đặt lại định kỳ, cùng bảng theo quốc gia và theo nhóm bạn bè.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Record a player’s score after each match; a board keeps either the best score or the running total.',
        'Show the top N players of any board.',
        'Show a player’s exact rank and the players around them.',
        'Daily and weekly boards that start fresh at a fixed time, with final standings kept for rewards.',
        'Friends boards limited to a player’s own friends.',
      ]],
      [[
        'Ghi điểm của người chơi sau mỗi trận; mỗi bảng giữ hoặc điểm cao nhất, hoặc tổng điểm cộng dồn.',
        'Hiển thị N người đứng đầu của bất kỳ bảng nào.',
        'Hiển thị chính xác hạng của một người chơi và những người đứng quanh họ.',
        'Bảng ngày và bảng tuần bắt đầu lại từ đầu vào một giờ cố định, giữ lại thứ hạng cuối cùng để trao thưởng.',
        'Bảng bạn bè chỉ gồm bạn bè của chính người chơi.',
      ]],
    ),
    non_functional: prose(
      [[
        'A score appears in the rankings within a second of the match ending.',
        'Rank queries answered within 50 ms at the 99th percentile.',
        'No score is lost; the rankings can be rebuilt from durable storage.',
        'Fair ordering of ties: the player who reached a score first ranks higher.',
      ]],
      [[
        'Điểm xuất hiện trên bảng xếp hạng trong vòng một giây sau khi trận đấu kết thúc.',
        'Truy vấn thứ hạng được trả lời trong 50 ms ở phân vị thứ 99.',
        'Không mất điểm nào; bảng xếp hạng có thể dựng lại từ kho lưu trữ bền vững.',
        'Xử lý hòa điểm công bằng: ai đạt tới số điểm đó trước thì xếp trên.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Daily active players', 'Người chơi hoạt động mỗi ngày'], ['10 million', '10 triệu'], ['20% of 50 million monthly players.', '20% của 50 triệu người chơi mỗi tháng.']),
      figure(['Score updates', 'Lượt cập nhật điểm'], ['~1,200 / s, 5,000 at peak', '~1.200 / giây, 5.000 lúc cao điểm'], ['10 million × 10 matches ÷ 86,400 s.', '10 triệu × 10 trận ÷ 86.400 giây.']),
      figure(['Rank and board reads', 'Lượt đọc thứ hạng và bảng'], ['~6,000 / s', '~6.000 / giây'], ['About five views per match: result screen, top, around me.', 'Khoảng năm lượt xem mỗi trận: màn hình kết quả, top đầu, quanh tôi.']),
      figure(['Memory for the global board', 'Bộ nhớ cho bảng toàn cầu'], ['~5 GB', '~5 GB'], ['50 million entries × about 100 bytes in a Redis sorted set.', '50 triệu mục × khoảng 100 byte trong một sorted set của Redis.']),
      figure(['Cost of one rank query', 'Chi phí một truy vấn thứ hạng'], ['~26 steps', '~26 bước'], ['log₂ of 50 million in a skip list.', 'log₂ của 50 triệu trong một skip list.']),
    ],
    notes: prose(
      [
        'The volume is modest; one Redis node handles 100,000 operations a second. What rules out a relational database is the rank query: “how many players have a higher score than mine” is a count over millions of rows, while a sorted set answers it in logarithmic time. Memory for one global board fits a single node, which keeps the design simple.',
      ],
      [
        'Lưu lượng không lớn; một nút Redis xử lý 100.000 thao tác mỗi giây. Thứ loại cơ sở dữ liệu quan hệ khỏi cuộc chơi là truy vấn thứ hạng: “có bao nhiêu người điểm cao hơn tôi” là một phép đếm trên hàng triệu dòng, trong khi sorted set trả lời trong thời gian logarit. Bộ nhớ cho một bảng toàn cầu vừa với một nút, giúp thiết kế giữ được sự đơn giản.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/scores { match_id, player_id, score } → 202', purpose: text(['Submits a verified match result. The match ID makes retries idempotent.', 'Gửi kết quả trận đã được xác minh. Mã trận khiến việc thử lại là lũy đẳng.']) },
    { signature: 'GET /v1/boards/{board}/top?n=100 → [{ rank, player, score }]', purpose: text(['The top of a board, served from a short-lived cache.', 'Phần đầu của một bảng, phục vụ từ một cache sống ngắn.']) },
    { signature: 'GET /v1/boards/{board}/players/{id}?around=5 → { rank, score, neighbours[] }', purpose: text(['A player’s rank and the players just above and below.', 'Thứ hạng của người chơi cùng những người ngay trên và ngay dưới.']) },
  ],

  data_model: [
    {
      name: 'Redis sorted set lb:{board}',
      fields: ['member: player_id', 'score: points × 2^20 + (2^20 − seconds since period start)'],
      note: text(['Encoding the time into the score makes earlier players win ties inside a single sort key.', 'Gộp thời gian vào điểm giúp người đạt trước thắng khi hòa, chỉ với một khóa sắp xếp duy nhất.']),
    },
    {
      name: 'ScoreEvent',
      fields: ['match_id UUID PRIMARY KEY', 'player_id BIGINT', 'score INT', 'board_keys TEXT[]', 'recorded_at TIMESTAMP'],
      note: text(['The durable log in the database; any board can be rebuilt by replaying it.', 'Nhật ký bền vững trong cơ sở dữ liệu; bảng nào cũng dựng lại được bằng cách đọc lại nó.']),
    },
  ],

  architecture: prose(
    [
      'Game servers report each finished match to the score service, which checks it, stores the event durably and publishes it. A ranking worker consumes the events and updates every board the player belongs to: global, daily, weekly and country, all Redis sorted sets. The leaderboard API answers top and around-me queries straight from Redis, caching the top 100 of each board for a second because everyone asks for it.',
    ],
    [
      'Máy chủ trò chơi báo mỗi trận đã xong cho dịch vụ điểm; dịch vụ này kiểm tra, lưu sự kiện bền vững rồi phát nó đi. Một tiến trình xếp hạng đọc các sự kiện và cập nhật mọi bảng mà người chơi thuộc về: toàn cầu, ngày, tuần và quốc gia, tất cả đều là sorted set trong Redis. API bảng xếp hạng trả lời truy vấn top đầu và quanh tôi trực tiếp từ Redis, và giữ cache top 100 của mỗi bảng trong một giây vì ai cũng hỏi nó.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'game', label: 'Game servers', kind: 'client', x: 0, y: 0 },
      { id: 'score', label: 'Score service', kind: 'service', x: 1.2, y: 0, detail: ['validates results'] },
      { id: 'db', label: 'Score events DB', kind: 'database', x: 1.2, y: 1.4, detail: ['durable log'] },
      { id: 'queue', label: 'Score events', kind: 'queue', x: 2.4, y: 0 },
      { id: 'worker', label: 'Ranking worker', kind: 'service', x: 3.6, y: 0, detail: ['ZINCRBY per board'] },
      { id: 'redis', label: 'Redis sorted sets', kind: 'cache', x: 3.6, y: 1.4, detail: ['global, daily, weekly'] },
      { id: 'api', label: 'Leaderboard API', kind: 'service', x: 2.4, y: 2.6, detail: ['top-100 cache, 1 s'] },
      { id: 'players', label: 'Player apps', kind: 'client', x: 1.2, y: 2.6 },
    ],
    edges: [
      { from: 'game', to: 'score', kind: 'request', label: 'match result' },
      { from: 'score', to: 'db', kind: 'data' },
      { from: 'score', to: 'queue', kind: 'async' },
      { from: 'queue', to: 'worker', kind: 'async' },
      { from: 'worker', to: 'redis', kind: 'data' },
      { from: 'players', to: 'api', kind: 'request', label: 'my rank' },
      { from: 'api', to: 'redis', kind: 'data', label: 'ZREVRANK' },
    ],
  },

  deep_dives: [
    {
      title: text(['Why a sorted set', 'Vì sao dùng sorted set']),
      body: prose(
        [
          'A Redis sorted set keeps members ordered by score in a skip list, with a hash map from member to score beside it. Adding or changing a score, finding a member’s rank and reading a range by rank all take logarithmic time, so “rank of player 42 among 50 million” costs a few dozen steps instead of a scan.',
          'Ties need a deliberate rule. Folding the time into the score, high bits for points and low bits for “how early”, gives one sort key that ranks earlier achievers first. The code sample shows the same idea with a tuple of score and arrival order, and checks that a rank computed from score buckets agrees.',
        ],
        [
          'Sorted set của Redis giữ các phần tử theo thứ tự điểm trong một skip list, bên cạnh là một bảng băm từ phần tử sang điểm. Thêm hoặc đổi điểm, tìm thứ hạng một phần tử và đọc một khoảng theo thứ hạng đều mất thời gian logarit, nên “hạng của người chơi 42 trong 50 triệu người” chỉ tốn vài chục bước thay vì quét toàn bộ.',
          'Hòa điểm cần một quy tắc có chủ ý. Gộp thời gian vào điểm, các bit cao cho điểm số và các bit thấp cho “đạt sớm bao nhiêu”, cho ra một khóa sắp xếp duy nhất xếp người đạt trước lên trên. Đoạn mã mẫu minh họa cùng ý tưởng bằng một bộ gồm điểm và thứ tự đến, và kiểm tra rằng thứ hạng tính theo các khoảng điểm cũng cho kết quả giống hệt.',
        ],
      ),
    },
    {
      title: text(['Scaling past one node', 'Mở rộng khi một nút không đủ']),
      body: prose(
        [
          'Sharding a board by player ID spreads writes but breaks ranking: a player’s global rank needs counts from every shard, and the top ten needs a merge of every shard’s top ten. That works, with one scatter-gather per query, but costs latency.',
          'Sharding by score range keeps ranks cheap: shard one holds scores above 10,000, shard two from 5,000 to 10,000, and so on. A rank is the number of players on higher shards, kept as a running count, plus the rank within one shard. Because scores are skewed, ranges must be chosen from the real distribution and rebalanced. Many games avoid the problem altogether by showing exact ranks only near the top and a percentile, such as “top 3%”, for everyone else.',
        ],
        [
          'Chia mảnh một bảng theo mã người chơi giúp rải đều lượt ghi nhưng làm hỏng việc xếp hạng: hạng toàn cầu của một người cần số đếm từ mọi mảnh, còn top mười cần gộp top mười của mọi mảnh. Cách đó vẫn chạy được, với một lần hỏi tất cả rồi gom lại cho mỗi truy vấn, nhưng tốn độ trễ.',
          'Chia mảnh theo khoảng điểm giữ cho thứ hạng rẻ: mảnh một giữ các điểm trên 10.000, mảnh hai từ 5.000 tới 10.000, và cứ thế. Thứ hạng là số người chơi ở các mảnh cao hơn, được giữ sẵn như một bộ đếm, cộng với thứ hạng bên trong một mảnh. Vì điểm phân bố lệch, các khoảng phải được chọn theo phân bố thật và cân bằng lại định kỳ. Nhiều trò chơi tránh hẳn bài toán này bằng cách chỉ hiện hạng chính xác ở gần đầu bảng, còn những người khác thấy phân vị, như “top 3%”.',
        ],
      ),
    },
    {
      title: text(['Periodic boards and friends boards', 'Bảng theo kỳ và bảng bạn bè']),
      body: prose(
        [
          'Daily and weekly boards are separate keys named by period, such as lb:daily:2026-12-03. A new period simply starts writing to a new key; the old key is frozen, its final standings are copied to the database for rewards, and it expires after a few days. Nothing has to be reset at midnight.',
          'Friends boards are small, usually under a few hundred players, so they are computed on read: fetch the friends’ scores from the global set in one pipelined call and sort them in the API. Keeping a sorted set per player’s friend list would multiply every score update by the number of friends.',
        ],
        [
          'Bảng ngày và bảng tuần là những khóa riêng đặt tên theo kỳ, như lb:daily:2026-12-03. Kỳ mới chỉ việc bắt đầu ghi vào khóa mới; khóa cũ bị đóng băng, thứ hạng cuối cùng được chép sang cơ sở dữ liệu để trao thưởng, rồi nó hết hạn sau vài ngày. Không có gì phải đặt lại lúc nửa đêm.',
          'Bảng bạn bè nhỏ, thường dưới vài trăm người, nên được tính khi đọc: lấy điểm của bạn bè từ tập toàn cầu trong một lần gọi gộp (pipeline) rồi sắp xếp trong API. Giữ một sorted set cho danh sách bạn của từng người chơi sẽ nhân mỗi lần cập nhật điểm lên theo số bạn bè.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'At a village boat race on the river during the spring festival, a board on the bank lists each village’s boat with its points after every heat. Spectators do not care about the whole list so much as their own boat: are we third or fifth, and who is just ahead? The scorekeeper moves each boat’s plank up or down after every heat so the board is always in order, and if two boats tie, the one that reached the score first stays above.',
      'The board on the bank is the sorted set; moving a plank is a score update, and pointing at your village’s plank and counting those above it is the rank query. Daily and weekly boards are the separate boards for each day of the festival, and the official result book kept by the elders is the durable score log from which the board could be rewritten.',
    ],
    [
      'Ở hội đua thuyền trên sông ngày xuân, một tấm bảng trên bờ ghi thuyền của từng làng cùng số điểm sau mỗi lượt đua. Người xem không quan tâm cả danh sách bằng thuyền của làng mình: mình thứ ba hay thứ năm, và ai đang ở ngay trên? Người ghi điểm dời tấm thẻ của mỗi thuyền lên hoặc xuống sau mỗi lượt để bảng luôn đúng thứ tự, và nếu hai thuyền bằng điểm thì thuyền đạt số điểm đó trước được đứng trên.',
      'Tấm bảng trên bờ là sorted set; dời tấm thẻ là cập nhật điểm, còn chỉ vào thẻ của làng mình rồi đếm những thẻ phía trên là truy vấn thứ hạng. Bảng ngày và bảng tuần là những tấm bảng riêng cho từng ngày hội, còn cuốn sổ kết quả chính thức do các cụ giữ là nhật ký điểm bền vững, từ đó có thể viết lại cả tấm bảng.',
    ],
  ),

  tradeoffs: [
    table(
      ['Ways to compute a rank', 'Các cách tính thứ hạng'],
      [['Approach', 'Cách làm'], ['Rank query', 'Truy vấn thứ hạng'], ['Score update', 'Cập nhật điểm'], ['Limit', 'Giới hạn']],
      [
        [['SQL with ORDER BY and COUNT', 'SQL với ORDER BY và COUNT'], ['Scan of higher scores', 'Quét các điểm cao hơn'], ['Cheap', 'Rẻ'], ['Slow beyond a few million rows', 'Chậm khi vượt vài triệu dòng']],
        [['One sorted set', 'Một sorted set'], ['Logarithmic', 'Logarit'], ['Logarithmic', 'Logarit'], ['Memory of one node', 'Bộ nhớ của một nút']],
        [['Sharded by player', 'Chia mảnh theo người chơi'], ['Ask every shard', 'Hỏi mọi mảnh'], ['Logarithmic', 'Logarit'], ['Latency grows with shards', 'Độ trễ tăng theo số mảnh']],
        [['Sharded by score range', 'Chia mảnh theo khoảng điểm'], ['Counts plus one shard', 'Bộ đếm cộng một mảnh'], ['May move a player between shards', 'Có thể chuyển người chơi giữa các mảnh'], ['Needs rebalancing', 'Cần cân bằng lại']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Trusting scores sent by the client: validate them on the game server, or the top of every board fills with cheaters.',
      'Recomputing ranks for all players after each update, instead of asking the sorted set when someone looks.',
      'Resetting a board in place at midnight, which races with late scores; write each period to its own key.',
      'Treating Redis as the only copy: after a failover the board must be rebuilt from the durable score log.',
    ]],
    [[
      'Tin vào điểm do client gửi lên: hãy kiểm tra trên máy chủ trò chơi, nếu không đầu bảng nào cũng toàn kẻ gian lận.',
      'Tính lại thứ hạng cho mọi người chơi sau mỗi lần cập nhật, thay vì hỏi sorted set khi có người xem.',
      'Đặt lại bảng tại chỗ lúc nửa đêm, tranh chấp với những điểm đến muộn; hãy ghi mỗi kỳ vào một khóa riêng.',
      'Coi Redis là bản duy nhất: sau khi chuyển đổi dự phòng, bảng phải được dựng lại từ nhật ký điểm bền vững.',
    ]],
  ),

  related: ['caching', 'sharding', 'key-value-store', 'idempotency', 'estimation'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
