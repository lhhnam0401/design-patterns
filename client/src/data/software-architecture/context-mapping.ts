import { prose, table } from '../articleHelpers'
import type { ArchitectureArticle } from '../../types/architecture'

const article: ArchitectureArticle = {
  kind: 'architecture',

  overview: prose(
    [
      'Once a system is divided into bounded contexts, the contexts still have to work together. A context map is a picture of those relationships: which contexts exist, which depends on which, and, just as important, how the teams behind them cooperate. Domain-driven design names a handful of recurring relationships so teams can choose one deliberately instead of drifting into it.',
      'The best known of them is the anti-corruption layer: a translating boundary that a context builds in front of a foreign model it does not control, such as a legacy system or an outside provider. Behind that layer, the context keeps speaking its own language; the foreign model\'s odd names, codes and assumptions never leak in.',
    ],
    [
      'Khi hệ thống đã được chia thành các ngữ cảnh giới hạn, các ngữ cảnh vẫn phải làm việc với nhau. Bản đồ ngữ cảnh (context map) là bức tranh về các mối quan hệ đó: có những ngữ cảnh nào, ngữ cảnh nào phụ thuộc ngữ cảnh nào, và quan trọng không kém, các nhóm đứng sau chúng hợp tác với nhau ra sao. DDD đặt tên cho một số mối quan hệ hay lặp lại, để các nhóm chọn một cách có chủ đích thay vì trôi dạt vào nó.',
      'Nổi tiếng nhất trong số đó là anti-corruption layer (lớp chống hư hại): một ranh giới phiên dịch mà một ngữ cảnh dựng lên trước một mô hình ngoại lai nó không kiểm soát, như một hệ thống cũ hay một nhà cung cấp bên ngoài. Phía sau lớp đó, ngữ cảnh vẫn nói ngôn ngữ của riêng mình; những cái tên kỳ quặc, những mã số và giả định của mô hình ngoại lai không bao giờ lọt vào.',
    ],
  ),

  metaphor_explained: prose(
    [
      'At a border market in Lạng Sơn, traders from two countries meet. Each speaks its own language, counts in its own units and has its own customs for haggling. A good interpreter stands between them. She does not just swap words; she converts weights, explains what a price really includes and makes sure neither side has to learn the other\'s ways to close a deal.',
      'The interpreter is the anti-corruption layer. Each trader is a bounded context that keeps its own language. Some traders decide it is simpler to just use the other side\'s units and words: they are conformists. Two long-time partners might agree on a shared price list they both maintain: a shared kernel. And a big wholesaler who sets the terms for small buyers is an upstream supplier with downstream customers.',
    ],
    [
      'Ở một chợ biên giới tại Lạng Sơn, thương nhân hai nước gặp nhau. Mỗi bên nói tiếng của mình, đếm bằng đơn vị của mình và có lệ mặc cả riêng. Một người thông ngôn giỏi đứng giữa họ. Chị không chỉ đổi từ ngữ; chị quy đổi cân lạng, giải thích giá thực ra đã gồm những gì, và bảo đảm không bên nào phải học lề lối của bên kia mới chốt được việc mua bán.',
      'Người thông ngôn là anti-corruption layer. Mỗi thương nhân là một ngữ cảnh giới hạn giữ ngôn ngữ của riêng mình. Có thương nhân thấy đơn giản hơn nếu cứ dùng luôn đơn vị và từ ngữ của bên kia: họ là kẻ tuân theo (conformist). Hai bạn hàng lâu năm có thể thỏa thuận một bảng giá chung mà cả hai cùng duy trì: một nhân dùng chung (shared kernel). Còn một nhà buôn sỉ lớn đặt điều kiện cho các người mua nhỏ là nhà cung cấp phía thượng nguồn với các khách hàng phía hạ nguồn.',
    ],
  ),

  how_it_works: prose(
    [
      'Relationships are described as upstream and downstream: the upstream context\'s changes affect the downstream one, not the reverse. Common patterns are:',
      [
        'Partnership: two teams succeed or fail together and plan changes jointly.',
        'Shared kernel: a small model both contexts share and change only by agreement.',
        'Customer and supplier: the downstream team states its needs and the upstream team plans for them.',
        'Conformist: the downstream team adopts the upstream model as it is, because translation is not worth it.',
        'Open host service and published language: the upstream context offers a stable, documented interface for anyone.',
        'Anti-corruption layer: the downstream context translates the upstream model into its own.',
      ],
      'An anti-corruption layer is usually built from adapters and translators: a gateway that calls the foreign system, and a translator that maps its records into the context\'s own entities and value objects, rejecting what makes no sense.',
    ],
    [
      'Các mối quan hệ được mô tả theo thượng nguồn và hạ nguồn: thay đổi ở ngữ cảnh thượng nguồn ảnh hưởng tới ngữ cảnh hạ nguồn, không có chiều ngược lại. Các mẫu thường gặp là:',
      [
        'Đối tác (partnership): hai nhóm cùng thành cùng bại và lên kế hoạch thay đổi cùng nhau.',
        'Nhân dùng chung (shared kernel): một mô hình nhỏ cả hai ngữ cảnh cùng dùng và chỉ thay đổi khi đã thỏa thuận.',
        'Khách hàng và nhà cung cấp: nhóm hạ nguồn nêu nhu cầu, nhóm thượng nguồn lên kế hoạch đáp ứng.',
        'Tuân theo (conformist): nhóm hạ nguồn chấp nhận nguyên mô hình thượng nguồn, vì phiên dịch không đáng công.',
        'Dịch vụ mở và ngôn ngữ công bố (open host service, published language): ngữ cảnh thượng nguồn đưa ra một interface ổn định, có tài liệu, cho bất kỳ ai dùng.',
        'Anti-corruption layer: ngữ cảnh hạ nguồn phiên dịch mô hình thượng nguồn sang mô hình của mình.',
      ],
      'Một anti-corruption layer thường được dựng từ adapter và bộ phiên dịch: một gateway gọi hệ thống ngoại lai, và một bộ phiên dịch ánh xạ bản ghi của hệ thống ấy sang entity và value object của ngữ cảnh, đồng thời loại bỏ những gì vô nghĩa.',
    ],
  ),

  structure: {
    kind: 'boxes',
    diagram: {
      nodes: [
        { id: 'orders', label: 'Ordering context', kind: 'domain', x: 0, y: 1, detail: ['our language'] },
        { id: 'acl', label: 'Anti-corruption layer', kind: 'adapter', x: 1, y: 0, detail: ['translator'] },
        { id: 'erp', label: 'Legacy ERP', kind: 'external', x: 2, y: 0, detail: ['upstream, codes'] },
        { id: 'pay', label: 'Payment provider', kind: 'external', x: 2, y: 1, detail: ['conformist'] },
        { id: 'ship', label: 'Shipping context', kind: 'service', x: 1, y: 2, detail: ['customer–supplier'] },
      ],
      edges: [
        { from: 'orders', to: 'acl', kind: 'request', label: 'customer?' },
        { from: 'acl', to: 'erp', kind: 'request', label: 'KH_MST' },
        { from: 'orders', to: 'pay', kind: 'request', label: 'their API as is' },
        { from: 'orders', to: 'ship', kind: 'async', label: 'OrderReady' },
      ],
    },
  },

  structure_notes: prose(
    [
      'Ordering is downstream of three neighbours and treats each differently. Facing the legacy ERP, it builds an anti-corruption layer, so codes like KH_MST stop at the translator. Facing the payment provider, it conforms and uses the provider\'s API as it is, because translating a stable, well-designed API would add nothing. With shipping, an in-house team, it has a customer and supplier agreement on the OrderReady event.',
    ],
    [
      'Ordering nằm ở hạ nguồn của ba hàng xóm và đối xử với mỗi bên một khác. Trước hệ thống ERP cũ, nó dựng một anti-corruption layer, nên những mã như KH_MST dừng lại ở bộ phiên dịch. Trước nhà cung cấp thanh toán, nó tuân theo và dùng nguyên API của nhà cung cấp, vì phiên dịch một API ổn định, thiết kế tốt chẳng thêm được gì. Với shipping, một nhóm nội bộ, nó có thỏa thuận khách hàng và nhà cung cấp quanh sự kiện OrderReady.',
    ],
  ),

  when_to_use: prose(
    [
      'Draw a context map whenever more than one team or system is involved; it is cheap and reveals political as well as technical dependencies. Build an anti-corruption layer when:',
      [
        'you integrate with a legacy or third-party model that is confusing or unstable;',
        'you are replacing an old system piece by piece and want the new model to stay clean;',
        'the foreign model\'s concepts would otherwise spread through your code.',
      ],
    ],
    [
      'Hãy vẽ bản đồ ngữ cảnh bất cứ khi nào có hơn một nhóm hay một hệ thống tham gia; việc này rẻ và để lộ cả những phụ thuộc về tổ chức lẫn kỹ thuật. Hãy dựng anti-corruption layer khi:',
      [
        'bạn tích hợp với một mô hình cũ hoặc của bên thứ ba vốn khó hiểu hay thiếu ổn định;',
        'bạn đang thay thế một hệ thống cũ từng phần một và muốn mô hình mới giữ được sự sạch sẽ;',
        'các khái niệm của mô hình ngoại lai nếu không chặn sẽ lan khắp mã nguồn của bạn.',
      ],
    ],
  ),

  pitfalls: prose(
    [
      [
        'An accidental conformist: no one chose to adopt the upstream model, it just spread one field at a time.',
        'A leaky layer: the translator returns the foreign object "just this once", and its types appear in the domain.',
        'A big shared kernel: once it grows, every change needs every team, and it becomes a canonical model by another name.',
        'A map that hides the politics: if the upstream team will never prioritise your requests, calling it customer and supplier will not make it so.',
      ],
    ],
    [
      [
        'Tuân theo vô tình: chẳng ai chọn chấp nhận mô hình thượng nguồn, nó cứ thế lan vào từng trường một.',
        'Lớp bị rò: bộ phiên dịch trả về đối tượng ngoại lai "chỉ lần này thôi", và các kiểu của nó xuất hiện trong mô hình nghiệp vụ.',
        'Nhân dùng chung quá lớn: một khi nó phình ra, mỗi thay đổi đều cần mọi nhóm, và nó trở thành một mô hình chuẩn toàn công ty dưới cái tên khác.',
        'Bản đồ giấu chuyện tổ chức: nếu nhóm thượng nguồn sẽ không bao giờ ưu tiên yêu cầu của bạn, gọi nó là khách hàng và nhà cung cấp cũng chẳng biến nó thành như thế.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Choosing a downstream stance', 'Chọn thế đứng ở phía hạ nguồn'],
      [['Stance', 'Thế đứng'], ['Effort', 'Công sức'], ['Protection of your model', 'Mức bảo vệ mô hình của bạn']],
      [
        [['Conformist', 'Tuân theo'], ['Lowest', 'Thấp nhất'], ['None', 'Không có']],
        [['Customer and supplier', 'Khách hàng và nhà cung cấp'], ['Negotiation', 'Thương lượng'], ['Partial', 'Một phần']],
        [['Anti-corruption layer', 'Anti-corruption layer'], ['Translator to maintain', 'Phải duy trì bộ phiên dịch'], ['Full', 'Toàn phần']],
      ],
    ),
  ],

  related: ['bounded-context', 'ubiquitous-language', 'hexagonal', 'modular-monolith'],
  cross: [
    { track: 'design-patterns', slug: 'adapter' },
    { track: 'design-patterns', slug: 'facade' },
    { track: 'system-design', slug: 'strangler-fig' },
  ],
}

export default article
