import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Ubiquitous language is the foundation Eric Evans laid for domain-driven design in 2003. It is a single, precise vocabulary for the business domain, built together by domain experts and developers, and used everywhere: in meetings, in user stories, in diagrams, in tests and in the names of classes, methods and events.',
      'The problem it solves is translation. When experts say "firing" and developers write processBatch, every conversation needs an interpreter, and meaning is lost each time. Bugs hide in the gap between what the business meant and what the code says. When both sides use the same words, a domain expert can read a test name and say "no, that is not how a second firing works", and the misunderstanding is caught before it ships.',
    ],
    [
      'Ngôn ngữ chung (ubiquitous language) là nền móng mà Eric Evans đặt cho thiết kế hướng miền (DDD) năm 2003. Đó là một bộ từ vựng duy nhất và chính xác cho miền nghiệp vụ, được chuyên gia nghiệp vụ và lập trình viên cùng nhau xây dựng, và được dùng ở mọi nơi: trong các buổi họp, trong user story, trong sơ đồ, trong bài kiểm thử và trong tên của lớp, phương thức và sự kiện.',
      'Vấn đề nó giải quyết là chuyện phiên dịch. Khi chuyên gia nói "nung" còn lập trình viên viết processBatch, mỗi cuộc trao đổi đều cần một người phiên dịch, và mỗi lần như vậy ý nghĩa lại rơi rớt. Lỗi ẩn nấp trong khoảng hở giữa điều doanh nghiệp muốn nói và điều mã nguồn nói ra. Khi hai bên dùng cùng một từ, chuyên gia nghiệp vụ có thể đọc tên một bài kiểm thử và bảo "không, lần nung thứ hai đâu có làm như thế", và hiểu lầm được phát hiện trước khi phát hành.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In Bát Tràng, potters share a trade vocabulary that outsiders do not have. They speak of the bone of the clay, of a piece that is still leather-hard, of the glaze called men rạn that crackles as it cools, of the dragon kiln and the stages of the fire. A new apprentice is corrected the first time they call crackle glaze "broken". The words are precise because a wrong word means a ruined kiln load.',
      'That trade vocabulary is a ubiquitous language. A software team building a workshop management system for Bát Tràng should not invent its own words like Item, Process or Status. It should learn the potters\' words and write them into the code: GlazeType.Crackle, Firing.secondFiring(), Piece.isLeatherHard. Then the master potter can read the model and point out what is wrong.',
    ],
    [
      'Ở Bát Tràng, thợ gốm có chung một vốn tiếng nghề mà người ngoài không có. Họ nói về xương đất, về món hàng đang ở độ se, về men rạn nứt khi nguội, về lò rồng và các giai đoạn của lửa. Người học việc mới lần đầu gọi men rạn là "bị vỡ" sẽ bị sửa ngay. Từ ngữ chính xác vì một từ sai có thể đồng nghĩa với một mẻ lò hỏng.',
      'Vốn tiếng nghề đó chính là một ngôn ngữ chung. Một nhóm phần mềm xây hệ thống quản lý xưởng cho Bát Tràng không nên tự đặt ra những từ như Item, Process hay Status. Họ nên học tiếng nghề của thợ gốm và viết thẳng vào mã: GlazeType.Crackle, Firing.secondFiring(), Piece.isLeatherHard. Khi đó người thợ cả có thể đọc mô hình và chỉ ra chỗ nào sai.',
    ],
  ),

  how_it_works: prose(
    [
      'The language is discovered, not decreed. Developers and experts work through real scenarios together, in event storming sessions, interviews or by walking through a workshop, and listen for the nouns and verbs the experts use. Disagreements are valuable: when two experts use the same word differently, the model is about to learn something.',
      'The terms are written down in a short glossary next to the code, and then the code itself is changed to use them. Renaming a class from Batch to KilnLoad is a model change, not cosmetics. Tests are named as sentences in the language, so they read like the rules experts would state.',
      'The language is kept alive. When a conversation reveals a better word, the team changes the glossary, the code and the tests together. A language is only ubiquitous within one bounded context; another part of the business may use the same word differently, and that is expected.',
    ],
    [
      'Ngôn ngữ được khám phá ra chứ không phải được ban hành. Lập trình viên và chuyên gia cùng nhau đi qua các tình huống thật, qua những buổi event storming, phỏng vấn hay đi một vòng quanh xưởng, và lắng nghe các danh từ, động từ mà chuyên gia dùng. Bất đồng là thứ quý giá: khi hai chuyên gia dùng cùng một từ theo hai cách khác nhau, mô hình sắp học được điều gì đó.',
      'Các thuật ngữ được ghi vào một bảng thuật ngữ ngắn đặt cạnh mã nguồn, rồi chính mã nguồn được sửa để dùng chúng. Đổi tên một lớp từ Batch thành KilnLoad là thay đổi mô hình, không phải chuyện trang trí. Bài kiểm thử được đặt tên như những câu nói bằng ngôn ngữ ấy, để đọc lên giống hệt quy tắc mà chuyên gia sẽ phát biểu.',
      'Ngôn ngữ phải được giữ cho sống. Khi một cuộc trao đổi để lộ ra một từ tốt hơn, nhóm sửa cùng lúc bảng thuật ngữ, mã nguồn và bài kiểm thử. Một ngôn ngữ chỉ là chung bên trong một ngữ cảnh giới hạn; một mảng khác của doanh nghiệp có thể dùng cùng từ đó theo nghĩa khác, và điều đó là bình thường.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'experts', label: 'Master potters', kind: 'client', x: 0, y: 0, detail: ['domain experts'] },
        { id: 'devs', label: 'Developers', kind: 'client', x: 0, y: 2 },
        { id: 'glossary', label: 'Glossary', kind: 'component', x: 1, y: 1, detail: ['KilnLoad, Crackle glaze'] },
        { id: 'model', label: 'Domain model', kind: 'domain', x: 2, y: 1, detail: ['same words as glossary'] },
        { id: 'tests', label: 'Tests as sentences', kind: 'component', x: 3, y: 0 },
        { id: 'events', label: 'Domain events', kind: 'queue', x: 3, y: 2, detail: ['KilnFired'] },
      ],
      edges: [
        { from: 'experts', to: 'glossary', kind: 'data', label: 'words' },
        { from: 'devs', to: 'glossary', kind: 'data', label: 'questions' },
        { from: 'glossary', to: 'model', kind: 'data', label: 'names' },
        { from: 'model', to: 'tests', kind: 'data' },
        { from: 'model', to: 'events', kind: 'async' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Both kinds of people feed the same glossary, and only the glossary names things in the model. The model then passes the same words on to its tests and its events. Follow any term along the arrows and it should be spelled the same in every box. A box that renames things on the way, a database column called stat_cd for instance, is a place where translation, and bugs, creep back in.',
    ],
    [
      'Cả hai nhóm người cùng góp vào một bảng thuật ngữ, và chỉ bảng thuật ngữ mới đặt tên cho mọi thứ trong mô hình. Mô hình rồi truyền đúng những từ đó sang bài kiểm thử và sự kiện của nó. Lần theo bất kỳ thuật ngữ nào dọc các mũi tên, nó phải được viết giống hệt nhau ở mọi ô. Một ô đổi tên trên đường đi, ví dụ một cột cơ sở dữ liệu tên stat_cd, chính là nơi chuyện phiên dịch, và cả lỗi, len lỏi trở lại.',
    ],
  ),

  when_to_use: prose(
    [
      'Invest deliberately in a ubiquitous language when:',
      [
        'the domain is complex and experts and developers misunderstand each other often;',
        'the business has its own jargon that carries real distinctions;',
        'the software will be maintained for years by people who did not attend the original meetings.',
      ],
      'Even in simple systems, naming code after business words costs nothing and pays back in every conversation.',
    ],
    [
      'Hãy đầu tư có chủ đích vào ngôn ngữ chung khi:',
      [
        'miền nghiệp vụ phức tạp và chuyên gia với lập trình viên thường xuyên hiểu nhầm nhau;',
        'doanh nghiệp có biệt ngữ riêng mang những khác biệt thật sự;',
        'phần mềm sẽ được bảo trì nhiều năm bởi những người không dự các buổi họp ban đầu.',
      ],
      'Ngay cả với hệ thống đơn giản, đặt tên mã theo từ ngữ nghiệp vụ chẳng tốn gì mà lại có lời trong mọi cuộc trao đổi.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Developer dialect: words like Manager, Processor, Data or Info say nothing to an expert. If an expert would not say it, question it.',
        'A glossary nobody reads: the document drifts from the code. The code is the real glossary; the document only explains it.',
        'One language for the whole company: forcing every department to agree on one meaning of "customer" produces a vague word. Split into bounded contexts instead.',
        'Translating in the UI only: showing the right label on screen while the code says something else keeps the gap open.',
      ],
    ],
    [
      [
        'Thổ ngữ của lập trình viên: những từ như Manager, Processor, Data hay Info chẳng nói lên điều gì với chuyên gia. Nếu chuyên gia sẽ không nói từ đó, hãy đặt câu hỏi về nó.',
        'Bảng thuật ngữ không ai đọc: tài liệu trôi xa dần khỏi mã nguồn. Chính mã nguồn mới là bảng thuật ngữ thật; tài liệu chỉ để giải thích nó.',
        'Một ngôn ngữ cho cả công ty: ép mọi phòng ban thống nhất một nghĩa cho "khách hàng" sẽ sinh ra một từ mơ hồ. Hãy tách thành các ngữ cảnh giới hạn.',
        'Chỉ phiên dịch trên giao diện: hiển thị đúng nhãn trên màn hình trong khi mã nguồn nói điều khác vẫn để khoảng hở còn nguyên.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Words in code: technical or domain', 'Từ ngữ trong mã: kỹ thuật hay nghiệp vụ'],
      [['Code says', 'Mã nguồn viết'], ['An expert hears', 'Chuyên gia nghe thấy'], ['Better name', 'Tên tốt hơn']],
      [
        [['Batch.process()', 'Batch.process()'], ['Nothing', 'Chẳng có nghĩa gì'], ['KilnLoad.fire()', 'KilnLoad.fire()']],
        [['Item.status = 3', 'Item.status = 3'], ['Nothing', 'Chẳng có nghĩa gì'], ['Piece.isLeatherHard', 'Piece.isLeatherHard']],
        [['DefectFlag', 'DefectFlag'], ['A broken pot', 'Một món hàng hỏng'], ['CrackleGlaze, if intended', 'CrackleGlaze, nếu là chủ ý']],
      ],
    ),
  ],

  related: ['bounded-context', 'context-mapping', 'entity-value-object', 'domain-events'],
  cross: [
    { track: 'design-principles', slug: 'kiss' },
    { track: 'design-principles', slug: 'encapsulation' },
  ],
}

export default article
