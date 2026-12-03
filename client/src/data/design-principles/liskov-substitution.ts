import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/liskov-substitution.py?raw'
import typescript from './code/liskov-substitution.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'The Liskov Substitution Principle, from Barbara Liskov, says that objects of a subtype must be usable wherever the base type is expected, without the caller noticing a difference in correctness. Inheritance is not only about sharing code; it is a promise. When a class says it is a kind of Performer, every piece of code written for Performer is entitled to trust it.',
      'The promise has three parts. A subtype may not demand more than the base type does before a call (stronger preconditions), may not deliver less afterwards (weaker postconditions), and must keep every rule the base type always keeps (its invariants). Throwing where the base type succeeds, returning nothing where it returns a value, or silently ignoring a call all break the promise, even when the code compiles.',
    ],
    [
      'Nguyên lý thay thế Liskov, do Barbara Liskov đưa ra, nói rằng đối tượng của kiểu con phải dùng được ở mọi chỗ cần kiểu cha, mà nơi gọi không thấy khác biệt nào về tính đúng đắn. Kế thừa không chỉ là dùng chung mã; nó là một lời hứa. Khi một lớp tuyên bố mình là một loại Performer, mọi đoạn mã viết cho Performer đều có quyền tin nó.',
      'Lời hứa ấy có ba phần. Kiểu con không được đòi hỏi nhiều hơn kiểu cha trước khi được gọi (điều kiện trước chặt hơn), không được trả lại ít hơn sau khi chạy (điều kiện sau lỏng hơn), và phải giữ mọi quy tắc mà kiểu cha luôn giữ (bất biến). Ném lỗi ở chỗ kiểu cha chạy êm, trả về rỗng ở chỗ kiểu cha trả về giá trị, hay lặng lẽ bỏ qua một lời gọi đều là phá lời hứa, kể cả khi mã vẫn biên dịch được.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A chèo troupe tours from village to village. When the lead actress falls ill, an understudy steps into the role. The audience does not care who is behind the costume; it came for the play. The understudy may sing a beat slower or add her own gesture, but she must know every verse of the role, because the musicians and the other actors will play their parts as if the lead were there.',
      'Now imagine the troupe sends a mime as the understudy for a singing role. He may be a fine artist, but the play stops at the first song. The fault is not in the mime; it is in calling him an understudy for that role. In the code, Show trusts any Performer, and the clown gets his own part between the acts instead of a role he cannot keep.',
    ],
    [
      'Một gánh chèo đi diễn từ làng này sang làng khác. Khi đào chính ốm, một đào thế vai bước vào. Khán giả không quan tâm ai đứng sau bộ trang phục; họ đến vì vở diễn. Người thế vai có thể hát chậm hơn một nhịp hay thêm một điệu bộ của riêng mình, nhưng phải thuộc mọi câu hát của vai, vì phường nhạc và các diễn viên khác sẽ diễn phần mình như thể đào chính vẫn ở đó.',
      'Giờ hãy hình dung gánh hát cử một người diễn kịch câm thế vai cho một vai hát. Anh ta có thể là nghệ sĩ giỏi, nhưng vở diễn dừng ngay ở câu hát đầu tiên. Lỗi không nằm ở người diễn câm; lỗi nằm ở việc gọi anh ta là người thế vai cho vai ấy. Trong mã, Show tin mọi Performer, còn anh hề được một phần riêng giữa các màn thay vì một vai anh không giữ nổi.',
    ],
  ),

  violation: prose(
    [
      'MimeUnderstudy extends LeadSinger and overrides sing to throw. The type checker is satisfied, because the method still exists with the right signature, but the contract is broken:',
      [
        'the precondition is stronger: the base accepts any verse, the subtype accepts none;',
        'callers such as oldShow must now catch an error the base type never raises;',
        'every new caller has to learn which subclasses are "real" singers, which defeats the reason for having a base type.',
      ],
      'The usual symptom is an isinstance check or a try block that exists only because one subclass misbehaves.',
    ],
    [
      'MimeUnderstudy kế thừa LeadSinger và ghi đè sing để ném lỗi. Trình kiểm tra kiểu vẫn hài lòng, vì phương thức vẫn còn đó với đúng chữ ký, nhưng hợp đồng đã bị phá:',
      [
        'điều kiện trước chặt hơn: lớp cha nhận mọi câu hát, lớp con không nhận câu nào;',
        'nơi gọi như oldShow giờ phải bắt một lỗi mà kiểu cha không bao giờ ném;',
        'mọi nơi gọi mới đều phải học xem lớp con nào là ca sĩ "thật", điều này phá luôn lý do có kiểu cha.',
      ],
      'Triệu chứng thường gặp là một phép kiểm tra isinstance hay một khối try chỉ tồn tại vì một lớp con cư xử sai.',
    ],
  ),

  applying: prose(
    [
      'The refactored design writes the promise down. Performer is an abstract class whose perform method takes any scene and returns the line the audience hears. LeadActor and Understudy both keep that promise; the understudy is allowed to add "a beat slower", because a stronger result never hurts the caller. Clown is no longer forced into the hierarchy: it has its own jest method and its own place in the show.',
      'In the diagram, Show depends only on Performer, and both subclasses sit under it with nothing to apologise for. The run prints the same two scenes for each lead without any check or try block, which is the test of the principle: Show cannot tell, and does not need to tell, which performer it was given.',
    ],
    [
      'Thiết kế sau khi tái cấu trúc viết lời hứa ra thành chữ. Performer là một lớp trừu tượng có phương thức perform nhận mọi cảnh diễn và trả về câu khán giả nghe được. LeadActor và Understudy đều giữ lời hứa ấy; người thế vai được phép thêm "chậm hơn một nhịp", vì một kết quả nhiều hơn không bao giờ làm hại nơi gọi. Clown không còn bị ép vào cây kế thừa: nó có phương thức jest riêng và chỗ đứng riêng trong buổi diễn.',
      'Trong sơ đồ, Show chỉ phụ thuộc vào Performer, và hai lớp con đứng dưới nó mà không phải xin lỗi điều gì. Lần chạy in ra cùng hai cảnh cho mỗi người diễn chính mà không cần phép kiểm tra hay khối try nào, và đó chính là phép thử của nguyên lý: Show không phân biệt được, và không cần phân biệt, mình được giao người diễn nào.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'show', label: 'Show', kind: 'class', x: 1, y: 0, methods: ['- lead: Performer', '+ run(scenes): string[]'], role: 'Caller' },
      { id: 'performer', label: 'Performer', kind: 'abstract', x: 3, y: 0, methods: ['+ name: string', '+ perform(scene): string'], role: 'Contract' },
      { id: 'lead', label: 'LeadActor', kind: 'class', x: 2, y: 2, role: 'Subtype' },
      { id: 'under', label: 'Understudy', kind: 'class', x: 4, y: 2, role: 'Subtype' },
      { id: 'clown', label: 'Clown', kind: 'class', x: 0, y: 2, methods: ['+ jest(): string'], role: 'Separate role' },
    ],
    edges: [
      { from: 'client', to: 'show', kind: 'associates', label: 'stages' },
      { from: 'client', to: 'clown', kind: 'associates', label: 'between acts' },
      { from: 'show', to: 'performer', kind: 'associates' },
      { from: 'lead', to: 'performer', kind: 'inherits' },
      { from: 'under', to: 'performer', kind: 'inherits' },
    ],
  },

  in_patterns: prose(
    [
      'Every pattern that hides an object behind a shared type depends on substitution being safe. Composite works only if a leaf and a group of leaves answer the same calls in the same spirit. Decorator and Proxy stand in for the object they wrap, so they must accept everything it accepts and return everything it promises; a proxy that drops calls when the cache is cold is a Liskov violation.',
    ],
    [
      'Mọi mẫu giấu một đối tượng sau một kiểu chung đều cần việc thay thế được an toàn. Composite chỉ chạy được khi một lá và một nhóm lá trả lời cùng những lời gọi với cùng tinh thần. Decorator và Proxy đứng thay cho đối tượng chúng bọc, nên phải nhận mọi thứ đối tượng đó nhận và trả về mọi thứ nó hứa; một proxy bỏ qua lời gọi khi bộ đệm còn trống là vi phạm Liskov.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Modelling "is a" from the real world: a square is a rectangle in geometry, but a Square that cannot change its width alone breaks code written for Rectangle. Model behaviour, not taxonomy.',
        'Overriding with an empty body or an error: a method that does nothing in a subclass is a sign the subclass does not belong under that base.',
        'Trusting the type checker: signatures can match while the meaning differs. Contracts live in documentation and tests as much as in types.',
        'Checking the concrete type: an isinstance branch in the caller is the cost of a broken substitution being paid by everyone else.',
      ],
    ],
    [
      [
        'Mô hình hóa quan hệ "là một" theo đời thực: trong hình học hình vuông là hình chữ nhật, nhưng một lớp Square không đổi được riêng chiều rộng sẽ làm hỏng mã viết cho Rectangle. Hãy mô hình hóa hành vi, không phải cách phân loại.',
        'Ghi đè bằng thân rỗng hoặc một lỗi: một phương thức không làm gì ở lớp con là dấu hiệu lớp con không thuộc về lớp cha đó.',
        'Tin vào trình kiểm tra kiểu: chữ ký có thể khớp trong khi ý nghĩa khác nhau. Hợp đồng nằm trong tài liệu và kiểm thử nhiều như trong kiểu.',
        'Kiểm tra kiểu cụ thể: một nhánh isinstance ở nơi gọi là cái giá của một phép thay thế hỏng mà mọi người khác phải trả.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['What a subtype may change', 'Kiểu con được phép thay đổi gì'],
      [['Part of the contract', 'Phần của hợp đồng'], ['Allowed', 'Được phép'], ['Breaks substitution', 'Phá việc thay thế']],
      [
        [['Inputs it accepts', 'Đầu vào được nhận'], ['Accept more', 'Nhận nhiều hơn'], ['Accept less, or throw', 'Nhận ít hơn, hoặc ném lỗi']],
        [['Result it returns', 'Kết quả trả về'], ['Promise more', 'Hứa nhiều hơn'], ['Return less, or nothing', 'Trả ít hơn, hoặc không trả gì']],
        [['Rules always kept', 'Quy tắc luôn giữ'], ['Add its own rules', 'Thêm quy tắc riêng'], ['Drop a rule of the base', 'Bỏ một quy tắc của lớp cha']],
        [['Errors raised', 'Lỗi được ném ra'], ['The same kinds, or fewer', 'Cùng loại, hoặc ít hơn'], ['New kinds callers never expect', 'Loại mới mà nơi gọi không ngờ tới']],
      ],
    ),
  ],

  related: ['open-closed', 'interface-segregation', 'composition-over-inheritance', 'program-to-interface'],
  cross: [
    { track: 'design-patterns', slug: 'decorator' },
    { track: 'design-patterns', slug: 'proxy' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
