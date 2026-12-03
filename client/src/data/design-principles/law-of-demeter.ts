import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/law-of-demeter.py?raw'
import typescript from './code/law-of-demeter.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'The Law of Demeter, from a project of that name at Northeastern University in 1987, is often summed up as "talk only to your immediate friends". A method should call methods only on itself, on its parameters, on objects it creates, and on objects it holds directly. It should not reach through one object to get at another one\'s parts, as in commune.hamlets[0].households[1].notices.',
      'Each dot in such a chain is a dependency on the structure of something further away. The caller now knows that a commune has hamlets, that hamlets keep a list of households, and that households pin notices to a list. Any change to that structure breaks the caller. The cure is usually "tell, don\'t ask": instead of pulling out the parts and doing the work yourself, tell the nearest object what you want and let it pass the request along.',
    ],
    [
      'Định luật Demeter, ra đời từ dự án cùng tên ở Đại học Northeastern năm 1987, thường được tóm lại là "chỉ nói chuyện với bạn bè trực tiếp". Một phương thức chỉ nên gọi phương thức trên chính nó, trên tham số của nó, trên những đối tượng nó tạo ra và những đối tượng nó giữ trực tiếp. Nó không nên thò qua một đối tượng để chạm tới bộ phận của đối tượng khác, như trong commune.hamlets[0].households[1].notices.',
      'Mỗi dấu chấm trong một chuỗi như vậy là một sự phụ thuộc vào cấu trúc của thứ ở xa hơn. Nơi gọi giờ biết xã có các thôn, thôn giữ danh sách hộ, và hộ ghim thông báo vào một danh sách. Mọi thay đổi trong cấu trúc ấy đều làm hỏng nơi gọi. Cách chữa thường là "bảo, đừng hỏi": thay vì lôi các bộ phận ra rồi tự làm việc, hãy bảo đối tượng gần nhất điều mình muốn và để nó chuyển yêu cầu đi tiếp.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In a Vietnamese village, business with the households goes through the hamlet head. A district officer with a notice about dyke work does not walk from door to door; he hands it to the commune, the commune hands it to each hamlet head, and each head knows his own households and how to reach them.',
      'If the officer did walk the lanes himself, he would need to know every hamlet\'s layout, every family\'s gate and where each family hangs its notices. When a hamlet is split in two, his route is wrong. In the code, Commune talks only to Hamlet, Hamlet talks only to Household, and the officer talks only to Commune.',
    ],
    [
      'Ở làng quê Việt Nam, việc làng tới từng hộ đều đi qua trưởng thôn. Một cán bộ huyện mang thông báo về việc đắp đê không tự đi từ cửa này sang cửa khác; ông giao cho xã, xã giao cho từng trưởng thôn, và mỗi trưởng thôn biết các hộ của mình cùng cách tìm tới họ.',
      'Nếu ông cán bộ tự đi từng ngõ, ông sẽ phải biết bố cục từng thôn, cổng từng nhà và chỗ mỗi nhà treo thông báo. Khi một thôn tách làm hai, đường đi của ông thành sai. Trong mã, Commune chỉ nói chuyện với Hamlet, Hamlet chỉ nói chuyện với Household, còn ông cán bộ chỉ nói chuyện với Commune.',
    ],
  ),

  violation: prose(
    [
      'oldAnnounce receives an OpenCommune, loops over its hamlets, loops over each hamlet\'s households and appends the notice to each household\'s list directly. It works, and it knows far too much:',
      [
        'three levels of structure, the commune, the hamlets and the notice list, are now part of its contract;',
        'the household\'s own receive method is bypassed, so any rule it enforces is skipped;',
        'every caller who wants to announce something must repeat the same nested loops.',
      ],
      'The symptom to look for is a long chain of dots or nested loops over another object\'s collections.',
    ],
    [
      'oldAnnounce nhận một OpenCommune, lặp qua các thôn, lặp qua các hộ của từng thôn rồi tự thêm thông báo vào danh sách của từng hộ. Nó chạy được, nhưng nó biết quá nhiều:',
      [
        'ba tầng cấu trúc, xã, các thôn và danh sách thông báo, giờ là một phần hợp đồng của nó;',
        'phương thức receive của chính hộ gia đình bị bỏ qua, nên mọi quy tắc nó giữ đều bị lách;',
        'mọi nơi muốn thông báo điều gì đều phải lặp lại cùng những vòng lặp lồng nhau ấy.',
      ],
      'Triệu chứng cần để ý là một chuỗi dấu chấm dài hay những vòng lặp lồng nhau trên tập hợp của đối tượng khác.',
    ],
  ),

  applying: prose(
    [
      'The refactored design gives each level one job and one neighbour. Commune.announce asks each of its hamlets to announce. Hamlet.announce asks each household to receive the notice and reports how many it reached. Household.receive decides how to keep the notice. The lists are private at every level.',
      'In the diagram, each arrow goes one step down and no further. The officer, as the client, sees only Commune. If a hamlet later sends notices by loudspeaker instead of door to door, only Hamlet changes, and the officer\'s code reads the same.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc cho mỗi tầng một việc và một người hàng xóm. Commune.announce nhờ từng thôn của mình thông báo. Hamlet.announce nhờ từng hộ nhận thông báo và báo lại đã tới được bao nhiêu hộ. Household.receive tự quyết cách giữ thông báo. Các danh sách đều riêng tư ở mọi tầng.',
      'Trong sơ đồ, mỗi mũi tên chỉ đi xuống một bậc và không xa hơn. Ông cán bộ, ở vai client, chỉ thấy Commune. Nếu về sau một thôn chuyển sang đọc thông báo qua loa phát thanh thay vì tới từng nhà, chỉ Hamlet thay đổi, còn mã của ông cán bộ vẫn đọc y như cũ.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'commune', label: 'Commune', kind: 'class', x: 1, y: 0, methods: ['- hamlets: Hamlet[]', '+ announce(notice): number'], role: 'Talks to hamlets' },
      { id: 'hamlet', label: 'Hamlet', kind: 'class', x: 2, y: 0, methods: ['- households: Household[]', '+ announce(notice): number'], role: 'Talks to households' },
      { id: 'house', label: 'Household', kind: 'class', x: 3, y: 0, methods: ['+ notices: string[]', '+ receive(notice): void'], role: 'Keeps its notices' },
    ],
    edges: [
      { from: 'client', to: 'commune', kind: 'associates', label: 'tells' },
      { from: 'commune', to: 'hamlet', kind: 'aggregates', label: '*' },
      { from: 'hamlet', to: 'house', kind: 'aggregates', label: '*' },
    ],
  },

  in_patterns: prose(
    [
      'Facade is the law applied to a subsystem: callers talk to one front object instead of reaching into the classes behind it. Mediator applies it to a group of peers, so each object knows only the mediator rather than every other member. Both trade a few forwarding methods for callers that know much less.',
    ],
    [
      'Facade là định luật này áp cho một hệ thống con: nơi gọi nói chuyện với một đối tượng mặt tiền thay vì thò tay vào các lớp phía sau. Mediator áp nó cho một nhóm ngang hàng, để mỗi đối tượng chỉ biết người hòa giải thay vì biết mọi thành viên khác. Cả hai đổi vài phương thức chuyển tiếp lấy những nơi gọi biết ít hơn nhiều.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Counting dots blindly: a chain over plain data or a fluent builder, such as text.trim().split(), is not a violation; the law is about reaching into other objects\' structure.',
        'Wrapper explosion: adding a forwarding method for every possible question bloats the middle classes. Move the behaviour instead, so the request ends where the data lives.',
        'Hiding the chain in a getter: a method that returns hamlet.households is the same chain with a new name.',
        'Losing useful queries: sometimes a caller genuinely needs a value. Asking for it is fine; reaching through to fetch it is the problem.',
      ],
    ],
    [
      [
        'Đếm dấu chấm một cách máy móc: một chuỗi lời gọi trên dữ liệu đơn giản hay một builder kiểu nối tiếp, như text.trim().split(), không phải vi phạm; định luật nói về việc thò tay vào cấu trúc của đối tượng khác.',
        'Bùng nổ lớp bọc: thêm một phương thức chuyển tiếp cho mọi câu hỏi có thể có làm các lớp ở giữa phình to. Hãy dời hành vi đi, để yêu cầu dừng đúng ở nơi dữ liệu sống.',
        'Giấu chuỗi trong một getter: một phương thức trả về hamlet.households vẫn là chuỗi ấy dưới tên mới.',
        'Đánh mất những câu hỏi hữu ích: đôi khi nơi gọi thật sự cần một giá trị. Hỏi để lấy nó thì không sao; thò tay qua để lấy nó mới là vấn đề.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Reaching through or telling the neighbour', 'Thò tay qua hay bảo người bên cạnh'],
      [['Aspect', 'Khía cạnh'], ['Reach through the chain', 'Thò qua cả chuỗi'], ['Tell the nearest object', 'Bảo đối tượng gần nhất']],
      [
        [['What the caller knows', 'Nơi gọi biết những gì'], ['Every level\'s structure', 'Cấu trúc của mọi tầng'], ['One object\'s interface', 'Interface của một đối tượng']],
        [['Changing a middle level', 'Thay đổi một tầng ở giữa'], ['Breaks every caller', 'Làm hỏng mọi nơi gọi'], ['Stays inside that level', 'Nằm gọn trong tầng đó']],
        [['Methods to write', 'Số phương thức phải viết'], ['Fewer', 'Ít hơn'], ['One per level', 'Mỗi tầng một phương thức']],
        [['Rules on the data', 'Quy tắc trên dữ liệu'], ['Easy to bypass', 'Dễ bị lách'], ['Enforced where data lives', 'Được giữ ngay nơi dữ liệu sống']],
      ],
    ),
  ],

  related: ['encapsulation', 'coupling-cohesion', 'separation-of-concerns', 'program-to-interface'],
  cross: [
    { track: 'design-patterns', slug: 'facade' },
    { track: 'software-architecture', slug: 'aggregate' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
