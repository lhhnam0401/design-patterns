import type { Pattern } from '../types/pattern'
import producerConsumerPython from './concurrency-code/producer-consumer.py?raw'
import producerConsumerTypeScript from './concurrency-code/producer-consumer.ts?raw'

/**
 * Patterns for work that runs at the same time: locks, queues, pools and messages.
 * Their samples live in `concurrency-code/` and must print the same lines on every run:
 * the Python sample uses threads, the TypeScript one promises and timers.
 */
export const concurrencyPatterns: Omit<Pattern, 'diagram'>[] = [
  {
    id: 'producer-consumer',
    slug: 'producer-consumer',
    name: { en: 'Producer–Consumer', vi: 'Nhà sản xuất – người tiêu thụ' },
    category: 'concurrency',
    complexity: 2,
    popularity: 3,
    also_known_as: [
      { en: 'Bounded Buffer', vi: 'Bộ đệm có giới hạn' },
      { en: 'Work Queue', vi: 'Hàng đợi công việc' },
    ],
    intent: {
      en: 'Producer–Consumer is a concurrency pattern that puts a bounded buffer between the threads that create work and the threads that handle it. Each side runs at its own pace; the buffer absorbs short differences in speed and makes the faster side wait when the difference lasts.',
      vi: 'Producer–Consumer (nhà sản xuất – người tiêu thụ) là mẫu thiết kế đồng thời đặt một bộ đệm có giới hạn giữa các luồng tạo ra công việc và các luồng xử lý công việc. Mỗi bên chạy theo nhịp riêng; bộ đệm hấp thụ những chênh lệch tốc độ ngắn và bắt bên nhanh hơn phải chờ khi chênh lệch kéo dài.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'Some work arrives in bursts and is handled at a steady rate: requests reach a web server, log lines pile up, images wait to be resized. If the code that creates each item also handles it, a slow step holds up everything that arrives after it.' },
        { type: 'paragraph', text: 'Handing items over through a shared list seems to fix that, but it raises new questions. Two threads that touch the list at the same moment can corrupt it. A consumer that finds the list empty must not spin in a busy loop. And if producers stay faster for a long time, an unbounded list grows until memory runs out.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Có những việc đến dồn dập nhưng chỉ xử lý được với tốc độ đều đặn: yêu cầu đổ về máy chủ web, các dòng log chồng chất, ảnh chờ thu nhỏ. Nếu đoạn mã tạo ra từng việc cũng tự xử lý việc đó, một bước chậm sẽ chặn mọi thứ đến sau nó.' },
        { type: 'paragraph', text: 'Chuyển việc qua một danh sách dùng chung có vẻ giải quyết được, nhưng lại nảy ra câu hỏi mới. Hai luồng cùng chạm vào danh sách một lúc có thể làm hỏng nó. Bên tiêu thụ thấy danh sách rỗng thì không được quay vòng liên tục để chờ. Và nếu bên sản xuất nhanh hơn trong thời gian dài, một danh sách không giới hạn sẽ phình ra tới khi hết bộ nhớ.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Give the shared list a fixed capacity and let it guard itself. The buffer offers two operations. put() adds an item, and waits while the buffer is full. take() removes the oldest item, and waits while the buffer is empty. Inside, one lock protects the items and a condition lets waiting threads sleep until another thread changes the buffer.' },
        { type: 'paragraph', text: 'Producers and consumers no longer know about each other. They share only the buffer, so you can run three producers and one consumer, or the reverse, without changing either class. Waiting on a full buffer is called back-pressure: a slow consumer automatically slows its producers instead of letting work pile up.' },
        { type: 'paragraph', text: 'Shutting down needs a plan too. A common one is a marker value, often called a poison pill, that each producer puts last. The consumer stops once it has seen a marker from every producer.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy cho danh sách dùng chung một sức chứa cố định và để nó tự bảo vệ mình. Bộ đệm có hai thao tác. put() thêm một phần tử, và chờ khi bộ đệm đã đầy. take() lấy ra phần tử cũ nhất, và chờ khi bộ đệm đang rỗng. Bên trong, một khóa bảo vệ các phần tử và một biến điều kiện cho các luồng đang chờ được ngủ tới khi có luồng khác làm bộ đệm thay đổi.' },
        { type: 'paragraph', text: 'Bên sản xuất và bên tiêu thụ không còn biết đến nhau. Chúng chỉ dùng chung bộ đệm, nên có thể chạy ba bên sản xuất và một bên tiêu thụ, hoặc ngược lại, mà không phải sửa lớp nào. Việc phải chờ khi bộ đệm đầy gọi là áp lực ngược (back-pressure): một bên tiêu thụ chậm sẽ tự động làm chậm bên sản xuất thay vì để việc dồn đống.' },
        { type: 'paragraph', text: 'Việc dừng lại cũng cần được tính trước. Một cách hay dùng là giá trị đánh dấu, thường gọi là "viên thuốc độc" (poison pill), mà mỗi bên sản xuất đặt vào sau cùng. Bên tiêu thụ dừng khi đã nhận được dấu kết thúc từ mọi bên sản xuất.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use Producer–Consumer when:' },
        { type: 'list', items: [
          'work is created and handled at different or uneven speeds;',
          'creating work should not wait for slow handling, such as disk writes or network calls;',
          'you want to change the number of workers on either side without changing the code on the other;',
          'memory must stay bounded even when consumers fall behind.',
        ] },
        { type: 'paragraph', text: 'Thread pools, logging libraries and message brokers are built on this pattern. Across machines, the same idea appears as a message queue.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng Producer–Consumer khi:' },
        { type: 'list', items: [
          'công việc được tạo ra và được xử lý với tốc độ khác nhau hoặc không đều;',
          'việc tạo công việc không nên phải chờ phần xử lý chậm, như ghi đĩa hay gọi mạng;',
          'bạn muốn đổi số lượng luồng ở một bên mà không phải sửa mã ở bên kia;',
          'bộ nhớ phải luôn có giới hạn, kể cả khi bên tiêu thụ bị tụt lại phía sau.',
        ] },
        { type: 'paragraph', text: 'Thread pool, thư viện ghi log và message broker đều được xây trên mẫu này. Khi trải ra nhiều máy, cùng ý tưởng ấy xuất hiện dưới dạng hàng đợi tin nhắn.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'Tea pickers, the basket and the roaster', vi: 'Người hái chè, sọt chè và người sao chè' },
      description: {
        en: [
          { type: 'paragraph', text: 'On a tea hill in Thái Nguyên, pickers move along the rows and drop each bundle of fresh leaves into a basket at the end of the row. Beside the basket, a roaster dries the leaves in a hot pan, one bundle at a time. Picking and roasting run at different speeds, and neither worker waits for the other as long as the basket is neither empty nor overflowing.' },
          { type: 'paragraph', text: 'TeaBasket is the bounded buffer. It holds at most two bundles: a picker who finds it full stands and waits, and the roaster who finds it empty does the same. TeaPicker is the producer and TeaRoaster the consumer. When a picker finishes the day, she drops an empty marker in the basket, and the roaster stops after seeing one from each picker.' },
          { type: 'paragraph', text: 'The order in which bundles from two pickers mix changes on every run, so the sample prints only what the pattern guarantees: every bundle was roasted, each picker\'s bundles came out in the order she picked them, and the basket never held more than its capacity.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Trên một đồi chè ở Thái Nguyên, người hái đi dọc các luống và bỏ từng nắm lá tươi vào chiếc sọt đặt ở đầu luống. Cạnh sọt, người sao chè lần lượt sao khô từng nắm trong chảo nóng. Hái và sao chạy với tốc độ khác nhau, và không ai phải chờ ai miễn là sọt chưa rỗng mà cũng chưa tràn.' },
          { type: 'paragraph', text: 'TeaBasket là bộ đệm có giới hạn. Sọt chứa được nhiều nhất hai nắm: người hái gặp sọt đầy thì đứng chờ, người sao gặp sọt rỗng cũng vậy. TeaPicker là bên sản xuất, TeaRoaster là bên tiêu thụ. Khi người hái xong việc trong ngày, chị bỏ vào sọt một dấu báo hết, và người sao dừng tay khi đã nhận đủ dấu của từng người hái.' },
          { type: 'paragraph', text: 'Thứ tự các nắm chè của hai người hái trộn vào nhau thay đổi sau mỗi lần chạy, nên đoạn mã chỉ in ra những gì mẫu này bảo đảm: nắm nào cũng được sao, các nắm của mỗi người ra lò đúng theo thứ tự chị đã hái, và sọt chưa bao giờ chứa quá sức chứa của nó.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: producerConsumerPython },
      { language: 'typescript', label: 'TypeScript', code: producerConsumerTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'BoundedBuffer holds the items and the only lock. put() and take() are the whole interface, and both may block. Producer and Consumer each hold a reference to the buffer and nothing else; neither knows how many of the other kind exist.' },
        { type: 'paragraph', text: 'The client creates the buffer, starts the workers, and waits for them to finish. In Python the workers are threads and the buffer waits on a Condition; in TypeScript they are async functions on one event loop, and waiting is a promise that settles when the buffer changes. The structure is the same in both.' },
      ],
      vi: [
        { type: 'paragraph', text: 'BoundedBuffer giữ các phần tử và chiếc khóa duy nhất. put() và take() là toàn bộ interface, và cả hai đều có thể phải chờ. Producer và Consumer mỗi bên chỉ giữ một tham chiếu tới bộ đệm, ngoài ra không gì khác; không bên nào biết bên kia có bao nhiêu.' },
        { type: 'paragraph', text: 'Client tạo bộ đệm, khởi động các luồng làm việc và chờ chúng xong. Trong Python, các luồng làm việc là thread và bộ đệm chờ trên một Condition; trong TypeScript, chúng là các hàm async chạy trên cùng một vòng lặp sự kiện, còn việc chờ là một promise được giải quyết khi bộ đệm thay đổi. Cấu trúc ở hai ngôn ngữ là như nhau.' },
      ],
    },
  },
]
