import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/proximity-service.py?raw'
import typescript from './code/proximity-service.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A ride-hailing app has to answer one question many times a second: which available drivers are near this rider right now? Drivers move constantly and report their position every few seconds, so the data changes far faster than in a typical “find a restaurant nearby” service, and a stale answer sends a rider a car that left the street a minute ago.',
      'The core of the design is a geospatial index that turns “near” into a cheap lookup, kept in memory because positions are short-lived, plus a matching step that offers each ride to one driver at a time and never assigns the same driver twice.',
    ],
    [
      'Ứng dụng gọi xe phải trả lời một câu hỏi nhiều lần mỗi giây: lúc này có những tài xế rảnh nào ở gần khách? Tài xế di chuyển liên tục và báo vị trí vài giây một lần, nên dữ liệu thay đổi nhanh hơn hẳn một dịch vụ “tìm quán ăn gần đây” thông thường, và một câu trả lời cũ sẽ gửi tới khách chiếc xe đã rời phố từ một phút trước.',
      'Cốt lõi của thiết kế là một chỉ mục không gian biến chữ “gần” thành một lần tra cứu rẻ, được giữ trong bộ nhớ vì vị trí chỉ sống ngắn ngủi, cộng với bước ghép chuyến đưa mỗi chuyến cho từng tài xế một và không bao giờ giao một tài xế cho hai chuyến.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Drivers report their location every 4 seconds while online.',
        'Riders see available drivers within a few kilometres on the map.',
        'A ride request is matched with a nearby available driver who accepts it.',
        'Riders get an estimated pickup time.',
      ]],
      [[
        'Tài xế báo vị trí mỗi 4 giây khi đang trực tuyến.',
        'Khách thấy các tài xế rảnh trong vòng vài cây số trên bản đồ.',
        'Mỗi yêu cầu đặt xe được ghép với một tài xế rảnh ở gần đồng ý nhận chuyến.',
        'Khách nhận được thời gian dự kiến xe tới đón.',
      ]],
    ),
    non_functional: prose(
      [[
        'Nearby search answered within 100 ms at p99.',
        'Absorb hundreds of thousands of location updates a second.',
        'Positions may be a few seconds old; a driver is never assigned to two rides.',
        'A failure in one city does not affect others.',
      ]],
      [[
        'Tìm xe gần đây được trả lời trong vòng 100 ms ở p99.',
        'Hứng được hàng trăm nghìn lượt cập nhật vị trí mỗi giây.',
        'Vị trí được phép cũ vài giây; một tài xế không bao giờ bị giao hai chuyến.',
        'Sự cố ở một thành phố không ảnh hưởng tới thành phố khác.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Location updates at peak', 'Lượt cập nhật vị trí lúc cao điểm'], ['250,000 / s', '250.000 / giây'], ['1 million online drivers ÷ one update every 4 s.', '1 triệu tài xế trực tuyến ÷ mỗi 4 giây một lần cập nhật.']),
      figure(['Memory for current positions', 'Bộ nhớ cho vị trí hiện tại'], ['~100 MB', '~100 MB'], ['1 million drivers × about 100 bytes.', '1 triệu tài xế × khoảng 100 byte.']),
      figure(['Ride requests', 'Yêu cầu đặt xe'], ['~40 / s at peak', '~40 / giây lúc cao điểm'], ['2 million rides a day ÷ 10⁵ s, doubled.', '2 triệu chuyến mỗi ngày ÷ 10⁵ giây, nhân đôi.']),
      figure(['Geohash cell, 6 characters', 'Ô geohash 6 ký tự'], ['about 1.2 × 0.6 km', 'khoảng 1,2 × 0,6 km'], ['Small enough that a cell and its neighbours cover a few kilometres.', 'Đủ nhỏ để một ô cùng các ô lân cận phủ vài cây số.']),
    ],
    notes: prose(
      [
        'The numbers are lopsided: location writes outnumber ride requests thousands to one, yet all current positions fit in the memory of a single machine. Writing every update to a disk database would be wasteful; keeping positions in memory, sharded by city for isolation, is both faster and simpler.',
      ],
      [
        'Các con số rất lệch: lượt ghi vị trí nhiều gấp hàng nghìn lần yêu cầu đặt xe, vậy mà mọi vị trí hiện tại vừa đủ trong bộ nhớ của một máy. Ghi mọi lần cập nhật vào cơ sở dữ liệu trên đĩa là lãng phí; giữ vị trí trong bộ nhớ, chia theo thành phố để cô lập sự cố, vừa nhanh hơn vừa đơn giản hơn.',
      ],
    ),
  },

  api: [
    { signature: 'WS location { lat, lon, status, heading }', purpose: text(['Sent by the driver app every 4 seconds over its open connection.', 'Ứng dụng tài xế gửi mỗi 4 giây qua kết nối đang mở.']) },
    { signature: 'GET /v1/drivers/nearby?lat=21.0287&lon=105.8524&radius_km=2', purpose: text(['Returns available drivers near a point, for the rider’s map.', 'Trả về các tài xế rảnh gần một điểm, cho bản đồ của khách.']) },
    { signature: 'POST /v1/rides { pickup, dropoff } → { ride_id }', purpose: text(['Requests a ride; matching starts at once.', 'Đặt một chuyến; việc ghép chuyến bắt đầu ngay.']) },
    { signature: 'POST /v1/rides/{id}/accept', purpose: text(['The driver accepts the offered ride.', 'Tài xế nhận chuyến được mời.']) },
  ],

  data_model: [
    {
      name: 'DriverLocation (in memory)',
      fields: ['driver_id', 'lat, lon', 'geohash6', 'status (available, offered, on_trip)', 'updated_at'],
      note: text(['Expires automatically if a driver stops reporting for 30 seconds.', 'Tự hết hạn nếu tài xế ngừng báo vị trí trong 30 giây.']),
    },
    {
      name: 'Cell index (in memory)',
      fields: ['geohash6 → set of available driver_ids'],
    },
    {
      name: 'Ride',
      fields: ['ride_id', 'rider_id', 'driver_id NULL', 'status', 'pickup, dropoff', 'requested_at, matched_at'],
      note: text(['Stored durably in a database; location history goes to an event stream for analytics.', 'Được lưu bền vững trong cơ sở dữ liệu; lịch sử vị trí đổ vào luồng sự kiện để phân tích.']),
    },
  ],

  architecture: prose(
    [
      'Driver apps keep a WebSocket to a location gateway. Each update goes to the location service for that city, which moves the driver to the right cell in an in-memory index and appends the update to a stream for trip history and analytics.',
      'When a rider requests a ride, the ride service stores the request and asks the matching service for candidates. Matching looks up the rider’s cell and its eight neighbours, ranks the available drivers by estimated pickup time and offers the ride to the best one through the gateway, moving to the next if the driver declines or does not answer within a few seconds.',
    ],
    [
      'Ứng dụng tài xế giữ một WebSocket tới cổng nhận vị trí. Mỗi lần cập nhật được chuyển tới dịch vụ vị trí của thành phố đó, nơi đưa tài xế vào đúng ô trong chỉ mục trong bộ nhớ và ghi nối bản cập nhật vào một luồng sự kiện cho lịch sử chuyến đi và phân tích.',
      'Khi khách đặt xe, dịch vụ chuyến đi lưu yêu cầu rồi nhờ dịch vụ ghép chuyến tìm ứng viên. Dịch vụ ghép tra ô của khách cùng tám ô lân cận, xếp các tài xế rảnh theo thời gian đón dự kiến và mời tài xế tốt nhất qua cổng kết nối, chuyển sang người kế tiếp nếu tài xế từ chối hoặc không trả lời trong vài giây.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'driver', label: 'Driver app', kind: 'client', x: 0, y: 0 },
      { id: 'gateway', label: 'Location gateway', kind: 'gateway', x: 1.4, y: 0, detail: ['WebSocket'] },
      { id: 'location', label: 'Location service', kind: 'service', x: 2.8, y: 0 },
      { id: 'history', label: 'Location stream', kind: 'queue', x: 4.2, y: 0 },
      { id: 'index', label: 'Geo index', kind: 'cache', x: 4.2, y: 1.2, detail: ['cell → drivers'] },
      { id: 'rider', label: 'Rider app', kind: 'client', x: 0, y: 2.4 },
      { id: 'rides', label: 'Ride service', kind: 'service', x: 1.4, y: 2.4 },
      { id: 'match', label: 'Matching', kind: 'service', x: 2.8, y: 2.4, detail: ['cell + 8 neighbours'] },
    ],
    edges: [
      { from: 'driver', to: 'gateway', kind: 'data', label: 'every 4 s' },
      { from: 'gateway', to: 'location', kind: 'request' },
      { from: 'location', to: 'history', kind: 'async' },
      { from: 'location', to: 'index', kind: 'data', label: 'move to cell' },
      { from: 'rider', to: 'rides', kind: 'request', label: 'POST /rides' },
      { from: 'rides', to: 'match', kind: 'request' },
      { from: 'match', to: 'index', kind: 'data', label: 'nearby' },
      { from: 'match', to: 'gateway', kind: 'async', label: 'offer ride' },
    ],
  },

  deep_dives: [
    {
      title: text(['Indexing positions with geohash', 'Đánh chỉ mục vị trí bằng geohash']),
      body: prose(
        [
          'A geohash interleaves the bits of latitude and longitude and writes them in base 32, so each character narrows the area: six characters describe a cell of roughly 1.2 by 0.6 kilometres in Hà Nội. Points that share a prefix are close together, so the index can be a simple map from cell to the drivers inside it.',
          'The catch is the edges. A rider standing near a cell boundary may have the nearest driver just across it, in a cell with a completely different code. A search must therefore look at the rider’s cell and its eight neighbours, then compute real distances to rank the candidates. In the code sample, the rider’s own cell holds no driver at all; the three nearest are all in neighbouring cells.',
        ],
        [
          'Geohash xen kẽ các bit của vĩ độ và kinh độ rồi viết chúng ở hệ cơ số 32, nên mỗi ký tự lại thu hẹp vùng mô tả: sáu ký tự ứng với một ô khoảng 1,2 × 0,6 cây số ở Hà Nội. Những điểm có chung tiền tố thì gần nhau, nên chỉ mục có thể chỉ là một bảng ánh xạ từ ô tới các tài xế bên trong.',
          'Cái bẫy nằm ở rìa ô. Khách đứng gần ranh giới có thể có tài xế gần nhất ngay bên kia, trong một ô có mã hoàn toàn khác. Vì vậy lần tìm phải xét ô của khách cùng tám ô lân cận, rồi tính khoảng cách thật để xếp hạng ứng viên. Trong đoạn mã mẫu, ô của chính khách không có tài xế nào; cả ba tài xế gần nhất đều nằm ở các ô lân cận.',
        ],
      ),
    },
    {
      title: text(['Absorbing a quarter of a million updates a second', 'Hứng một phần tư triệu lượt cập nhật mỗi giây']),
      body: prose(
        [
          'Each update replaces the previous one; nobody needs a driver’s position from ten seconds ago to find them a passenger. Updates therefore go to memory, not to a database: the location service removes the driver from the old cell if they crossed a boundary and adds them to the new one, which is a handful of in-memory operations.',
          'The index is sharded by city, so each city’s drivers live together and a problem in one city stays there. Entries carry an expiry, so a driver whose phone loses signal quietly disappears from searches instead of being offered rides they cannot see. The full history still flows to the event stream for trip records, fraud detection and demand forecasting.',
        ],
        [
          'Mỗi lần cập nhật thay thế lần trước; chẳng ai cần vị trí của tài xế từ mười giây trước để tìm khách cho họ. Vì vậy lượt cập nhật đi vào bộ nhớ chứ không vào cơ sở dữ liệu: dịch vụ vị trí gỡ tài xế khỏi ô cũ nếu họ vừa qua ranh giới và thêm vào ô mới, chỉ vài thao tác trong bộ nhớ.',
          'Chỉ mục được phân mảnh theo thành phố, nên tài xế của mỗi thành phố nằm cùng nhau và sự cố ở thành phố nào thì nằm yên ở đó. Mỗi mục có thời hạn, nên tài xế mất sóng điện thoại sẽ lặng lẽ biến khỏi kết quả tìm kiếm thay vì nhận lời mời chuyến mà họ không thấy được. Toàn bộ lịch sử vẫn chảy vào luồng sự kiện để lưu hồ sơ chuyến đi, phát hiện gian lận và dự báo nhu cầu.',
        ],
      ),
    },
    {
      title: text(['Matching without double booking', 'Ghép chuyến mà không giao trùng']),
      body: prose(
        [
          'Two riders on the same street may both see the same nearest driver. Matching therefore reserves a driver before offering the ride, with an atomic compare-and-set on the driver’s status from “available” to “offered”. Only one request can win; the other moves on to its next candidate.',
          'The offer has a deadline of about ten seconds. If the driver declines or does not answer, the reservation is released and the next driver is tried. Accepting changes the status to “on trip” and records the match in the ride database.',
        ],
        [
          'Hai khách trên cùng một con phố có thể cùng thấy một tài xế gần nhất. Vì vậy dịch vụ ghép chuyến giữ chỗ tài xế trước khi mời, bằng một phép so sánh rồi gán (compare-and-set) nguyên tử trên trạng thái của tài xế, từ “rảnh” sang “đang được mời”. Chỉ một yêu cầu thắng được; yêu cầu kia chuyển sang ứng viên kế tiếp.',
          'Lời mời có hạn chót khoảng mười giây. Nếu tài xế từ chối hoặc không trả lời, chỗ giữ được nhả ra và tài xế tiếp theo được mời. Nhận chuyến sẽ đổi trạng thái sang “đang chở khách” và ghi việc ghép chuyến vào cơ sở dữ liệu chuyến đi.',
        ],
      ),
    },
    {
      title: text(['From distance to pickup time', 'Từ khoảng cách tới thời gian đón']),
      body: prose(
        [
          'Straight-line distance is only a first filter. A driver 500 metres away on the far side of a river, or facing the wrong way on a one-way street, may take longer to arrive than one a kilometre away. The matching service therefore computes estimated pickup times on the road network for the few best candidates and ranks by that instead.',
        ],
        [
          'Khoảng cách đường chim bay chỉ là bộ lọc đầu tiên. Một tài xế cách 500 mét nhưng ở bên kia sông, hoặc đang đi ngược chiều trên phố một chiều, có thể tới chậm hơn người cách một cây số. Vì vậy dịch vụ ghép chuyến tính thời gian đón dự kiến trên mạng lưới đường cho vài ứng viên tốt nhất và xếp hạng theo con số đó.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'At the mouth of many Hà Nội alleys, motorbike-taxi drivers wait on their bikes. Someone who needs a ride walks to the corner and looks around: those drivers are the ones in their own cell. But the nearest free driver might be waiting just around the next corner, in a different street, so a sensible customer glances at the neighbouring corners too. That is searching the cell and its eight neighbours.',
      'Drivers move all day, and nobody writes their positions in a ledger every few seconds; people simply know who is at which corner right now, which is the in-memory index. And once one customer has waved a driver over and he has nodded, the next customer turns to someone else: the reservation that prevents double booking.',
    ],
    [
      'Ở đầu nhiều con ngõ Hà Nội, các bác xe ôm ngồi chờ trên xe. Người cần đi xe bước ra đầu ngõ và nhìn quanh: những bác ngồi đó là tài xế trong ô của chính họ. Nhưng bác xe ôm rảnh gần nhất có khi đang chờ ngay khúc quanh tiếp theo, ở một con phố khác, nên người khách khôn ngoan sẽ ngó cả những góc phố bên cạnh. Đó là tìm trong ô của mình và tám ô lân cận.',
      'Các bác xe ôm di chuyển cả ngày, và chẳng ai ghi vị trí của họ vào sổ vài giây một lần; người ta chỉ cần biết lúc này ai đang ở góc nào, đó là chỉ mục trong bộ nhớ. Và khi một khách đã vẫy và bác xe ôm đã gật đầu, khách tiếp theo sẽ quay sang người khác: đó là việc giữ chỗ chống giao trùng.',
    ],
  ),

  tradeoffs: [
    table(
      ['Geospatial indexes', 'Các chỉ mục không gian'],
      [['Index', 'Chỉ mục'], ['How it divides space', 'Cách chia không gian'], ['Strengths', 'Điểm mạnh'], ['Weaknesses', 'Điểm yếu']],
      [
        [['Geohash', 'Geohash'], ['Fixed rectangular cells by prefix', 'Ô chữ nhật cố định theo tiền tố'], ['Simple, works in any key-value store', 'Đơn giản, dùng được với mọi kho key-value'], ['Edge effects; cells vary with latitude', 'Hiệu ứng rìa; kích thước ô đổi theo vĩ độ']],
        [['Quadtree', 'Cây tứ phân (quadtree)'], ['Splits busy areas into smaller cells', 'Chia vùng đông thành ô nhỏ hơn'], ['Adapts to dense city centres', 'Thích nghi với trung tâm thành phố đông đúc'], ['Harder to update with moving points', 'Khó cập nhật khi các điểm di chuyển']],
        [['Hexagonal grid (H3)', 'Lưới lục giác (H3)'], ['Hexagons at fixed resolutions', 'Hình lục giác ở các độ phân giải cố định'], ['All neighbours at equal distance', 'Mọi ô lân cận cách đều nhau'], ['Needs a library; less familiar', 'Cần thư viện; ít quen thuộc hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Searching only the rider’s own cell and missing the driver waiting just across the boundary.',
      'Writing every location update to a disk-based database.',
      'Keeping drivers in the index after their app stops reporting, so riders are matched with phantoms.',
      'Offering the same driver to two riders because the reservation is not atomic.',
      'Ranking by straight-line distance alone, ignoring rivers, one-way streets and traffic.',
    ]],
    [[
      'Chỉ tìm trong ô của khách và bỏ lỡ tài xế đang chờ ngay bên kia ranh giới.',
      'Ghi mọi lần cập nhật vị trí vào một cơ sở dữ liệu trên đĩa.',
      'Giữ tài xế trong chỉ mục sau khi ứng dụng của họ thôi báo vị trí, khiến khách được ghép với những chiếc xe ma.',
      'Mời cùng một tài xế cho hai khách vì việc giữ chỗ không nguyên tử.',
      'Chỉ xếp hạng theo khoảng cách đường chim bay, bỏ qua sông ngòi, phố một chiều và tắc đường.',
    ]],
  ),

  related: ['sharding', 'caching', 'consistent-hashing', 'ticket-booking', 'event-streaming'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
