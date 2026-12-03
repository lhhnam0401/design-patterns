import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A microkernel or plugin architecture splits an application into a small, stable core and a set of plugins. The core provides the minimum every user needs plus a set of extension points: well-defined places where new behaviour can be attached. Plugins implement those extension points to add features, and they can be installed, removed or replaced without modifying the core.',
      'Code editors, web browsers, build tools and content management systems are built this way. The editor\'s core opens files and draws text; syntax highlighting, linting and version control arrive as extensions. Many business products use the same shape internally: a claims-processing engine whose rules for each country are separate plugins, or a tax calculator with one plugin per jurisdiction.',
    ],
    [
      'Kiến trúc microkernel, hay kiến trúc plugin, chia ứng dụng thành một lõi nhỏ, ổn định và một tập các plugin. Lõi cung cấp phần tối thiểu mà người dùng nào cũng cần, cùng một tập điểm mở rộng: những chỗ được định nghĩa rõ ràng để gắn thêm hành vi mới. Plugin hiện thực các điểm mở rộng đó để bổ sung tính năng, và có thể được cài, gỡ hay thay thế mà không phải sửa lõi.',
      'Trình soạn thảo mã, trình duyệt web, công cụ build và hệ quản trị nội dung đều được xây theo cách này. Lõi của trình soạn thảo mở tệp và vẽ chữ; tô màu cú pháp, kiểm tra mã và quản lý phiên bản đến dưới dạng tiện ích mở rộng. Nhiều sản phẩm nghiệp vụ cũng dùng hình dạng ấy bên trong: một bộ máy xử lý hồ sơ bồi thường mà quy tắc cho mỗi quốc gia là một plugin riêng, hay một bộ tính thuế mỗi vùng pháp lý một plugin.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At Tết every Vietnamese family sets a five-fruit tray, mâm ngũ quả, on the ancestral altar. The tray itself and the custom it serves are the same everywhere: five kinds of fruit, arranged with care, offered to the ancestors. Which fruit go on it depends on the region. A northern family might choose bananas, pomelo, persimmon, peach and finger citron; a southern family picks custard apple, coconut, papaya and mango for the wish they spell out.',
      'The tray and the custom are the core: they define the slots and the rule that each slot holds one fruit with a meaning. Each fruit is a plugin. Changing region changes the plugins, never the tray. A family that moves from Hà Nội to Sài Gòn does not build a new altar; it fills the same slots differently.',
    ],
    [
      'Mỗi dịp Tết, gia đình Việt nào cũng bày mâm ngũ quả trên bàn thờ tổ tiên. Chiếc mâm và tục lệ mà nó phục vụ thì ở đâu cũng như nhau: năm loại quả, bày biện cẩn thận, dâng lên tổ tiên. Quả nào được bày lên lại tùy vùng miền. Một gia đình miền Bắc có thể chọn chuối, bưởi, hồng, đào và phật thủ; một gia đình miền Nam chọn mãng cầu, dừa, đu đủ và xoài để ghép thành lời cầu chúc.',
      'Chiếc mâm và tục lệ là phần lõi: chúng định ra các vị trí và quy tắc rằng mỗi vị trí đặt một loại quả mang một ý nghĩa. Mỗi loại quả là một plugin. Đổi vùng miền là đổi plugin, không bao giờ đổi mâm. Một gia đình chuyển từ Hà Nội vào Sài Gòn không đóng bàn thờ mới; họ chỉ bày các vị trí cũ theo cách khác.',
    ],
  ),

  how_it_works: prose(
    [
      'The core publishes a plugin contract: an interface such as ExportFormat with a name and a method to write a document, or a hook such as beforeSave that receives the data and may change it. A plugin registry records which plugins are installed and looks them up by name or by extension point.',
      'Plugins are discovered at start-up from configuration, a folder, a package manifest or a service loader, and registered with the core. The core calls them through the contract and never through their concrete classes. Plugins should depend only on the contract and the small API the core offers, not on each other; if two plugins must cooperate, the core should define an extension point for it.',
      'A good core also isolates plugins: it catches a plugin\'s errors so one broken extension does not bring down the application, and it versions the contract so old plugins keep working when the core evolves.',
    ],
    [
      'Lõi công bố một hợp đồng plugin: một interface như ExportFormat có tên và một phương thức để ghi tài liệu, hoặc một hook như beforeSave nhận dữ liệu và có thể sửa nó. Một sổ đăng ký plugin ghi lại plugin nào đã được cài và tra cứu chúng theo tên hoặc theo điểm mở rộng.',
      'Plugin được phát hiện lúc khởi động từ cấu hình, từ một thư mục, một tệp khai báo gói hay một service loader, rồi được đăng ký với lõi. Lõi gọi chúng qua hợp đồng, không bao giờ qua lớp cụ thể của chúng. Plugin chỉ nên phụ thuộc vào hợp đồng và bộ API nhỏ mà lõi cung cấp, không phụ thuộc lẫn nhau; nếu hai plugin cần phối hợp, lõi nên định nghĩa một điểm mở rộng cho việc đó.',
      'Một lõi tốt còn cô lập các plugin: nó bắt lỗi của plugin để một tiện ích hỏng không kéo sập cả ứng dụng, và đánh phiên bản cho hợp đồng để plugin cũ vẫn chạy khi lõi phát triển.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'user', label: 'Family', kind: 'client', x: 0, y: 1 },
        { id: 'core', label: 'Altar core', kind: 'domain', x: 1, y: 1, detail: ['tray, five slots'] },
        { id: 'registry', label: 'Plugin registry', kind: 'component', x: 2, y: 1 },
        { id: 'contract', label: 'FruitSlot', kind: 'port', x: 3, y: 1, detail: ['plugin contract'] },
        { id: 'north', label: 'Northern fruit', kind: 'adapter', x: 4, y: 0, detail: ['plugin'] },
        { id: 'south', label: 'Southern fruit', kind: 'adapter', x: 4, y: 2, detail: ['plugin'] },
        { id: 'config', label: 'Region setting', kind: 'storage', x: 2, y: 0 },
      ],
      edges: [
        { from: 'user', to: 'core', kind: 'request', label: 'set the tray' },
        { from: 'core', to: 'registry', kind: 'request' },
        { from: 'registry', to: 'config', kind: 'data', label: 'discover' },
        { from: 'registry', to: 'contract', kind: 'request' },
        { from: 'north', to: 'contract', kind: 'request', label: 'implements' },
        { from: 'south', to: 'contract', kind: 'request', label: 'implements' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The core and the registry know only the FruitSlot contract. Both plugins point at the contract, not at each other and not at the core\'s internals. The region setting decides which plugins the registry loads. Adding a central-region plugin means adding one box on the right and one line of configuration.',
    ],
    [
      'Lõi và sổ đăng ký chỉ biết hợp đồng FruitSlot. Cả hai plugin đều chỉ vào hợp đồng, không chỉ vào nhau và không chỉ vào phần nội bộ của lõi. Thiết lập vùng miền quyết định sổ đăng ký sẽ nạp những plugin nào. Thêm một plugin cho miền Trung chỉ là thêm một ô ở bên phải và một dòng cấu hình.',
    ],
  ),

  when_to_use: prose(
    [
      'A plugin architecture suits:',
      [
        'products that different customers, regions or users must customise without forking the code;',
        'tools where third parties should be able to add features;',
        'rule sets that vary along one clear axis, such as country, file format or payment provider.',
      ],
      'If the variation is not along stable extension points, the contract will keep changing and every change breaks every plugin.',
    ],
    [
      'Kiến trúc plugin phù hợp với:',
      [
        'sản phẩm mà các khách hàng, vùng miền hay người dùng khác nhau phải tùy biến mà không tách nhánh mã nguồn;',
        'công cụ mà bên thứ ba cần có khả năng bổ sung tính năng;',
        'bộ quy tắc thay đổi theo một trục rõ ràng, như quốc gia, định dạng tệp hay nhà cung cấp thanh toán.',
      ],
      'Nếu sự biến đổi không nằm dọc theo những điểm mở rộng ổn định, hợp đồng sẽ liên tục thay đổi và mỗi lần thay đổi lại làm hỏng mọi plugin.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'A fat core: features that should be plugins creep into the core because it is quicker, until the core is as hard to change as any monolith.',
        'Leaky contracts: passing internal core objects to plugins makes every refactor of the core a breaking change.',
        'Plugin-to-plugin dependencies: one extension calling another directly brings back the coupling the architecture removed.',
        'No isolation: an uncaught exception or slow loop in one plugin freezes the whole application.',
      ],
    ],
    [
      [
        'Lõi béo phì: các tính năng lẽ ra là plugin cứ lấn dần vào lõi vì làm vậy nhanh hơn, cho tới khi lõi khó thay đổi chẳng kém bất kỳ monolith nào.',
        'Hợp đồng bị rò: truyền các đối tượng nội bộ của lõi cho plugin khiến mỗi lần tái cấu trúc lõi lại phá vỡ tương thích.',
        'Plugin phụ thuộc plugin: một tiện ích gọi thẳng tiện ích khác mang trở lại sự ràng buộc mà kiến trúc này đã gỡ bỏ.',
        'Không cô lập: một ngoại lệ không được bắt hay một vòng lặp chậm trong một plugin làm đứng cả ứng dụng.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Ways to vary behaviour', 'Các cách thay đổi hành vi'],
      [['Approach', 'Cách làm'], ['Who can add a variant', 'Ai thêm được biến thể'], ['Cost of a new variant', 'Chi phí cho một biến thể mới']],
      [
        [['If-else in the core', 'If-else trong lõi'], ['Core team only', 'Chỉ nhóm phát triển lõi'], ['Edit and redeploy the core', 'Sửa và triển khai lại lõi']],
        [['Configuration flags', 'Cờ cấu hình'], ['Operators, within limits', 'Người vận hành, trong giới hạn'], ['Only pre-built options', 'Chỉ những lựa chọn có sẵn']],
        [['Plugins', 'Plugin'], ['Anyone with the contract', 'Bất kỳ ai có hợp đồng'], ['A new package', 'Một gói mới']],
      ],
    ),
  ],

  related: ['hexagonal', 'pipes-and-filters', 'modular-monolith', 'clean-onion'],
  cross: [
    { track: 'design-principles', slug: 'open-closed' },
    { track: 'design-patterns', slug: 'strategy' },
    { track: 'design-principles', slug: 'program-to-interface' },
  ],
}

export default article
