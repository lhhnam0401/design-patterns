import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'
import python from './code/pipes-and-filters.py?raw'
import typescript from './code/pipes-and-filters.ts?raw'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Pipes and filters breaks a processing task into a chain of independent steps. Each step, a filter, reads data from its input, transforms it and writes the result to its output. The connections between steps, the pipes, carry data from one filter to the next. A filter knows the shape of the data it receives and produces, and nothing about the filters around it.',
      'The style is everywhere once you look for it. Unix shells connect small programs with the | character. Compilers pass source code through a lexer, a parser, an optimiser and a code generator. Image tools apply resize, crop and sharpen in turn, and data pipelines extract, clean, enrich and load records. In each case the power comes from recombining simple, well-defined steps.',
    ],
    [
      'Ống và bộ lọc (pipes and filters) chia một nhiệm vụ xử lý thành một chuỗi các bước độc lập. Mỗi bước, gọi là một bộ lọc (filter), đọc dữ liệu từ đầu vào, biến đổi nó rồi ghi kết quả ra đầu ra. Các mối nối giữa các bước, gọi là ống (pipe), chuyển dữ liệu từ bộ lọc này sang bộ lọc kế tiếp. Một bộ lọc biết hình dạng dữ liệu nó nhận vào và tạo ra, ngoài ra không biết gì về các bộ lọc xung quanh.',
      'Một khi đã để ý, bạn sẽ thấy kiểu kiến trúc này ở khắp nơi. Shell Unix nối các chương trình nhỏ bằng ký tự |. Trình biên dịch đưa mã nguồn lần lượt qua bộ phân tách từ tố, bộ phân tích cú pháp, bộ tối ưu và bộ sinh mã. Công cụ xử lý ảnh lần lượt đổi kích thước, cắt và làm nét, còn các đường ống dữ liệu thì trích xuất, làm sạch, làm giàu rồi nạp bản ghi. Trong mọi trường hợp, sức mạnh đến từ việc ghép lại những bước đơn giản, được định nghĩa rõ ràng.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In the paper villages around Bưởi, dó paper is made in a fixed sequence. Bark of the dó tree is soaked in lime water, pounded into pulp, scooped from a vat onto a bamboo screen in thin sheets, then pressed and dried in the sun. Each step is done by different hands with different tools, and each worker only needs to know what the material looks like when it arrives and when it leaves.',
      'Every step is a filter, and the baskets and vats that carry material between workers are the pipes. A workshop that wants coloured paper adds a dyeing step after drying; nobody at the pounding block has to learn anything new. And because the material flows on as soon as it is ready, one bundle can be drying while the next is still being pounded.',
    ],
    [
      'Ở các làng giấy quanh vùng Bưởi, giấy dó được làm theo một trình tự cố định. Vỏ cây dó được ngâm nước vôi, giã thành bột, seo từ bể lên liềm tre thành từng tờ mỏng, rồi ép và phơi nắng. Mỗi bước do những bàn tay khác nhau làm với dụng cụ khác nhau, và mỗi người chỉ cần biết nguyên liệu trông thế nào khi tới tay mình và khi rời tay mình.',
      'Mỗi bước là một bộ lọc, còn những chiếc thúng, chiếc bể chuyển nguyên liệu giữa người này với người kia là các ống. Một xưởng muốn làm giấy màu thì thêm một bước nhuộm sau khi phơi; người đứng ở cối giã chẳng phải học thêm gì. Và vì nguyên liệu được chuyển đi ngay khi xong, một mẻ có thể đang phơi trong khi mẻ sau vẫn còn đang giã.',
    ],
  ),

  how_it_works: prose(
    [
      'Filters agree on a data format at each pipe: lines of text, records, images or, as in the code below, Batch objects. A source puts data into the first pipe and a sink consumes the last. Pipes can be in-memory iterators, operating system pipes, message queues or files between batch jobs.',
      'Data can be pushed, where each filter hands results downstream, or pulled, where the sink asks the last filter for the next item and the request travels upstream. Generators in Python and TypeScript give pull-based pipes for free: nothing runs until the final loop asks for a batch, so each bundle passes through every filter before the next one is taken, as the output shows.',
      'Because filters share no state, they can run in parallel on different items, be reordered when the data format allows, be tested alone with a list as input, and be reused across pipelines. The rejecting filter in the example simply does not yield a batch; downstream filters never see it.',
    ],
    [
      'Các bộ lọc thống nhất một định dạng dữ liệu tại mỗi ống: dòng văn bản, bản ghi, hình ảnh, hay như trong đoạn mã dưới đây là các đối tượng Batch. Một nguồn (source) đưa dữ liệu vào ống đầu tiên và một đích (sink) tiêu thụ ống cuối cùng. Ống có thể là iterator trong bộ nhớ, pipe của hệ điều hành, hàng đợi tin nhắn hoặc các tệp nằm giữa những tác vụ chạy theo lô.',
      'Dữ liệu có thể được đẩy, khi mỗi bộ lọc trao kết quả xuống phía sau, hoặc được kéo, khi đích hỏi bộ lọc cuối xin phần tử tiếp theo và yêu cầu ấy đi ngược lên phía trước. Generator trong Python và TypeScript cho ta ống kiểu kéo mà không tốn công: không có gì chạy cho tới khi vòng lặp cuối cùng xin một mẻ, nên mỗi bó vỏ đi qua mọi bộ lọc trước khi bó tiếp theo được lấy ra, như kết quả in ra cho thấy.',
      'Vì các bộ lọc không chia sẻ trạng thái, chúng có thể chạy song song trên các phần tử khác nhau, được đổi thứ tự khi định dạng dữ liệu cho phép, được kiểm thử riêng với một danh sách làm đầu vào, và được dùng lại trong nhiều đường ống. Bộ lọc loại bỏ trong ví dụ đơn giản là không yield mẻ đó; các bộ lọc phía sau không bao giờ nhìn thấy nó.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'source', label: 'Bark bundles', kind: 'client', x: 0, y: 0, detail: ['source'] },
        { id: 'soak', label: 'soak', kind: 'component', x: 1, y: 0 },
        { id: 'pound', label: 'pound', kind: 'component', x: 2, y: 0 },
        { id: 'keep', label: 'at_least', kind: 'component', x: 3, y: 0, detail: ['drops small batches'] },
        { id: 'scoop', label: 'scoop', kind: 'component', x: 3, y: 1 },
        { id: 'dry', label: 'dry', kind: 'component', x: 2, y: 1 },
        { id: 'sink', label: 'Paper stack', kind: 'storage', x: 1, y: 1, detail: ['sink'] },
      ],
      edges: [
        { from: 'source', to: 'soak', kind: 'data', label: 'Batch' },
        { from: 'soak', to: 'pound', kind: 'data', label: 'Batch' },
        { from: 'pound', to: 'keep', kind: 'data', label: 'Batch' },
        { from: 'keep', to: 'scoop', kind: 'data' },
        { from: 'scoop', to: 'dry', kind: 'data', label: 'Batch' },
        { from: 'dry', to: 'sink', kind: 'data', label: 'Batch' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Every arrow is a pipe and carries the same type, Batch, which is what lets filters be rearranged. No filter has more than one input or output, and none talks to anything except its two pipes. The dye filter in the code would be one more box between dry and the paper stack, with no other box changing.',
    ],
    [
      'Mỗi mũi tên là một ống và mang cùng một kiểu dữ liệu, Batch, chính điều đó cho phép sắp xếp lại các bộ lọc. Không bộ lọc nào có nhiều hơn một đầu vào hay đầu ra, và không bộ lọc nào nói chuyện với thứ gì ngoài hai ống của nó. Bộ lọc nhuộm trong đoạn mã sẽ chỉ là thêm một ô nữa giữa dry và chồng giấy, không ô nào khác phải thay đổi.',
    ],
  ),

  when_to_use: prose(
    [
      'Reach for pipes and filters when:',
      [
        'the work is a series of transformations on a stream of items, such as log processing, media conversion or data import;',
        'steps should be reusable and rearrangeable for different jobs;',
        'some steps are slow and you want to scale or parallelise them independently.',
      ],
      'It fits poorly with interactive workflows where a step must ask the user something, or where many steps need shared, changing state.',
    ],
    [
      'Hãy dùng ống và bộ lọc khi:',
      [
        'công việc là một chuỗi biến đổi trên một dòng phần tử, như xử lý log, chuyển đổi định dạng media hay nhập dữ liệu;',
        'các bước cần được dùng lại và sắp xếp lại cho những công việc khác nhau;',
        'có những bước chậm và bạn muốn mở rộng hoặc chạy song song chúng một cách độc lập.',
      ],
      'Kiểu này không hợp với các luồng tương tác, nơi một bước phải hỏi người dùng điều gì đó, hoặc khi nhiều bước cần dùng chung một trạng thái liên tục thay đổi.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Hidden shared state: two filters writing the same global counter can no longer run in parallel or be reordered.',
        'Format drift: one filter quietly adds a field the next depends on, and the chain breaks when they are reordered. Keep the pipe format explicit.',
        'Error handling as an afterthought: decide whether a bad item stops the pipeline, is skipped, or goes to a side pipe for later review.',
        'Too many tiny filters: copying data between twenty trivial steps can cost more than the work itself.',
      ],
    ],
    [
      [
        'Trạng thái dùng chung ngầm: hai bộ lọc cùng ghi một bộ đếm toàn cục thì không thể chạy song song hay đổi thứ tự được nữa.',
        'Định dạng trôi dạt: một bộ lọc lặng lẽ thêm một trường mà bộ lọc sau phụ thuộc vào, và chuỗi gãy khi chúng bị đổi chỗ. Hãy giữ định dạng của ống thật tường minh.',
        'Xử lý lỗi là chuyện tính sau: hãy quyết định một phần tử hỏng sẽ dừng cả đường ống, bị bỏ qua, hay được chuyển sang một ống phụ để xem xét sau.',
        'Quá nhiều bộ lọc tí hon: sao chép dữ liệu qua hai mươi bước vụn vặt có thể tốn hơn cả bản thân công việc.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Kinds of pipe', 'Các loại ống'],
      [['Pipe', 'Ống'], ['Speed', 'Tốc độ'], ['Survives a crash', 'Còn sau khi sập'], ['Filters can scale apart', 'Bộ lọc mở rộng riêng được']],
      [
        [['In-memory iterator', 'Iterator trong bộ nhớ'], ['Fastest', 'Nhanh nhất'], ['No', 'Không'], ['No, one process', 'Không, chung một tiến trình']],
        [['OS pipe', 'Pipe của hệ điều hành'], ['Fast', 'Nhanh'], ['No', 'Không'], ['Separate processes', 'Các tiến trình riêng']],
        [['Message queue', 'Hàng đợi tin nhắn'], ['Slower', 'Chậm hơn'], ['Yes', 'Có'], ['Yes, across machines', 'Có, trên nhiều máy']],
        [['Files between jobs', 'Tệp giữa các tác vụ'], ['Slowest', 'Chậm nhất'], ['Yes', 'Có'], ['Yes, one stage at a time', 'Có, từng chặng một']],
      ],
    ),
  ],

  related: ['event-driven', 'microkernel', 'layered', 'cqrs'],
  cross: [
    { track: 'design-patterns', slug: 'chain-of-responsibility' },
    { track: 'design-patterns', slug: 'decorator' },
    { track: 'system-design', slug: 'batch-stream-processing' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
