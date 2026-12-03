import type { Pattern } from '../types/pattern'
import producerConsumerPython from './concurrency-code/producer-consumer.py?raw'
import producerConsumerTypeScript from './concurrency-code/producer-consumer.ts?raw'
import mutexMonitorPython from './concurrency-code/mutex-monitor.py?raw'
import mutexMonitorTypeScript from './concurrency-code/mutex-monitor.ts?raw'
import semaphorePython from './concurrency-code/semaphore.py?raw'
import semaphoreTypeScript from './concurrency-code/semaphore.ts?raw'
import readWriteLockPython from './concurrency-code/read-write-lock.py?raw'
import readWriteLockTypeScript from './concurrency-code/read-write-lock.ts?raw'
import threadPoolPython from './concurrency-code/thread-pool.py?raw'
import threadPoolTypeScript from './concurrency-code/thread-pool.ts?raw'
import futurePromisePython from './concurrency-code/future-promise.py?raw'
import futurePromiseTypeScript from './concurrency-code/future-promise.ts?raw'
import eventLoopReactorPython from './concurrency-code/event-loop-reactor.py?raw'
import eventLoopReactorTypeScript from './concurrency-code/event-loop-reactor.ts?raw'
import actorPython from './concurrency-code/actor.py?raw'
import actorTypeScript from './concurrency-code/actor.ts?raw'
import barrierPython from './concurrency-code/barrier.py?raw'
import barrierTypeScript from './concurrency-code/barrier.ts?raw'
import doubleCheckedLockingPython from './concurrency-code/double-checked-locking.py?raw'
import doubleCheckedLockingTypeScript from './concurrency-code/double-checked-locking.ts?raw'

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
  {
    id: 'mutex-monitor',
    slug: 'mutex-monitor',
    name: { en: 'Mutex & Monitor', vi: 'Mutex và Monitor' },
    category: 'concurrency',
    complexity: 1,
    popularity: 3,
    also_known_as: [
      { en: 'Lock', vi: 'Khóa' },
      { en: 'Critical Section', vi: 'Đoạn găng' },
      { en: 'Synchronized Object', vi: 'Đối tượng đồng bộ' },
    ],
    intent: {
      en: 'A mutex lets only one thread at a time run the code that touches some shared state. A monitor goes one step further: it wraps the state, the lock and any waiting conditions in a single object whose methods all take the lock, so callers cannot forget.',
      vi: 'Mutex (khóa loại trừ lẫn nhau) chỉ cho một luồng tại một thời điểm chạy đoạn mã chạm vào một trạng thái dùng chung. Monitor tiến thêm một bước: nó gói trạng thái, chiếc khóa và các điều kiện chờ vào cùng một đối tượng mà phương thức nào cũng tự lấy khóa, nên bên gọi không thể quên.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'Two threads increment the same counter. Each one reads the value, adds one and writes it back. If both read 41 before either writes, both write 42, and one increment is lost. Nothing crashes; the number is simply wrong, and only sometimes. This is a race condition, and it hides in any read–change–write sequence on shared data.' },
        { type: 'paragraph', text: 'The bug grows with the state. A bank transfer that subtracts from one account and adds to another can be seen half done. A list being resized can be read while its items are being copied. You need a way to say “this group of steps happens as one, and nobody else may look in between”.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hai luồng cùng tăng một bộ đếm. Mỗi luồng đọc giá trị, cộng một rồi ghi lại. Nếu cả hai cùng đọc được 41 trước khi bên nào kịp ghi, cả hai sẽ ghi 42, và một lần tăng bị mất. Không có gì sập cả; con số chỉ đơn giản là sai, và chỉ sai thỉnh thoảng. Đó là tranh chấp dữ liệu (race condition), và nó ẩn trong mọi chuỗi đọc – sửa – ghi trên dữ liệu dùng chung.' },
        { type: 'paragraph', text: 'Trạng thái càng lớn thì lỗi càng lớn. Một lần chuyển tiền trừ ở tài khoản này rồi cộng vào tài khoản kia có thể bị nhìn thấy khi mới làm được một nửa. Một danh sách đang nới rộng có thể bị đọc trong lúc các phần tử còn đang được chép sang. Ta cần một cách để nói: “nhóm bước này diễn ra như một, và không ai được nhìn vào giữa chừng”.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'A mutex is a lock with two operations. acquire() takes it, and waits if another thread holds it. release() gives it back and lets one waiting thread in. The code between the two calls is a critical section: at most one thread is inside it at any moment, so the read–change–write sequence can no longer be interleaved. Always release in a finally block, or a with statement, so an exception cannot leave the lock held forever.' },
        { type: 'paragraph', text: 'A bare mutex relies on every caller to lock correctly. A monitor removes that burden. The shared fields become private, the mutex lives inside the same object, and every public method takes it on entry and gives it back on exit. When a method must wait for some state, such as a buffer that is not empty, the monitor adds a condition variable tied to the same lock. Java’s synchronized methods and Python’s Condition objects are both built for this style.' },
        { type: 'paragraph', text: 'Keep critical sections short. A thread that sleeps, waits on the network or calls unknown code while holding the lock makes every other thread wait too. And when code takes two locks, always take them in the same order, or two threads can each hold one and wait forever for the other: a deadlock.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Mutex là một chiếc khóa có hai thao tác. acquire() lấy khóa, và chờ nếu luồng khác đang giữ. release() trả khóa lại và cho một luồng đang chờ đi vào. Đoạn mã giữa hai lời gọi là đoạn găng (critical section): tại mỗi thời điểm có nhiều nhất một luồng ở bên trong, nên chuỗi đọc – sửa – ghi không còn bị xen ngang. Hãy luôn trả khóa trong khối finally, hoặc dùng câu lệnh with, để một ngoại lệ không thể khiến khóa bị giữ mãi.' },
        { type: 'paragraph', text: 'Một mutex trần trụi phụ thuộc vào việc mọi bên gọi đều khóa cho đúng. Monitor gỡ gánh nặng đó. Các trường dùng chung trở thành riêng tư, mutex nằm ngay trong cùng đối tượng, và mọi phương thức công khai đều lấy khóa khi vào và trả khóa khi ra. Khi một phương thức phải chờ một trạng thái nào đó, như bộ đệm có phần tử, monitor thêm một biến điều kiện gắn với chính chiếc khóa ấy. Các phương thức synchronized của Java và đối tượng Condition của Python đều được làm cho lối viết này.' },
        { type: 'paragraph', text: 'Hãy giữ đoạn găng thật ngắn. Một luồng ngủ, chờ mạng hay gọi mã lạ trong khi giữ khóa sẽ bắt mọi luồng khác cùng chờ. Và khi mã cần hai chiếc khóa, hãy luôn lấy chúng theo cùng một thứ tự, nếu không hai luồng có thể mỗi bên giữ một chiếc và chờ nhau mãi mãi: đó là khóa chết (deadlock).' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use a mutex or a monitor when:' },
        { type: 'list', items: [
          'more than one thread reads and writes the same data, and at least one of them writes;',
          'several fields must change together and must never be seen half changed;',
          'you want one class to own its own thread safety instead of trusting every caller;',
          'the work inside the lock is short, so threads rarely wait long.',
        ] },
        { type: 'paragraph', text: 'If many threads only read, a read–write lock lets them in together. If the limit is a number other than one, use a semaphore.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng mutex hoặc monitor khi:' },
        { type: 'list', items: [
          'có nhiều hơn một luồng cùng đọc và ghi một dữ liệu, và ít nhất một luồng ghi;',
          'nhiều trường phải thay đổi cùng nhau và không bao giờ được bị nhìn thấy khi mới đổi một nửa;',
          'bạn muốn một lớp tự lo an toàn luồng của chính nó thay vì tin vào mọi bên gọi;',
          'phần việc bên trong khóa ngắn, nên các luồng hiếm khi phải chờ lâu.',
        ] },
        { type: 'paragraph', text: 'Nếu phần lớn các luồng chỉ đọc, read–write lock cho chúng vào cùng lúc. Nếu giới hạn là một con số khác một, hãy dùng semaphore.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'The monkey bridge over the canal', vi: 'Cây cầu khỉ bắc qua kênh' },
      description: {
        en: [
          { type: 'paragraph', text: 'In the Mekong Delta, a cầu khỉ is a single bamboo pole laid across a canal, with one thin rail to hold. It carries one person at a time. Villagers on both banks know the rule without a sign: if someone is on the bridge, you wait on the bank until they step off. Two people in the middle means someone ends up in the water.' },
          { type: 'paragraph', text: 'Mutex is that rule: one key to the bridge, and whoever holds it crosses. MonkeyBridge is the monitor. It keeps its own crossing count and takes the mutex inside cross(), so a villager cannot step on without waiting their turn. Each Villager is a thread that crosses four times. The count is updated with a deliberate read, pause and write, which would lose crossings without the lock.' },
          { type: 'paragraph', text: 'Who crosses when changes on every run, so the sample prints only what the lock guarantees: all twelve crossings were counted, and the bridge never held more than one person.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Ở miền Tây Nam Bộ, cầu khỉ là một cây tre đặt ngang con kênh, kèm một tay vịn mảnh để bám. Mỗi lần nó chỉ chịu được một người. Dân hai bên bờ biết luật mà không cần biển báo: có người đang trên cầu thì đứng chờ trên bờ tới khi họ bước xuống. Hai người gặp nhau giữa cầu thì thế nào cũng có người rơi xuống nước.' },
          { type: 'paragraph', text: 'Mutex chính là luật ấy: một chiếc chìa cho cây cầu, ai giữ chìa thì người đó qua. MonkeyBridge là monitor. Nó tự giữ số lượt qua cầu và lấy mutex ngay bên trong cross(), nên không người làng nào bước lên được mà không chờ tới lượt. Mỗi Villager là một luồng qua cầu bốn lần. Số lượt được cập nhật bằng một bước đọc, dừng rồi ghi cố ý, và sẽ mất lượt nếu không có khóa.' },
          { type: 'paragraph', text: 'Ai qua lúc nào thay đổi sau mỗi lần chạy, nên đoạn mã chỉ in ra những gì chiếc khóa bảo đảm: đủ mười hai lượt qua cầu được đếm, và trên cầu chưa bao giờ có quá một người.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: mutexMonitorPython },
      { language: 'typescript', label: 'TypeScript', code: mutexMonitorTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'Mutex offers only acquire() and release(). MonkeyBridge composes one and wraps every method that touches its fields between the two calls; that wrapping is what makes it a monitor. Villager knows only the bridge and never sees the lock.' },
        { type: 'paragraph', text: 'In Python the villagers are threads and Mutex wraps threading.Lock. In TypeScript there is one thread, so plain statements never interleave, but every await lets another task run. The read, sleep and write in cross() spans an await, so the TypeScript Mutex, a queue of waiting promises, is just as necessary there.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Mutex chỉ có acquire() và release(). MonkeyBridge chứa một mutex và bọc mọi phương thức chạm vào các trường của nó giữa hai lời gọi ấy; chính cách bọc đó biến nó thành monitor. Villager chỉ biết cây cầu và không bao giờ nhìn thấy chiếc khóa.' },
        { type: 'paragraph', text: 'Trong Python, người làng là các thread và Mutex bọc threading.Lock. Trong TypeScript chỉ có một luồng, nên các câu lệnh thường không bao giờ xen nhau, nhưng mỗi lần await lại cho tác vụ khác chạy. Bước đọc, ngủ và ghi trong cross() trải qua một lần await, nên Mutex của TypeScript, một hàng các promise đang chờ, ở đó cũng cần thiết y như vậy.' },
      ],
    },
  },
  {
    id: 'semaphore',
    slug: 'semaphore',
    name: { en: 'Semaphore', vi: 'Semaphore' },
    category: 'concurrency',
    complexity: 2,
    popularity: 2,
    also_known_as: [
      { en: 'Counting Semaphore', vi: 'Semaphore đếm' },
      { en: 'Permit Pool', vi: 'Kho giấy phép' },
    ],
    intent: {
      en: 'A semaphore is a counter of permits that limits how many threads may use a resource at the same time. A thread takes a permit before it starts and returns it when it is done; when no permit is left, the next thread waits until one comes back.',
      vi: 'Semaphore là một bộ đếm giấy phép, dùng để giới hạn số luồng được dùng một tài nguyên cùng lúc. Một luồng lấy một giấy phép trước khi bắt đầu và trả lại khi xong; khi không còn giấy phép nào, luồng kế tiếp phải chờ tới khi có giấy phép được trả về.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'Some resources are shared but not unlimited. A database accepts twenty connections. An external service allows five calls at once before it starts refusing. A machine has four cores and enough memory to decode three videos in parallel, not thirty.' },
        { type: 'paragraph', text: 'A mutex is too strict here: it lets one thread in when the resource could serve several. No lock at all is too loose: a burst of a hundred requests opens a hundred connections and the database falls over. Counting the users by hand with a shared integer brings back the race conditions that locks were meant to solve, and still leaves the question of how the extra threads should wait without spinning.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Có những tài nguyên được dùng chung nhưng không phải vô hạn. Một cơ sở dữ liệu chỉ nhận hai mươi kết nối. Một dịch vụ bên ngoài cho phép năm lời gọi cùng lúc rồi bắt đầu từ chối. Một máy có bốn lõi và đủ bộ nhớ để giải mã ba video song song, chứ không phải ba mươi.' },
        { type: 'paragraph', text: 'Mutex ở đây quá chặt: nó chỉ cho một luồng vào trong khi tài nguyên có thể phục vụ vài luồng. Không khóa gì thì quá lỏng: một đợt dồn một trăm yêu cầu sẽ mở một trăm kết nối và cơ sở dữ liệu sụp. Tự đếm số người dùng bằng một biến số nguyên dùng chung lại đưa tranh chấp dữ liệu quay về, thứ mà khóa sinh ra để giải quyết, và vẫn còn bỏ ngỏ câu hỏi các luồng thừa phải chờ thế nào mà không quay vòng liên tục.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'A semaphore starts with N permits. acquire() takes one; if the count is zero, the calling thread sleeps until another thread calls release(), which puts a permit back and wakes one waiter. The count and the waiting are handled inside the semaphore under its own lock, so callers only pair the two calls around the guarded work, again in a finally block.' },
        { type: 'paragraph', text: 'With N set to one, a semaphore behaves like a mutex. The difference is ownership: a mutex is released by the thread that took it, while any thread may release a semaphore. That freedom makes semaphores useful for signalling too. A semaphore that starts at zero lets one thread wait until another says “ready”.' },
        { type: 'paragraph', text: 'A careless release can raise the count above N and quietly let too many threads in. Bounded semaphores refuse that and raise an error. The other common mistake is acquiring a permit in one place and forgetting to release it on an error path; leaked permits shrink the pool until every thread waits forever.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Semaphore bắt đầu với N giấy phép. acquire() lấy một cái; nếu bộ đếm bằng không, luồng gọi sẽ ngủ tới khi có luồng khác gọi release(), thao tác trả một giấy phép về và đánh thức một luồng đang chờ. Việc đếm và việc chờ đều được xử lý bên trong semaphore dưới khóa riêng của nó, nên bên gọi chỉ cần đặt hai lời gọi bao quanh phần việc cần bảo vệ, cũng trong khối finally.' },
        { type: 'paragraph', text: 'Khi N bằng một, semaphore hoạt động như mutex. Khác biệt nằm ở quyền sở hữu: mutex do chính luồng đã lấy trả lại, còn semaphore thì luồng nào trả cũng được. Sự tự do ấy khiến semaphore hữu ích cả cho việc báo hiệu. Một semaphore khởi đầu bằng không cho phép một luồng chờ tới khi luồng khác báo “đã sẵn sàng”.' },
        { type: 'paragraph', text: 'Một lần trả bất cẩn có thể đẩy bộ đếm lên quá N và lặng lẽ cho quá nhiều luồng vào. Semaphore có giới hạn (bounded semaphore) từ chối việc đó và báo lỗi. Lỗi hay gặp khác là lấy giấy phép ở một chỗ rồi quên trả trên một nhánh xử lý lỗi; giấy phép bị rò làm kho thu nhỏ dần tới khi mọi luồng phải chờ mãi mãi.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use a semaphore when:' },
        { type: 'list', items: [
          'a resource can serve a fixed number of users at once, more than one;',
          'you need to cap concurrent calls to a service, a disk or a pool of connections;',
          'one thread must wait for a signal that another thread sends, possibly several times;',
          'extra work should queue up and wait rather than fail or overload the resource.',
        ] },
        { type: 'paragraph', text: 'Connection pools, rate limiters and download managers are all semaphores with a friendlier name.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng semaphore khi:' },
        { type: 'list', items: [
          'một tài nguyên phục vụ được một số người dùng cố định cùng lúc, nhiều hơn một;',
          'bạn cần chặn trần số lời gọi đồng thời tới một dịch vụ, một ổ đĩa hay một kho kết nối;',
          'một luồng phải chờ tín hiệu do luồng khác gửi tới, có thể là nhiều lần;',
          'phần việc dư nên xếp hàng chờ thay vì thất bại hoặc làm quá tải tài nguyên.',
        ] },
        { type: 'paragraph', text: 'Kho kết nối, bộ giới hạn tốc độ và trình quản lý tải xuống đều là semaphore mang một cái tên dễ nghe hơn.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'Parking tickets at the market lot', vi: 'Thẻ giữ xe ở bãi chợ' },
      description: {
        en: [
          { type: 'paragraph', text: 'Outside a busy market, a small lot keeps motorbikes for a few thousand đồng. The attendant has a board with exactly as many numbered tickets as there are spaces. A rider who arrives takes a ticket and parks; when the board is empty, the next rider waits at the gate. When someone leaves, the ticket goes back on the board and the first rider in line rolls in.' },
          { type: 'paragraph', text: 'Semaphore is that board of tickets. ParkingLot owns one with three permits and wraps park() in acquire() and release(). Each Rider is a thread that parks once while their owner shops. Eight riders arrive together for three spaces, so five must wait, but nobody counts free spaces by hand and nobody is turned away.' },
          { type: 'paragraph', text: 'Which riders wait changes on every run. The sample prints what the semaphore guarantees: all eight visits were completed, at most three motorbikes were parked at once, and all three tickets are back on the board at closing time.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Trước một khu chợ đông, một bãi nhỏ nhận giữ xe máy với giá vài nghìn đồng. Người trông xe có một tấm bảng treo đúng bằng số thẻ đánh số như số chỗ trong bãi. Người tới lấy một thẻ rồi dắt xe vào; khi bảng hết thẻ, người kế tiếp đứng chờ ở cổng. Khi có người lấy xe ra, chiếc thẻ được treo lại lên bảng và người đầu hàng chờ dắt xe vào.' },
          { type: 'paragraph', text: 'Semaphore chính là tấm bảng thẻ ấy. ParkingLot giữ một semaphore có ba giấy phép và bọc park() giữa acquire() và release(). Mỗi Rider là một luồng gửi xe một lần trong lúc chủ xe đi chợ. Tám người tới cùng lúc mà chỉ có ba chỗ, nên năm người phải chờ, nhưng không ai phải tự đếm chỗ trống và cũng không ai bị đuổi về.' },
          { type: 'paragraph', text: 'Người nào phải chờ thay đổi sau mỗi lần chạy. Đoạn mã in ra những gì semaphore bảo đảm: đủ tám lượt gửi xe đã xong, cùng lúc có nhiều nhất ba chiếc xe trong bãi, và cả ba thẻ đều đã về lại bảng lúc đóng cửa.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: semaphorePython },
      { language: 'typescript', label: 'TypeScript', code: semaphoreTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'Semaphore holds the permit count and the waiting threads. ParkingLot is the limited resource: it composes the semaphore and calls acquire() before the guarded work and release() after it. Rider only calls park() and never sees the permits.' },
        { type: 'paragraph', text: 'The Python Semaphore waits on a threading.Condition until the count is above zero. The TypeScript one keeps a queue of promise resolvers, and release() hands the permit straight to the first waiter instead of raising the count, which keeps the line fair. Both languages ship ready-made versions; these are written out to show what is inside.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Semaphore giữ số giấy phép và các luồng đang chờ. ParkingLot là tài nguyên có giới hạn: nó chứa semaphore và gọi acquire() trước phần việc cần bảo vệ, release() sau đó. Rider chỉ gọi park() và không bao giờ nhìn thấy giấy phép.' },
        { type: 'paragraph', text: 'Semaphore của Python chờ trên một threading.Condition tới khi bộ đếm lớn hơn không. Bản TypeScript giữ một hàng các hàm resolve của promise, và release() trao giấy phép thẳng cho người chờ đầu tiên thay vì tăng bộ đếm, giữ cho hàng chờ công bằng. Cả hai ngôn ngữ đều có sẵn phiên bản dựng sẵn; ở đây chúng được viết ra để thấy bên trong có gì.' },
      ],
    },
  },
  {
    id: 'read-write-lock',
    slug: 'read-write-lock',
    name: { en: 'Read–Write Lock', vi: 'Khóa đọc – ghi' },
    category: 'concurrency',
    complexity: 2,
    popularity: 2,
    also_known_as: [
      { en: 'Shared–Exclusive Lock', vi: 'Khóa chia sẻ – độc quyền' },
      { en: 'Readers–Writer Lock', vi: 'Khóa nhiều người đọc – một người ghi' },
    ],
    intent: {
      en: 'A read–write lock lets any number of threads read shared data at the same time, but gives a writer the data alone. Readers never block each other; a writer waits until the readers leave, and readers wait while a writer works.',
      vi: 'Khóa đọc – ghi (read–write lock) cho bất kỳ số luồng nào cùng đọc dữ liệu dùng chung một lúc, nhưng trao dữ liệu cho người ghi dùng một mình. Người đọc không bao giờ chặn nhau; người ghi chờ tới khi người đọc rời đi, còn người đọc chờ trong lúc người ghi đang làm việc.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'Many shared structures are read far more often than they change: a configuration loaded at start-up, a cache of prices, a table of user permissions. Guarding them with an ordinary mutex is correct but wasteful. Two threads that only look at the data cannot harm each other, yet the mutex makes the second one wait while the first reads.' },
        { type: 'paragraph', text: 'With dozens of reader threads and slow reads, that waiting adds up to most of the running time. Removing the lock is not an option either, because the occasional writer must never be seen halfway through an update, and two writers must never update at once.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Rất nhiều cấu trúc dùng chung được đọc thường xuyên hơn nhiều so với khi bị thay đổi: cấu hình nạp lúc khởi động, bộ nhớ đệm giá cả, bảng quyền của người dùng. Bảo vệ chúng bằng một mutex thông thường là đúng nhưng lãng phí. Hai luồng chỉ nhìn dữ liệu không thể làm hại nhau, vậy mà mutex vẫn bắt luồng thứ hai chờ trong lúc luồng thứ nhất đọc.' },
        { type: 'paragraph', text: 'Với hàng chục luồng đọc và mỗi lần đọc lại chậm, thời gian chờ ấy cộng lại chiếm phần lớn thời gian chạy. Bỏ khóa đi cũng không được, vì người ghi thỉnh thoảng mới xuất hiện vẫn không bao giờ được bị nhìn thấy khi đang cập nhật dở, và hai người ghi không bao giờ được cập nhật cùng lúc.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Split the lock into two sides. acquireRead() and releaseRead() take the shared side: many readers may hold it together, as long as no writer does. acquireWrite() and releaseWrite() take the exclusive side: the writer waits until no reader and no other writer holds the lock, then works alone. Inside, the lock keeps a count of active readers, a flag for the writer and one condition that every waiting thread sleeps on.' },
        { type: 'paragraph', text: 'The hard part is fairness. If readers may always join while other readers are inside, a steady flow of readers keeps the count above zero and the writer starves. A common rule is writer preference: once a writer is waiting, new readers queue behind it. The readers already inside finish, the writer goes in, and then the waiting readers enter together.' },
        { type: 'paragraph', text: 'A read–write lock costs more than a mutex for each acquire, so it pays off only when reads are frequent, take some time and outnumber writes. For short reads of a small value, a plain mutex is often faster.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy tách chiếc khóa thành hai phía. acquireRead() và releaseRead() lấy phía chia sẻ: nhiều người đọc có thể cùng giữ nó, miễn là không có người ghi nào giữ. acquireWrite() và releaseWrite() lấy phía độc quyền: người ghi chờ tới khi không còn người đọc hay người ghi khác nào giữ khóa, rồi làm việc một mình. Bên trong, chiếc khóa đếm số người đọc đang hoạt động, giữ một cờ cho người ghi và một biến điều kiện mà mọi luồng đang chờ cùng ngủ trên đó.' },
        { type: 'paragraph', text: 'Phần khó là sự công bằng. Nếu người đọc lúc nào cũng được vào khi đang có người đọc khác bên trong, một dòng người đọc không dứt sẽ giữ bộ đếm luôn lớn hơn không và người ghi bị bỏ đói. Một quy tắc hay dùng là ưu tiên người ghi: khi đã có người ghi đang chờ, người đọc mới phải xếp hàng sau. Những người đọc đang ở trong đọc xong, người ghi đi vào, rồi những người đọc đang chờ cùng vào một lượt.' },
        { type: 'paragraph', text: 'Mỗi lần lấy khóa đọc – ghi tốn hơn lấy mutex, nên nó chỉ có lợi khi việc đọc diễn ra thường xuyên, mất chút thời gian và nhiều hơn hẳn việc ghi. Với những lần đọc ngắn trên một giá trị nhỏ, một mutex thường lại nhanh hơn.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use a read–write lock when:' },
        { type: 'list', items: [
          'shared data is read by many threads and changed by few;',
          'each read takes long enough that readers would otherwise queue behind each other;',
          'a writer must see and leave the data whole, never half updated;',
          'you can choose a fairness rule so that writers are not starved.',
        ] },
        { type: 'paragraph', text: 'Caches, routing tables and in-memory catalogues are typical homes for this lock.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng khóa đọc – ghi khi:' },
        { type: 'list', items: [
          'dữ liệu dùng chung được nhiều luồng đọc và ít luồng thay đổi;',
          'mỗi lần đọc kéo dài đủ lâu để nếu không có nó, người đọc sẽ phải xếp hàng sau nhau;',
          'người ghi phải thấy và để lại dữ liệu nguyên vẹn, không bao giờ cập nhật dở dang;',
          'bạn có thể chọn một quy tắc công bằng để người ghi không bị bỏ đói.',
        ] },
        { type: 'paragraph', text: 'Bộ nhớ đệm, bảng định tuyến và danh mục trong bộ nhớ là những nơi điển hình dùng loại khóa này.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'The village register', vi: 'Cuốn sổ làng' },
      description: {
        en: [
          { type: 'paragraph', text: 'In the communal house of a northern village, the register of families lies open on a table. Anyone may come and read it, and five people can lean over the same page at once without bothering each other. But when the scribe arrives to write in a new name, everyone steps back. Nobody reads a line while the ink is wet, and nobody else holds the brush.' },
          { type: 'paragraph', text: 'ReadWriteLock is that custom. VillageRegister keeps the names and a count, and takes the shared side in read() and the exclusive side in record(). Four Reader threads open the register three times each; one Scribe thread records three names. The scribe writes the name first and the count after a pause, so a reader who slipped in mid-write would see the two disagree.' },
          { type: 'paragraph', text: 'The sample prints what the lock guarantees: several readers did read at once, nobody saw a half-written entry, and the scribe never wrote while someone was reading.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Trong đình làng một ngôi làng Bắc Bộ, cuốn sổ ghi các hộ gia đình nằm mở trên bàn. Ai cũng có thể tới đọc, và năm người có thể cùng cúi xuống một trang mà không phiền gì nhau. Nhưng khi thầy đồ tới chép thêm một cái tên, mọi người đều lùi ra. Không ai đọc dòng nào khi mực còn ướt, và không ai khác được cầm bút.' },
          { type: 'paragraph', text: 'ReadWriteLock chính là lệ làng ấy. VillageRegister giữ danh sách tên và một con số đếm, lấy phía chia sẻ trong read() và phía độc quyền trong record(). Bốn luồng Reader mỗi luồng mở sổ ba lần; một luồng Scribe chép ba cái tên. Người chép ghi tên trước rồi dừng một chút mới ghi số đếm, nên người đọc nào lẻn vào giữa lúc chép sẽ thấy hai thứ lệch nhau.' },
          { type: 'paragraph', text: 'Đoạn mã in ra những gì chiếc khóa bảo đảm: quả thật đã có nhiều người đọc cùng lúc, không ai thấy một dòng chép dở, và người chép chưa bao giờ viết trong lúc có người đang đọc.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: readWriteLockPython },
      { language: 'typescript', label: 'TypeScript', code: readWriteLockTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'ReadWriteLock has four methods in two pairs, plus a reader count, a writing flag and a count of waiting writers for the writer-preference rule. VillageRegister composes the lock and is the only class that calls it. Reader and Scribe know only the register.' },
        { type: 'paragraph', text: 'In Python every waiting thread sleeps on one threading.Condition and rechecks its rule when woken. In TypeScript the readers and the scribe are async functions; waiting is a promise that the lock settles whenever it changes, and each waiter loops to check its rule again, just as a thread rechecks after a condition wakes it.' },
      ],
      vi: [
        { type: 'paragraph', text: 'ReadWriteLock có bốn phương thức chia thành hai cặp, cùng một bộ đếm người đọc, một cờ đang ghi và một bộ đếm người ghi đang chờ cho quy tắc ưu tiên người ghi. VillageRegister chứa chiếc khóa và là lớp duy nhất gọi tới nó. Reader và Scribe chỉ biết cuốn sổ.' },
        { type: 'paragraph', text: 'Trong Python, mọi luồng đang chờ cùng ngủ trên một threading.Condition và kiểm tra lại quy tắc của mình khi được đánh thức. Trong TypeScript, người đọc và người chép là các hàm async; việc chờ là một promise mà chiếc khóa giải quyết mỗi khi nó thay đổi, và mỗi bên đang chờ lặp lại để kiểm tra quy tắc, y như một thread kiểm tra lại sau khi biến điều kiện đánh thức nó.' },
      ],
    },
  },
  {
    id: 'thread-pool',
    slug: 'thread-pool',
    name: { en: 'Thread Pool', vi: 'Thread Pool' },
    category: 'concurrency',
    complexity: 2,
    popularity: 3,
    also_known_as: [
      { en: 'Worker Pool', vi: 'Nhóm luồng làm việc' },
      { en: 'Executor', vi: 'Bộ thực thi' },
    ],
    intent: {
      en: 'A thread pool keeps a fixed team of worker threads alive and feeds them tasks from a shared queue. Code that has work to do submits a task instead of starting a thread, and the pool decides which worker runs it and when.',
      vi: 'Thread pool (nhóm luồng) giữ một đội luồng làm việc cố định luôn sống và đưa việc cho chúng từ một hàng đợi dùng chung. Đoạn mã có việc cần làm sẽ nộp một tác vụ thay vì tự tạo luồng, và nhóm luồng quyết định luồng nào chạy tác vụ đó và chạy khi nào.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'The simplest way to run work in parallel is to start a new thread for each piece: one per request, one per file, one per image. It works in a demo and fails in production. Creating a thread costs memory for its stack and time from the operating system, often more than a short task itself.' },
        { type: 'paragraph', text: 'Worse, the number of threads now follows the load. A burst of ten thousand requests starts ten thousand threads, which fight for a handful of cores, spend their time switching rather than working, and may exhaust memory. There is also no single place to wait for all the work to finish or to shut everything down cleanly.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Cách đơn giản nhất để chạy việc song song là tạo một luồng mới cho mỗi phần việc: một luồng cho mỗi yêu cầu, mỗi tệp, mỗi bức ảnh. Cách này chạy được trong bản thử và hỏng khi lên môi trường thật. Tạo một luồng tốn bộ nhớ cho ngăn xếp của nó và thời gian của hệ điều hành, thường còn nhiều hơn chính một tác vụ ngắn.' },
        { type: 'paragraph', text: 'Tệ hơn, số luồng giờ chạy theo tải. Một đợt dồn mười nghìn yêu cầu sẽ tạo mười nghìn luồng, tranh nhau vài lõi CPU, tốn thời gian chuyển qua lại thay vì làm việc, và có thể làm cạn bộ nhớ. Cũng không có một chỗ duy nhất nào để chờ mọi việc xong hay để tắt mọi thứ cho gọn gàng.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Create the workers once. The pool starts a fixed number of threads, each running the same loop: take the next task from the queue, run it, repeat. submit() only puts a task in the queue and returns at once. When there is more work than workers, tasks wait in the queue; when there is less, idle workers sleep on the queue instead of spinning.' },
        { type: 'paragraph', text: 'The pool size becomes a deliberate setting instead of an accident of load. For work that keeps the processor busy, a size near the number of cores is usual. For work that mostly waits on disks or networks, a larger pool keeps the cores busy while some threads wait.' },
        { type: 'paragraph', text: 'shutdown() gives the pool a clean end. A common way is to put one stop signal per worker behind the real tasks: each worker finishes what is ahead of the signal, sees it and exits, and shutdown() waits for all of them. Tasks must not wait on other tasks in the same small pool, or every worker can end up waiting for work that has no free worker to run it.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy tạo các luồng làm việc một lần. Nhóm luồng khởi động một số luồng cố định, luồng nào cũng chạy cùng một vòng lặp: lấy tác vụ kế tiếp ra khỏi hàng đợi, chạy nó, rồi lặp lại. submit() chỉ đặt tác vụ vào hàng đợi rồi trả về ngay. Khi việc nhiều hơn người, tác vụ chờ trong hàng đợi; khi việc ít hơn, các luồng rảnh ngủ trên hàng đợi thay vì quay vòng liên tục.' },
        { type: 'paragraph', text: 'Kích thước nhóm luồng trở thành một thiết lập có chủ ý, thay vì một hệ quả ngẫu nhiên của tải. Với việc làm bộ xử lý bận rộn, kích thước gần bằng số lõi là thông thường. Với việc chủ yếu chờ ổ đĩa hay mạng, một nhóm lớn hơn giữ cho các lõi bận rộn trong lúc vài luồng đang chờ.' },
        { type: 'paragraph', text: 'shutdown() cho nhóm luồng một kết thúc gọn gàng. Một cách hay dùng là đặt một tín hiệu dừng cho mỗi luồng ở sau các tác vụ thật: mỗi luồng làm xong những gì đứng trước tín hiệu, gặp nó rồi thoát, còn shutdown() chờ tất cả chúng. Tác vụ không được chờ tác vụ khác trong cùng một nhóm nhỏ, nếu không mọi luồng có thể cùng chờ một việc mà chẳng còn luồng rảnh nào để chạy.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use a thread pool when:' },
        { type: 'list', items: [
          'many short, independent tasks arrive over time;',
          'starting a thread per task would cost more than the task itself;',
          'you must cap how much runs in parallel, whatever the load;',
          'you want one place to submit work, wait for it and shut it down.',
        ] },
        { type: 'paragraph', text: 'Web servers, build tools and image processors all run on pools. Most languages ship one, so write your own only to learn how it works.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng thread pool khi:' },
        { type: 'list', items: [
          'nhiều tác vụ ngắn, độc lập đến dần theo thời gian;',
          'tạo một luồng cho mỗi tác vụ sẽ tốn hơn chính tác vụ đó;',
          'bạn phải chặn trần lượng việc chạy song song, dù tải có thế nào;',
          'bạn muốn có một chỗ duy nhất để nộp việc, chờ việc xong và tắt mọi thứ.',
        ] },
        { type: 'paragraph', text: 'Máy chủ web, công cụ build và chương trình xử lý ảnh đều chạy trên nhóm luồng. Hầu hết các ngôn ngữ đều có sẵn một bản, nên chỉ tự viết khi muốn học xem bên trong nó hoạt động ra sao.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'The labour-exchange team at planting time', vi: 'Tổ đổi công mùa cấy' },
      description: {
        en: [
          { type: 'paragraph', text: 'At planting time in a Red River village, families do not each hire strangers for their own paddy. They form a labour-exchange team, tổ đổi công: three or four neighbours who plant today’s field together, then tomorrow’s, working through a list of every family’s plots. The team stays the same all season; only the list changes.' },
          { type: 'paragraph', text: 'ThreadPool is the team, three workers strong. Each FieldTask is one family’s field, its size in sào setting how long it takes. The client submits ten fields and calls shutdown(), which waits for the team to clear the list. Ten fields never mean ten workers: the same three move from plot to plot.' },
          { type: 'paragraph', text: 'Which worker plants which field changes on every run. The sample prints what the pool guarantees: three threads were started, every field was planted exactly once, and no more than three fields were ever in progress.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Mùa cấy ở một làng ven sông Hồng, các nhà không ai tự thuê người lạ cho ruộng mình. Họ lập tổ đổi công: ba bốn người hàng xóm hôm nay cùng cấy ruộng nhà này, mai cấy ruộng nhà kia, lần lượt đi hết danh sách các thửa của mọi nhà. Cả mùa tổ vẫn là những người ấy; chỉ có danh sách là thay đổi.' },
          { type: 'paragraph', text: 'ThreadPool là cái tổ, gồm ba người. Mỗi FieldTask là thửa ruộng của một nhà, rộng bao nhiêu sào thì cấy lâu bấy nhiêu. Client nộp mười thửa rồi gọi shutdown(), lời gọi chờ tới khi tổ cấy hết danh sách. Mười thửa không bao giờ có nghĩa là mười người: vẫn ba người ấy đi từ thửa này sang thửa khác.' },
          { type: 'paragraph', text: 'Người nào cấy thửa nào thay đổi sau mỗi lần chạy. Đoạn mã in ra những gì nhóm luồng bảo đảm: có đúng ba luồng được khởi động, thửa nào cũng được cấy đúng một lần, và chưa bao giờ có quá ba thửa đang được cấy cùng lúc.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: threadPoolPython },
      { language: 'typescript', label: 'TypeScript', code: threadPoolTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'ThreadPool owns the task queue and the workers; its public face is just submit() and shutdown(). FieldTask carries everything it needs and exposes run(), so the pool runs it without knowing what it does. The client creates tasks and hands them over.' },
        { type: 'paragraph', text: 'In Python the workers are real threads blocking on queue.Queue. TypeScript has a single thread, so each worker is an async loop and the pool limits how many tasks are in progress rather than how many run on separate cores. That is exactly how pools of database connections or HTTP requests work in JavaScript.' },
      ],
      vi: [
        { type: 'paragraph', text: 'ThreadPool sở hữu hàng đợi tác vụ và các luồng làm việc; bề mặt công khai của nó chỉ có submit() và shutdown(). FieldTask mang theo mọi thứ nó cần và có phương thức run(), nên nhóm luồng chạy nó mà không cần biết nó làm gì. Client tạo tác vụ rồi giao đi.' },
        { type: 'paragraph', text: 'Trong Python, các luồng làm việc là thread thật, chặn chờ trên queue.Queue. TypeScript chỉ có một luồng, nên mỗi luồng làm việc là một vòng lặp async và nhóm giới hạn số tác vụ đang dở dang chứ không phải số tác vụ chạy trên các lõi riêng. Đó chính là cách các nhóm kết nối cơ sở dữ liệu hay yêu cầu HTTP hoạt động trong JavaScript.' },
      ],
    },
  },
  {
    id: 'future-promise',
    slug: 'future-promise',
    name: { en: 'Future / Promise', vi: 'Future / Promise' },
    category: 'concurrency',
    complexity: 2,
    popularity: 3,
    also_known_as: [
      { en: 'Deferred', vi: 'Giá trị hoãn lại' },
      { en: 'Task', vi: 'Tác vụ' },
    ],
    intent: {
      en: 'A future is an object that stands for a result that is not ready yet. Code that starts slow work gets a future back at once, carries on with other things, and asks the future for the value only when it needs it, waiting then if the work is still running.',
      vi: 'Future là một đối tượng đại diện cho một kết quả chưa có. Đoạn mã khởi động một việc chậm sẽ nhận lại ngay một future, tiếp tục làm việc khác, và chỉ hỏi future lấy giá trị khi thật sự cần, lúc đó mới chờ nếu việc vẫn đang chạy.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'A program needs three things from three slow sources: a user profile from a database, prices from a service and a picture from disk. Asking for them one after another makes the total wait the sum of all three. Running each in its own thread is faster, but then the results arrive somewhere else, at an unknown time, and the caller needs a way to collect them.' },
        { type: 'paragraph', text: 'Shared variables plus flags plus locks can do it, and every call site ends up rebuilding the same fragile handshake. Errors are worse: an exception raised on a worker thread does not reach the code that asked for the work, so failures vanish silently or crash an unrelated thread.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Một chương trình cần ba thứ từ ba nguồn chậm: hồ sơ người dùng từ cơ sở dữ liệu, bảng giá từ một dịch vụ và một bức ảnh từ ổ đĩa. Hỏi lần lượt từng thứ khiến tổng thời gian chờ bằng tổng cả ba. Chạy mỗi việc trong một luồng riêng thì nhanh hơn, nhưng khi đó kết quả lại đến ở một nơi khác, vào một lúc không biết trước, và bên gọi cần một cách để thu chúng về.' },
        { type: 'paragraph', text: 'Dùng biến dùng chung cùng cờ hiệu và khóa thì làm được, nhưng mỗi chỗ gọi lại phải dựng lại cùng một màn bắt tay mong manh. Lỗi còn tệ hơn: một ngoại lệ phát sinh trên luồng làm việc không tới được đoạn mã đã yêu cầu việc đó, nên lỗi hoặc biến mất lặng lẽ, hoặc làm sập một luồng chẳng liên quan.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Give the result a home before it exists. The function that starts the work creates a Future, starts the work in the background and returns the future immediately. The future has two sides. The producing side calls complete(value) when the work succeeds, or fail(error) when it does not; either call happens once. The consuming side calls isDone() to check without waiting, or result() to wait until the future is settled and then get the value or the original error.' },
        { type: 'paragraph', text: 'Some languages split the two sides into separate objects, a promise for the writer and a future for the reader, so code holding only the future cannot complete it. Others add callbacks or then() to chain the next step instead of blocking. In JavaScript the Promise is built into the language, and await is a way to wait for one without blocking the event loop.' },
        { type: 'paragraph', text: 'Because the error travels with the future, the code that asked for the work is also the code that handles its failure, in an ordinary try block around result().' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy dành chỗ cho kết quả từ trước khi nó có. Hàm khởi động công việc tạo một Future, cho việc chạy ở nền rồi trả future về ngay. Future có hai phía. Phía tạo kết quả gọi complete(value) khi việc thành công, hoặc fail(error) khi thất bại; một trong hai lời gọi ấy chỉ xảy ra một lần. Phía dùng kết quả gọi isDone() để xem mà không phải chờ, hoặc result() để chờ tới khi future có kết cục rồi lấy giá trị, hay chính lỗi ban đầu.' },
        { type: 'paragraph', text: 'Có ngôn ngữ tách hai phía thành hai đối tượng riêng, promise cho bên ghi và future cho bên đọc, để đoạn mã chỉ giữ future thì không thể tự hoàn tất nó. Có ngôn ngữ thêm callback hay then() để nối bước tiếp theo thay vì chặn chờ. Trong JavaScript, Promise có sẵn trong ngôn ngữ, và await là cách chờ một promise mà không chặn vòng lặp sự kiện.' },
        { type: 'paragraph', text: 'Vì lỗi đi cùng future, đoạn mã đã yêu cầu công việc cũng chính là đoạn mã xử lý khi việc đó thất bại, trong một khối try thông thường bao quanh result().' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use a future when:' },
        { type: 'list', items: [
          'slow work should start now and its result should be collected later;',
          'several independent slow calls can run at once and be combined afterwards;',
          'errors from background work must reach the code that asked for it;',
          'an API should return immediately instead of blocking its caller.',
        ] },
        { type: 'paragraph', text: 'Thread pools usually return a future from submit(), and every async function in JavaScript returns a promise.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng future khi:' },
        { type: 'list', items: [
          'một việc chậm nên bắt đầu ngay và kết quả của nó được thu về sau;',
          'nhiều lời gọi chậm độc lập có thể chạy cùng lúc rồi được gộp lại sau đó;',
          'lỗi từ việc chạy nền phải tới được đoạn mã đã yêu cầu việc ấy;',
          'một API nên trả về ngay thay vì chặn bên gọi.',
        ] },
        { type: 'paragraph', text: 'Thread pool thường trả về một future từ submit(), và mọi hàm async trong JavaScript đều trả về một promise.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'The ticket from the áo dài tailor', vi: 'Phiếu hẹn ở tiệm may áo dài' },
      description: {
        en: [
          { type: 'paragraph', text: 'At a tailor’s shop in Hội An, a customer chooses the fabric, has her measurements taken and leaves with a small paper ticket. The áo dài does not exist yet. She goes to the market, has lunch and comes back in the afternoon; if the dress is ready she takes it, and if not she sits and waits a little. Sometimes the ticket brings bad news instead: the silk ran out.' },
          { type: 'paragraph', text: 'Future is that ticket. TailorShop.order() starts the sewing on another thread and returns the ticket at once. Lan and Hoa both order; the sample checks that Lan’s dress is not ready the moment she orders, then collects both with result(). Mai orders silk after the last piece is gone, and her result() raises the shop’s error instead of returning a dress.' },
          { type: 'paragraph', text: 'Every line printed follows from the future alone: the ticket exists before the dress, result() always returns the dress that ticket stands for, and a failure reaches the customer who ordered.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Ở một tiệm may tại Hội An, khách chọn vải, được đo người rồi ra về với một tấm phiếu giấy nhỏ. Chiếc áo dài lúc ấy chưa hề có. Khách đi chợ, ăn trưa rồi chiều quay lại; nếu áo xong thì nhận, nếu chưa thì ngồi chờ thêm một lát. Đôi khi tấm phiếu lại mang về tin không vui: hết lụa rồi.' },
          { type: 'paragraph', text: 'Future chính là tấm phiếu ấy. TailorShop.order() cho việc may chạy trên một luồng khác và trả phiếu về ngay. Lan và Hoa cùng đặt may; đoạn mã kiểm tra rằng áo của Lan chưa xong ngay lúc cô vừa đặt, rồi nhận cả hai chiếc bằng result(). Mai đặt áo lụa khi xấp lụa cuối đã hết, và result() của cô ném ra lỗi của tiệm thay vì trả về một chiếc áo.' },
          { type: 'paragraph', text: 'Mỗi dòng in ra đều chỉ dựa vào future: tấm phiếu có trước chiếc áo, result() luôn trả về đúng chiếc áo mà phiếu ấy đại diện, và lỗi luôn tới tay người khách đã đặt.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: futurePromisePython },
      { language: 'typescript', label: 'TypeScript', code: futurePromiseTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'TailorShop is the asynchronous service: order() creates a Future, starts the work and returns. Only the shop calls complete() or fail(). The client holds the future and calls isDone() and result().' },
        { type: 'paragraph', text: 'The Python Future waits on a threading.Event, so result() blocks the calling thread. The TypeScript Future wraps a built-in Promise, and result() returns that promise for the caller to await; nothing blocks, the rest of the program keeps running until the value arrives. The shape of the class is the same in both.' },
      ],
      vi: [
        { type: 'paragraph', text: 'TailorShop là dịch vụ bất đồng bộ: order() tạo một Future, cho việc chạy rồi trả về. Chỉ có tiệm mới gọi complete() hay fail(). Client giữ future và gọi isDone() cùng result().' },
        { type: 'paragraph', text: 'Future của Python chờ trên một threading.Event, nên result() chặn luồng đang gọi. Future của TypeScript bọc một Promise có sẵn, và result() trả promise đó về để bên gọi await; không có gì bị chặn, phần còn lại của chương trình vẫn chạy tiếp cho tới khi giá trị tới. Hình dạng của lớp ở hai ngôn ngữ là như nhau.' },
      ],
    },
  },
  {
    id: 'event-loop-reactor',
    slug: 'event-loop-reactor',
    name: { en: 'Event Loop & Reactor', vi: 'Vòng lặp sự kiện và Reactor' },
    category: 'concurrency',
    complexity: 3,
    popularity: 3,
    also_known_as: [
      { en: 'Event Dispatcher', vi: 'Bộ điều phối sự kiện' },
      { en: 'Run Loop', vi: 'Vòng lặp chạy' },
    ],
    intent: {
      en: 'An event loop serves many clients with a single thread. Events from every source go into one queue; the loop takes them out one at a time and hands each to the handler registered for its kind. The reactor is the object that owns that loop and those handlers.',
      vi: 'Vòng lặp sự kiện (event loop) phục vụ nhiều khách hàng chỉ bằng một luồng. Sự kiện từ mọi nguồn đổ vào một hàng đợi; vòng lặp lấy chúng ra từng cái một và trao mỗi cái cho trình xử lý đã đăng ký cho loại của nó. Reactor là đối tượng sở hữu vòng lặp ấy và các trình xử lý ấy.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'A chat server holds ten thousand open connections. Most of the time each one is idle, waiting for its user to type. Giving each connection its own thread means ten thousand stacks of memory, mostly asleep, and a scheduler busy switching between them. Every piece of shared state, such as the list of rooms, now needs locks as well.' },
        { type: 'paragraph', text: 'The work itself is small: read a message, look up a room, write to a few sockets. What costs so much is the waiting, and threads are an expensive way to wait.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Một máy chủ trò chuyện giữ mười nghìn kết nối đang mở. Phần lớn thời gian mỗi kết nối đều rảnh, chờ người dùng gõ phím. Cho mỗi kết nối một luồng riêng nghĩa là mười nghìn vùng ngăn xếp trong bộ nhớ, phần lớn đang ngủ, và một bộ lập lịch bận rộn chuyển qua lại giữa chúng. Mọi trạng thái dùng chung, như danh sách phòng trò chuyện, giờ cũng phải có khóa.' },
        { type: 'paragraph', text: 'Bản thân công việc lại nhỏ: đọc một tin nhắn, tra một phòng, ghi ra vài socket. Thứ tốn kém là sự chờ đợi, và luồng là một cách chờ rất đắt.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Turn every happening into an event, and let one loop handle them all. The reactor offers register(kind, handler) to say who deals with each kind of event, and post(event) for sources to report one. Its run() method is the loop: wait until an event is available, find its handler, call it, repeat. In a real server the waiting step asks the operating system which of many sockets are ready, so one call covers every connection.' },
        { type: 'paragraph', text: 'Because only the loop thread runs handlers, they never run at the same time, and state touched only by handlers needs no lock. The price is a strict rule: a handler must return quickly. A handler that sleeps, reads a large file or computes for a second freezes every other client for that second. Slow work goes to a thread pool, which posts a new event back to the loop when it is done.' },
        { type: 'paragraph', text: 'Browsers, Node.js and most GUI toolkits are built this way. Python’s asyncio and JavaScript’s async functions keep the loop but let you write a handler as one function that pauses at each await instead of as a chain of callbacks.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy biến mọi chuyện xảy ra thành một sự kiện, và để một vòng lặp lo tất cả. Reactor có register(kind, handler) để khai báo ai lo loại sự kiện nào, và post(event) để các nguồn báo về một sự kiện. Phương thức run() của nó chính là vòng lặp: chờ tới khi có sự kiện, tìm trình xử lý của nó, gọi trình xử lý, rồi lặp lại. Trong một máy chủ thật, bước chờ là hỏi hệ điều hành xem những socket nào đã sẵn sàng, nên một lời gọi bao quát được mọi kết nối.' },
        { type: 'paragraph', text: 'Vì chỉ có luồng của vòng lặp chạy các trình xử lý, chúng không bao giờ chạy cùng lúc, và trạng thái chỉ do trình xử lý chạm vào thì không cần khóa. Cái giá là một luật nghiêm ngặt: trình xử lý phải trả về thật nhanh. Một trình xử lý ngủ, đọc một tệp lớn hay tính toán mất một giây sẽ làm đứng mọi khách hàng khác trong giây đó. Việc chậm được giao cho thread pool, và khi xong, pool gửi một sự kiện mới về lại vòng lặp.' },
        { type: 'paragraph', text: 'Trình duyệt, Node.js và hầu hết bộ công cụ giao diện đồ họa đều được xây theo cách này. asyncio của Python và các hàm async của JavaScript vẫn giữ vòng lặp, nhưng cho bạn viết trình xử lý thành một hàm duy nhất tạm dừng ở mỗi lần await, thay vì một chuỗi callback.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use an event loop when:' },
        { type: 'list', items: [
          'one program must serve many clients that are mostly idle;',
          'the work per event is short, and the waiting is long;',
          'you would rather avoid locks by keeping all state on one thread;',
          'events come from many sources, such as sockets, timers and user input.',
        ] },
        { type: 'paragraph', text: 'For heavy computation it is the wrong tool on its own; pair it with a pool of workers.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng vòng lặp sự kiện khi:' },
        { type: 'list', items: [
          'một chương trình phải phục vụ nhiều khách hàng mà phần lớn thời gian đều rảnh;',
          'phần việc cho mỗi sự kiện ngắn, còn thời gian chờ thì dài;',
          'bạn muốn tránh khóa bằng cách giữ mọi trạng thái trên một luồng;',
          'sự kiện đến từ nhiều nguồn, như socket, bộ hẹn giờ và thao tác của người dùng.',
        ] },
        { type: 'paragraph', text: 'Với việc tính toán nặng, riêng nó là công cụ sai; hãy ghép nó với một nhóm luồng làm việc.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'The tea stall run by one woman', vi: 'Bà hàng nước một mình trông cả quán' },
      description: {
        en: [
          { type: 'paragraph', text: 'At the corner of a Hà Nội street, an old woman runs a tea stall: a low table, a few plastic stools, a kettle of green tea, a jar of peanut candy. She serves everyone herself. A customer calls out, she pours a glass; another raises a hand, she passes a candy; someone stands up, she takes the money. Each job takes seconds, so one person keeps a dozen stools happy.' },
          { type: 'paragraph', text: 'Reactor is her routine: one queue of calls and one pair of hands. TeaStall registers three short handlers, serveTea(), serveCandy() and takePayment(). Each Customer is a thread that calls out orders whenever they like through post(), then pays. Only the loop runs handlers, so the stall’s counts and cash tin need no lock.' },
          { type: 'paragraph', text: 'The order of the calls changes on every run. The sample prints what the loop guarantees: every event was handled, the totals and the cash add up, and never more than one handler ran at once.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Ở góc một con phố Hà Nội, một bà cụ trông quán nước: chiếc bàn thấp, vài cái ghế nhựa, ấm trà xanh, lọ kẹo lạc. Bà tự tay phục vụ tất cả. Khách gọi một tiếng, bà rót cốc trà; người khác giơ tay, bà đưa chiếc kẹo; có người đứng dậy, bà thu tiền. Việc nào cũng chỉ vài giây, nên một mình bà đủ làm vừa lòng cả chục chiếc ghế.' },
          { type: 'paragraph', text: 'Reactor là nếp làm việc của bà: một hàng tiếng gọi và một đôi tay. TeaStall đăng ký ba trình xử lý ngắn, serveTea(), serveCandy() và takePayment(). Mỗi Customer là một luồng gọi món bất cứ lúc nào qua post(), rồi trả tiền. Chỉ có vòng lặp chạy trình xử lý, nên sổ đếm và hộp tiền của quán không cần khóa.' },
          { type: 'paragraph', text: 'Thứ tự các tiếng gọi thay đổi sau mỗi lần chạy. Đoạn mã in ra những gì vòng lặp bảo đảm: sự kiện nào cũng được xử lý, các con số và tiền trong hộp khớp nhau, và chưa bao giờ có quá một trình xử lý chạy cùng lúc.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: eventLoopReactorPython },
      { language: 'typescript', label: 'TypeScript', code: eventLoopReactorTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'Reactor holds the event queue and a map from event kind to handler. TeaStall registers its handlers and never calls them itself. Customer is an event source that only knows post(). The client starts the loop and posts a close event when the sources are done.' },
        { type: 'paragraph', text: 'In Python the customers are threads and the loop runs on its own thread, reading from a thread-safe queue.Queue. JavaScript already runs on an event loop, so the TypeScript Reactor is a small loop inside the real one; posting an event wakes it through a promise.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Reactor giữ hàng đợi sự kiện và một bảng ánh xạ từ loại sự kiện tới trình xử lý. TeaStall đăng ký các trình xử lý của mình và không bao giờ tự gọi chúng. Customer là một nguồn sự kiện chỉ biết post(). Client khởi động vòng lặp và gửi sự kiện đóng quán khi các nguồn đã xong.' },
        { type: 'paragraph', text: 'Trong Python, khách hàng là các thread và vòng lặp chạy trên luồng riêng, đọc từ một queue.Queue an toàn luồng. JavaScript vốn đã chạy trên một vòng lặp sự kiện, nên Reactor của TypeScript là một vòng lặp nhỏ nằm trong vòng lặp thật; gửi một sự kiện sẽ đánh thức nó qua một promise.' },
      ],
    },
  },
  {
    id: 'actor',
    slug: 'actor',
    name: { en: 'Actor Model', vi: 'Mô hình Actor' },
    category: 'concurrency',
    complexity: 3,
    popularity: 2,
    also_known_as: [
      { en: 'Active Object', vi: 'Đối tượng chủ động' },
      { en: 'Message Passing', vi: 'Truyền thông điệp' },
    ],
    intent: {
      en: 'In the actor model, each unit of state is an actor with a private mailbox. Nothing outside an actor may touch its state; others can only send it messages, which the actor handles one at a time, so state is never shared and never needs a lock.',
      vi: 'Trong mô hình actor, mỗi khối trạng thái là một actor có hòm thư riêng. Không gì bên ngoài được chạm vào trạng thái của actor; bên khác chỉ có thể gửi thông điệp cho nó, và actor xử lý từng thông điệp một, nên trạng thái không bao giờ bị dùng chung và không bao giờ cần khóa.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'Locks work well for one shared object and badly for many. A program with dozens of objects, each touched by several threads, needs a lock for each, a rule for the order they are taken in, and constant care to keep slow calls out of critical sections. Miss one lock and data is corrupted; take two in the wrong order and the program deadlocks.' },
        { type: 'paragraph', text: 'The root cause is sharing itself: any thread can reach into any object at any moment. As the system grows, nobody can say which thread changed a value, or prove that every path took the right locks.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Khóa hoạt động tốt với một đối tượng dùng chung và tệ với nhiều đối tượng. Một chương trình có hàng chục đối tượng, mỗi đối tượng bị vài luồng chạm vào, cần một chiếc khóa cho từng cái, một quy tắc về thứ tự lấy khóa, và sự cẩn trọng không ngừng để giữ các lời gọi chậm ở ngoài đoạn găng. Sót một chiếc khóa thì dữ liệu hỏng; lấy hai chiếc sai thứ tự thì chương trình khóa chết.' },
        { type: 'paragraph', text: 'Gốc rễ nằm ở chính sự dùng chung: luồng nào cũng có thể thò tay vào đối tượng nào vào bất cứ lúc nào. Khi hệ thống lớn dần, không ai còn nói được luồng nào đã đổi một giá trị, hay chứng minh được rằng mọi nhánh đều đã lấy đúng khóa.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Stop sharing state and share messages instead. An actor bundles three things: private state, a mailbox, and a behaviour that says what to do with each message. send(message) only drops a message in the mailbox and returns. The actor’s own loop takes messages out one at a time and calls receive(message), which may change the actor’s state, send messages to other actors or create new ones. Since only that loop ever touches the state, no two pieces of code can race on it.' },
        { type: 'paragraph', text: 'Questions become messages too. To read another actor’s state, you send a request that carries a reply address, and the actor answers by sending to that address. Stopping is a message queued behind the others, so an actor finishes its pending work before it exits.' },
        { type: 'paragraph', text: 'The cost is indirection. A simple getter becomes a round trip, and logic that spans several actors must be designed as a conversation. In return, actors scale from threads in one process to processes across many machines with the same code, since a message can travel anywhere a reference can.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy thôi dùng chung trạng thái và dùng chung thông điệp thay vào đó. Một actor gói ba thứ: trạng thái riêng tư, một hòm thư, và một hành vi quy định phải làm gì với mỗi thông điệp. send(message) chỉ bỏ thông điệp vào hòm thư rồi trả về. Vòng lặp riêng của actor lấy từng thông điệp ra và gọi receive(message), phương thức có thể đổi trạng thái của actor, gửi thông điệp cho actor khác hay tạo actor mới. Vì chỉ có vòng lặp ấy chạm vào trạng thái, không có hai đoạn mã nào tranh chấp được trên nó.' },
        { type: 'paragraph', text: 'Câu hỏi cũng trở thành thông điệp. Muốn đọc trạng thái của actor khác, bạn gửi một yêu cầu kèm địa chỉ trả lời, và actor đáp bằng cách gửi tới địa chỉ đó. Dừng lại cũng là một thông điệp xếp hàng sau những thông điệp khác, nên actor làm xong việc còn dở trước khi thoát.' },
        { type: 'paragraph', text: 'Cái giá là sự gián tiếp. Một hàm lấy giá trị đơn giản trở thành một chuyến đi và về, và phần logic trải qua nhiều actor phải được thiết kế như một cuộc trò chuyện. Đổi lại, actor mở rộng được từ các luồng trong một tiến trình lên các tiến trình trên nhiều máy với cùng một đoạn mã, vì thông điệp đi được tới mọi nơi mà một tham chiếu tới được.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use actors when:' },
        { type: 'list', items: [
          'the system has many independent pieces of state, each with its own life;',
          'locks have become hard to reason about or prove correct;',
          'work may later spread across processes or machines;',
          'one failing part should be restarted without taking down the rest.',
        ] },
        { type: 'paragraph', text: 'Erlang and Akka are built entirely on actors; game servers and telephone switches use them for every player or call.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng actor khi:' },
        { type: 'list', items: [
          'hệ thống có nhiều khối trạng thái độc lập, mỗi khối có vòng đời riêng;',
          'các chiếc khóa đã trở nên khó suy luận hay khó chứng minh là đúng;',
          'công việc sau này có thể trải ra nhiều tiến trình hoặc nhiều máy;',
          'một phần hỏng cần được khởi động lại mà không kéo sập phần còn lại.',
        ] },
        { type: 'paragraph', text: 'Erlang và Akka được xây hoàn toàn trên actor; máy chủ trò chơi và tổng đài điện thoại dùng chúng cho từng người chơi hay từng cuộc gọi.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'Every house its own mailbox', vi: 'Mỗi nhà một hòm thư' },
      description: {
        en: [
          { type: 'paragraph', text: 'In a village, nobody walks into a neighbour’s house to move their rice around. If you want something from another household, you send word: a child runs over with a note, it goes into the family’s box by the gate, and the family deals with notes one by one when they get to them. The village granary works the same way: households send rice with a slip, and the keeper records each one in turn.' },
          { type: 'paragraph', text: 'Actor is the house with its mailbox and its own thread. Household keeps half of each harvest and sends the other half to the Granary as a deposit message. To learn the total, the client sends the granary a balance request carrying a reply address. No class reads another’s fields, and there is not a single lock around the rice.' },
          { type: 'paragraph', text: 'Deposits from the two houses reach the granary in a different order each run. The sample prints what message passing guarantees: each house keeps its share, the granary holds the sum of all deposits, and every message was handled once.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Trong một làng, không ai bước vào nhà hàng xóm để tự dời thóc của họ. Muốn gì ở nhà khác, ta nhắn sang: một đứa trẻ chạy qua với mảnh giấy, mảnh giấy được bỏ vào hòm thư bên cổng, và nhà ấy xem từng mảnh một khi rảnh tay. Kho thóc của làng cũng làm như vậy: các nhà gửi thóc kèm một tờ phiếu, và người giữ kho ghi sổ lần lượt từng phiếu.' },
          { type: 'paragraph', text: 'Actor là ngôi nhà cùng hòm thư và luồng riêng của nó. Household giữ một nửa mỗi vụ thu hoạch và gửi nửa kia tới Granary dưới dạng một thông điệp gửi thóc. Để biết tổng số, client gửi cho kho một yêu cầu hỏi số dư kèm địa chỉ trả lời. Không lớp nào đọc trường của lớp khác, và quanh chỗ thóc ấy không có lấy một chiếc khóa.' },
          { type: 'paragraph', text: 'Phiếu gửi thóc của hai nhà tới kho theo một thứ tự khác nhau sau mỗi lần chạy. Đoạn mã in ra những gì việc truyền thông điệp bảo đảm: mỗi nhà giữ đúng phần của mình, kho giữ đúng tổng mọi lần gửi, và thông điệp nào cũng được xử lý một lần.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: actorPython },
      { language: 'typescript', label: 'TypeScript', code: actorTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'Actor is the abstract base: it owns the mailbox and the loop, and offers start(), send() and stop(). Subclasses supply only receive(). Household holds a reference to the Granary but uses it solely to send messages.' },
        { type: 'paragraph', text: 'In Python each actor runs a thread that blocks on its queue.Queue, and the reply address is another queue. In TypeScript each actor is an async loop over an array, and the reply address is a promise’s resolve function. Either way, an actor’s state is touched only by its own loop.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Actor là lớp cơ sở trừu tượng: nó sở hữu hòm thư và vòng lặp, và cung cấp start(), send() và stop(). Các lớp con chỉ cần viết receive(). Household giữ một tham chiếu tới Granary nhưng chỉ dùng nó để gửi thông điệp.' },
        { type: 'paragraph', text: 'Trong Python, mỗi actor chạy một thread chặn chờ trên queue.Queue của nó, và địa chỉ trả lời là một queue khác. Trong TypeScript, mỗi actor là một vòng lặp async trên một mảng, và địa chỉ trả lời là hàm resolve của một promise. Cách nào thì trạng thái của actor cũng chỉ do chính vòng lặp của nó chạm vào.' },
      ],
    },
  },
  {
    id: 'barrier',
    slug: 'barrier',
    name: { en: 'Barrier', vi: 'Barrier' },
    category: 'concurrency',
    complexity: 2,
    popularity: 1,
    also_known_as: [
      { en: 'Rendezvous', vi: 'Điểm hẹn' },
      { en: 'Phase Synchronizer', vi: 'Bộ đồng bộ theo pha' },
    ],
    intent: {
      en: 'A barrier makes a fixed group of threads wait for each other. Each thread that reaches the barrier stops; when the last one arrives, all of them continue together. A reusable barrier then resets, so the group can move through a series of phases in step.',
      vi: 'Barrier (rào chắn) bắt một nhóm luồng cố định phải chờ nhau. Mỗi luồng tới rào chắn sẽ dừng lại; khi luồng cuối cùng tới nơi, tất cả cùng đi tiếp. Một barrier dùng lại được sẽ tự đặt lại sau đó, để cả nhóm đi qua một chuỗi các pha nhịp nhàng cùng nhau.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'Some parallel work comes in rounds. A physics simulation splits the world among four threads; each computes the next step for its part, but step two needs every part of step one. A parallel sort sorts chunks, then merges them, and merging must not start until all chunks are sorted.' },
        { type: 'paragraph', text: 'Joining all the threads at the end of each round and starting new ones for the next is slow and clumsy. Counting arrivals in a shared variable and spinning until it reaches four wastes the processor and is easy to get wrong, especially the second time round, when a fast thread may race ahead and change the counter before the slow ones have seen it.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Có những việc song song diễn ra theo từng vòng. Một mô phỏng vật lý chia thế giới cho bốn luồng; mỗi luồng tính bước kế tiếp cho phần của mình, nhưng bước hai cần mọi phần của bước một. Một thuật toán sắp xếp song song sắp từng khúc rồi trộn lại, và việc trộn không được bắt đầu khi chưa sắp xong mọi khúc.' },
        { type: 'paragraph', text: 'Chờ mọi luồng kết thúc ở cuối mỗi vòng rồi tạo luồng mới cho vòng sau thì chậm và vụng về. Đếm số luồng đã tới bằng một biến dùng chung rồi quay vòng chờ nó đạt bốn thì phí bộ xử lý và rất dễ sai, nhất là ở vòng thứ hai, khi một luồng nhanh có thể vượt lên và đổi bộ đếm trước khi các luồng chậm kịp nhìn thấy nó.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Give the group a barrier that knows how many parties it waits for. wait() records an arrival. If it is not the last, the thread sleeps. If it is the last, the barrier wakes everyone and resets its count for the next round. Every thread calls the same wait(), and none needs to know which one arrived last.' },
        { type: 'paragraph', text: 'Reuse needs care. A thread released from round one may call wait() for round two before a slow thread has even woken from round one. If waiting only checked the count, the slow thread could see the new count and go back to sleep. The fix is a generation number: each thread remembers the generation it arrived in and sleeps only while that generation is still current. The last arrival advances it, which releases exactly the threads of that round.' },
        { type: 'paragraph', text: 'A barrier is all or nothing. If one party crashes or never arrives, the others wait forever, so production barriers usually offer a timeout or a way to break the barrier and raise an error in every waiting thread.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy cho cả nhóm một barrier biết nó phải chờ bao nhiêu bên. wait() ghi nhận một lần tới nơi. Nếu chưa phải bên cuối, luồng đó ngủ. Nếu là bên cuối, barrier đánh thức tất cả và đặt lại bộ đếm cho vòng sau. Luồng nào cũng gọi cùng một wait(), và không luồng nào cần biết ai là người tới sau cùng.' },
        { type: 'paragraph', text: 'Dùng lại thì phải cẩn thận. Một luồng vừa được thả ở vòng một có thể gọi wait() cho vòng hai trước cả khi một luồng chậm kịp thức dậy sau vòng một. Nếu việc chờ chỉ kiểm tra bộ đếm, luồng chậm có thể thấy bộ đếm mới và lại ngủ tiếp. Cách sửa là một số thế hệ: mỗi luồng nhớ thế hệ lúc nó tới, và chỉ ngủ khi thế hệ ấy vẫn còn là thế hệ hiện tại. Bên tới cuối cùng tăng số thế hệ lên, và nhờ thế thả đúng những luồng của vòng đó.' },
        { type: 'paragraph', text: 'Barrier là được ăn cả, ngã về không. Nếu một bên gặp sự cố hoặc không bao giờ tới, các bên còn lại sẽ chờ mãi, nên barrier dùng trong thực tế thường có thời hạn chờ, hoặc cách phá rào để ném lỗi ra ở mọi luồng đang chờ.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use a barrier when:' },
        { type: 'list', items: [
          'a fixed number of threads work in phases;',
          'no thread may start a phase before every thread has finished the previous one;',
          'you want to keep the same threads across rounds instead of starting new ones;',
          'every party can be trusted to arrive, or you can set a timeout.',
        ] },
        { type: 'paragraph', text: 'Scientific computing, game simulations and parallel test start-up use barriers. For one-off waits on a group, a countdown latch is simpler.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng barrier khi:' },
        { type: 'list', items: [
          'một số luồng cố định làm việc theo từng pha;',
          'không luồng nào được bắt đầu một pha trước khi mọi luồng đã xong pha trước đó;',
          'bạn muốn giữ nguyên các luồng qua nhiều vòng thay vì tạo luồng mới;',
          'có thể tin rằng bên nào cũng sẽ tới, hoặc bạn đặt được thời hạn chờ.',
        ] },
        { type: 'paragraph', text: 'Tính toán khoa học, mô phỏng trong trò chơi và khởi động kiểm thử song song đều dùng barrier. Với lần chờ một nhóm chỉ một lần, countdown latch đơn giản hơn.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'Waiting for a full tray before the feast', vi: 'Chờ đủ mâm mới khai tiệc' },
      description: {
        en: [
          { type: 'paragraph', text: 'At a village feast, food is served on trays, one tray for every four guests. Custom says nobody at a tray picks up their chopsticks until all four are seated; the young wait for the old, and the early wait for the late. When the main dishes are cleared and the sweet soup arrives, the same courtesy applies again before anyone eats.' },
          { type: 'paragraph', text: 'Barrier is that custom, set for four parties. Feast calls wait() inside sitDown(), so a Guest cannot reach takeBite() until the tray is full. Each Guest is a thread that walks in at their own pace, and the barrier is reused for both courses, the main tray and the sweet soup.' },
          { type: 'paragraph', text: 'Who sits down first changes on every run. The sample prints what the barrier guarantees: in each course, all four guests were seated before anyone took a bite.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Ở một bữa cỗ làng, thức ăn được dọn theo mâm, cứ bốn người một mâm. Lệ làng bảo rằng chưa ai ở mâm được cầm đũa khi chưa đủ cả bốn người ngồi vào; người trẻ chờ người già, người tới sớm chờ người tới muộn. Khi các món chính đã dọn đi và chè được bưng lên, phép lịch sự ấy lại được giữ thêm một lần nữa trước khi ai đó ăn.' },
          { type: 'paragraph', text: 'Barrier là lệ ấy, đặt cho bốn bên. Feast gọi wait() bên trong sitDown(), nên một Guest không thể tới được takeBite() khi mâm chưa đủ người. Mỗi Guest là một luồng bước vào theo nhịp riêng của mình, và barrier được dùng lại cho cả hai lượt, mâm cỗ chính và bát chè.' },
          { type: 'paragraph', text: 'Ai ngồi xuống trước thay đổi sau mỗi lần chạy. Đoạn mã in ra những gì barrier bảo đảm: ở mỗi lượt, cả bốn người đều đã ngồi vào trước khi có ai gắp miếng đầu tiên.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: barrierPython },
      { language: 'typescript', label: 'TypeScript', code: barrierTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'Barrier knows the number of parties and the arrivals so far, and offers a single wait(). Feast composes it and is the phased work: sitDown() waits at the barrier, takeBite() checks that the tray was full. Guest only knows the feast.' },
        { type: 'paragraph', text: 'The Python Barrier uses a Condition and a generation number, as described above. The TypeScript one needs no generation: the last arrival swaps out the list of waiting promises and settles them, so a fast guest who reaches the next round waits in the new, empty list.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Barrier biết số bên cần chờ và số bên đã tới, và chỉ có một phương thức wait(). Feast chứa barrier và là phần việc theo pha: sitDown() chờ ở rào chắn, takeBite() kiểm tra rằng mâm đã đủ người. Guest chỉ biết bữa tiệc.' },
        { type: 'paragraph', text: 'Barrier của Python dùng một Condition và một số thế hệ, như đã tả ở trên. Bản TypeScript không cần số thế hệ: bên tới cuối cùng thay danh sách các promise đang chờ bằng một danh sách mới rồi giải quyết chúng, nên một vị khách nhanh chân tới vòng sau sẽ chờ trong danh sách mới, đang rỗng.' },
      ],
    },
  },
  {
    id: 'double-checked-locking',
    slug: 'double-checked-locking',
    name: { en: 'Double-Checked Locking', vi: 'Khóa kiểm tra hai lần' },
    category: 'concurrency',
    complexity: 2,
    popularity: 2,
    also_known_as: [
      { en: 'Lazy Initialization with a Lock', vi: 'Khởi tạo lười có khóa' },
    ],
    intent: {
      en: 'Double-checked locking creates an expensive object lazily and exactly once, without making every caller take a lock. It checks whether the object exists without the lock, takes the lock only if it does not, and checks again under the lock before creating it.',
      vi: 'Khóa kiểm tra hai lần (double-checked locking) tạo một đối tượng tốn kém theo kiểu lười và đúng một lần, mà không bắt mọi bên gọi phải lấy khóa. Nó kiểm tra xem đối tượng đã có chưa khi không giữ khóa, chỉ lấy khóa nếu chưa có, và kiểm tra lại lần nữa khi đã giữ khóa rồi mới tạo.',
    },
    problem: {
      en: [
        { type: 'paragraph', text: 'An object is costly to build: a connection pool, a large lookup table, a parsed configuration. You want to build it only when first needed, and only once. The plain lazy version, “if it is missing, create it”, breaks under threads: two threads both see it missing and both create it, wasting work or, worse, leaving two copies in use.' },
        { type: 'paragraph', text: 'Wrapping the whole check in a mutex fixes that, but now every call takes the lock, forever, even though creation happens once in the first millisecond. In a hot path called millions of times from many threads, that lock becomes the bottleneck for a question whose answer stopped changing long ago.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Một đối tượng tốn kém để dựng: một kho kết nối, một bảng tra cứu lớn, một cấu hình đã phân tích. Bạn muốn chỉ dựng nó khi lần đầu cần tới, và chỉ dựng một lần. Phiên bản lười đơn giản, “nếu chưa có thì tạo”, sẽ vỡ khi có nhiều luồng: hai luồng cùng thấy nó chưa có và cùng tạo, phí công sức, hoặc tệ hơn, để lại hai bản cùng được dùng.' },
        { type: 'paragraph', text: 'Bọc toàn bộ bước kiểm tra trong một mutex thì sửa được, nhưng giờ lời gọi nào cũng lấy khóa, mãi mãi, dù việc tạo chỉ xảy ra một lần trong mili giây đầu tiên. Trên một đoạn mã nóng được gọi hàng triệu lần từ nhiều luồng, chiếc khóa ấy trở thành nút thắt cổ chai cho một câu hỏi mà câu trả lời đã thôi thay đổi từ lâu.' },
      ],
    },
    solution: {
      en: [
        { type: 'paragraph', text: 'Check twice. The first check runs without the lock: if the object already exists, return it at once. This is the path almost every call takes, and it costs only a read. If the object is missing, take the lock and check again, because another thread may have created it while this one was waiting for the lock. Only if the second check also finds nothing does this thread create the object and store it, still under the lock.' },
        { type: 'paragraph', text: 'The subtle part is the unlocked read. On some processors and in some languages, another thread can see the reference stored before the object’s fields are fully written, and use a half-built object. Java fixes this by declaring the field volatile; C++ uses atomic variables with the right memory ordering. In CPython the global interpreter lock makes the assignment safe, and in JavaScript there is only one thread, so a plain field is enough in both samples.' },
        { type: 'paragraph', text: 'Before writing it by hand, look for something simpler. Many languages offer lazy values, once-only initialisers or module-level singletons that already do this correctly.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Hãy kiểm tra hai lần. Lần kiểm tra thứ nhất chạy khi không giữ khóa: nếu đối tượng đã có, trả về ngay. Đây là nhánh mà gần như mọi lời gọi đi qua, và nó chỉ tốn một lần đọc. Nếu đối tượng chưa có, hãy lấy khóa và kiểm tra lại, vì một luồng khác có thể đã tạo nó trong lúc luồng này chờ khóa. Chỉ khi lần kiểm tra thứ hai cũng không thấy gì, luồng này mới tạo đối tượng và cất nó đi, vẫn trong lúc giữ khóa.' },
        { type: 'paragraph', text: 'Chỗ tinh tế là lần đọc không khóa. Trên một số bộ xử lý và trong một số ngôn ngữ, luồng khác có thể thấy tham chiếu đã được lưu trước khi các trường của đối tượng được ghi xong, và dùng phải một đối tượng mới dựng dở. Java sửa điều này bằng cách khai báo trường là volatile; C++ dùng biến atomic với thứ tự bộ nhớ thích hợp. Trong CPython, khóa thông dịch toàn cục (GIL) khiến phép gán an toàn, còn JavaScript chỉ có một luồng, nên ở cả hai đoạn mã mẫu, một trường bình thường là đủ.' },
        { type: 'paragraph', text: 'Trước khi tự tay viết, hãy tìm thứ gì đơn giản hơn. Nhiều ngôn ngữ có giá trị lười, hàm khởi tạo chỉ chạy một lần hay singleton cấp mô-đun đã làm đúng việc này.' },
      ],
    },
    applicability: {
      en: [
        { type: 'paragraph', text: 'Use double-checked locking when:' },
        { type: 'list', items: [
          'an object is expensive to create and may never be needed;',
          'many threads ask for it often, so locking on every call would hurt;',
          'it must be created exactly once, even under contention;',
          'your language gives a safe way to publish the object, such as volatile or atomics.',
        ] },
        { type: 'paragraph', text: 'It is the classic way to make a thread-safe lazy Singleton.' },
      ],
      vi: [
        { type: 'paragraph', text: 'Dùng khóa kiểm tra hai lần khi:' },
        { type: 'list', items: [
          'một đối tượng tốn kém để tạo và có thể không bao giờ cần tới;',
          'nhiều luồng hỏi tới nó thường xuyên, nên khóa ở mọi lời gọi sẽ gây hại;',
          'nó phải được tạo đúng một lần, kể cả khi nhiều luồng tranh nhau;',
          'ngôn ngữ của bạn có cách an toàn để công bố đối tượng, như volatile hay atomic.',
        ] },
        { type: 'paragraph', text: 'Đây là cách kinh điển để làm một Singleton lười an toàn luồng.' },
      ],
    },
    vietnamese_example: {
      title: { en: 'The temple keeper looks through the door first', vi: 'Ông từ nhìn qua cửa rồi mới lấy chìa' },
      description: {
        en: [
          { type: 'paragraph', text: 'Before dawn on the first day of the lunar month, visitors gather at the village temple. Opening it is real work: the ông từ, the temple keeper, must find the key, unbar the heavy doors and light the incense. When someone knocks, he first glances through the gap in the door. If the gate is already open, he simply waves them in. Only if it looks shut does he fetch the key, and with the key in hand he looks once more, because a helper may have opened it in the meantime.' },
          { type: 'paragraph', text: 'TempleKeeper holds the Gate and the key. openGate() does the two checks; Gate counts how many times it was ever opened. Eight visitors try at the same moment, then five more arrive later.' },
          { type: 'paragraph', text: 'How many of the early eight reach for the key changes on every run. The sample prints what the pattern guarantees: the gate was opened once, every visitor got the same gate, and the late visitors never needed the key at all.' },
        ],
        vi: [
          { type: 'paragraph', text: 'Trước bình minh ngày mồng một, khách thập phương tụ lại trước ngôi đền làng. Mở đền là việc thật sự: ông từ phải tìm chìa, tháo then cánh cửa nặng và thắp hương. Khi có người gõ cửa, ông nhìn qua khe cửa trước đã. Nếu cổng đã mở, ông chỉ vẫy tay cho vào. Chỉ khi cổng có vẻ còn đóng, ông mới đi lấy chìa, và khi chìa đã trong tay, ông nhìn lại lần nữa, vì có thể người phụ việc đã mở cổng trong lúc ấy.' },
          { type: 'paragraph', text: 'TempleKeeper giữ Gate và chiếc chìa. openGate() thực hiện hai lần kiểm tra; Gate đếm xem nó đã từng được mở bao nhiêu lần. Tám người khách thử vào cùng một lúc, rồi năm người nữa tới muộn hơn.' },
          { type: 'paragraph', text: 'Trong tám người tới sớm, bao nhiêu người phải với tới chiếc chìa thay đổi sau mỗi lần chạy. Đoạn mã in ra những gì mẫu này bảo đảm: cổng chỉ được mở một lần, khách nào cũng gặp cùng một cổng, và những người tới muộn hoàn toàn không cần tới chìa.' },
        ],
      },
    },
    code_examples: [
      { language: 'python', label: 'Python', code: doubleCheckedLockingPython },
      { language: 'typescript', label: 'TypeScript', code: doubleCheckedLockingTypeScript },
    ],
    structure_notes: {
      en: [
        { type: 'paragraph', text: 'TempleKeeper is the lazy holder: a private gate field that starts empty, a private lock, and openGate(), which contains both checks. Gate is the expensive object and knows nothing about locking.' },
        { type: 'paragraph', text: 'In Python the lock is a threading.Lock and creating the Gate blocks for a moment. In TypeScript plain code cannot interleave, but creating the Gate is async; without the key every task that saw an empty field before the first await would open its own gate. The key is a chain of promises that admits one task at a time.' },
      ],
      vi: [
        { type: 'paragraph', text: 'TempleKeeper là nơi giữ đối tượng lười: một trường gate riêng tư lúc đầu còn trống, một chiếc khóa riêng tư, và openGate(), phương thức chứa cả hai lần kiểm tra. Gate là đối tượng tốn kém và không biết gì về khóa.' },
        { type: 'paragraph', text: 'Trong Python, khóa là một threading.Lock và việc tạo Gate chặn lại trong chốc lát. Trong TypeScript, mã thông thường không thể xen nhau, nhưng việc tạo Gate là bất đồng bộ; nếu không có chìa, mọi tác vụ thấy trường còn trống trước lần await đầu tiên đều sẽ tự mở một cổng. Chiếc chìa là một chuỗi promise chỉ cho từng tác vụ đi qua một.' },
      ],
    },
  },
]
