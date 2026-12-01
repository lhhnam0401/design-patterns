import { figure, prose, table, text } from '../articleHelpers'
import type { CaseStudyArticle } from '../../types/systemDesign'
import python from './code/payment-system.py?raw'
import typescript from './code/payment-system.ts?raw'

const article: CaseStudyArticle = {
  kind: 'case-study',

  overview: prose(
    [
      'A digital wallet lets people top up from a bank account, send money to each other, pay merchants and see their history. Unlike a feed or a chat, being slightly wrong is not acceptable: money must never be created, lost or moved twice, and every movement must be explainable months later.',
      'The design therefore puts correctness first. All balances come from an append-only, double-entry ledger; every request that moves money is idempotent; calls to banks and card networks are treated as unreliable; and the ledger is reconciled against the outside world every day.',
    ],
    [
      'Ví điện tử cho mọi người nạp tiền từ tài khoản ngân hàng, chuyển tiền cho nhau, thanh toán cho cửa hàng và xem lịch sử giao dịch. Khác với bảng tin hay chat, sai một chút cũng không được chấp nhận: tiền không bao giờ được tự sinh ra, mất đi hay chuyển hai lần, và mọi lần dịch chuyển phải giải thích được nhiều tháng sau đó.',
      'Vì vậy thiết kế đặt tính đúng đắn lên trước hết. Mọi số dư đều đến từ một sổ cái bút toán kép chỉ ghi nối; mọi yêu cầu chuyển tiền đều idempotent; lời gọi tới ngân hàng và mạng thẻ được coi là không đáng tin; và sổ cái được đối soát với thế giới bên ngoài mỗi ngày.',
    ],
  ),

  requirements: {
    functional: prose(
      [[
        'Top up a wallet from a linked bank account or card.',
        'Transfer between wallets, including lucky-money gifts at Tết.',
        'Pay merchants by QR code.',
        'Show balance and transaction history.',
        'Refund a payment, fully or partly.',
      ]],
      [[
        'Nạp tiền vào ví từ tài khoản ngân hàng hoặc thẻ đã liên kết.',
        'Chuyển tiền giữa các ví, kể cả lì xì ngày Tết.',
        'Thanh toán cho cửa hàng bằng mã QR.',
        'Hiển thị số dư và lịch sử giao dịch.',
        'Hoàn tiền một khoản thanh toán, toàn bộ hoặc một phần.',
      ]],
    ),
    non_functional: prose(
      [[
        'Each payment request takes effect exactly once, however often it is retried.',
        'Balances are strongly consistent: a wallet can never be spent below zero.',
        'Every change is auditable and nothing is ever deleted.',
        '99.99% availability, and the ledger reconciles with banks every day.',
      ]],
      [[
        'Mỗi yêu cầu thanh toán chỉ có hiệu lực đúng một lần, dù được thử lại bao nhiêu lần.',
        'Số dư nhất quán mạnh: một ví không bao giờ bị tiêu xuống dưới 0.',
        'Mọi thay đổi đều kiểm toán được và không gì bị xóa.',
        'Tính sẵn sàng 99,99%, và sổ cái được đối soát với ngân hàng mỗi ngày.',
      ]],
    ),
  },

  estimation: {
    figures: [
      figure(['Transactions', 'Số giao dịch'], ['200 / s', '200 / giây'], ['10 million users × 2 a day ÷ 10⁵ s.', '10 triệu người dùng × 2 giao dịch mỗi ngày ÷ 10⁵ giây.']),
      figure(['Peak on New Year’s Eve', 'Cao điểm đêm giao thừa'], ['~4,000 / s', '~4.000 / giây'], ['Lucky-money transfers at midnight, about 20 × the average.', 'Lì xì lúc nửa đêm, khoảng 20 lần mức trung bình.']),
      figure(['Ledger entries', 'Số bút toán'], ['40 million / day', '40 triệu / ngày'], ['Two entries for every transfer.', 'Mỗi giao dịch hai bút toán.']),
      figure(['Ledger growth', 'Mức tăng của sổ cái'], ['~3 TB / year', '~3 TB / năm'], ['14.6 billion entries × 200 bytes.', '14,6 tỷ bút toán × 200 byte.']),
    ],
    notes: prose(
      [
        'The volume is modest by internet standards; what makes payments hard is that every operation must be exactly right. The New Year’s Eve spike matters because people send gifts at the same minute, many to and from the same popular accounts, which concentrates writes on a few balances.',
      ],
      [
        'Khối lượng này khiêm tốn so với chuẩn internet; điều làm thanh toán khó là mọi thao tác phải đúng tuyệt đối. Đợt cao điểm đêm giao thừa quan trọng vì mọi người lì xì cùng một phút, nhiều giao dịch đi và đến cùng những tài khoản đông người, dồn lượt ghi vào một vài số dư.',
      ],
    ),
  },

  api: [
    { signature: 'POST /v1/transfers { from, to, amount, currency, idempotency_key } → { transfer_id, status }', purpose: text(['Moves money between wallets; the same key never moves it twice.', 'Chuyển tiền giữa các ví; cùng một khóa không bao giờ chuyển hai lần.']) },
    { signature: 'POST /v1/topups { amount, funding_source_id, idempotency_key } → { topup_id, status: pending }', purpose: text(['Starts a top-up; it completes when the bank confirms.', 'Bắt đầu nạp tiền; hoàn tất khi ngân hàng xác nhận.']) },
    { signature: 'GET /v1/wallets/{id}/transactions?cursor={c}', purpose: text(['History, newest first, from the ledger.', 'Lịch sử giao dịch từ sổ cái, mới nhất lên trước.']) },
    { signature: 'POST /v1/provider/webhook (signed)', purpose: text(['Receives the bank’s or card network’s final result.', 'Nhận kết quả cuối cùng từ ngân hàng hoặc mạng thẻ.']) },
  ],

  data_model: [
    {
      name: 'LedgerEntry',
      fields: ['entry_id BIGINT', 'transfer_id BIGINT', 'account_id BIGINT', 'amount BIGINT (signed, in đồng)', 'created_at TIMESTAMP'],
      note: text(['Append-only. Mistakes are fixed with new reversing entries, never edits.', 'Chỉ ghi nối. Sai sót được sửa bằng bút toán đảo ngược mới, không bao giờ sửa dòng cũ.']),
    },
    {
      name: 'Account',
      fields: ['account_id', 'owner_id NULL', 'type (wallet, bank clearing, fees, merchant)', 'balance BIGINT', 'version INT'],
      note: text(['The stored balance is a cache of the sum of its entries, updated in the same transaction.', 'Số dư được lưu là bản tính sẵn của tổng các bút toán, cập nhật trong cùng giao dịch.']),
    },
    {
      name: 'Transfer',
      fields: ['transfer_id', 'idempotency_key UNIQUE', 'from_account, to_account', 'amount', 'status (pending, completed, failed, reversed)', 'provider_reference NULL'],
    },
  ],

  architecture: prose(
    [
      'Requests pass through the API gateway for authentication and rate limits. The payment service checks the idempotency key, runs fraud checks and asks the ledger service to post the transfer. The ledger writes the debit, the credit and the updated balances in one database transaction, refusing it if the source balance would go negative.',
      'Top-ups involve the outside world. The payment service records a pending transfer, calls the payment provider and waits for its signed webhook before posting the ledger entries. A reconciliation job compares the ledger with the provider’s and banks’ settlement files every day and flags any difference for a person to investigate.',
    ],
    [
      'Yêu cầu đi qua API gateway để xác thực và giới hạn tốc độ. Dịch vụ thanh toán kiểm tra khóa idempotency, chạy kiểm tra gian lận rồi nhờ dịch vụ sổ cái ghi giao dịch. Sổ cái ghi bút toán nợ, bút toán có và các số dư mới trong một giao dịch cơ sở dữ liệu, từ chối nếu số dư nguồn sẽ bị âm.',
      'Nạp tiền liên quan tới thế giới bên ngoài. Dịch vụ thanh toán ghi một giao dịch đang chờ, gọi nhà cung cấp thanh toán và chờ webhook có chữ ký của họ rồi mới ghi bút toán vào sổ cái. Một tác vụ đối soát so sổ cái với tệp quyết toán của nhà cung cấp và ngân hàng mỗi ngày, gắn cờ mọi chênh lệch để có người điều tra.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'app', label: 'Wallet app', kind: 'client', x: 0, y: 1 },
      { id: 'gateway', label: 'API gateway', kind: 'gateway', x: 1.3, y: 1, detail: ['auth, rate limits'] },
      { id: 'payments', label: 'Payment service', kind: 'service', x: 2.6, y: 1, detail: ['idempotency, fraud'] },
      { id: 'ledger', label: 'Ledger service', kind: 'service', x: 3.9, y: 1 },
      { id: 'ledgerDb', label: 'Ledger DB', kind: 'database', x: 5.2, y: 1, detail: ['append-only entries'] },
      { id: 'provider', label: 'Banks / card network', kind: 'external', x: 2.6, y: 2.3 },
      { id: 'recon', label: 'Reconciliation', kind: 'service', x: 5.2, y: 2.3, detail: ['daily'] },
    ],
    edges: [
      { from: 'app', to: 'gateway', kind: 'request', label: 'POST + key' },
      { from: 'gateway', to: 'payments', kind: 'request' },
      { from: 'payments', to: 'ledger', kind: 'request', label: 'post transfer' },
      { from: 'ledger', to: 'ledgerDb', kind: 'data', label: 'one transaction' },
      { from: 'payments', to: 'provider', kind: 'request' },
      { from: 'provider', to: 'payments', kind: 'response', label: 'signed webhook' },
      { from: 'recon', to: 'ledgerDb', kind: 'data' },
      { from: 'recon', to: 'provider', kind: 'request', label: 'settlement files' },
    ],
  },

  deep_dives: [
    {
      title: text(['A double-entry ledger', 'Sổ cái bút toán kép']),
      body: prose(
        [
          'Every movement of money is recorded as at least two entries that sum to zero: a debit from one account and a matching credit to another. A top-up debits the bank clearing account and credits the user’s wallet; a lucky-money gift debits the grandmother’s wallet and credits the grandchild’s. Because every transfer sums to zero, the sum of all entries is always zero, an invariant that can be checked at any time and that catches whole classes of bugs.',
          'Entries are never updated or deleted. A mistaken transfer is undone by a new transfer in the opposite direction, so the history always shows what happened and when. Balances are the sum of an account’s entries; storing them on the account row is an optimisation, updated in the same transaction as the entries, never a separate source of truth. Amounts are whole numbers of đồng, never floating-point.',
        ],
        [
          'Mỗi lần dịch chuyển tiền được ghi thành ít nhất hai bút toán có tổng bằng 0: một bút toán nợ ở tài khoản này và một bút toán có tương ứng ở tài khoản kia. Nạp tiền ghi nợ tài khoản thanh toán bù trừ với ngân hàng và ghi có vào ví người dùng; một phong bao lì xì ghi nợ ví của bà và ghi có vào ví của cháu. Vì mỗi giao dịch có tổng bằng 0, tổng mọi bút toán luôn bằng 0, một bất biến kiểm tra được bất cứ lúc nào và bắt được cả những loại lỗi lớn.',
          'Bút toán không bao giờ bị sửa hay xóa. Một giao dịch nhầm được hoàn tác bằng một giao dịch mới theo chiều ngược lại, nên lịch sử luôn cho thấy chuyện gì đã xảy ra và lúc nào. Số dư là tổng các bút toán của tài khoản; lưu số dư trên dòng tài khoản chỉ là tối ưu, được cập nhật trong cùng giao dịch với bút toán, không bao giờ là một nguồn sự thật riêng. Số tiền luôn là số nguyên tính bằng đồng, không bao giờ là số thực dấu phẩy động.',
        ],
      ),
    },
    {
      title: text(['Exactly once in a world of timeouts', 'Đúng một lần giữa một thế giới đầy timeout']),
      body: prose(
        [
          'The app sends a transfer, the network drops the response, and the app retries. With an idempotency key generated by the app and stored with the transfer in the same transaction, the retry finds the existing transfer and returns its result instead of moving money again, as the code sample shows with the repeated gift.',
          'Calls to banks are harder because the bank is outside your transaction. The safe pattern is to record a pending transfer first, call the provider with your transfer ID as its idempotency key, and treat a timeout as “unknown”, not “failed”: ask the provider for the status, or wait for the webhook, before deciding. Webhooks are verified by signature and are themselves processed idempotently, since providers send them more than once.',
        ],
        [
          'Ứng dụng gửi một lệnh chuyển tiền, mạng làm rơi phản hồi, và ứng dụng thử lại. Với một khóa idempotency do ứng dụng sinh ra và được lưu cùng giao dịch trong cùng một transaction, lần thử lại sẽ tìm thấy giao dịch đã có và trả về kết quả của nó thay vì chuyển tiền thêm lần nữa, như đoạn mã mẫu cho thấy với phong bao lì xì bị gửi lặp.',
          'Lời gọi tới ngân hàng khó hơn vì ngân hàng nằm ngoài transaction của bạn. Mẫu an toàn là ghi giao dịch đang chờ trước, gọi nhà cung cấp với mã giao dịch của bạn làm khóa idempotency, và coi việc hết thời gian chờ là “chưa rõ” chứ không phải “thất bại”: hãy hỏi nhà cung cấp trạng thái, hoặc chờ webhook, rồi mới quyết định. Webhook được xác minh bằng chữ ký và chính nó cũng được xử lý idempotent, vì nhà cung cấp gửi chúng nhiều hơn một lần.',
        ],
      ),
    },
    {
      title: text(['Reconciliation and audit', 'Đối soát và kiểm toán']),
      body: prose(
        [
          'However careful the code, the outside world disagrees sometimes: a bank reverses a transfer days later, a webhook never arrives, a fee is charged that nobody expected. Every day a reconciliation job matches each entry in the ledger with the corresponding line in the provider’s and banks’ settlement reports. Matches are marked; mismatches go to a queue for finance staff, who resolve them with new, explained entries.',
          'An immutable ledger plus reconciliation means that any balance, at any past moment, can be rebuilt and explained, which is what auditors and regulators expect.',
        ],
        [
          'Dù mã có cẩn thận tới đâu, thế giới bên ngoài thỉnh thoảng vẫn không khớp: ngân hàng đảo một giao dịch sau vài ngày, một webhook không bao giờ tới, một khoản phí bị thu mà không ai lường trước. Mỗi ngày, một tác vụ đối soát ghép từng bút toán trong sổ cái với dòng tương ứng trong báo cáo quyết toán của nhà cung cấp và ngân hàng. Dòng khớp được đánh dấu; dòng lệch được đưa vào hàng đợi cho nhân viên tài chính, những người xử lý bằng các bút toán mới có giải thích rõ ràng.',
          'Một sổ cái bất biến cộng với đối soát nghĩa là bất kỳ số dư nào, ở bất kỳ thời điểm nào trong quá khứ, đều dựng lại và giải thích được, đúng điều mà kiểm toán viên và cơ quan quản lý mong đợi.',
        ],
      ),
    },
    {
      title: text(['Hot accounts on New Year’s Eve', 'Tài khoản nóng đêm giao thừa']),
      body: prose(
        [
          'Strong consistency means each transfer locks the balances it touches. When thousands of people send money to the same charity or popular streamer at midnight, that one account becomes a queue of transactions waiting for its lock. Two common remedies are to split a very busy receiving account into several sub-accounts whose sum is the real balance, and to credit incoming money through a short buffer that is posted in batches, since receiving money never risks a negative balance.',
        ],
        [
          'Nhất quán mạnh nghĩa là mỗi giao dịch khóa những số dư nó chạm tới. Khi hàng nghìn người cùng chuyển tiền cho một quỹ từ thiện hay một người nổi tiếng lúc nửa đêm, tài khoản đó trở thành một hàng dài giao dịch chờ khóa. Hai cách khắc phục thường gặp là tách tài khoản nhận quá bận thành nhiều tài khoản con có tổng là số dư thật, và ghi có tiền đến qua một vùng đệm ngắn được hạch toán theo lô, vì nhận tiền thì không bao giờ có nguy cơ làm số dư bị âm.',
        ],
      ),
    },
  ],

  metaphor_explained: prose(
    [
      'At Tết, money moves from elders to children in red envelopes, and every envelope given is an envelope received: what leaves one pocket arrives in another. That is double entry, and it is why the total of all entries is always zero.',
      'A rotating savings group, the hụi or họ, makes the rest of the design familiar. The organiser writes every contribution and every payout in a book that must always balance. A mistake is never scratched out; a correcting line is added below it. And members check the book against their own records at each meeting, which is reconciliation. The code sample keeps a grandmother’s lucky-money book in exactly this way.',
    ],
    [
      'Ngày Tết, tiền đi từ người lớn sang trẻ con trong những phong bao đỏ, và phong bao nào được trao đi cũng là phong bao được nhận về: thứ rời khỏi túi người này thì tới túi người kia. Đó là bút toán kép, và là lý do tổng mọi bút toán luôn bằng 0.',
      'Một dây hụi, hay họ, làm phần còn lại của thiết kế trở nên quen thuộc. Chủ hụi ghi mọi khoản góp và mọi khoản hốt vào một cuốn sổ lúc nào cũng phải cân. Ghi sai thì không bao giờ gạch xóa; người ta thêm một dòng sửa ở bên dưới. Và các thành viên đối chiếu sổ với ghi chép của riêng mình ở mỗi lần họp, đó là đối soát. Đoạn mã mẫu giữ cuốn sổ lì xì của bà đúng theo cách ấy.',
    ],
  ),

  tradeoffs: [
    table(
      ['Where a balance comes from', 'Số dư lấy từ đâu'],
      [['Approach', 'Cách làm'], ['Reads', 'Đọc'], ['Risk', 'Rủi ro']],
      [
        [['Mutable balance column only', 'Chỉ có cột số dư được sửa trực tiếp'], ['Fast', 'Nhanh'], ['No history; errors cannot be traced', 'Không có lịch sử; không lần ra được lỗi']],
        [['Sum of ledger entries', 'Tổng các bút toán'], ['Slower as entries grow', 'Chậm dần khi bút toán tăng'], ['None for correctness', 'Không có về mặt đúng đắn']],
        [['Entries plus a cached balance, one transaction', 'Bút toán cộng số dư tính sẵn, cùng một transaction'], ['Fast', 'Nhanh'], ['Low; verifiable against the entries', 'Thấp; đối chiếu được với các bút toán']],
      ],
    ),
    table(
      ['Handling a provider timeout', 'Xử lý khi nhà cung cấp hết thời gian chờ'],
      [['Reaction', 'Cách phản ứng'], ['Outcome', 'Kết quả']],
      [
        [['Mark as failed and tell the user', 'Đánh dấu thất bại và báo người dùng'], ['Money may have moved anyway', 'Tiền có thể vẫn đã chuyển']],
        [['Retry with a new request', 'Thử lại bằng yêu cầu mới'], ['Risk of charging twice', 'Nguy cơ trừ tiền hai lần']],
        [['Keep pending, query status, then decide', 'Giữ trạng thái chờ, hỏi trạng thái rồi mới quyết'], ['Correct, with a short delay', 'Đúng, chỉ chậm một chút']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Storing money in floating-point numbers, which cannot represent most amounts exactly.',
      'Updating a balance without writing ledger entries, leaving no way to explain it later.',
      'Retrying payments without an idempotency key, or with a new key for each retry.',
      'Treating a timeout from a bank as a failure and refunding money that actually moved.',
      'Editing or deleting past entries to fix mistakes instead of adding reversing entries.',
    ]],
    [[
      'Lưu tiền bằng số thực dấu phẩy động, thứ không biểu diễn chính xác được phần lớn các số tiền.',
      'Cập nhật số dư mà không ghi bút toán, để rồi không có cách nào giải thích về sau.',
      'Thử lại thanh toán mà không có khóa idempotency, hoặc mỗi lần thử lại dùng một khóa mới.',
      'Coi việc ngân hàng hết thời gian chờ là thất bại rồi hoàn lại khoản tiền thực ra đã chuyển.',
      'Sửa hay xóa bút toán cũ để chữa sai sót thay vì thêm bút toán đảo ngược.',
    ]],
  ),

  related: ['idempotency', 'distributed-transactions', 'security', 'consistency-models', 'ticket-booking'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
