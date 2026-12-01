import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/idempotency.py?raw'
import typescript from './code/idempotency.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'An operation is idempotent if doing it twice has the same effect as doing it once. Setting a field to a value is idempotent; adding 100,000 dong to a balance is not.',
      'This matters because distributed systems retry. A client sends a payment request, the network drops the response, and the client cannot tell whether the payment happened. The only safe move is to send it again, and that is only safe if the server will not charge twice. Idempotency is what turns “retry on any doubt” from a danger into a habit.',
    ],
    [
      'Một thao tác là idempotent nếu thực hiện hai lần cũng có tác dụng như thực hiện một lần. Gán một trường bằng một giá trị là idempotent; cộng 100.000 đồng vào số dư thì không.',
      'Điều này quan trọng vì hệ thống phân tán luôn thử lại. Client gửi yêu cầu thanh toán, mạng làm rơi mất phản hồi, và client không biết tiền đã bị trừ hay chưa. Nước đi an toàn duy nhất là gửi lại, và việc đó chỉ an toàn khi máy chủ không thu tiền hai lần. Idempotency là thứ biến “có gì nghi ngờ thì thử lại” từ một mối nguy thành một thói quen.',
    ],
  ),

  how_it_works: prose(
    [
      'Messaging systems describe what they promise as a delivery guarantee. At-most-once delivery never duplicates but may lose messages. At-least-once never loses them but may deliver some twice. True exactly-once delivery over an unreliable network is not achievable; what systems offer as “exactly once” is effectively-once processing: at-least-once delivery combined with consumers that ignore duplicates.',
      'For APIs the standard tool is an idempotency key:',
      [
        'The client generates a unique key, such as a UUID, for each logical operation and sends it in a header with the request and with every retry of it.',
        'The server looks the key up. If it is new, the server performs the operation and stores the key with the result in the same transaction.',
        'If the key has been seen, the server returns the stored result without doing anything again.',
        'If the same key arrives with a different request body, the server refuses it as a client error.',
        'Keys expire after a window longer than any client retries for, such as 24 hours.',
      ],
      'Consumers of messages use the same idea: record the IDs of processed messages in the same transaction as their effects, and skip any ID already recorded. Upserts, conditional writes on a version number and setting absolute values instead of adding increments make many operations idempotent by design.',
    ],
    [
      'Các hệ thống truyền thông điệp mô tả điều mình hứa bằng mức bảo đảm giao nhận. Giao nhận nhiều nhất một lần (at-most-once) không bao giờ trùng nhưng có thể mất thông điệp. Ít nhất một lần (at-least-once) không bao giờ mất nhưng có thể giao một số thông điệp hai lần. Giao nhận đúng một lần thật sự qua một mạng không tin cậy là điều không thể; thứ các hệ thống gọi là “exactly once” thực chất là xử lý đúng một lần về hiệu quả (effectively once): giao nhận ít nhất một lần kết hợp với consumer bỏ qua bản trùng.',
      'Với API, công cụ chuẩn là khóa idempotency:',
      [
        'Client sinh một khóa duy nhất, như một UUID, cho mỗi thao tác nghiệp vụ và gửi nó trong một tiêu đề cùng yêu cầu và cùng mọi lần thử lại yêu cầu đó.',
        'Máy chủ tra khóa. Nếu khóa mới, máy chủ thực hiện thao tác và lưu khóa cùng kết quả trong cùng một giao dịch.',
        'Nếu khóa đã từng gặp, máy chủ trả lại kết quả đã lưu mà không làm gì thêm.',
        'Nếu cùng khóa đến với nội dung yêu cầu khác, máy chủ từ chối như một lỗi phía client.',
        'Khóa hết hạn sau một khoảng dài hơn mọi khoảng thời gian client còn thử lại, chẳng hạn 24 giờ.',
      ],
      'Consumer của thông điệp dùng cùng ý tưởng: ghi mã các thông điệp đã xử lý trong cùng giao dịch với tác động của chúng, và bỏ qua mã nào đã được ghi. Upsert, ghi có điều kiện theo số phiên bản và gán giá trị tuyệt đối thay vì cộng dồn khiến nhiều thao tác trở nên idempotent ngay từ thiết kế.',
    ],
  ),

  metaphor_explained: prose(
    [
      'When a villager paid tax, the clerk wrote a receipt and stamped it with the official seal, the triện. If the villager later came back unsure whether they had paid, they showed the stamped receipt and the clerk did not collect again. The receipt number is the idempotency key, the clerk’s register of issued receipts is the server’s key store, and the stamp is the stored result that proves the work was done.',
      'A villager who turned up with the same receipt number but a different amount would be sent away: the same key with a different request. The code sample replays this scene at a payment API.',
    ],
    [
      'Khi người dân nộp thuế, viên thư lại viết biên lai và đóng triện, con dấu chính thức. Nếu sau đó người ấy quay lại mà không nhớ mình đã nộp chưa, họ đưa tờ biên lai đã đóng triện ra và viên thư lại không thu thêm lần nữa. Số biên lai là khóa idempotency, sổ ghi các biên lai đã phát là kho khóa của máy chủ, còn con triện là kết quả đã lưu, chứng minh việc đã làm xong.',
      'Người nào mang đúng số biên lai đó nhưng với số tiền khác sẽ bị mời về: cùng khóa nhưng khác yêu cầu. Đoạn mã mẫu diễn lại cảnh này tại một API thanh toán.',
    ],
  ),

  architecture: prose(
    [
      'The app creates an idempotency key when the user taps Pay and reuses it for every retry. The payment API checks the key store first. For a new key it charges the card and saves the payment row, the key and the response in one transaction; for a known key it returns the saved response, so the card network sees the charge only once.',
    ],
    [
      'Ứng dụng tạo một khóa idempotency khi người dùng bấm Thanh toán và dùng lại khóa đó cho mọi lần thử lại. API thanh toán kiểm tra kho khóa trước. Với khóa mới, nó trừ tiền thẻ và lưu dòng thanh toán, khóa cùng phản hồi trong một giao dịch; với khóa đã biết, nó trả lại phản hồi đã lưu, nên mạng thẻ chỉ thấy một lần trừ tiền.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'app', label: 'Mobile app', kind: 'client', x: 0, y: 1, detail: ['retries with same key'] },
      { id: 'api', label: 'Payment API', kind: 'service', x: 1.5, y: 1 },
      { id: 'keys', label: 'Idempotency keys', kind: 'database', x: 1.5, y: 2.3, detail: ['key → response, 24 h'] },
      { id: 'ledger', label: 'Payments DB', kind: 'database', x: 3, y: 2.3 },
      { id: 'card', label: 'Card network', kind: 'external', x: 3, y: 1 },
    ],
    edges: [
      { from: 'app', to: 'api', kind: 'request', label: 'POST + key' },
      { from: 'api', to: 'keys', kind: 'data', label: 'seen this key?' },
      { from: 'api', to: 'ledger', kind: 'data', label: 'same transaction' },
      { from: 'api', to: 'card', kind: 'request', label: 'charge once' },
    ],
  },

  when_to_use: prose(
    [
      'Make every operation that may be retried idempotent, which in practice means:',
      [
        'any API that moves money, places orders or sends messages to people;',
        'every consumer of an at-least-once queue or stream;',
        'webhooks you receive, since senders retry them on any doubt;',
        'scheduled jobs that may run twice after a crash or a deploy.',
      ],
    ],
    [
      'Hãy làm mọi thao tác có thể bị thử lại thành idempotent, mà trong thực tế nghĩa là:',
      [
        'mọi API chuyển tiền, đặt hàng hay gửi tin nhắn tới người dùng;',
        'mọi consumer của hàng đợi hay luồng giao nhận ít nhất một lần;',
        'các webhook bạn nhận, vì bên gửi thử lại mỗi khi có nghi ngờ;',
        'các tác vụ định kỳ có thể chạy hai lần sau một lần sập hay một lần triển khai.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Ways to make an operation safe to repeat', 'Các cách làm một thao tác lặp lại được an toàn'],
      [['Technique', 'Kỹ thuật'], ['Works for', 'Dùng cho'], ['Cost', 'Cái giá']],
      [
        [['Idempotency key', 'Khóa idempotency'], ['Any API call, including charges', 'Mọi lời gọi API, kể cả trừ tiền'], ['A key store and a retention window', 'Một kho khóa và thời hạn lưu']],
        [['Processed-message table', 'Bảng thông điệp đã xử lý'], ['Queue and stream consumers', 'Consumer của hàng đợi và luồng'], ['One extra row per message', 'Thêm một dòng cho mỗi thông điệp']],
        [['Conditional write on a version', 'Ghi có điều kiện theo phiên bản'], ['Updates to one record', 'Cập nhật một bản ghi'], ['Retries must re-read on conflict', 'Phải đọc lại khi xung đột']],
        [['Set absolute values', 'Gán giá trị tuyệt đối'], ['State such as status or address', 'Trạng thái như tình trạng, địa chỉ'], ['Not possible for counters and money', 'Không dùng được cho bộ đếm và tiền']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Generating the key on the server, so every retry arrives with a new key and is treated as a new operation.',
      'Saving the key and performing the effect in separate steps, so a crash in between either loses the key or repeats the effect.',
      'Expiring keys before clients stop retrying, which reopens the door to duplicates.',
      'Reusing one key for different operations, such as all payments from the same cart.',
      'Retrying immediately and endlessly, which turns a brief outage into a flood; retry with backoff.',
    ]],
    [[
      'Sinh khóa ở phía máy chủ, khiến mỗi lần thử lại tới với một khóa mới và bị coi là thao tác mới.',
      'Lưu khóa và thực hiện tác động thành hai bước riêng, để một lần sập ở giữa hoặc làm mất khóa, hoặc lặp lại tác động.',
      'Cho khóa hết hạn trước khi client ngừng thử lại, mở lại cánh cửa cho bản trùng.',
      'Dùng lại một khóa cho nhiều thao tác khác nhau, như mọi khoản thanh toán từ cùng một giỏ hàng.',
      'Thử lại ngay lập tức và không ngừng, biến một sự cố ngắn thành cơn lũ; hãy thử lại có giãn cách (backoff).',
    ]],
  ),

  related: ['message-queues', 'payment-system', 'distributed-transactions', 'api-styles', 'resilience'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
