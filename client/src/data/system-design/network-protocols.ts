import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Almost every message in a distributed system rides on TCP or UDP, usually with HTTP on top. TCP delivers a reliable, ordered stream of bytes: lost packets are resent and the receiver never sees gaps or reordering. UDP sends independent datagrams with no promise that they arrive, arrive once or arrive in order, and no connection to set up first.',
      'Knowing what each layer guarantees, and what each guarantee costs in round trips, explains many latency numbers you will meet in practice.',
    ],
    [
      'Gần như mọi thông điệp trong một hệ thống phân tán đều đi trên TCP hoặc UDP, thường có HTTP ở phía trên. TCP chuyển một dòng byte tin cậy và đúng thứ tự: gói tin mất được gửi lại, và bên nhận không bao giờ thấy khoảng trống hay sai thứ tự. UDP gửi các gói tin (datagram) độc lập, không hứa chúng sẽ tới, chỉ tới một lần hay tới đúng thứ tự, và cũng không cần thiết lập kết nối trước.',
      'Hiểu mỗi tầng bảo đảm điều gì, và mỗi bảo đảm tốn bao nhiêu vòng khứ hồi, sẽ giải thích được nhiều con số độ trễ mà bạn gặp trong thực tế.',
    ],
  ),

  how_it_works: prose(
    [
      'TCP opens a connection with a three-way handshake, one round trip, before any data flows; TLS 1.3 adds another round trip to agree on keys. Across continents that is about 300 ms before the first useful byte, which is why clients keep connections open and reuse them. TCP also adjusts its speed to the network with flow and congestion control.',
      'Reliability has a side effect: head-of-line blocking. If one packet is lost, everything behind it on that connection waits for the resend, even data that belongs to an unrelated request.',
      'HTTP has evolved around these limits:',
      [
        'HTTP/1.1 sends one request at a time per connection, so browsers open several connections in parallel.',
        'HTTP/2 multiplexes many requests over one TCP connection with compressed headers, but a lost packet still stalls them all.',
        'HTTP/3 runs over QUIC, which is built on UDP. Each request is a separate stream, so loss in one does not block the others, and connection plus encryption setup takes a single round trip.',
      ],
    ],
    [
      'TCP mở kết nối bằng bắt tay ba bước, tốn một vòng khứ hồi, trước khi có dữ liệu đi qua; TLS 1.3 thêm một vòng khứ hồi nữa để thống nhất khóa mã hóa. Giữa hai châu lục, như vậy là khoảng 300 ms trước khi byte hữu ích đầu tiên tới, nên client luôn giữ kết nối mở và dùng lại. TCP còn tự điều chỉnh tốc độ theo mạng bằng cơ chế kiểm soát luồng và kiểm soát tắc nghẽn.',
      'Sự tin cậy có tác dụng phụ: nghẽn đầu hàng (head-of-line blocking). Nếu một gói tin bị mất, mọi thứ phía sau nó trên kết nối đó phải chờ gói được gửi lại, kể cả dữ liệu của một yêu cầu không liên quan.',
      'HTTP đã tiến hóa quanh những giới hạn này:',
      [
        'HTTP/1.1 gửi mỗi lần một yêu cầu trên một kết nối, nên trình duyệt mở nhiều kết nối song song.',
        'HTTP/2 gửi xen kẽ nhiều yêu cầu trên một kết nối TCP với tiêu đề được nén, nhưng một gói tin mất vẫn làm tất cả đứng lại.',
        'HTTP/3 chạy trên QUIC, vốn được xây trên UDP. Mỗi yêu cầu là một luồng riêng, nên mất gói ở luồng này không chặn luồng khác, và việc thiết lập kết nối cùng mã hóa chỉ tốn một vòng khứ hồi.',
      ],
    ],
  ),

  metaphor_explained: prose(
    [
      'Registered mail is TCP. The post office numbers each letter, the recipient signs for it, a lost letter is traced and sent again, and the letters are handed over in order. Nothing goes missing, but every letter costs a signature and a lost one holds up those behind it.',
      'The ward loudspeaker is UDP. Each morning the loa phường reads the news to the whole neighbourhood at once. Nobody confirms they heard it; if you were in the shower, you missed it, and tomorrow brings fresh news anyway. For live audio, game positions and sensor readings, an old message is worthless, so broadcasting without waiting for confirmation is exactly right.',
    ],
    [
      'Thư bảo đảm là TCP. Bưu điện đánh số từng lá thư, người nhận ký nhận, thư thất lạc thì được tra lại và gửi lại, và thư được trao theo đúng thứ tự. Không lá nào mất, nhưng lá nào cũng tốn một chữ ký và một lá thất lạc làm những lá phía sau phải chờ.',
      'Loa phường là UDP. Mỗi sáng loa phường đọc tin cho cả khu phố cùng nghe. Không ai xác nhận đã nghe; ai đang tắm thì lỡ, và ngày mai lại có tin mới. Với âm thanh trực tiếp, vị trí trong trò chơi hay số đo cảm biến, tin cũ chẳng còn giá trị, nên phát đi mà không chờ xác nhận là hoàn toàn đúng.',
    ],
  ),

  architecture: prose(
    [
      'The browser talks HTTP/3 to the nearest CDN edge, which suits lossy mobile networks. The edge keeps long-lived HTTP/2 connections to the origin load balancer, and internal services call each other with gRPC, which also runs over HTTP/2. The video call takes a separate path: media packets travel over UDP through a relay, where a late packet is simply dropped.',
    ],
    [
      'Trình duyệt nói HTTP/3 với điểm biên CDN gần nhất, phù hợp với mạng di động hay mất gói. Điểm biên giữ các kết nối HTTP/2 dài hạn tới bộ cân bằng tải của máy chủ gốc, còn các dịch vụ nội bộ gọi nhau bằng gRPC, cũng chạy trên HTTP/2. Cuộc gọi video đi một đường riêng: các gói âm thanh, hình ảnh truyền qua UDP thông qua một máy chuyển tiếp, nơi gói tin tới muộn đơn giản là bị bỏ.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'browser', label: 'Browser', kind: 'client', x: 0, y: 0 },
      { id: 'edge', label: 'CDN edge', kind: 'cdn', x: 1.3, y: 0 },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 2.6, y: 0 },
      { id: 'api', label: 'API service', kind: 'service', x: 3.9, y: 0 },
      { id: 'caller', label: 'Video call app', kind: 'client', x: 0, y: 1.4 },
      { id: 'relay', label: 'Media relay', kind: 'service', x: 1.3, y: 1.4, detail: ['drops late packets'] },
    ],
    edges: [
      { from: 'browser', to: 'edge', kind: 'request', label: 'HTTP/3 (QUIC)' },
      { from: 'edge', to: 'lb', kind: 'request', label: 'HTTP/2 over TLS' },
      { from: 'lb', to: 'api', kind: 'request', label: 'gRPC' },
      { from: 'caller', to: 'relay', kind: 'async', label: 'RTP over UDP' },
    ],
  },

  when_to_use: prose(
    [
      'Use TCP, usually through HTTP or gRPC, for almost everything: APIs, database connections, file transfers, anything where losing a byte is unacceptable.',
      'Use UDP when freshness beats completeness: voice and video calls, multiplayer game state, DNS queries and high-volume telemetry. Reach for HTTP/3 when clients are on mobile or lossy networks, and keep connections alive wherever requests repeat.',
    ],
    [
      'Hãy dùng TCP, thường thông qua HTTP hoặc gRPC, cho gần như mọi thứ: API, kết nối cơ sở dữ liệu, truyền tệp, bất cứ thứ gì không chấp nhận mất một byte.',
      'Hãy dùng UDP khi độ mới quan trọng hơn sự đầy đủ: gọi thoại và video, trạng thái trò chơi nhiều người, truy vấn DNS và dữ liệu đo đạc khối lượng lớn. Hãy chọn HTTP/3 khi client dùng mạng di động hoặc mạng hay mất gói, và giữ kết nối sống ở bất cứ đâu có yêu cầu lặp lại.',
    ],
  ),

  figures: [
    figure(['New TCP + TLS 1.3 connection', 'Kết nối TCP + TLS 1.3 mới'], ['2 round trips', '2 vòng khứ hồi'], ['About 300 ms across continents before any data.', 'Khoảng 300 ms giữa hai châu lục trước khi có dữ liệu.']),
    figure(['New QUIC connection (HTTP/3)', 'Kết nối QUIC mới (HTTP/3)'], ['1 round trip', '1 vòng khứ hồi'], ['Transport and encryption agreed together.', 'Thiết lập truyền tải và mã hóa cùng lúc.']),
    figure(['Reused connection', 'Kết nối dùng lại'], ['0 extra', 'Không tốn thêm'], ['The reason for keep-alive and connection pools.', 'Lý do của keep-alive và nhóm kết nối.']),
  ],

  tradeoffs: [
    table(
      ['TCP or UDP', 'TCP hay UDP'],
      [['Aspect', 'Khía cạnh'], ['TCP', 'TCP'], ['UDP', 'UDP']],
      [
        [['Delivery', 'Giao nhận'], ['Reliable and ordered', 'Tin cậy và đúng thứ tự'], ['Best effort, any order', 'Cố gắng hết sức, thứ tự bất kỳ']],
        [['Setup', 'Thiết lập'], ['Handshake first', 'Phải bắt tay trước'], ['None', 'Không cần']],
        [['On packet loss', 'Khi mất gói'], ['Resends; later data waits', 'Gửi lại; dữ liệu sau phải chờ'], ['The packet is simply gone', 'Gói tin đơn giản là mất']],
        [['Typical use', 'Dùng điển hình'], ['Web, APIs, databases, files', 'Web, API, cơ sở dữ liệu, tệp'], ['Calls, games, DNS, QUIC', 'Cuộc gọi, trò chơi, DNS, QUIC']],
      ],
    ),
    table(
      ['HTTP versions', 'Các phiên bản HTTP'],
      [['Version', 'Phiên bản'], ['Transport', 'Tầng truyền tải'], ['Main gain', 'Cải tiến chính']],
      [
        [['HTTP/1.1', 'HTTP/1.1'], ['TCP', 'TCP'], ['Persistent connections', 'Kết nối bền vững']],
        [['HTTP/2', 'HTTP/2'], ['TCP', 'TCP'], ['Many requests on one connection, header compression', 'Nhiều yêu cầu trên một kết nối, nén tiêu đề']],
        [['HTTP/3', 'HTTP/3'], ['QUIC over UDP', 'QUIC trên UDP'], ['No head-of-line blocking, faster setup', 'Không nghẽn đầu hàng, thiết lập nhanh hơn']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Opening a new connection for every request, paying the handshakes again and again.',
      'Leaving timeouts at their defaults, which are often infinite, so a dead peer ties up a connection forever.',
      'Choosing UDP for speed and then rebuilding retries, ordering and congestion control badly by hand.',
      'Ignoring head-of-line blocking when one HTTP/2 connection carries all traffic over a lossy link.',
      'Forgetting that firewalls and some networks block UDP, so QUIC needs a TCP fallback.',
    ]],
    [[
      'Mở kết nối mới cho mỗi yêu cầu, trả đi trả lại chi phí bắt tay.',
      'Để thời gian chờ ở giá trị mặc định, thường là vô hạn, khiến một đầu bên kia đã chết giữ kết nối mãi mãi.',
      'Chọn UDP vì nhanh rồi tự xây lại việc thử lại, sắp thứ tự và kiểm soát tắc nghẽn một cách vụng về.',
      'Bỏ qua nghẽn đầu hàng khi một kết nối HTTP/2 gánh mọi lưu lượng trên đường truyền hay mất gói.',
      'Quên rằng tường lửa và một số mạng chặn UDP, nên QUIC cần đường lui về TCP.',
    ]],
  ),

  related: ['api-styles', 'latency-throughput', 'cdn', 'chat', 'video-streaming'],
}

export default article
