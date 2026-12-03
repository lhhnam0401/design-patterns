import type { ArchitectureGroup, ArchitectureTopic } from '../types/architecture'
import type { LocalizedText } from '../types/pattern'
import { architectureArticles } from './architectureArticles'

export const ARCHITECTURE_GROUPS: ArchitectureGroup[] = ['styles', 'ddd', 'data-access']

type Pair = [en: string, vi: string]
const text = ([en, vi]: Pair): LocalizedText => ({ en, vi })

function topic(slug: string, group: ArchitectureGroup, name: Pair, summary: Pair, metaphor: Pair): ArchitectureTopic {
  const status = architectureArticles.has(slug) ? 'published' : 'planned'
  return { collection: 'software-architecture', slug, group, name: text(name), summary: text(summary), metaphor: text(metaphor), status }
}

export const architectureTopics: ArchitectureTopic[] = [
  // ── 01 Architecture styles ──────────────────────────────────
  topic('layered', 'styles',
    ['Layered Architecture', 'Kiến trúc phân tầng'],
    ['Organising an application into presentation, business and data layers, where each layer only calls the one below it.',
      'Tổ chức ứng dụng thành các tầng giao diện, nghiệp vụ và dữ liệu, trong đó mỗi tầng chỉ gọi tầng ngay bên dưới.'],
    ['The phở shop: tables out front, kitchen inside, storeroom at the back', 'Quán phở: bàn ngoài, bếp trong, kho sau']),
  topic('mvc-mvp-mvvm', 'styles',
    ['MVC, MVP & MVVM', 'MVC, MVP và MVVM'],
    ['Three ways to separate what a screen shows from the data behind it and the logic that connects the two.',
      'Ba cách tách phần màn hình hiển thị khỏi dữ liệu phía sau và phần logic nối hai bên lại với nhau.'],
    ['Water puppetry: the puppets, the water stage and the hidden artisans', 'Múa rối nước: con rối, thủy đình và nghệ nhân sau mành']),
  topic('hexagonal', 'styles',
    ['Hexagonal Architecture (Ports & Adapters)', 'Kiến trúc lục giác (ports và adapters)'],
    ['Putting the domain at the centre, reached only through ports, so databases, user interfaces and outside services plug in as replaceable adapters.',
      'Đặt phần nghiệp vụ ở trung tâm, chỉ đi vào qua các cổng (port), để cơ sở dữ liệu, giao diện và dịch vụ bên ngoài cắm vào như những adapter thay được.'],
    ['Cái Răng floating market and its landing stages', 'Chợ nổi Cái Răng và các bến ghe']),
  topic('clean-onion', 'styles',
    ['Clean & Onion Architecture', 'Clean Architecture và Onion Architecture'],
    ['Concentric rings with business entities at the core and frameworks at the edge, where every dependency points inward.',
      'Các vòng đồng tâm với thực thể nghiệp vụ ở lõi và framework ở rìa, trong đó mọi phụ thuộc đều hướng vào trong.'],
    ['The spiral ramparts of Cổ Loa citadel', 'Thành Cổ Loa xoáy ốc']),
  topic('modular-monolith', 'styles',
    ['Modular Monolith', 'Monolith chia module'],
    ['One deployable application split into modules with strict boundaries and public interfaces, often the step before microservices.',
      'Một ứng dụng triển khai duy nhất nhưng chia thành các module có ranh giới chặt và interface công khai, thường là bước trước khi tách microservices.'],
    ['A Huế garden house: many rooms under one roof', 'Nhà rường nhiều gian dưới một mái']),
  topic('event-driven', 'styles',
    ['Event-Driven Architecture', 'Kiến trúc hướng sự kiện'],
    ['Components announce what has happened as events and others react, so a sender never needs to know who is listening.',
      'Các thành phần thông báo điều vừa xảy ra dưới dạng sự kiện và thành phần khác phản ứng, nên bên gửi không cần biết ai đang lắng nghe.'],
    ['The festival drum: when it sounds, each household knows its own task', 'Trống hội làng: nghe trống, nhà nào biết việc nhà nấy']),
  topic('pipes-and-filters', 'styles',
    ['Pipes & Filters', 'Ống và bộ lọc (pipes and filters)'],
    ['Processing data through a chain of independent steps, each reading from one pipe and writing to the next.',
      'Xử lý dữ liệu qua một chuỗi các bước độc lập, mỗi bước đọc từ một ống và ghi sang ống tiếp theo.'],
    ['Making dó paper: soak, pound, scoop, dry', 'Làm giấy dó: ngâm, giã, seo, phơi']),
  topic('microkernel', 'styles',
    ['Microkernel & Plugin Architecture', 'Kiến trúc microkernel và plugin'],
    ['A small, stable core that defines extension points, with features added as plugins that can be installed or removed.',
      'Một lõi nhỏ, ổn định định ra các điểm mở rộng, còn tính năng được thêm vào dưới dạng plugin có thể cài hoặc gỡ.'],
    ['The five-fruit tray: the tray stays, the fruit changes by region', 'Mâm ngũ quả: mâm cố định, quả tùy vùng miền']),
  topic('cqrs', 'styles',
    ['CQRS', 'Tách lệnh và truy vấn (CQRS)'],
    ['Separating the model that changes data from the models that read it, so each can be shaped and scaled for its own job.',
      'Tách mô hình thay đổi dữ liệu khỏi các mô hình đọc dữ liệu, để mỗi bên được thiết kế và mở rộng đúng cho việc của nó.'],
    ['The treasurer’s ledger and the public notice board', 'Sổ thủ quỹ và bảng công khai']),
  topic('event-sourcing', 'styles',
    ['Event Sourcing', 'Lưu trữ theo sự kiện (event sourcing)'],
    ['Storing every change as an immutable event and rebuilding the current state by replaying them.',
      'Lưu mỗi thay đổi thành một sự kiện bất biến và dựng lại trạng thái hiện tại bằng cách phát lại các sự kiện đó.'],
    ['A chain of land deeds across the generations', 'Chuỗi văn tự ruộng đất qua các đời']),

  // ── 02 Domain-Driven Design ─────────────────────────────────
  topic('ubiquitous-language', 'ddd',
    ['Ubiquitous Language', 'Ngôn ngữ chung (ubiquitous language)'],
    ['One shared vocabulary for domain experts and developers, used in conversations, documents and the code itself.',
      'Một bộ từ vựng chung cho chuyên gia nghiệp vụ và lập trình viên, dùng trong trao đổi, tài liệu và ngay trong mã nguồn.'],
    ['The trade words of the Bát Tràng potters', 'Tiếng nghề của làng gốm Bát Tràng']),
  topic('bounded-context', 'ddd',
    ['Bounded Context', 'Ngữ cảnh giới hạn (bounded context)'],
    ['Drawing an explicit boundary inside which a model and its words have one meaning, instead of one model for the whole business.',
      'Vạch một ranh giới rõ ràng mà bên trong đó mô hình và các từ ngữ chỉ có một nghĩa, thay vì một mô hình cho cả doanh nghiệp.'],
    ['The word “mận” in the North and in the South', 'Quả mận Bắc – Nam']),
  topic('context-mapping', 'ddd',
    ['Context Mapping & Anti-corruption Layer', 'Bản đồ ngữ cảnh và anti-corruption layer'],
    ['How bounded contexts relate: partnership, customer and supplier, conformist, and a translating layer that keeps a foreign model out.',
      'Các ngữ cảnh giới hạn liên hệ với nhau thế nào: đối tác, khách hàng và nhà cung cấp, tuân theo, và một lớp phiên dịch giữ mô hình bên ngoài không lọt vào.'],
    ['The interpreter at the border market', 'Người thông ngôn ở chợ biên giới']),
  topic('entity-value-object', 'ddd',
    ['Entity & Value Object', 'Entity và value object'],
    ['Telling apart objects with a lasting identity from objects defined only by their values, and why value objects should be immutable.',
      'Phân biệt đối tượng có danh tính lâu dài với đối tượng chỉ được xác định bởi giá trị, và vì sao value object nên bất biến.'],
    ['A banknote and a land-use certificate', 'Tờ tiền và sổ đỏ']),
  topic('aggregate', 'ddd',
    ['Aggregate', 'Aggregate (cụm đối tượng)'],
    ['A cluster of objects changed as one unit through a single root, which enforces the rules that must always hold.',
      'Một cụm đối tượng được thay đổi như một khối thông qua một gốc duy nhất, nơi bảo đảm các quy tắc luôn phải đúng.'],
    ['A feast tray: served and cleared whole, never dish by dish', 'Mâm cỗ: dọn cả mâm, không bốc riêng đĩa']),
  topic('domain-events', 'ddd',
    ['Domain Events & Domain Services', 'Domain event và domain service'],
    ['Recording meaningful business facts as events, and placing logic that belongs to no single entity in a domain service.',
      'Ghi lại các sự kiện nghiệp vụ có ý nghĩa dưới dạng event, và đặt phần logic không thuộc riêng thực thể nào vào một domain service.'],
    ['Announcing a wedding or a funeral to the village', 'Báo hỷ, báo tang trong làng']),

  // ── 03 Data access ──────────────────────────────────────────
  topic('repository', 'data-access',
    ['Repository', 'Repository (kho đối tượng)'],
    ['A collection-like interface for loading and saving domain objects, hiding the queries and the database behind it.',
      'Một interface giống như tập hợp để lấy và lưu đối tượng nghiệp vụ, giấu đi câu truy vấn và cơ sở dữ liệu phía sau.'],
    ['The keeper of the registers at the communal house', 'Người giữ sổ bộ ở đình làng']),
  topic('unit-of-work', 'data-access',
    ['Unit of Work', 'Unit of Work'],
    ['Tracking every object changed during one business operation and writing all the changes in a single transaction at the end.',
      'Theo dõi mọi đối tượng bị thay đổi trong một thao tác nghiệp vụ và ghi tất cả thay đổi trong một giao dịch duy nhất ở cuối.'],
    ['Gathering all the shopping, then paying once at the counter', 'Gom đủ hàng rồi tính tiền một lần']),
  topic('data-mapper-active-record', 'data-access',
    ['Data Mapper vs Active Record', 'Data Mapper và Active Record'],
    ['Two ways to connect objects to tables, objects that save themselves or a separate mapper, plus identity maps and lazy loading.',
      'Hai cách nối đối tượng với bảng, đối tượng tự lưu chính nó hoặc một mapper riêng, cùng identity map và tải lười.'],
    ['A clerk who copies the register, or writing it yourself', 'Thư ký chép sổ hay tự tay ghi sổ']),
  topic('service-layer-dto', 'data-access',
    ['Service Layer & DTO', 'Service layer và DTO'],
    ['A layer of application operations that defines what the system can do, exchanging plain data objects with its callers.',
      'Một tầng chứa các thao tác của ứng dụng, định ra hệ thống làm được gì, và trao đổi với bên gọi bằng các đối tượng dữ liệu thuần.'],
    ['The one-stop counter at the ward office', 'Bộ phận một cửa ở phường']),
  topic('specification', 'data-access',
    ['Specification', 'Specification (đặc tả điều kiện)'],
    ['Expressing business rules as small objects that combine with and, or and not, and reusing them for both checks and queries.',
      'Biểu diễn quy tắc nghiệp vụ thành các đối tượng nhỏ có thể kết hợp bằng và, hoặc, không, rồi dùng lại cho cả kiểm tra lẫn truy vấn.'],
    ['The rules for choosing fighting buffaloes at Đồ Sơn', 'Lệ chọn trâu chọi Đồ Sơn']),
]

export const architectureByGroup: Record<ArchitectureGroup, ArchitectureTopic[]> = Object.fromEntries(
  ARCHITECTURE_GROUPS.map(group => [group, architectureTopics.filter(item => item.group === group)]),
) as Record<ArchitectureGroup, ArchitectureTopic[]>

export function getArchitectureTopic(slug: string): ArchitectureTopic | undefined {
  return architectureTopics.find(item => item.slug === slug)
}
