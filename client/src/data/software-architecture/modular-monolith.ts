import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A modular monolith is a single deployable application whose code is divided into modules along business lines, such as catalogue, ordering and billing, with boundaries as strict as if they were separate services. Each module owns its data and exposes a small public interface. Other modules may call that interface, and nothing else.',
      'It sits between two familiar extremes. A tangled monolith is easy to deploy but every part reaches into every other part, so a change anywhere can break anything. Microservices give hard boundaries but add networks, separate deployments and distributed failures. The modular monolith keeps one process and one deployment while getting most of the clarity of separate services, and it leaves the door open to split a module out later.',
    ],
    [
      'Monolith chia module là một ứng dụng triển khai duy nhất nhưng mã nguồn được chia thành các module theo mảng nghiệp vụ, như danh mục sản phẩm, đặt hàng và thanh toán, với ranh giới chặt chẽ như thể chúng là những dịch vụ riêng. Mỗi module sở hữu dữ liệu của mình và đưa ra một interface công khai nhỏ. Module khác chỉ được gọi interface đó, ngoài ra không được chạm vào gì khác.',
      'Kiểu kiến trúc này nằm giữa hai thái cực quen thuộc. Một monolith rối rắm thì dễ triển khai nhưng phần nào cũng thò tay vào phần khác, nên thay đổi ở đâu cũng có thể làm hỏng bất cứ thứ gì. Microservices cho ranh giới cứng nhưng thêm mạng, thêm nhiều lần triển khai riêng và thêm lỗi phân tán. Monolith chia module giữ một tiến trình và một lần triển khai mà vẫn có được phần lớn sự rõ ràng của các dịch vụ tách rời, và để ngỏ khả năng tách một module ra sau này.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A traditional Huế garden house, the nhà rường, has many rooms under one great roof held up by carved wooden frames. The ancestral altar room, the family\'s living rooms and the kitchen each have their own purpose and their own things. They share one roof, one foundation and one gate, yet nobody cooks at the altar or keeps incense in the kitchen.',
      'Each room is a module. The doorways between rooms are the public interfaces: you pass a tray through the door rather than walking in to rummage through another room\'s cupboards. The single roof is the single deployment. And because the house is built from separate wooden frames, a room can, with care, be dismantled and rebuilt as its own house, just as a module can later become its own service.',
    ],
    [
      'Một ngôi nhà rường truyền thống ở Huế có nhiều gian dưới một mái lớn, đỡ bởi những bộ vì kèo gỗ chạm trổ. Gian thờ, các gian sinh hoạt của gia đình và gian bếp mỗi gian một công năng, mỗi gian giữ đồ đạc riêng. Chúng chung một mái, một nền và một cổng, vậy mà chẳng ai nấu nướng ở gian thờ hay cất hương trong bếp.',
      'Mỗi gian là một module. Các lối thông giữa các gian là interface công khai: bạn chuyển mâm qua cửa chứ không bước vào lục tủ của gian khác. Mái nhà chung là lần triển khai chung. Và vì nhà được dựng từ những bộ vì kèo riêng biệt, một gian, nếu cẩn thận, có thể được tháo ra dựng lại thành một ngôi nhà riêng, cũng như một module sau này có thể trở thành một dịch vụ riêng.',
    ],
  ),

  how_it_works: prose(
    [
      'Each module has a public surface, often a facade or a set of commands and queries, and everything else is internal. Languages help enforce this: package-private visibility in Java, internal in C#, separate packages with explicit exports in TypeScript, or an architecture test that fails when one module imports another\'s internals.',
      'Each module owns its tables, ideally in its own schema. No module joins across another module\'s tables; it asks through the public interface or keeps a local copy fed by events. Calls between modules are either synchronous in-process calls to the public interface, or asynchronous events on an in-memory bus, which prepares the ground for a real broker later.',
      'Shared code is kept small and generic, such as money types or logging. A large shared module that every module depends on quietly becomes the tangled monolith again.',
    ],
    [
      'Mỗi module có một bề mặt công khai, thường là một facade hoặc một tập lệnh và truy vấn, còn mọi thứ khác là nội bộ. Ngôn ngữ lập trình giúp cưỡng chế điều này: phạm vi package-private trong Java, internal trong C#, các gói riêng với export tường minh trong TypeScript, hoặc một bài kiểm thử kiến trúc báo lỗi khi một module nhập phần nội bộ của module khác.',
      'Mỗi module sở hữu các bảng của mình, tốt nhất là trong một schema riêng. Không module nào join sang bảng của module khác; nó hỏi qua interface công khai, hoặc giữ một bản sao cục bộ được cập nhật bằng sự kiện. Lời gọi giữa các module hoặc là lời gọi đồng bộ trong cùng tiến trình tới interface công khai, hoặc là sự kiện bất đồng bộ trên một bus trong bộ nhớ, chuẩn bị sẵn cho một broker thật sau này.',
      'Mã dùng chung được giữ nhỏ và tổng quát, như kiểu tiền tệ hay ghi log. Một module dùng chung lớn mà module nào cũng phụ thuộc sẽ lặng lẽ biến hệ thống trở lại thành monolith rối rắm.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'client', label: 'Shop web app', kind: 'client', x: 0, y: 1 },
        { id: 'host', label: 'Monolith host', kind: 'service', x: 1, y: 1, detail: ['one deployment'] },
        { id: 'catalog', label: 'Catalogue module', kind: 'component', x: 2, y: 0, detail: ['public API only'] },
        { id: 'ordering', label: 'Ordering module', kind: 'component', x: 2, y: 1 },
        { id: 'billing', label: 'Billing module', kind: 'component', x: 2, y: 2 },
        { id: 'bus', label: 'In-process events', kind: 'queue', x: 3, y: 2 },
        { id: 'db', label: 'One DB, three schemas', kind: 'database', x: 3, y: 0 },
      ],
      edges: [
        { from: 'client', to: 'host', kind: 'request' },
        { from: 'host', to: 'ordering', kind: 'request' },
        { from: 'ordering', to: 'catalog', kind: 'request', label: 'priceOf' },
        { from: 'ordering', to: 'bus', kind: 'async', label: 'OrderPlaced' },
        { from: 'bus', to: 'billing', kind: 'async' },
        { from: 'catalog', to: 'db', kind: 'data', label: 'own schema' },
      ],
    },
  },

  structure_notes: prose(
    [
      'All three modules run inside one host and one database, but each reaches the others only through a narrow door. Ordering asks catalogue for a price through its public interface, and tells billing about an order with an event instead of calling billing\'s classes. Billing never reads ordering\'s tables. Replace the in-process bus with a broker and billing could move to its own service with no change to ordering.',
    ],
    [
      'Cả ba module chạy trong một máy chủ và một cơ sở dữ liệu, nhưng mỗi module chỉ chạm tới module khác qua một cửa hẹp. Ordering hỏi giá catalogue qua interface công khai, và báo cho billing biết có đơn hàng bằng một sự kiện thay vì gọi các lớp của billing. Billing không bao giờ đọc bảng của ordering. Thay bus trong tiến trình bằng một broker, billing có thể chuyển thành dịch vụ riêng mà ordering chẳng phải thay đổi gì.',
    ],
  ),

  when_to_use: prose(
    [
      'Start with a modular monolith when:',
      [
        'the product is young and the boundaries between business areas are still being discovered;',
        'one team, or a few, can deploy together without blocking each other;',
        'you expect to need microservices one day and want the boundaries right before paying for the network.',
      ],
      'Split a module out only when it needs to scale, deploy or fail independently of the rest.',
    ],
    [
      'Hãy bắt đầu bằng một monolith chia module khi:',
      [
        'sản phẩm còn non trẻ và ranh giới giữa các mảng nghiệp vụ vẫn đang được khám phá;',
        'một nhóm, hoặc vài nhóm, có thể triển khai cùng nhau mà không chặn nhau;',
        'bạn đoán một ngày nào đó sẽ cần microservices và muốn vạch đúng ranh giới trước khi phải trả giá cho mạng.',
      ],
      'Chỉ tách một module ra khi nó cần mở rộng, triển khai hoặc hỏng hóc độc lập với phần còn lại.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Boundaries by convention only: without a build check, a deadline will soon produce a shortcut import into another module\'s internals.',
        'Shared tables: a single orders table read and written by three modules is a hidden coupling no interface can fix.',
        'Modules by technical layer: a "data module" and a "UI module" are layers, not modules. Cut along business capabilities.',
        'Chatty interfaces: dozens of fine-grained calls between modules become dozens of network calls the day the module is split.',
      ],
    ],
    [
      [
        'Ranh giới chỉ bằng quy ước: không có bước kiểm tra trong bản dựng, một hạn chót sớm muộn sẽ sinh ra một lần import đi tắt vào phần nội bộ của module khác.',
        'Bảng dùng chung: một bảng orders duy nhất bị ba module cùng đọc và ghi là một ràng buộc ngầm mà không interface nào sửa được.',
        'Chia module theo tầng kỹ thuật: một "module dữ liệu" và một "module giao diện" là tầng, không phải module. Hãy cắt theo năng lực nghiệp vụ.',
        'Interface lắm lời: hàng chục lời gọi vụn vặt giữa các module sẽ thành hàng chục lời gọi qua mạng vào ngày module bị tách ra.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Three ways to structure one product', 'Ba cách tổ chức một sản phẩm'],
      [['Aspect', 'Khía cạnh'], ['Tangled monolith', 'Monolith rối rắm'], ['Modular monolith', 'Monolith chia module'], ['Microservices', 'Microservices']],
      [
        [['Deployments', 'Số lần triển khai'], ['One', 'Một'], ['One', 'Một'], ['One per service', 'Mỗi dịch vụ một lần']],
        [['Boundary enforcement', 'Cưỡng chế ranh giới'], ['None', 'Không có'], ['Compiler or tests', 'Trình biên dịch hoặc kiểm thử'], ['The network', 'Chính mạng lưới']],
        [['Calls between parts', 'Lời gọi giữa các phần'], ['Anything, anywhere', 'Gì cũng được, ở đâu cũng được'], ['In-process, via public API', 'Trong tiến trình, qua API công khai'], ['Remote, may fail', 'Từ xa, có thể thất bại']],
        [['Transactions', 'Giao dịch'], ['Easy', 'Dễ'], ['Easy, but keep per module', 'Dễ, nhưng nên giữ trong từng module'], ['Sagas, outbox', 'Saga, outbox']],
      ],
    ),
  ],

  related: ['bounded-context', 'layered', 'event-driven', 'clean-onion', 'microkernel'],
  cross: [
    { track: 'system-design', slug: 'microservices' },
    { track: 'system-design', slug: 'strangler-fig' },
    { track: 'design-principles', slug: 'coupling-cohesion' },
  ],
}

export default article
