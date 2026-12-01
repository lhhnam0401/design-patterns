import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/resilience.py?raw'
import typescript from './code/resilience.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'In a distributed system, something is always failing or slowing down somewhere. The danger is rarely the first failure but the way it spreads: a slow dependency holds threads and connections open, callers queue up behind it, and soon services that had nothing wrong with them stop answering too.',
      'Resilience patterns contain the damage. Timeouts bound how long you wait, retries with backoff ride out brief blips, circuit breakers stop hammering a dependency that is down, bulkheads keep one failure from consuming every resource, and fallbacks let the product keep working in a reduced form.',
    ],
    [
      'Trong một hệ thống phân tán, lúc nào cũng có thứ gì đó đang hỏng hoặc chậm ở đâu đó. Mối nguy hiếm khi là sự cố đầu tiên mà là cách nó lan ra: một phụ thuộc chậm giữ chặt các luồng và kết nối, bên gọi xếp hàng phía sau nó, và chẳng bao lâu những dịch vụ vốn chẳng có vấn đề gì cũng ngừng trả lời.',
      'Các mẫu chống chịu khoanh vùng thiệt hại. Timeout giới hạn thời gian chờ, thử lại có giãn cách vượt qua những trục trặc thoáng qua, circuit breaker ngừng dồn dập vào một phụ thuộc đã sập, bulkhead không để một sự cố ngốn hết mọi tài nguyên, còn phương án dự phòng (fallback) giúp sản phẩm vẫn chạy ở mức thu gọn.',
    ],
  ),

  how_it_works: prose(
    [[
      'Timeouts: every remote call gets one, shorter than the caller’s own deadline. A request with no timeout can wait forever and take a thread with it.',
      'Retries with exponential backoff and jitter: retry only errors that may be temporary, and only idempotent operations. Wait 100 ms, then 200, then 400, up to a cap, plus a random amount so thousands of clients do not retry in lockstep. Limit retries to one layer of the stack, or use a retry budget.',
      'Circuit breaker: count recent failures to a dependency. Past a threshold the breaker opens and calls fail immediately without touching the dependency. After a cool-down it goes half-open and lets one trial call through; success closes it, failure opens it again.',
      'Bulkheads: give each dependency its own connection pool or thread pool, so a slow recommendation service cannot use up the threads that checkout needs.',
      'Fallbacks and load shedding: serve cached or default results when a dependency is down, and reject excess requests early with a clear error so the requests you do accept stay fast.',
    ]],
    [[
      'Timeout: mọi lời gọi từ xa đều có một timeout, ngắn hơn hạn chót của chính bên gọi. Một yêu cầu không có timeout có thể chờ mãi và kéo theo cả một luồng xử lý.',
      'Thử lại với giãn cách lũy thừa (exponential backoff) và độ nhiễu (jitter): chỉ thử lại những lỗi có thể là tạm thời, và chỉ với thao tác idempotent. Chờ 100 ms, rồi 200, rồi 400, tới một mức trần, cộng thêm một khoảng ngẫu nhiên để hàng nghìn client không cùng thử lại một nhịp. Chỉ thử lại ở một tầng của hệ thống, hoặc dùng ngân sách thử lại.',
      'Circuit breaker: đếm các lần lỗi gần đây khi gọi một phụ thuộc. Vượt ngưỡng thì cầu dao mở (open) và lời gọi thất bại ngay mà không chạm tới phụ thuộc. Sau thời gian chờ, nó chuyển sang nửa mở (half-open) và cho một lời gọi thử đi qua; thành công thì đóng lại, thất bại thì mở lại.',
      'Bulkhead: cấp cho mỗi phụ thuộc một nhóm kết nối hoặc nhóm luồng riêng, để một dịch vụ gợi ý chậm chạp không thể dùng hết những luồng mà thanh toán cần.',
      'Dự phòng và cắt tải (load shedding): trả kết quả đã lưu hoặc mặc định khi một phụ thuộc sập, và từ chối sớm phần yêu cầu vượt mức bằng một lỗi rõ ràng để những yêu cầu đã nhận vẫn được xử lý nhanh.',
    ]],
  ),

  metaphor_explained: prose(
    [
      'Dikes along Vietnam’s rivers have sluice gates, the cống. When the river rises dangerously, the gates are shut so the flood does not pour into the fields and drown the village: like an open circuit breaker, the connection is cut to protect what lies behind it. Once the peak has passed, the keeper opens the gate a little to test the water, the half-open state; if all stays calm, the gate is opened fully again.',
      'The rice fields themselves are divided by low embankments, so water breaking into one plot does not flood them all: that is a bulkhead. And a village that keeps a store of rice for the flood season can still eat while the road to market is cut off: a fallback.',
    ],
    [
      'Đê dọc các con sông ở Việt Nam có những cống. Khi nước sông dâng nguy hiểm, cống được đóng lại để lũ không tràn vào đồng và nhấn chìm làng: giống circuit breaker ở trạng thái mở, kết nối bị cắt để bảo vệ những gì phía sau. Khi đỉnh lũ đã qua, người giữ cống hé cửa một chút để thử nước, đó là trạng thái nửa mở; nếu mọi thứ vẫn êm, cống được mở hẳn trở lại.',
      'Bản thân ruộng lúa được ngăn bởi bờ vùng bờ thửa, nên nước tràn vào một thửa không làm ngập cả cánh đồng: đó là bulkhead. Và làng nào có kho gạo dự trữ cho mùa lũ vẫn có cơm ăn khi đường ra chợ bị cắt: đó là phương án dự phòng.',
    ],
  ),

  architecture: prose(
    [
      'The product page calls two dependencies. The recommendation service is down, so the API’s circuit breaker is open: calls to it fail at once and the product page shows the last good recommendations from a cache. Orders use a separate pool of 20 connections, so they are unaffected by the trouble next door, and every call has a 300 ms timeout.',
    ],
    [
      'Trang sản phẩm gọi hai phụ thuộc. Dịch vụ gợi ý đang sập, nên circuit breaker của API đang mở: lời gọi tới nó thất bại ngay và trang hiển thị bộ gợi ý tốt gần nhất từ cache. Đơn hàng dùng một nhóm 20 kết nối riêng, nên không bị ảnh hưởng bởi rắc rối bên cạnh, và mọi lời gọi đều có timeout 300 ms.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'api', label: 'Product API', kind: 'service', x: 1.4, y: 1, detail: ['timeout 300 ms', 'retry ×2, backoff'] },
      { id: 'reco', label: 'Recommendations', kind: 'service', x: 2.9, y: 0, detail: ['down'] },
      { id: 'fallback', label: 'Fallback cache', kind: 'cache', x: 2.9, y: 1, detail: ['last good results'] },
      { id: 'orders', label: 'Order service', kind: 'service', x: 2.9, y: 2, detail: ['own pool of 20'] },
    ],
    edges: [
      { from: 'users', to: 'api', kind: 'request' },
      { from: 'api', to: 'reco', kind: 'request', label: 'breaker open' },
      { from: 'api', to: 'fallback', kind: 'data', label: 'fallback' },
      { from: 'api', to: 'orders', kind: 'request', label: 'bulkhead' },
    ],
  },

  when_to_use: prose(
    [
      'Apply timeouts to every network call without exception. Add retries with backoff for calls that are idempotent and fail transiently, circuit breakers around dependencies that can fail independently of you, bulkheads where one dependency’s slowness could starve others, and fallbacks wherever a degraded answer is better than an error page.',
    ],
    [
      'Hãy đặt timeout cho mọi lời gọi mạng, không có ngoại lệ. Thêm thử lại có giãn cách cho lời gọi idempotent và lỗi tạm thời, circuit breaker quanh những phụ thuộc có thể hỏng độc lập với bạn, bulkhead ở nơi sự chậm chạp của một phụ thuộc có thể bỏ đói các phần khác, và phương án dự phòng ở bất cứ đâu một câu trả lời thu gọn tốt hơn một trang lỗi.',
    ],
  ),

  figures: [
    figure(['Load from 3 retries at each of 3 layers', 'Tải khi mỗi tầng trong 3 tầng thử lại 3 lần'], ['up to 64×', 'tới 64 lần'], ['(1 + 3)³ attempts reach the bottom layer.', '(1 + 3)³ lượt gọi đổ xuống tầng dưới cùng.']),
    figure(['Backoff schedule in the sample', 'Lịch giãn cách trong mã mẫu'], ['100–1,000 ms', '100–1.000 ms'], ['Doubling each time, capped at one second.', 'Gấp đôi mỗi lần, trần một giây.']),
  ],

  tradeoffs: [
    table(
      ['Resilience patterns', 'Các mẫu chống chịu'],
      [['Pattern', 'Mẫu'], ['Protects against', 'Chống lại'], ['Cost', 'Cái giá']],
      [
        [['Timeout', 'Timeout'], ['Waiting forever on a stuck call', 'Chờ mãi một lời gọi bị treo'], ['Some slow but valid calls are cut off', 'Vài lời gọi chậm nhưng hợp lệ bị cắt']],
        [['Retry with backoff', 'Thử lại có giãn cách'], ['Brief network blips', 'Mạng chập chờn thoáng qua'], ['Extra load; needs idempotency', 'Thêm tải; cần idempotency']],
        [['Circuit breaker', 'Circuit breaker'], ['Hammering a dependency that is down', 'Dồn dập vào phụ thuộc đã sập'], ['Some requests fail fast while it is open', 'Một số yêu cầu thất bại ngay khi cầu dao mở']],
        [['Bulkhead', 'Bulkhead'], ['One dependency using up shared resources', 'Một phụ thuộc ngốn hết tài nguyên chung'], ['Pools must be sized and tuned', 'Phải định cỡ và tinh chỉnh các nhóm']],
        [['Fallback', 'Dự phòng'], ['Error pages during partial outages', 'Trang lỗi khi sự cố cục bộ'], ['Stale or reduced results', 'Kết quả cũ hoặc thu gọn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Retries at every layer, which multiply a small failure into a flood that keeps the dependency down.',
      'Retrying requests that are not idempotent, such as charging a card.',
      'Backoff without jitter, so every client retries at the same instant.',
      'A timeout longer than the caller’s own deadline, so work continues after nobody is waiting for it.',
      'Fallbacks that hide an outage completely, so nobody is alerted until the cached data is days old.',
    ]],
    [[
      'Thử lại ở mọi tầng, nhân một sự cố nhỏ thành cơn lũ khiến phụ thuộc mãi không gượng dậy được.',
      'Thử lại những yêu cầu không idempotent, như trừ tiền thẻ.',
      'Giãn cách mà không có độ nhiễu, khiến mọi client thử lại đúng cùng một khoảnh khắc.',
      'Timeout dài hơn hạn chót của chính bên gọi, khiến công việc vẫn chạy khi chẳng còn ai chờ kết quả.',
      'Phương án dự phòng che giấu hoàn toàn sự cố, nên không ai được cảnh báo cho tới khi dữ liệu trong cache đã cũ hàng ngày.',
    ]],
  ),

  related: ['availability', 'rate-limiting', 'idempotency', 'load-balancer', 'observability'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
