import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Every service in a microservice system needs the same networking chores: retries and timeouts, encryption between services, load balancing, metrics and traces for every call, and rules about who may call whom. Implementing them in each service means one library per language, upgrades in every repository, and subtle differences everywhere.',
      'A sidecar moves those chores into a separate process deployed next to each service instance, usually a proxy such as Envoy in the same Kubernetes pod. The service talks plain HTTP to localhost; the sidecar does the rest. A service mesh is the fleet of all those sidecars plus a control plane that configures them centrally, so a platform team can change retry policy or require mutual TLS for the whole system without touching application code.',
    ],
    [
      'Mỗi dịch vụ trong hệ thống microservice đều cần cùng những việc mạng lặt vặt: thử lại và thời gian chờ, mã hóa giữa các dịch vụ, cân bằng tải, số đo và vết (trace) cho mọi lần gọi, và quy tắc ai được gọi ai. Tự làm trong từng dịch vụ nghĩa là mỗi ngôn ngữ một thư viện, nâng cấp ở mọi kho mã, và những khác biệt nhỏ ở khắp nơi.',
      'Sidecar chuyển những việc đó sang một tiến trình riêng được triển khai ngay cạnh mỗi phiên bản dịch vụ, thường là một proxy như Envoy nằm trong cùng pod Kubernetes. Dịch vụ chỉ nói HTTP thường với localhost; sidecar lo phần còn lại. Service mesh là toàn bộ đội sidecar đó cộng một mặt phẳng điều khiển (control plane) cấu hình chúng tập trung, nên đội nền tảng có thể đổi chính sách thử lại hay bắt buộc mTLS cho cả hệ thống mà không chạm vào mã ứng dụng.',
    ],
  ),

  how_it_works: prose(
    [
      'The mesh has two halves:',
      [
        'Data plane: one proxy beside every instance. Outgoing and incoming traffic is redirected through it, usually by iptables rules set up when the pod starts. The proxy resolves service names, picks a healthy endpoint, applies timeouts, retries and circuit breaking, encrypts with mutual TLS, and emits metrics and trace spans for every request.',
        'Control plane: a central service, such as Istio’s istiod, that watches the service registry, issues short-lived certificates to every proxy, and pushes routing and policy configuration to all of them.',
      ],
      'Because every call passes through proxies the platform controls, many features come for free: weighted routing for canary releases, fault injection for testing, uniform golden-signal dashboards, and authorisation rules such as “only checkout may call payments”.',
      'The sidecar pattern is broader than meshes. A log shipper, a configuration reloader or a local cache agent deployed beside an application is also a sidecar: a helper with its own lifecycle, sharing the host and network namespace, that adds a capability without changing the main program.',
    ],
    [
      'Service mesh có hai nửa:',
      [
        'Mặt phẳng dữ liệu (data plane): một proxy cạnh mỗi phiên bản dịch vụ. Lưu lượng đi ra và đi vào được chuyển hướng qua nó, thường bằng các quy tắc iptables thiết lập khi pod khởi động. Proxy phân giải tên dịch vụ, chọn một điểm đến khỏe mạnh, áp dụng thời gian chờ, thử lại và ngắt mạch, mã hóa bằng mTLS, và phát ra số đo cùng đoạn vết cho mọi yêu cầu.',
        'Mặt phẳng điều khiển (control plane): một dịch vụ trung tâm, như istiod của Istio, theo dõi sổ đăng ký dịch vụ, cấp chứng chỉ ngắn hạn cho mọi proxy, và đẩy cấu hình định tuyến cùng chính sách tới tất cả.',
      ],
      'Vì mọi lần gọi đều đi qua proxy do nền tảng kiểm soát, nhiều tính năng có được gần như miễn phí: định tuyến theo trọng số cho phát hành canary, cố ý gây lỗi để kiểm thử, bảng điều khiển các tín hiệu vàng đồng nhất, và quy tắc phân quyền như “chỉ dịch vụ thanh toán đơn mới được gọi dịch vụ trả tiền”.',
      'Mẫu sidecar rộng hơn service mesh. Một tiến trình chuyển log, một tác tử nạp lại cấu hình hay một tác tử cache cục bộ triển khai cạnh ứng dụng cũng là sidecar: một trợ thủ có vòng đời riêng, dùng chung máy và không gian mạng, thêm một khả năng mà không phải sửa chương trình chính.',
    ],
  ),

  metaphor_explained: prose(
    [
      'On a Vietnamese long-distance coach, the driver only drives. The phụ xe, the conductor riding beside him, does everything else: calls out the stops, collects fares, loads the luggage, phones ahead when the coach is late, and knows which passenger gets off where. Every coach of the company has one, and the company office tells all of them the new fares and routes by phone.',
      'The driver is the service, focused on its own business logic. The phụ xe is the sidecar, handling the journey’s chores the same way on every coach. The office that briefs all conductors at once is the control plane, and the whole team of conductors is the mesh.',
    ],
    [
      'Trên chuyến xe khách đường dài, tài xế chỉ lo lái. Phụ xe ngồi cạnh làm mọi việc khác: rao điểm dừng, thu tiền vé, xếp hành lý, gọi điện báo trước khi xe trễ, và nhớ khách nào xuống ở đâu. Chuyến xe nào của nhà xe cũng có một phụ xe, và văn phòng nhà xe gọi điện báo giá vé hay lộ trình mới cho tất cả.',
      'Tài xế là dịch vụ, tập trung vào logic nghiệp vụ của mình. Phụ xe là sidecar, lo những việc lặt vặt của chuyến đi theo cùng một cách trên mọi xe. Văn phòng dặn dò mọi phụ xe một lượt là mặt phẳng điều khiển, còn cả đội phụ xe chính là service mesh.',
    ],
  ),

  architecture: prose(
    [
      'The checkout service calls payments through its local proxy. The proxy encrypts the call with mutual TLS and sends it to the proxy beside a payments instance, which checks the caller’s identity against policy before passing the request on. Both proxies report metrics and traces. The control plane gives each proxy its certificate and configuration.',
    ],
    [
      'Dịch vụ thanh toán đơn (checkout) gọi dịch vụ trả tiền (payments) qua proxy tại chỗ của nó. Proxy mã hóa lời gọi bằng mTLS và gửi tới proxy nằm cạnh một phiên bản payments; proxy này kiểm tra danh tính bên gọi theo chính sách rồi mới chuyển yêu cầu vào. Cả hai proxy đều báo số đo và vết. Mặt phẳng điều khiển cấp chứng chỉ và cấu hình cho từng proxy.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'checkout', label: 'Checkout', kind: 'service', x: 0, y: 1 },
      { id: 'p1', label: 'Sidecar proxy', kind: 'gateway', x: 1, y: 1, detail: ['retries, mTLS'] },
      { id: 'p2', label: 'Sidecar proxy', kind: 'gateway', x: 2.3, y: 1, detail: ['authz policy'] },
      { id: 'payments', label: 'Payments', kind: 'service', x: 3.3, y: 1 },
      { id: 'cp', label: 'Control plane', kind: 'service', x: 1.65, y: 0, detail: ['certs, routes'] },
      { id: 'telemetry', label: 'Telemetry', kind: 'database', x: 1.65, y: 2.2, detail: ['metrics, traces'] },
    ],
    edges: [
      { from: 'checkout', to: 'p1', kind: 'request', label: 'localhost' },
      { from: 'p1', to: 'p2', kind: 'request', label: 'mTLS' },
      { from: 'p2', to: 'payments', kind: 'request' },
      { from: 'cp', to: 'p1', kind: 'data' },
      { from: 'cp', to: 'p2', kind: 'data' },
      { from: 'p1', to: 'telemetry', kind: 'async' },
      { from: 'p2', to: 'telemetry', kind: 'async' },
    ],
  },

  when_to_use: prose(
    [
      'A mesh pays off with many services written in several languages, strict security requirements such as encrypting all internal traffic, and a platform team able to run it. With a handful of services in one language, a shared client library is simpler and cheaper.',
      'Use single-purpose sidecars whenever a cross-cutting helper should be added to programs you cannot or would rather not change, such as shipping logs from a legacy binary.',
    ],
    [
      'Service mesh đáng giá khi có nhiều dịch vụ viết bằng nhiều ngôn ngữ, có yêu cầu bảo mật chặt như mã hóa mọi lưu lượng nội bộ, và có một đội nền tảng đủ sức vận hành nó. Với vài dịch vụ cùng một ngôn ngữ, một thư viện client dùng chung đơn giản và rẻ hơn.',
      'Dùng sidecar một việc mỗi khi cần thêm một trợ thủ dùng chung vào những chương trình không thể hoặc không muốn sửa, chẳng hạn chuyển log từ một chương trình cũ chỉ còn bản dịch.',
    ],
  ),

  figures: [
    figure(['Added latency per hop', 'Độ trễ thêm mỗi chặng'], ['~1 ms', '~1 ms'], ['Two proxies per call, each a fraction of a millisecond.', 'Hai proxy mỗi lần gọi, mỗi proxy một phần mili giây.']),
    figure(['Sidecar memory', 'Bộ nhớ của sidecar'], ['~50 MB per instance', '~50 MB mỗi phiên bản'], ['Multiplied by every pod in the cluster.', 'Nhân lên theo mọi pod trong cụm.']),
  ],

  tradeoffs: [
    table(
      ['Where networking logic lives', 'Logic mạng nằm ở đâu'],
      [['Option', 'Lựa chọn'], ['Language support', 'Hỗ trợ ngôn ngữ'], ['Upgrades', 'Nâng cấp'], ['Overhead', 'Chi phí thêm']],
      [
        [['Code in each service', 'Mã trong từng dịch vụ'], ['Written again per language', 'Viết lại cho mỗi ngôn ngữ'], ['Every team, separately', 'Từng đội, riêng rẽ'], ['None at runtime', 'Không có khi chạy']],
        [['Shared library', 'Thư viện dùng chung'], ['One per language', 'Mỗi ngôn ngữ một bản'], ['Redeploy every service', 'Triển khai lại mọi dịch vụ'], ['Small', 'Nhỏ']],
        [['Sidecar mesh', 'Mesh dùng sidecar'], ['Any language', 'Mọi ngôn ngữ'], ['Central, by the platform team', 'Tập trung, do đội nền tảng làm'], ['A proxy per pod and an extra hop', 'Một proxy mỗi pod và thêm một chặng']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Retries configured both in the application and in the mesh, so one failure multiplies into a storm of attempts.',
        'Adopting a mesh before anyone can operate it: when the control plane misbehaves, every service suffers at once.',
        'Startup races where the service sends traffic before its sidecar is ready, or the sidecar exits before the job finishes.',
        'Forgetting the cost at scale: a sidecar in each of ten thousand pods is a lot of memory and CPU.',
      ],
    ],
    [
      [
        'Cấu hình thử lại ở cả ứng dụng lẫn mesh, khiến một lỗi nhân lên thành cơn bão các lần thử.',
        'Dùng mesh trước khi có ai vận hành được nó: khi mặt phẳng điều khiển trục trặc, mọi dịch vụ cùng chịu ảnh hưởng.',
        'Lỗi tranh chấp lúc khởi động, khi dịch vụ gửi lưu lượng trước lúc sidecar sẵn sàng, hoặc sidecar thoát trước khi tác vụ chạy xong.',
        'Quên chi phí khi quy mô lớn: một sidecar trong mỗi pod của mười nghìn pod là rất nhiều bộ nhớ và CPU.',
      ],
    ],
  ),

  related: ['microservices', 'resilience', 'observability', 'security', 'api-gateway'],
  cross: [
    { track: 'design-patterns', slug: 'proxy' },
    { track: 'design-patterns', slug: 'decorator' },
  ],
}

export default article
