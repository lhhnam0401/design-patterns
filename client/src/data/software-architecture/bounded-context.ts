import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A bounded context is an explicit boundary inside which one model, and the language that describes it, has exactly one meaning. Outside the boundary, the same word may mean something else, and that is allowed. Eric Evans introduced the idea as the central pattern of strategic domain-driven design.',
      'Large organisations rarely have one meaning for their important words. To sales, a product has a price, a description and photos. To the warehouse, it has a weight, dimensions and a shelf location. To accounting, it is a tax category and a cost. Forcing these into one Product class produces a giant object that every team must change and nobody fully understands. Bounded contexts accept that there are several models, give each its own boundary, and make the connections between them explicit.',
    ],
    [
      'Ngữ cảnh giới hạn (bounded context) là một ranh giới tường minh mà bên trong đó một mô hình, cùng ngôn ngữ mô tả nó, mang đúng một nghĩa. Ra ngoài ranh giới, cùng một từ có thể mang nghĩa khác, và điều đó được chấp nhận. Eric Evans giới thiệu ý tưởng này như mẫu trung tâm của phần DDD chiến lược.',
      'Các tổ chức lớn hiếm khi chỉ có một nghĩa cho những từ quan trọng của mình. Với bộ phận bán hàng, một sản phẩm có giá, có mô tả và ảnh. Với kho, nó có cân nặng, kích thước và vị trí trên kệ. Với kế toán, nó là một nhóm thuế và một khoản giá vốn. Ép tất cả vào một lớp Product duy nhất sinh ra một đối tượng khổng lồ mà nhóm nào cũng phải sửa và chẳng ai hiểu hết. Ngữ cảnh giới hạn chấp nhận rằng có nhiều mô hình, cho mỗi mô hình một ranh giới riêng, và làm cho mối nối giữa chúng trở nên tường minh.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Ask for "mận" in a Hà Nội market and you get a small, sour plum, purple or green, eaten with salt and chilli in early summer. Ask for "mận" in a Sài Gòn market and you get a bell-shaped, watery fruit that northerners call roi, the rose apple. Neither region is wrong. Each word is perfectly clear inside its own region, and a trader carrying fruit from one to the other simply knows to translate at the border.',
      'Each region is a bounded context, and "mận" is a term whose meaning depends on the context it lives in. The disaster would be a national fruit catalogue that insisted on one definition of mận with fields for both fruits, half of them always empty. Bounded contexts keep two clean, small models and an explicit translation where they meet.',
    ],
    [
      'Hỏi mua "mận" ở chợ Hà Nội, bạn sẽ nhận được một loại quả nhỏ, chua, màu tím hoặc xanh, chấm muối ớt vào đầu hè. Hỏi mua "mận" ở chợ Sài Gòn, bạn nhận được một loại quả hình chuông, mọng nước, mà người Bắc gọi là quả roi. Chẳng miền nào sai cả. Mỗi từ hoàn toàn rõ nghĩa trong vùng của nó, và người buôn chở trái cây từ miền này sang miền kia chỉ cần biết phiên dịch khi qua ranh giới.',
      'Mỗi miền là một ngữ cảnh giới hạn, và "mận" là một thuật ngữ mà nghĩa của nó tùy vào ngữ cảnh nó sống trong đó. Tai họa sẽ là một danh mục trái cây toàn quốc khăng khăng chỉ có một định nghĩa cho mận, với các trường cho cả hai loại quả, một nửa luôn bỏ trống. Ngữ cảnh giới hạn giữ hai mô hình nhỏ, gọn gàng và một bước phiên dịch tường minh ở chỗ chúng gặp nhau.',
    ],
  ),

  how_it_works: prose(
    [
      'A bounded context is a linguistic and a technical boundary at once. Inside it, one team owns the model, the code, the database schema and the ubiquitous language. The boundary is usually drawn around a business capability, such as selling, fulfilment or invoicing, where the language is consistent and the rules change together.',
      'Contexts share identity, not models. The sales Product and the warehouse StockItem both carry the same product identifier, but each keeps only the fields it needs. When one context needs to know about a change in another, it receives an event or calls a published interface and translates the data into its own model.',
      'A context can be a module inside a modular monolith, a separate service, or a group of services. The boundary is what matters; the deployment can follow later. Finding boundaries is iterative: listen for words that change meaning between teams, and for rules that one group cares about and another does not.',
    ],
    [
      'Một ngữ cảnh giới hạn vừa là ranh giới ngôn ngữ vừa là ranh giới kỹ thuật. Bên trong nó, một nhóm sở hữu mô hình, mã nguồn, lược đồ cơ sở dữ liệu và ngôn ngữ chung. Ranh giới thường được vạch quanh một năng lực nghiệp vụ, như bán hàng, giao vận hay lập hóa đơn, nơi ngôn ngữ nhất quán và các quy tắc thay đổi cùng nhau.',
      'Các ngữ cảnh dùng chung danh tính, không dùng chung mô hình. Product bên bán hàng và StockItem bên kho cùng mang một mã sản phẩm, nhưng mỗi bên chỉ giữ những trường mình cần. Khi một ngữ cảnh cần biết về một thay đổi ở ngữ cảnh khác, nó nhận một sự kiện hoặc gọi một interface đã công bố, rồi chuyển dữ liệu sang mô hình của chính mình.',
      'Một ngữ cảnh có thể là một module trong monolith chia module, một dịch vụ riêng, hoặc một nhóm dịch vụ. Ranh giới mới là điều quan trọng; cách triển khai có thể tính sau. Tìm ranh giới là việc lặp đi lặp lại: hãy nghe những từ đổi nghĩa giữa các nhóm, và những quy tắc mà nhóm này quan tâm còn nhóm kia thì không.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'shopper', label: 'Shopper', kind: 'client', x: 0, y: 0 },
        { id: 'sales', label: 'Sales context', kind: 'service', x: 1, y: 0, detail: ['Product: price, photos'] },
        { id: 'salesdb', label: 'Sales DB', kind: 'database', x: 2, y: 0 },
        { id: 'events', label: 'OrderPlaced', kind: 'queue', x: 1, y: 1, detail: ['productId, quantity'] },
        { id: 'stock', label: 'Warehouse context', kind: 'service', x: 1, y: 2, detail: ['StockItem: weight, bin'] },
        { id: 'stockdb', label: 'Warehouse DB', kind: 'database', x: 2, y: 2 },
      ],
      edges: [
        { from: 'shopper', to: 'sales', kind: 'request' },
        { from: 'sales', to: 'salesdb', kind: 'data' },
        { from: 'sales', to: 'events', kind: 'async', label: 'publish' },
        { from: 'events', to: 'stock', kind: 'async', label: 'translate' },
        { from: 'stock', to: 'stockdb', kind: 'data' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Two contexts, two models, two databases. Sales thinks of a Product with a price and photos; the warehouse thinks of a StockItem with a weight and a bin. The only thing that crosses the boundary is a small event carrying the shared identifier and a quantity, which the warehouse translates into its own terms. Neither context reads the other\'s database.',
    ],
    [
      'Hai ngữ cảnh, hai mô hình, hai cơ sở dữ liệu. Bên bán hàng nghĩ về một Product có giá và ảnh; bên kho nghĩ về một StockItem có cân nặng và ô kệ. Thứ duy nhất đi qua ranh giới là một sự kiện nhỏ mang mã định danh dùng chung và một số lượng, và bên kho phiên dịch nó sang thuật ngữ của mình. Không ngữ cảnh nào đọc cơ sở dữ liệu của ngữ cảnh kia.',
    ],
  ),

  when_to_use: prose(
    [
      'Draw explicit bounded contexts when:',
      [
        'the same word means different things to different departments;',
        'one shared model has grown so large that every change needs several teams to agree;',
        'you are planning a split into modules or services and need to know where to cut.',
      ],
      'A small application owned by one team usually is a single bounded context, and that is fine.',
    ],
    [
      'Hãy vạch ra các ngữ cảnh giới hạn tường minh khi:',
      [
        'cùng một từ mang nghĩa khác nhau với những phòng ban khác nhau;',
        'một mô hình dùng chung đã phình to tới mức mỗi thay đổi đều cần nhiều nhóm đồng ý;',
        'bạn đang tính tách hệ thống thành module hoặc dịch vụ và cần biết nên cắt ở đâu.',
      ],
      'Một ứng dụng nhỏ do một nhóm sở hữu thường chỉ là một ngữ cảnh giới hạn duy nhất, và như vậy là ổn.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'The canonical data model: one company-wide Customer with every field anyone ever needed. It couples every team to every other.',
        'Boundaries by technology: a "database context" or "frontend context" is not a business boundary.',
        'Shared tables across contexts: if two contexts write the same table, they are really one context with a hidden fight.',
        'Contexts too small: splitting every entity into its own context turns simple transactions into distributed ones.',
      ],
    ],
    [
      [
        'Mô hình dữ liệu chuẩn toàn công ty: một Customer chung cho cả công ty với mọi trường mà ai đó từng cần. Nó trói mọi nhóm vào tất cả các nhóm khác.',
        'Ranh giới theo công nghệ: một "ngữ cảnh cơ sở dữ liệu" hay "ngữ cảnh frontend" không phải là ranh giới nghiệp vụ.',
        'Bảng dùng chung giữa các ngữ cảnh: nếu hai ngữ cảnh cùng ghi vào một bảng, thực chất chúng là một ngữ cảnh đang ngấm ngầm giành giật nhau.',
        'Ngữ cảnh quá nhỏ: tách mỗi thực thể thành một ngữ cảnh riêng biến những giao dịch đơn giản thành giao dịch phân tán.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['One shared model compared with bounded contexts', 'So sánh một mô hình chung với các ngữ cảnh giới hạn'],
      [['Aspect', 'Khía cạnh'], ['One shared model', 'Một mô hình chung'], ['Bounded contexts', 'Ngữ cảnh giới hạn']],
      [
        [['Meaning of a term', 'Nghĩa của một thuật ngữ'], ['Negotiated, often vague', 'Thương lượng, thường mơ hồ'], ['Precise inside each context', 'Chính xác trong từng ngữ cảnh']],
        [['Team autonomy', 'Quyền tự chủ của nhóm'], ['Low', 'Thấp'], ['High', 'Cao']],
        [['Data duplication', 'Trùng lặp dữ liệu'], ['None', 'Không có'], ['Some, by design', 'Có, theo thiết kế']],
        [['Integration work', 'Công tích hợp'], ['Hidden in the model', 'Ẩn trong mô hình'], ['Explicit translation', 'Phiên dịch tường minh']],
      ],
    ),
  ],

  related: ['ubiquitous-language', 'context-mapping', 'modular-monolith', 'aggregate', 'event-driven'],
  cross: [
    { track: 'system-design', slug: 'microservices' },
    { track: 'system-design', slug: 'database-per-service' },
    { track: 'design-principles', slug: 'coupling-cohesion' },
  ],
}

export default article
