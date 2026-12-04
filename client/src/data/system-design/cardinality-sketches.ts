import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/cardinality-sketches.py?raw'
import typescript from './code/cardinality-sketches.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Two questions come up again and again with large streams of events: how many different things are there, and how often does each one appear? Answering exactly means remembering every item, which for a billion visitors or search terms costs gigabytes per counter. Sketches answer approximately in a few kilobytes, with an error that is known in advance and does not grow with the stream.',
      'HyperLogLog estimates the number of distinct items, such as unique visitors per day. Count-Min Sketch estimates how many times each item has appeared, such as the hottest search terms. Both can be merged across machines, which makes them natural partners for stream processing.',
    ],
    [
      'Với những luồng sự kiện lớn, có hai câu hỏi cứ lặp lại mãi: có bao nhiêu thứ khác nhau, và mỗi thứ xuất hiện bao nhiêu lần? Trả lời chính xác nghĩa là phải nhớ mọi phần tử, và với một tỷ người truy cập hay từ khóa tìm kiếm, mỗi bộ đếm tốn hàng gigabyte. Sketch trả lời gần đúng chỉ trong vài kilobyte, với sai số biết trước và không tăng theo độ dài luồng.',
      'HyperLogLog ước lượng số phần tử khác nhau, như số người truy cập duy nhất mỗi ngày. Count-Min Sketch ước lượng mỗi phần tử đã xuất hiện bao nhiêu lần, như những từ khóa đang nóng nhất. Cả hai đều gộp được giữa nhiều máy, nên rất hợp với xử lý luồng.',
    ],
  ),

  how_it_works: prose(
    [
      'HyperLogLog rests on one observation: in random bit strings, a run of k leading zeros turns up about once in 2^k strings. If the longest run seen is 20 zeros, roughly a million distinct values probably passed. One such observation is very noisy, so the hash is split: the first p bits choose one of m = 2^p registers, and each register keeps the longest run among the hashes routed to it. A harmonic mean across registers gives the estimate, with a standard error of about 1.04 / √m. With 16,384 registers of six bits each, about 12 KB, the error is 0.8% whether the stream holds a thousand items or a billion.',
      'Count-Min Sketch is a small table of d rows and w counters. Adding an item increments one counter per row, chosen by that row’s hash. Other items collide into the same counters, so every counter can only overstate. The estimate is the smallest of the item’s d counters, the one least polluted by collisions. It never undercounts, and it overcounts by at most about e × N / w with high probability, where N is the total number of events.',
      'Both structures merge cleanly. Two HyperLogLogs combine by taking the larger value in each register; two Count-Min tables combine by adding counters. Each server can therefore keep its own sketch and a central job can add them up, per minute, per hour or per day.',
    ],
    [
      'HyperLogLog dựa trên một nhận xét: trong các chuỗi bit ngẫu nhiên, một đoạn k số 0 ở đầu xuất hiện khoảng một lần trong 2^k chuỗi. Nếu đoạn dài nhất từng thấy có 20 số 0, có lẽ đã có khoảng một triệu giá trị khác nhau đi qua. Một quan sát như vậy rất nhiễu, nên mã băm được chia: p bit đầu chọn một trong m = 2^p thanh ghi, và mỗi thanh ghi giữ đoạn dài nhất trong các mã băm được chuyển tới nó. Trung bình điều hòa trên các thanh ghi cho ra ước lượng, với sai số chuẩn khoảng 1,04 / √m. Với 16.384 thanh ghi, mỗi thanh sáu bit, tức khoảng 12 KB, sai số là 0,8% dù luồng có một nghìn hay một tỷ phần tử.',
      'Count-Min Sketch là một bảng nhỏ d hàng, mỗi hàng w ô đếm. Thêm một phần tử thì tăng một ô ở mỗi hàng, ô do hàm băm của hàng đó chọn. Các phần tử khác va chạm vào cùng ô, nên ô nào cũng chỉ có thể đếm dư. Ước lượng là giá trị nhỏ nhất trong d ô của phần tử, ô ít bị va chạm làm bẩn nhất. Nó không bao giờ đếm thiếu, và với xác suất cao chỉ đếm dư tối đa khoảng e × N / w, trong đó N là tổng số sự kiện.',
      'Cả hai cấu trúc đều gộp rất gọn. Hai HyperLogLog gộp bằng cách lấy giá trị lớn hơn ở từng thanh ghi; hai bảng Count-Min gộp bằng cách cộng các ô đếm. Nhờ vậy mỗi máy chủ có thể giữ sketch của riêng mình và một tác vụ trung tâm cộng chúng lại, theo phút, theo giờ hay theo ngày.',
    ],
  ),

  metaphor_explained: prose(
    [
      'During the Perfume Pagoda festival, the organisers want to know how many pilgrims came this year. Nobody can write down every name. Instead, volunteers at several landings each watch a different group of boats and remember only the most unusual thing they saw, say the longest run of boats with the same colour of flag. A rare run hints that a huge crowd passed. Combining what all the landings remember gives a decent estimate, which is HyperLogLog: each landing is a register, and the rarity of what it saw stands in for how many came.',
      'The incense stalls ask a different question: which offerings sell most? They keep a few tally boards, each sorting sales into a handful of columns by a different rule. A popular offering pushes its column up on every board; to estimate one offering, take the lowest of its columns. That is Count-Min Sketch.',
    ],
    [
      'Mùa hội Chùa Hương, ban tổ chức muốn biết năm nay có bao nhiêu khách trẩy hội. Không ai ghi được tên từng người. Thay vào đó, tình nguyện viên ở mấy bến đò mỗi người theo dõi một nhóm thuyền khác nhau và chỉ nhớ điều hiếm nhất mình thấy, chẳng hạn chuỗi thuyền cắm cờ cùng màu dài nhất. Một chuỗi hiếm cho thấy đã có rất đông người qua. Gộp những gì các bến nhớ được sẽ ra một con số ước lượng khá tốt, đó là HyperLogLog: mỗi bến là một thanh ghi, và độ hiếm của điều nó thấy thay cho số người đã đi qua.',
      'Các quầy hương lễ hỏi một câu khác: đồ lễ nào bán chạy nhất? Họ giữ vài tấm bảng đếm, mỗi bảng chia lượt bán vào một ít cột theo một quy tắc khác nhau. Món bán chạy đẩy cột của nó lên ở mọi bảng; muốn ước lượng một món, lấy cột thấp nhất của nó. Đó là Count-Min Sketch.',
    ],
  ),

  architecture: prose(
    [
      'Web servers send page views to a stream. Each stream worker keeps a HyperLogLog of visitor IDs and a Count-Min Sketch of page paths for the current minute, then flushes both to Redis, which can merge HyperLogLogs natively. Dashboards ask for unique visitors over any range by merging the stored minutes, without ever touching raw events.',
    ],
    [
      'Các máy chủ web đẩy lượt xem trang vào một luồng sự kiện. Mỗi tiến trình xử lý luồng giữ một HyperLogLog cho mã người truy cập và một Count-Min Sketch cho đường dẫn trang trong phút hiện tại, rồi đẩy cả hai sang Redis, nơi có sẵn lệnh gộp HyperLogLog. Bảng điều khiển hỏi số người truy cập duy nhất trong bất kỳ khoảng nào bằng cách gộp các phút đã lưu, không cần đụng tới sự kiện thô.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'web', label: 'Web servers', kind: 'service', x: 0, y: 1 },
      { id: 'stream', label: 'Page-view stream', kind: 'queue', x: 1, y: 1 },
      { id: 'workers', label: 'Sketch workers', kind: 'service', x: 2, y: 1, detail: ['HLL + Count-Min', 'per minute'] },
      { id: 'redis', label: 'Redis', kind: 'cache', x: 3, y: 1, detail: ['PFMERGE'] },
      { id: 'dash', label: 'Dashboard', kind: 'client', x: 3, y: 2.3 },
    ],
    edges: [
      { from: 'web', to: 'stream', kind: 'async', label: 'view events' },
      { from: 'stream', to: 'workers', kind: 'async' },
      { from: 'workers', to: 'redis', kind: 'data', label: 'flush sketches' },
      { from: 'dash', to: 'redis', kind: 'request', label: 'merge range' },
    ],
  },

  when_to_use: prose(
    [
      'Use HyperLogLog for distinct counts over large or many sets: unique visitors per page per day, distinct IPs per minute for abuse detection, or distinct users across shards that must be combined. Use Count-Min Sketch to find heavy hitters and rough frequencies: trending searches, the noisiest API clients, the most-viewed products.',
      'Do not use them for billing or anything a person will reconcile line by line. An estimate that is 1% off is fine for a chart, not for an invoice.',
    ],
    [
      'Dùng HyperLogLog để đếm số phần tử khác nhau trên tập lớn hoặc nhiều tập: người truy cập duy nhất mỗi trang mỗi ngày, số IP khác nhau mỗi phút để phát hiện lạm dụng, hay số người dùng khác nhau trên nhiều mảnh dữ liệu cần gộp lại. Dùng Count-Min Sketch để tìm phần tử xuất hiện nhiều và tần suất gần đúng: từ khóa đang thịnh hành, client gọi API nhiều nhất, sản phẩm được xem nhiều nhất.',
      'Đừng dùng chúng cho việc tính tiền hay bất cứ thứ gì sẽ có người đối chiếu từng dòng. Một ước lượng lệch 1% vẫn ổn cho biểu đồ, nhưng không ổn cho hóa đơn.',
    ],
  ),

  figures: [
    figure(['HyperLogLog with 16,384 registers', 'HyperLogLog với 16.384 thanh ghi'], ['12 KB, ±0.8%', '12 KB, ±0,8%'], ['1.04 / √16,384 ≈ 0.81%, for any number of items.', '1,04 / √16.384 ≈ 0,81%, với bất kỳ số phần tử nào.']),
    figure(['Exact set of 100 million user IDs', 'Tập chính xác 100 triệu mã người dùng'], ['~1.6 GB', '~1,6 GB'], ['About 16 bytes per ID with hash-table overhead.', 'Khoảng 16 byte mỗi mã kể cả phần phụ trội của bảng băm.']),
    figure(['Count-Min, 4 rows × 2,000 counters', 'Count-Min, 4 hàng × 2.000 ô'], ['32 KB, overcount ≤ 0.14% of N', '32 KB, đếm dư ≤ 0,14% của N'], ['e / 2,000 ≈ 0.0014, holding in about 98% of queries.', 'e / 2.000 ≈ 0,0014, đúng trong khoảng 98% lượt hỏi.']),
  ],

  tradeoffs: [
    table(
      ['Counting a stream', 'Đếm trên một luồng'],
      [['Method', 'Cách làm'], ['Answers', 'Trả lời'], ['Memory', 'Bộ nhớ'], ['Error', 'Sai số']],
      [
        [['Exact hash map', 'Bảng băm chính xác'], ['Distinct count and frequencies', 'Số phần tử khác nhau và tần suất'], ['Grows with distinct items', 'Tăng theo số phần tử khác nhau'], ['None', 'Không có']],
        [['HyperLogLog', 'HyperLogLog'], ['Distinct count only', 'Chỉ số phần tử khác nhau'], ['Fixed, a few KB', 'Cố định, vài KB'], ['About 1%, both directions', 'Khoảng 1%, cả dư lẫn thiếu']],
        [['Count-Min Sketch', 'Count-Min Sketch'], ['Frequency of a given item', 'Tần suất của một phần tử cho trước'], ['Fixed, tens of KB', 'Cố định, vài chục KB'], ['Overcounts only, worst for rare items', 'Chỉ đếm dư, tệ nhất với phần tử hiếm']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Reading Count-Min estimates for rare items: their few real events drown in collisions. Trust it for heavy hitters only.',
        'Merging sketches built with different hash functions or sizes, which produces nonsense without any error message.',
        'Subtracting HyperLogLogs to get “visitors yesterday but not today”: set differences and intersections are far less accurate than unions.',
        'Forgetting that Count-Min alone cannot list the top items; keep a small heap of candidates beside it.',
      ],
    ],
    [
      [
        'Đọc ước lượng Count-Min cho phần tử hiếm: vài sự kiện thật của chúng chìm trong va chạm. Chỉ nên tin nó với phần tử xuất hiện nhiều.',
        'Gộp các sketch dựng bằng hàm băm hoặc kích thước khác nhau, cho ra kết quả vô nghĩa mà không hề báo lỗi.',
        'Trừ hai HyperLogLog để biết “người hôm qua có mà hôm nay không”: hiệu và giao của tập kém chính xác hơn phép hợp rất nhiều.',
        'Quên rằng riêng Count-Min không liệt kê được các phần tử đứng đầu; hãy giữ thêm một heap nhỏ các ứng viên bên cạnh.',
      ],
    ],
  ),

  related: ['bloom-filter', 'batch-stream-processing', 'ad-click-aggregation', 'observability', 'estimation'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
