import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/event-sourcing.py?raw'
import typescript from './code/event-sourcing.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Most applications store the current state of things: this account has a balance of 400, this plot belongs to Chị Ba. Each update overwrites the previous value, and the history is lost unless someone adds an audit table. Event sourcing turns this around. It stores every change as an immutable event, in order, and treats the current state as something derived by replaying those events from the beginning.',
      'The events are the source of truth. A balance, an owner, a status are all just interpretations of the event stream, and they can be recomputed at any time, for any moment in the past, or in a new shape nobody thought of when the events were written. Nothing is ever updated or deleted; a correction is itself a new event.',
    ],
    [
      'Phần lớn ứng dụng lưu trạng thái hiện tại của sự vật: tài khoản này có số dư 400, thửa đất này thuộc về chị Ba. Mỗi lần cập nhật ghi đè giá trị trước đó, và lịch sử mất đi trừ khi có ai thêm một bảng kiểm toán. Event sourcing đảo ngược điều đó. Nó lưu mọi thay đổi thành một sự kiện bất biến, theo đúng thứ tự, và coi trạng thái hiện tại là thứ được suy ra bằng cách phát lại các sự kiện ấy từ đầu.',
      'Các sự kiện là nguồn sự thật. Số dư, chủ sở hữu, tình trạng đều chỉ là những cách diễn giải dòng sự kiện, và có thể được tính lại bất cứ lúc nào, cho bất kỳ thời điểm nào trong quá khứ, hoặc theo một hình dạng mới mà chẳng ai nghĩ tới khi các sự kiện được ghi. Không có gì bị cập nhật hay xóa đi; một lần đính chính cũng chính là một sự kiện mới.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In old Vietnamese villages, a family kept the land deeds for each plot in a wooden chest: the deed granting it to an ancestor, the deed of sale when it changed hands, the deed recording a part given to a younger son, the deed of inheritance. Nobody ever crossed out an old deed. To know who owns the plot today, and how large it is, you read the deeds from the oldest to the newest.',
      'Each deed is an event. The chest is the event store, one stream per plot. Reading through the chest is replay, and stopping at the deed of 1930 tells you exactly who owned the land that year. If two relatives each draft a new deed from an old copy of the chest, the village scribe notices that one of them did not see the latest deed and refuses to seal it: that is the version check.',
    ],
    [
      'Ở các làng quê xưa, mỗi gia đình cất văn tự của từng thửa ruộng trong một chiếc rương gỗ: văn tự cấp ruộng cho tổ tiên, văn tự bán khi ruộng đổi chủ, văn tự ghi phần chia cho con thứ, văn tự thừa kế. Không ai gạch bỏ một văn tự cũ. Muốn biết hôm nay ai là chủ thửa ruộng và thửa ruộng rộng bao nhiêu, bạn đọc các văn tự từ cũ nhất tới mới nhất.',
      'Mỗi văn tự là một sự kiện. Chiếc rương là kho sự kiện, mỗi thửa một dòng. Đọc qua rương là phát lại, và dừng ở văn tự năm 1930 sẽ cho bạn biết chính xác năm ấy ai sở hữu thửa ruộng. Nếu hai người họ hàng cùng thảo văn tự mới từ một bản sao cũ của rương, ông thư lại trong làng nhận ra có một người chưa thấy văn tự mới nhất và từ chối đóng dấu: đó là bước kiểm tra phiên bản.',
    ],
  ),

  how_it_works: prose(
    [
      'Each aggregate, such as one plot, has its own stream of events. To handle a command, the application loads the stream, replays it into an in-memory object, and asks that object to decide. The object checks its rules against the replayed state and returns new events, without changing anything yet. The application then appends those events to the stream, passing the version it read.',
      'The event store accepts the append only if the stream is still at that version. If someone else appended in the meantime, the append fails and the command is retried against the newer state. This is optimistic concurrency, and it replaces row locks.',
      'Replaying thousands of events for every command would be slow, so long streams are paired with snapshots: a saved state at version N, from which only later events are replayed. Read models are built by projections that subscribe to the events, which is why event sourcing and CQRS are so often used together.',
    ],
    [
      'Mỗi aggregate, chẳng hạn một thửa ruộng, có dòng sự kiện riêng. Để xử lý một lệnh, ứng dụng nạp dòng sự kiện, phát lại vào một đối tượng trong bộ nhớ, rồi để đối tượng đó quyết định. Đối tượng kiểm tra quy tắc trên trạng thái vừa phát lại và trả về các sự kiện mới, chưa thay đổi gì cả. Sau đó ứng dụng nối các sự kiện ấy vào dòng, kèm theo phiên bản mà nó đã đọc.',
      'Kho sự kiện chỉ chấp nhận việc nối thêm nếu dòng vẫn còn ở đúng phiên bản đó. Nếu trong lúc ấy có người khác đã nối thêm, thao tác thất bại và lệnh được thử lại trên trạng thái mới hơn. Đây là kiểm soát đồng thời lạc quan, và nó thay thế cho khóa dòng.',
      'Phát lại hàng nghìn sự kiện cho mỗi lệnh sẽ rất chậm, nên các dòng dài đi kèm ảnh chụp (snapshot): một trạng thái đã lưu ở phiên bản N, từ đó chỉ cần phát lại các sự kiện sau. Mô hình đọc được dựng bởi các projection đăng ký nhận sự kiện, đó là lý do event sourcing và CQRS rất hay đi cùng nhau.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'client', label: 'Family member', kind: 'client', x: 0, y: 0 },
        { id: 'handler', label: 'Command handler', kind: 'component', x: 1, y: 0 },
        { id: 'plot', label: 'Plot', kind: 'domain', x: 2, y: 0, detail: ['rebuilt by replay'] },
        { id: 'store', label: 'DeedChest', kind: 'database', x: 1, y: 1, detail: ['append-only streams'] },
        { id: 'projector', label: 'Projection', kind: 'component', x: 2, y: 1 },
        { id: 'view', label: 'Owners register', kind: 'database', x: 3, y: 1, detail: ['read model'] },
      ],
      edges: [
        { from: 'client', to: 'handler', kind: 'request', label: 'sell plot' },
        { from: 'handler', to: 'plot', kind: 'request', label: 'replay, decide' },
        { from: 'handler', to: 'store', kind: 'data', label: 'load, append' },
        { from: 'store', to: 'projector', kind: 'async', label: 'new deeds' },
        { from: 'projector', to: 'view', kind: 'data' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The handler is the only writer, and it only ever appends to the chest. Plot holds no storage of its own: it exists for the length of one command, rebuilt from the deeds. Everything downstream of the chest, here a register of current owners, is a projection that can be thrown away and rebuilt from the same deeds.',
    ],
    [
      'Bộ xử lý lệnh là bên ghi duy nhất, và nó chỉ bao giờ nối thêm vào rương. Plot không tự lưu trữ gì: nó chỉ tồn tại trong một lệnh, được dựng lại từ các văn tự. Mọi thứ phía sau rương, ở đây là sổ chủ sở hữu hiện tại, đều là projection có thể vứt đi và dựng lại từ chính những văn tự ấy.',
    ],
  ),

  when_to_use: prose(
    [
      'Event sourcing is worth it when:',
      [
        'the history itself has business value: accounting, land registries, medical records, audits;',
        'you need to answer questions about the past, or build new views of old data later;',
        'the domain is naturally described as things that happened, and you already plan for CQRS.',
      ],
      'It is a poor fit for simple records whose history nobody asks about, and it is very hard to remove later, so decide deliberately.',
    ],
    [
      'Event sourcing đáng dùng khi:',
      [
        'bản thân lịch sử có giá trị nghiệp vụ: kế toán, địa bạ, hồ sơ y tế, kiểm toán;',
        'bạn cần trả lời câu hỏi về quá khứ, hoặc sau này muốn dựng những cách xem mới trên dữ liệu cũ;',
        'miền nghiệp vụ vốn được mô tả tự nhiên bằng những điều đã xảy ra, và bạn đã tính tới CQRS.',
      ],
      'Nó không hợp với những bản ghi đơn giản mà chẳng ai hỏi tới lịch sử, và rất khó gỡ bỏ về sau, nên hãy quyết định một cách có cân nhắc.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Changing event shapes: old events live forever. Version them and write upcasters that read old shapes as new ones, rather than rewriting history.',
        'Events that are really database diffs: FieldUpdated(name, value) loses the meaning. Record the business fact, such as PlotSold.',
        'Querying the event store directly: ask the read models, not the streams. The store is optimised for appending and replaying one stream.',
        'Personal data in immutable events: plan for erasure requests, for example by encrypting personal fields with a key you can delete.',
      ],
    ],
    [
      [
        'Thay đổi hình dạng sự kiện: sự kiện cũ tồn tại mãi mãi. Hãy đánh phiên bản cho chúng và viết bộ nâng cấp (upcaster) đọc hình dạng cũ thành hình dạng mới, thay vì viết lại lịch sử.',
        'Sự kiện thực chất là bản so sánh cơ sở dữ liệu: FieldUpdated(name, value) làm mất ý nghĩa. Hãy ghi lại sự việc nghiệp vụ, như PlotSold.',
        'Truy vấn thẳng vào kho sự kiện: hãy hỏi mô hình đọc, đừng hỏi các dòng sự kiện. Kho được tối ưu cho việc nối thêm và phát lại từng dòng một.',
        'Dữ liệu cá nhân trong sự kiện bất biến: hãy tính trước cho các yêu cầu xóa dữ liệu, chẳng hạn mã hóa các trường cá nhân bằng một khóa có thể xóa đi.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Storing state compared with storing events', 'So sánh lưu trạng thái với lưu sự kiện'],
      [['Aspect', 'Khía cạnh'], ['Current state', 'Trạng thái hiện tại'], ['Event sourcing', 'Event sourcing']],
      [
        [['History', 'Lịch sử'], ['Lost unless audited', 'Mất nếu không có kiểm toán'], ['Complete, by design', 'Đầy đủ, theo thiết kế']],
        [['Reading current state', 'Đọc trạng thái hiện tại'], ['One row', 'Một dòng'], ['Replay or a projection', 'Phát lại hoặc một projection']],
        [['Concurrency', 'Đồng thời'], ['Row locks', 'Khóa dòng'], ['Expected version on append', 'Phiên bản mong đợi khi nối thêm']],
        [['Changing the schema', 'Thay đổi lược đồ'], ['Migrate rows', 'Chuyển đổi các dòng'], ['Version and upcast events', 'Đánh phiên bản và nâng cấp sự kiện']],
      ],
    ),
  ],

  related: ['cqrs', 'domain-events', 'aggregate', 'event-driven'],
  cross: [
    { track: 'design-patterns', slug: 'memento' },
    { track: 'system-design', slug: 'event-streaming' },
    { track: 'system-design', slug: 'outbox-cdc' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
