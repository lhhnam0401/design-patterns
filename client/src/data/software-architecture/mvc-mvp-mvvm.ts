import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Every screen mixes three concerns: the data it is about, what the user sees, and the logic that reacts to the user and keeps the two in step. Model–View–Controller, Model–View–Presenter and Model–View–ViewModel are three answers to the same question: how do we keep those concerns apart so the screen can be tested and changed piece by piece?',
      'All three keep a Model that knows nothing about the screen. They differ in the middle piece. In MVC, a controller receives input and updates the model, and the view reads the model. In MVP, a presenter sits between a passive view and the model and tells the view exactly what to show. In MVVM, a view model exposes state and commands, and the view binds to them so that changes flow both ways automatically.',
    ],
    [
      'Mỗi màn hình đều trộn ba mối quan tâm: dữ liệu mà màn hình nói về, những gì người dùng nhìn thấy, và phần logic phản ứng với người dùng đồng thời giữ hai thứ kia khớp nhau. Model–View–Controller, Model–View–Presenter và Model–View–ViewModel là ba câu trả lời cho cùng một câu hỏi: làm sao giữ các mối quan tâm ấy tách bạch để màn hình có thể được kiểm thử và thay đổi từng phần một?',
      'Cả ba đều giữ một Model không biết gì về màn hình. Chúng khác nhau ở mảnh ghép ở giữa. Trong MVC, controller nhận dữ liệu nhập và cập nhật model, còn view đọc model. Trong MVP, presenter đứng giữa một view thụ động và model, và bảo view chính xác phải hiển thị gì. Trong MVVM, view model đưa ra trạng thái và lệnh, còn view gắn kết (binding) vào chúng để thay đổi tự động chảy theo cả hai chiều.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A water puppet show has the same three parts. The story and the characters, the farmer, the buffalo, the fisherman, are the model. The wooden puppets gliding over the water stage are the view: they are what the audience watches, but they cannot move on their own. Behind the bamboo screen, the artisans hold long rods under the water and make the puppets act: they are the middle piece.',
      'If one artisan watches the drum and decides each move, that is a controller. If the artisans tell a puppet exactly which arm to raise and when, that is a presenter commanding a passive view. If each puppet is tied by hidden strings to a frame that the artisan simply tilts, so the puppet follows the frame on its own, that is a view bound to a view model.',
    ],
    [
      'Một buổi múa rối nước cũng có đủ ba phần. Câu chuyện và các nhân vật, chú nông dân, con trâu, ông câu cá, là model. Những con rối gỗ lướt trên mặt thủy đình là view: khán giả nhìn thấy chúng, nhưng tự chúng không cử động được. Sau tấm mành tre, các nghệ nhân cầm sào dài dưới nước điều khiển con rối: họ là mảnh ghép ở giữa.',
      'Nếu một nghệ nhân nghe tiếng trống rồi quyết định từng động tác, đó là controller. Nếu các nghệ nhân bảo con rối chính xác giơ tay nào và lúc nào, đó là presenter ra lệnh cho một view thụ động. Nếu mỗi con rối được buộc bằng dây ngầm vào một khung, nghệ nhân chỉ cần nghiêng khung là con rối tự làm theo, đó là view gắn kết với view model.',
    ],
  ),

  how_it_works: prose(
    [
      'In classic MVC the view observes the model and redraws when it changes; the controller translates clicks and keystrokes into model updates. Web frameworks reuse the name for a slightly different shape: a controller handles a request, loads the model and picks a template to render.',
      'In MVP the view is as thin as possible and implements an interface such as showTotal or showError. The presenter holds all screen logic and talks to the view only through that interface, so tests can replace the view with a fake and check what the presenter asked it to display.',
      'In MVVM the view model holds observable fields like total and canSubmit, plus commands like addItem. The view declares bindings to them. The view model never references the view at all, which makes it the easiest of the three to test and to share between platforms, provided a binding mechanism exists.',
    ],
    [
      'Trong MVC cổ điển, view quan sát model và vẽ lại khi model thay đổi; controller chuyển cú nhấp chuột và phím bấm thành cập nhật lên model. Các framework web dùng lại cái tên này cho một hình dạng hơi khác: controller xử lý một yêu cầu, nạp model rồi chọn một khuôn mẫu (template) để hiển thị.',
      'Trong MVP, view mỏng hết mức có thể và hiện thực một interface như showTotal hay showError. Presenter giữ toàn bộ logic màn hình và chỉ nói chuyện với view qua interface đó, nên bài kiểm thử có thể thay view bằng một bản giả rồi kiểm tra presenter đã yêu cầu hiển thị gì.',
      'Trong MVVM, view model giữ các trường quan sát được như total và canSubmit, cùng các lệnh như addItem. View khai báo các gắn kết tới chúng. View model không hề tham chiếu tới view, nên đây là kiểu dễ kiểm thử nhất trong ba kiểu và dễ dùng chung giữa nhiều nền tảng, miễn là có sẵn một cơ chế gắn kết.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'user', label: 'Audience', kind: 'client', x: 0, y: 1 },
        { id: 'view', label: 'Puppet view', kind: 'component', x: 1, y: 1, detail: ['what is shown'] },
        { id: 'controller', label: 'Controller', kind: 'component', x: 2, y: 0, detail: ['MVC'] },
        { id: 'presenter', label: 'Presenter', kind: 'component', x: 2, y: 1, detail: ['MVP'] },
        { id: 'viewmodel', label: 'ViewModel', kind: 'component', x: 2, y: 2, detail: ['MVVM, bindings'] },
        { id: 'model', label: 'Story model', kind: 'domain', x: 3, y: 1, detail: ['no screen code'] },
      ],
      edges: [
        { from: 'user', to: 'view', kind: 'request' },
        { from: 'view', to: 'controller', kind: 'request', label: 'input' },
        { from: 'presenter', to: 'view', kind: 'response', label: 'show...' },
        { from: 'view', to: 'viewmodel', kind: 'data', label: 'binds' },
        { from: 'controller', to: 'model', kind: 'request' },
        { from: 'presenter', to: 'model', kind: 'request' },
        { from: 'viewmodel', to: 'model', kind: 'request' },
      ],
    },
  },

  structure_notes: prose(
    [
      'The three middle boxes are alternatives, not parts used together: a screen picks one. What stays fixed is the right-hand side. All three call the model, and the model calls none of them. The arrow directions show the difference: input goes from the view to a controller, a presenter pushes commands back to the view, and a view binds itself to a view model that never knows it is being watched.',
    ],
    [
      'Ba ô ở giữa là các phương án thay thế nhau, không phải các phần dùng cùng lúc: mỗi màn hình chọn một. Điều cố định là phía bên phải. Cả ba đều gọi model, còn model không gọi ai trong số chúng. Chiều mũi tên cho thấy sự khác biệt: dữ liệu nhập đi từ view tới controller, presenter đẩy lệnh ngược về view, còn view tự gắn kết vào một view model mà view model không hề biết mình đang được theo dõi.',
    ],
  ),

  when_to_use: prose(
    [
      'Choose by the platform and how you test:',
      [
        'MVC fits request–response web servers, where each request picks a model and a template;',
        'MVP fits toolkits without data binding, and teams that want every screen decision covered by plain unit tests;',
        'MVVM fits frameworks with binding, such as desktop XAML, mobile toolkits or reactive web libraries.',
      ],
      'Whichever you choose, the lasting win is the same: a model with no user interface code in it.',
    ],
    [
      'Hãy chọn theo nền tảng và theo cách bạn kiểm thử:',
      [
        'MVC hợp với máy chủ web kiểu yêu cầu và phản hồi, nơi mỗi yêu cầu chọn một model và một khuôn mẫu;',
        'MVP hợp với bộ công cụ giao diện không có gắn kết dữ liệu, và với nhóm muốn mọi quyết định của màn hình đều được phủ bằng kiểm thử đơn vị thông thường;',
        'MVVM hợp với framework có gắn kết, như XAML trên máy tính, bộ công cụ di động hay các thư viện web phản ứng (reactive).',
      ],
      'Dù chọn kiểu nào, cái lợi lâu dài vẫn như nhau: một model không chứa chút mã giao diện nào.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Massive controller: every rule ends up in the controller because it is the first place code runs. Push domain rules into the model.',
        'Smart view: formatting, validation and branching written in templates cannot be tested without rendering.',
        'View model that knows the view: a reference back to a widget brings back all the coupling MVVM removed.',
        'Bindings everywhere: two-way binding on every field makes it hard to tell which change triggered which, and debugging turns into guesswork.',
      ],
    ],
    [
      [
        'Controller khổng lồ: mọi quy tắc rốt cuộc dồn vào controller vì đó là nơi mã chạy đầu tiên. Hãy đẩy quy tắc nghiệp vụ vào model.',
        'View thông minh: định dạng, kiểm tra hợp lệ và rẽ nhánh viết trong khuôn mẫu thì không thể kiểm thử nếu không hiển thị ra.',
        'View model biết view: một tham chiếu ngược tới một thành phần giao diện mang trở lại toàn bộ sự ràng buộc mà MVVM đã gỡ bỏ.',
        'Gắn kết khắp nơi: gắn kết hai chiều trên mọi trường khiến khó biết thay đổi nào gây ra thay đổi nào, và việc gỡ lỗi trở thành phỏng đoán.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['The three screen patterns side by side', 'Ba mẫu màn hình đặt cạnh nhau'],
      [['Aspect', 'Khía cạnh'], ['MVC', 'MVC'], ['MVP', 'MVP'], ['MVVM', 'MVVM']],
      [
        [['Who handles input', 'Ai xử lý dữ liệu nhập'], ['Controller', 'Controller'], ['View forwards to presenter', 'View chuyển cho presenter'], ['View calls commands', 'View gọi lệnh']],
        [['How the view updates', 'View được cập nhật thế nào'], ['Observes the model', 'Quan sát model'], ['Told by the presenter', 'Được presenter ra lệnh'], ['Through bindings', 'Qua gắn kết']],
        [['Knows the view', 'Biết view'], ['Controller, often', 'Controller, thường là có'], ['Presenter, via an interface', 'Presenter, qua một interface'], ['Nobody', 'Không ai']],
        [['Needs a framework', 'Cần framework'], ['No', 'Không'], ['No', 'Không'], ['Binding support', 'Hỗ trợ gắn kết']],
      ],
    ),
  ],

  related: ['layered', 'clean-onion', 'event-driven', 'service-layer-dto'],
  cross: [
    { track: 'design-patterns', slug: 'observer' },
    { track: 'design-patterns', slug: 'strategy' },
    { track: 'design-principles', slug: 'separation-of-concerns' },
  ],
}

export default article
