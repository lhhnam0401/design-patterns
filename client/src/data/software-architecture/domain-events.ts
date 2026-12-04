import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/domain-events.py?raw'
import typescript from './code/domain-events.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'A domain event records something that happened in the business and that domain experts care about: an order was placed, a wedding was announced, a loan was approved. It is named in the past tense, it is immutable, and it is part of the ubiquitous language just like entities and value objects. Domain events let one part of the model react to another without the two calling each other directly.',
      'A domain service is the other tool covered here. Some rules do not belong to any single entity: choosing a wedding date that suits two households, or transferring money between two accounts. Forcing such logic into one of the entities makes that entity know too much about the other. A domain service is a stateless object, named in the domain language, that holds exactly that kind of logic.',
    ],
    [
      'Domain event ghi lại một điều đã xảy ra trong nghiệp vụ mà chuyên gia nghiệp vụ quan tâm: một đơn hàng được đặt, một đám cưới được báo, một khoản vay được duyệt. Nó được đặt tên ở thì quá khứ, bất biến, và là một phần của ngôn ngữ chung y như entity và value object. Domain event cho phép một phần của mô hình phản ứng với phần khác mà hai bên không phải gọi thẳng vào nhau.',
      'Domain service là công cụ thứ hai được bàn ở đây. Có những quy tắc không thuộc về riêng entity nào: chọn ngày cưới hợp với cả hai nhà, hay chuyển tiền giữa hai tài khoản. Ép phần logic ấy vào một trong hai entity khiến entity đó biết quá nhiều về entity kia. Domain service là một đối tượng không giữ trạng thái, mang tên theo ngôn ngữ nghiệp vụ, chuyên chứa đúng loại logic như vậy.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In a Vietnamese village, when a family holds a wedding or mourns a death, it does not walk to each neighbour to give instructions. It sends out an announcement, báo hỷ or báo tang. The hamlet chief arranges the communal hall, the neighbours prepare gifts or come to help, the youth group sets up tents. Each knows its part. The family only states the fact.',
      'The announcement is the domain event, and the households and groups that react are its handlers. Choosing the date is a different job: the fortune teller weighs the ages and calendars of both families and picks an auspicious day that suits both. That judgement belongs to neither family alone, which makes the fortune teller a domain service.',
    ],
    [
      'Ở làng quê Việt Nam, khi một nhà có việc cưới hay việc tang, họ không đi tới từng nhà hàng xóm dặn dò. Họ gửi đi một lời báo, báo hỷ hay báo tang. Trưởng thôn lo nhà văn hóa, hàng xóm chuẩn bị quà mừng hay sang giúp, đoàn thanh niên dựng rạp. Mỗi bên tự biết phần việc của mình. Gia đình chỉ cần nói lên sự việc.',
      'Lời báo là domain event, còn các gia đình và đoàn thể phản ứng với nó là các bộ xử lý (handler). Chọn ngày lại là một việc khác: thầy xem ngày cân nhắc tuổi tác và lịch của cả hai họ rồi chọn một ngày lành hợp với cả hai. Sự phán đoán ấy không thuộc riêng nhà nào, nên thầy xem ngày chính là một domain service.',
    ],
  ),

  how_it_works: prose(
    [
      'An entity or aggregate records events while it changes state, usually in a private list, instead of publishing them immediately. In the code below, Household.announceWedding checks the rule, updates both calendars and appends a WeddingAnnounced event. Nothing is told to anyone yet.',
      'After the change has been saved, the application pulls the recorded events and hands them to a dispatcher, which calls every handler subscribed to that event type. Publishing after saving matters: if the save fails, no one should react to a wedding that never happened. When handlers live in other services, the events are written to an outbox table in the same transaction and forwarded to a broker afterwards.',
      'The domain service, WeddingDateService, receives both households, applies the rule about auspicious and free days, and returns a decision. It holds no state of its own, so it can be called from anywhere and tested with plain objects.',
    ],
    [
      'Một entity hay aggregate ghi lại sự kiện trong lúc thay đổi trạng thái, thường vào một danh sách riêng, thay vì phát chúng ra ngay. Trong đoạn mã dưới đây, Household.announceWedding kiểm tra quy tắc, cập nhật lịch của cả hai nhà rồi thêm một sự kiện WeddingAnnounced. Chưa ai được báo gì cả.',
      'Sau khi thay đổi đã được lưu, ứng dụng lấy các sự kiện đã ghi và trao cho một bộ phân phát (dispatcher), bộ này gọi mọi handler đã đăng ký với loại sự kiện đó. Phát sau khi lưu là điều quan trọng: nếu lưu thất bại, không ai nên phản ứng với một đám cưới chưa từng diễn ra. Khi handler nằm ở dịch vụ khác, sự kiện được ghi vào một bảng outbox trong cùng giao dịch rồi chuyển tiếp sang broker sau đó.',
      'Domain service, ở đây là WeddingDateService, nhận cả hai hộ gia đình, áp dụng quy tắc về ngày lành và ngày rảnh, rồi trả về một quyết định. Nó không giữ trạng thái riêng, nên có thể được gọi từ bất cứ đâu và kiểm thử bằng các đối tượng thông thường.',
    ],
  ),

  structure: {
    kind: 'uml',
    diagram: {
      nodes: [
        { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
        { id: 'service', label: 'WeddingDateService', kind: 'class', x: 1, y: 0, methods: ['+ chooseDate(groom, bride, days): int'], role: 'Domain service' },
        { id: 'household', label: 'Household', kind: 'class', x: 1, y: 2, methods: ['+ announceWedding(bride, day)', '+ pullEvents(): Event[]'], role: 'Entity' },
        { id: 'event', label: 'WeddingAnnounced', kind: 'class', x: 3, y: 2, methods: ['+ day: int'], role: 'Domain event' },
        { id: 'dispatcher', label: 'EventDispatcher', kind: 'class', x: 3, y: 0, methods: ['+ subscribe(type, handler)', '+ publish(events)'], role: 'Dispatcher' },
      ],
      edges: [
        { from: 'client', to: 'service', kind: 'associates' },
        { from: 'client', to: 'household', kind: 'associates' },
        { from: 'service', to: 'household', kind: 'depends', label: 'reads both' },
        { from: 'household', to: 'event', kind: 'depends', label: 'records' },
        { from: 'client', to: 'dispatcher', kind: 'associates', label: 'publish pulled events' },
        { from: 'dispatcher', to: 'event', kind: 'depends' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Household has no arrow to the dispatcher: an entity records facts but never delivers them, which keeps it free of infrastructure. The client, usually an application service, pulls the events and hands them to the EventDispatcher after saving. WeddingDateService depends on households but holds none; it is pure decision logic.',
    ],
    [
      'Household không có mũi tên nào tới dispatcher: entity ghi lại sự việc nhưng không bao giờ tự đi phân phát, nhờ vậy nó không dính tới hạ tầng. Client, thường là một application service, lấy các sự kiện ra và trao cho EventDispatcher sau khi đã lưu. WeddingDateService phụ thuộc vào các hộ gia đình nhưng không giữ hộ nào; nó thuần túy là logic ra quyết định.',
    ],
  ),

  when_to_use: prose(
    [
      'Use domain events when:',
      [
        'a change in one aggregate must trigger work in another aggregate or another bounded context;',
        'domain experts talk about "when X happens, then Y";',
        'you want side effects such as notifications kept out of the core rule.',
      ],
      'Use a domain service when an operation involves several entities and naturally belongs to none of them. If it clearly belongs to one entity, put it there instead.',
    ],
    [
      'Hãy dùng domain event khi:',
      [
        'một thay đổi trong aggregate này phải kích hoạt công việc ở aggregate khác hoặc ở ngữ cảnh giới hạn khác;',
        'chuyên gia nghiệp vụ hay nói "khi X xảy ra thì Y";',
        'bạn muốn tách các tác dụng phụ như gửi thông báo ra khỏi quy tắc cốt lõi.',
      ],
      'Hãy dùng domain service khi một thao tác liên quan tới nhiều entity và tự nhiên không thuộc về entity nào. Nếu nó rõ ràng thuộc về một entity, hãy đặt nó vào entity đó.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Publishing before saving: handlers react to a change that is then rolled back.',
        'Technical events: RowInserted or StatusChanged are not domain events. Name the business fact.',
        'Anaemic model by service: moving every rule into services leaves entities as bags of data. Services are for what truly spans entities.',
        'Handlers that must succeed together: if the wedding is invalid unless the hall is booked, that is one rule, not an event and a reaction.',
      ],
    ],
    [
      [
        'Phát trước khi lưu: các handler phản ứng với một thay đổi rồi sau đó lại bị hủy bỏ.',
        'Sự kiện kỹ thuật: RowInserted hay StatusChanged không phải domain event. Hãy gọi tên sự việc nghiệp vụ.',
        'Mô hình thiếu máu vì service: dồn mọi quy tắc vào service khiến entity chỉ còn là túi dữ liệu. Service chỉ dành cho những gì thực sự trải trên nhiều entity.',
        'Handler buộc phải cùng thành công: nếu đám cưới không hợp lệ khi chưa đặt được nhà văn hóa, đó là một quy tắc, không phải một sự kiện và một phản ứng.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Calling neighbours directly compared with raising an event', 'So sánh gọi thẳng hàng xóm với phát sự kiện'],
      [['Aspect', 'Khía cạnh'], ['Direct call from the entity', 'Entity gọi thẳng'], ['Domain event', 'Domain event']],
      [
        [['Entity knows', 'Entity phải biết'], ['Every reaction', 'Mọi phản ứng'], ['Only the fact', 'Chỉ sự việc']],
        [['Adding a reaction', 'Thêm một phản ứng'], ['Edit the entity', 'Sửa entity'], ['Subscribe a handler', 'Đăng ký một handler']],
        [['Failure of a reaction', 'Một phản ứng thất bại'], ['Fails the whole change', 'Làm hỏng cả thay đổi'], ['Retried on its own', 'Được thử lại riêng']],
      ],
    ),
  ],

  related: ['aggregate', 'event-driven', 'event-sourcing', 'entity-value-object', 'service-layer-dto'],
  cross: [
    { track: 'design-patterns', slug: 'observer' },
    { track: 'design-patterns', slug: 'mediator' },
    { track: 'system-design', slug: 'outbox-cdc' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
