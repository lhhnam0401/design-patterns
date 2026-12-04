import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Most outages are not caused by hardware failing but by people changing things: a new release, a configuration edit, a schema migration. Deployment strategies exist to make change safe. They limit how many users a bad version can reach, detect trouble quickly, and make going back as fast as going forward.',
      'Three techniques do most of the work. Blue-green deployment keeps two complete environments and switches traffic between them. A canary release sends a small share of traffic to the new version and widens it step by step while the metrics stay healthy. Feature flags separate deploying code from releasing a feature, so new behaviour can be switched on for some users, or off for everyone, without a deploy.',
    ],
    [
      'Phần lớn sự cố không do phần cứng hỏng mà do con người thay đổi: một bản phát hành mới, một lần sửa cấu hình, một lần đổi lược đồ cơ sở dữ liệu. Các chiến lược triển khai sinh ra để thay đổi được an toàn. Chúng giới hạn số người dùng mà một phiên bản lỗi có thể chạm tới, phát hiện sự cố nhanh, và khiến việc quay lui nhanh không kém việc tiến tới.',
      'Ba kỹ thuật gánh phần lớn công việc. Triển khai blue-green giữ hai môi trường hoàn chỉnh và chuyển lưu lượng qua lại giữa chúng. Phát hành canary gửi một phần nhỏ lưu lượng tới phiên bản mới và mở rộng dần từng bước khi số liệu còn tốt. Feature flag tách việc triển khai mã khỏi việc phát hành tính năng, nên hành vi mới có thể được bật cho một số người dùng, hoặc tắt cho tất cả, mà không cần triển khai lại.',
    ],
  ),

  how_it_works: prose(
    [
      'Blue-green: “blue” serves all traffic while the new version is deployed to an identical “green” environment and tested there with no users on it. The load balancer then switches all traffic to green at once. If something breaks, switching back to blue takes seconds, because blue is still running. The cost is double capacity during the release.',
      'Canary: deploy the new version beside the old one and route, say, 1% of requests to it. Compare its error rate, latency and business metrics against the old version. If they hold, step up to 5%, 25%, 50% and 100%; if they degrade, route everything back. Automated canary analysis makes those decisions without waiting for a human.',
      'Rolling update: replace instances a few at a time. It needs no extra capacity, but old and new versions serve together for a while and rolling back is as slow as rolling forward.',
      'Feature flags: the new code ships switched off. A flag service decides per request whether a user sees it, by percentage, by region, or by an allow-list of staff. This allows dark launches, quick kill switches and experiments. Flags are configuration, and they must be cleaned up once a feature is fully on.',
      'Every strategy relies on one rule: the old and new versions must work with the same data. Database changes therefore go in backward-compatible steps: add a column, write to both, migrate readers, and only then drop the old column.',
    ],
    [
      'Blue-green: môi trường “xanh dương” (blue) phục vụ toàn bộ lưu lượng trong khi phiên bản mới được triển khai lên môi trường “xanh lá” (green) giống hệt, và được kiểm thử ở đó khi chưa có người dùng nào. Sau đó bộ cân bằng tải chuyển toàn bộ lưu lượng sang green một lần. Nếu có gì hỏng, chuyển ngược về blue chỉ mất vài giây vì blue vẫn đang chạy. Cái giá là gấp đôi năng lực máy trong lúc phát hành.',
      'Canary: triển khai phiên bản mới cạnh phiên bản cũ và chuyển, chẳng hạn, 1% yêu cầu sang nó. So tỉ lệ lỗi, độ trễ và số liệu kinh doanh của nó với phiên bản cũ. Nếu ổn, nâng lên 5%, 25%, 50% rồi 100%; nếu xấu đi, chuyển hết về bản cũ. Phân tích canary tự động đưa ra những quyết định đó mà không phải chờ con người.',
      'Cập nhật cuốn chiếu (rolling update): thay từng vài máy một. Cách này không cần thêm năng lực máy, nhưng bản cũ và bản mới cùng phục vụ trong một thời gian, và quay lui cũng chậm như tiến tới.',
      'Feature flag: mã mới được phát hành ở trạng thái tắt. Một dịch vụ cờ quyết định theo từng yêu cầu xem người dùng có thấy tính năng hay không, theo tỉ lệ phần trăm, theo vùng, hay theo danh sách nhân viên được phép. Nhờ vậy có thể ra mắt ngầm (dark launch), tắt khẩn cấp nhanh và chạy thử nghiệm. Cờ là cấu hình, và phải được dọn đi khi tính năng đã bật hẳn.',
      'Mọi chiến lược đều dựa vào một quy tắc: bản cũ và bản mới phải làm việc được với cùng dữ liệu. Vì vậy thay đổi cơ sở dữ liệu phải đi theo từng bước tương thích ngược: thêm cột, ghi vào cả hai, chuyển phần đọc sang cột mới, và chỉ sau đó mới xóa cột cũ.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A careful farmer who buys a new rice variety does not plant the whole paddy with it. He plants one corner first and watches it for a few weeks: does it root well, does it resist pests, is the yield as promised? Only when that corner thrives does he plant a larger share next season, and if the corner fails he has lost one corner, not the harvest. That is a canary release.',
      'Blue-green is like keeping a second field ready: seedlings are raised in the nursery bed beside the paddy, and the switch happens on a single day. A feature flag is the water gate on one plot, opened or closed without replanting anything.',
    ],
    [
      'Người nông dân cẩn thận khi mua một giống lúa mới không cấy cả cánh đồng ngay. Ông cấy thử một góc ruộng trước và theo dõi vài tuần: lúa có bén rễ không, có chịu sâu bệnh không, năng suất có như lời quảng cáo không? Chỉ khi góc ấy tốt tươi ông mới cấy một phần lớn hơn vào vụ sau, còn nếu góc ấy hỏng thì ông chỉ mất một góc ruộng chứ không mất cả mùa. Đó là phát hành canary.',
      'Blue-green giống như giữ sẵn một cánh đồng thứ hai: mạ được ươm trên ruộng mạ cạnh đó, và việc chuyển sang diễn ra trong một ngày. Feature flag là cửa cống của một thửa ruộng, mở hay đóng mà không phải cấy lại gì.',
    ],
  ),

  architecture: prose(
    [
      'The load balancer splits traffic between the stable and the canary deployment by weight. Both read the same database and both report to the metrics system. A deployment controller compares the two groups’ metrics at each step and either raises the canary’s weight or rolls it back. Inside each instance, a flag client fetches rules from the flag service and caches them locally, so a flag check never waits on the network.',
    ],
    [
      'Bộ cân bằng tải chia lưu lượng giữa bản ổn định và bản canary theo trọng số. Cả hai đọc cùng một cơ sở dữ liệu và cùng báo số liệu về hệ thống đo đạc. Một bộ điều khiển triển khai so số liệu của hai nhóm ở mỗi bước rồi hoặc nâng trọng số của canary, hoặc quay lui. Bên trong mỗi máy, một client cờ lấy quy tắc từ dịch vụ cờ và lưu tại chỗ, nên kiểm tra cờ không bao giờ phải chờ mạng.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1, y: 1, detail: ['95% / 5%'] },
      { id: 'stable', label: 'Stable v41', kind: 'service', x: 2.2, y: 0.2 },
      { id: 'canary', label: 'Canary v42', kind: 'service', x: 2.2, y: 1.8 },
      { id: 'metrics', label: 'Metrics', kind: 'database', x: 3.4, y: 1, detail: ['errors, latency'] },
      { id: 'controller', label: 'Deploy controller', kind: 'service', x: 4.6, y: 1, detail: ['promote or roll back'] },
      { id: 'flags', label: 'Flag service', kind: 'service', x: 3.4, y: 2.6 },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request' },
      { from: 'lb', to: 'stable', kind: 'request' },
      { from: 'lb', to: 'canary', kind: 'request' },
      { from: 'stable', to: 'metrics', kind: 'async' },
      { from: 'canary', to: 'metrics', kind: 'async' },
      { from: 'controller', to: 'metrics', kind: 'request', label: 'compare' },
      { from: 'canary', to: 'flags', kind: 'data', label: 'flag rules' },
    ],
  },

  when_to_use: prose(
    [
      'Use canary releases for services with enough traffic that 1% still produces meaningful metrics within minutes. Use blue-green when you need an instant, complete switch, for example for a change that must not mix versions, and can afford the spare capacity. Use rolling updates for low-risk changes on large fleets. Use feature flags for anything user-visible that you may want to switch off quickly, roll out by audience, or test as an experiment.',
    ],
    [
      'Dùng canary cho dịch vụ có đủ lưu lượng để 1% vẫn cho ra số liệu có ý nghĩa trong vài phút. Dùng blue-green khi cần chuyển tức thì và trọn vẹn, chẳng hạn với thay đổi không được để hai phiên bản lẫn nhau, và chấp nhận được chi phí năng lực máy dự phòng. Dùng cập nhật cuốn chiếu cho thay đổi ít rủi ro trên đội máy lớn. Dùng feature flag cho mọi thứ người dùng nhìn thấy mà bạn có thể muốn tắt nhanh, mở dần theo nhóm người dùng, hoặc thử nghiệm.',
    ],
  ),

  figures: [
    figure(['Users exposed at a 1% canary', 'Số người dùng bị ảnh hưởng ở canary 1%'], ['1 in 100', '1 trên 100'], ['A bad release is caught before it reaches the other 99%.', 'Bản lỗi bị phát hiện trước khi tới 99% còn lại.']),
    figure(['Blue-green rollback time', 'Thời gian quay lui blue-green'], ['Seconds', 'Vài giây'], ['One routing change; the old environment is still running.', 'Một lần đổi định tuyến; môi trường cũ vẫn đang chạy.']),
  ],

  tradeoffs: [
    table(
      ['Release strategies', 'Các chiến lược phát hành'],
      [['Strategy', 'Chiến lược'], ['Extra capacity', 'Năng lực máy thêm'], ['Rollback', 'Quay lui'], ['Blast radius', 'Phạm vi ảnh hưởng']],
      [
        [['Rolling update', 'Cập nhật cuốn chiếu'], ['None', 'Không cần'], ['Slow, another rollout', 'Chậm, phải cuốn chiếu lại'], ['Grows as the rollout proceeds', 'Tăng dần theo tiến độ']],
        [['Blue-green', 'Blue-green'], ['Double during release', 'Gấp đôi khi phát hành'], ['Instant switch back', 'Chuyển về tức thì'], ['Everyone at once', 'Tất cả cùng lúc']],
        [['Canary', 'Canary'], ['A few instances', 'Vài máy'], ['Fast, shift weight back', 'Nhanh, chuyển trọng số về'], ['A small share first', 'Một phần nhỏ trước']],
        [['Feature flag', 'Feature flag'], ['None', 'Không cần'], ['Instant, flip the flag', 'Tức thì, gạt cờ'], ['Any chosen audience', 'Bất kỳ nhóm nào được chọn']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Releasing a schema change that the old version cannot read: the rollback then fails exactly when it is needed.',
        'Judging a canary on too little traffic or too short a window, so real regressions pass as noise.',
        'Hundreds of stale feature flags, each a hidden branch in the code that nobody dares remove.',
        'Sticky sessions or caches that keep some users on the old version long after the switch, which hides problems until later.',
      ],
    ],
    [
      [
        'Phát hành một thay đổi lược đồ mà bản cũ không đọc được: khi đó quay lui thất bại đúng lúc cần nó nhất.',
        'Đánh giá canary với quá ít lưu lượng hoặc trong khoảng thời gian quá ngắn, khiến lỗi thật lọt qua như nhiễu.',
        'Hàng trăm feature flag cũ, mỗi cái là một nhánh ẩn trong mã mà chẳng ai dám xóa.',
        'Phiên dính (sticky session) hay cache giữ một số người dùng ở bản cũ rất lâu sau khi đã chuyển, che giấu sự cố cho tới tận sau này.',
      ],
    ],
  ),

  related: ['load-balancer', 'availability', 'observability', 'microservices', 'resilience'],
}

export default article
