import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/unique-ids.py?raw'
import typescript from './code/unique-ids.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'On a single database, an auto-increment column hands out unique IDs for free. Across many servers and many shards it breaks down: two shards both produce ID 1, and asking one central counter for every ID makes that counter a bottleneck and a single point of failure.',
      'A good distributed ID is unique without coordination on every request, compact enough to index well (often 64 bits), and ideally sortable by creation time, so that new rows land at the end of an index and IDs hint at their own age.',
    ],
    [
      'Trên một cơ sở dữ liệu duy nhất, cột tự tăng cấp ID duy nhất miễn phí. Khi có nhiều máy chủ và nhiều phân mảnh, cách này đổ vỡ: hai phân mảnh cùng sinh ra ID 1, còn hỏi một bộ đếm trung tâm cho mỗi ID thì biến bộ đếm đó thành nút thắt và điểm lỗi đơn.',
      'Một ID phân tán tốt là duy nhất mà không cần phối hợp ở mỗi yêu cầu, đủ gọn để đánh chỉ mục tốt (thường là 64 bit), và tốt nhất là sắp được theo thời gian tạo, để dòng mới rơi vào cuối chỉ mục và ID tự cho biết tuổi của nó.',
    ],
  ),

  how_it_works: prose(
    [
      'The common approaches:',
      [
        'UUID version 4: 122 random bits in a 128-bit value. No coordination at all, but large and in random order, which scatters inserts across a B-tree index.',
        'UUID version 7: a 128-bit value that starts with a millisecond timestamp, so it sorts by time while still needing no coordination.',
        'Ticket server: a central database hands out numbers, ideally in blocks of thousands so each server only asks occasionally.',
        'Snowflake: a 64-bit ID built from a timestamp, a machine number and a sequence.',
      ],
      'A Snowflake ID packs 41 bits of milliseconds since a chosen epoch, enough for about 69 years; 10 bits of machine ID, for 1,024 machines; and 12 bits of sequence, for 4,096 IDs per machine per millisecond. Each machine generates IDs locally. Within one millisecond it counts up the sequence; when the sequence runs out it waits for the next millisecond. IDs from one machine are strictly increasing, and IDs across machines sort roughly by time.',
      'Two things need care: every running generator must have a different machine ID, usually assigned through a coordination service at startup, and the clock must never run backwards, so a generator that sees time go back refuses to issue IDs until it catches up.',
    ],
    [
      'Các cách tiếp cận thường gặp:',
      [
        'UUID phiên bản 4: 122 bit ngẫu nhiên trong một giá trị 128 bit. Hoàn toàn không cần phối hợp, nhưng to và theo thứ tự ngẫu nhiên, làm các lượt chèn rải khắp chỉ mục B-tree.',
        'UUID phiên bản 7: giá trị 128 bit bắt đầu bằng dấu thời gian mili giây, nên sắp được theo thời gian mà vẫn không cần phối hợp.',
        'Máy chủ cấp số (ticket server): một cơ sở dữ liệu trung tâm cấp số, tốt nhất là theo khối hàng nghìn số để mỗi máy chủ chỉ thỉnh thoảng mới phải hỏi.',
        'Snowflake: ID 64 bit ghép từ dấu thời gian, số hiệu máy và số thứ tự.',
      ],
      'Một ID Snowflake gói 41 bit mili giây tính từ một mốc tự chọn, đủ dùng khoảng 69 năm; 10 bit số hiệu máy, cho 1.024 máy; và 12 bit số thứ tự, cho 4.096 ID mỗi máy mỗi mili giây. Mỗi máy tự sinh ID tại chỗ. Trong cùng một mili giây, nó tăng số thứ tự; khi hết số thứ tự thì chờ sang mili giây tiếp theo. ID từ một máy luôn tăng dần, còn ID giữa các máy gần như sắp theo thời gian.',
      'Hai điều cần cẩn thận: mỗi bộ sinh đang chạy phải có số hiệu máy khác nhau, thường được cấp qua một dịch vụ điều phối lúc khởi động, và đồng hồ không bao giờ được chạy lùi, nên bộ sinh thấy thời gian quay ngược sẽ từ chối cấp ID cho tới khi đồng hồ bắt kịp.',
    ],
  ),

  metaphor_explained: prose(
    [
      'A village clerk numbering land deeds did not send to the capital for each number. He wrote the year, the name of his village and the deed’s place in that year’s register: year of the Dragon, village of Đông Ngạc, number 15. Clerks in different villages could number deeds at the same time without ever clashing, and sorting deeds by number roughly sorted them by date.',
      'A Snowflake ID is the same deed number in binary: the year is the timestamp, the village is the machine ID and the place in the register is the sequence. Two villages must never share a name, just as two generators must never share a machine ID.',
    ],
    [
      'Người thư ký làng đánh số văn tự ruộng đất không phải gửi lên kinh đô xin từng số. Ông ghi năm, tên làng mình và thứ tự của văn tự trong sổ năm ấy: năm Giáp Thìn, làng Đông Ngạc, số 15. Thư ký ở những làng khác nhau có thể đánh số cùng lúc mà không bao giờ trùng, và xếp văn tự theo số thì gần như cũng là xếp theo ngày.',
      'ID Snowflake chính là số văn tự ấy viết bằng hệ nhị phân: năm là dấu thời gian, làng là số hiệu máy, còn thứ tự trong sổ là số thứ tự. Hai làng không bao giờ được trùng tên, cũng như hai bộ sinh không bao giờ được trùng số hiệu máy.',
    ],
  ),

  architecture: prose(
    [
      'Each service instance claims a machine ID from a small registry when it starts and then generates IDs locally, with no network call per ID. Orders and payments written by different instances get unique, roughly time-ordered keys, and the shared database never has to hand out numbers.',
    ],
    [
      'Mỗi phiên bản dịch vụ xin một số hiệu máy từ một sổ đăng ký nhỏ khi khởi động, rồi tự sinh ID tại chỗ, không cần lời gọi mạng nào cho mỗi ID. Đơn hàng và thanh toán do các phiên bản khác nhau ghi đều có khóa duy nhất, gần như sắp theo thời gian, và cơ sở dữ liệu dùng chung không bao giờ phải cấp số.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'orders', label: 'Order service', kind: 'service', x: 0, y: 0, detail: ['Snowflake, machine 7'] },
      { id: 'payments', label: 'Payment service', kind: 'service', x: 0, y: 2, detail: ['Snowflake, machine 12'] },
      { id: 'registry', label: 'Machine ID registry', kind: 'service', x: 1.6, y: 1, detail: ['etcd'] },
      { id: 'db', label: 'Orders DB', kind: 'database', x: 3.2, y: 1 },
    ],
    edges: [
      { from: 'orders', to: 'registry', kind: 'request', label: 'claim ID at start' },
      { from: 'payments', to: 'registry', kind: 'request', label: 'claim ID at start' },
      { from: 'orders', to: 'db', kind: 'data', label: 'insert' },
      { from: 'payments', to: 'db', kind: 'data', label: 'insert' },
    ],
  },

  when_to_use: prose(
    [
      'Use a database sequence while there is one database. Move to Snowflake-style or UUIDv7 IDs when data is sharded, when several services or regions create records independently, or when IDs must exist before a row is written, for example to make a request idempotent. Use UUIDv4 when IDs must reveal nothing about time or volume.',
    ],
    [
      'Hãy dùng chuỗi số của cơ sở dữ liệu khi chỉ có một cơ sở dữ liệu. Chuyển sang ID kiểu Snowflake hoặc UUIDv7 khi dữ liệu được phân mảnh, khi nhiều dịch vụ hay khu vực tạo bản ghi độc lập, hoặc khi ID phải có trước khi ghi dòng, chẳng hạn để làm một yêu cầu thành idempotent. Hãy dùng UUIDv4 khi ID không được để lộ gì về thời gian hay số lượng.',
    ],
  ),

  figures: [
    figure(['Lifetime of 41 bits of milliseconds', 'Tuổi thọ của 41 bit mili giây'], ['~69 years', '~69 năm'], ['2⁴¹ ms from the chosen epoch.', '2⁴¹ ms tính từ mốc đã chọn.']),
    figure(['IDs per machine', 'Số ID mỗi máy'], ['4,096 per ms', '4.096 mỗi ms'], ['About 4 million a second.', 'Khoảng 4 triệu mỗi giây.']),
    figure(['Machines', 'Số máy'], ['1,024', '1.024'], ['10 bits of machine ID.', '10 bit số hiệu máy.']),
  ],

  tradeoffs: [
    table(
      ['ID schemes', 'Các cách sinh ID'],
      [['Scheme', 'Cách'], ['Size', 'Kích thước'], ['Sorted by time', 'Sắp theo thời gian'], ['Coordination', 'Phối hợp']],
      [
        [['Auto-increment', 'Tự tăng'], ['64 bits', '64 bit'], ['Yes', 'Có'], ['One database for every ID', 'Một cơ sở dữ liệu cho mọi ID']],
        [['UUIDv4', 'UUIDv4'], ['128 bits', '128 bit'], ['No', 'Không'], ['None', 'Không cần']],
        [['UUIDv7', 'UUIDv7'], ['128 bits', '128 bit'], ['Yes', 'Có'], ['None', 'Không cần']],
        [['Ticket server with blocks', 'Máy chủ cấp số theo khối'], ['64 bits', '64 bit'], ['Roughly', 'Gần đúng'], ['Once per block', 'Mỗi khối một lần']],
        [['Snowflake', 'Snowflake'], ['64 bits', '64 bit'], ['Roughly', 'Gần đúng'], ['Machine ID at startup', 'Số hiệu máy lúc khởi động']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'A clock stepped backwards by time synchronisation, which can repeat IDs unless the generator refuses to run.',
      'Two instances started with the same machine ID, for example after copying a configuration file.',
      'Sending 64-bit IDs as JSON numbers: JavaScript loses precision above 2⁵³, so send them as strings.',
      'Exposing sequential IDs publicly, which reveals business volume and invites enumeration.',
      'Using random UUIDv4 as the primary key of a large, write-heavy table, which fragments its index.',
    ]],
    [[
      'Đồng hồ bị đồng bộ thời gian kéo lùi, có thể sinh lại ID cũ trừ khi bộ sinh từ chối chạy.',
      'Hai phiên bản khởi động với cùng số hiệu máy, chẳng hạn sau khi chép nguyên một tệp cấu hình.',
      'Gửi ID 64 bit dưới dạng số JSON: JavaScript mất độ chính xác khi vượt 2⁵³, nên hãy gửi dưới dạng chuỗi.',
      'Để lộ ID tuần tự ra ngoài, làm lộ quy mô kinh doanh và tạo điều kiện dò lần lượt.',
      'Dùng UUIDv4 ngẫu nhiên làm khóa chính của một bảng lớn ghi nhiều, làm phân mảnh chỉ mục của nó.',
    ]],
  ),

  related: ['url-shortener', 'sharding', 'consensus', 'indexing', 'idempotency'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
