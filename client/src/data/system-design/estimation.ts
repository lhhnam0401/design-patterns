import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/estimation.py?raw'
import typescript from './code/estimation.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Back-of-the-envelope estimation turns a few facts about users into the numbers that shape a design: requests per second, storage, bandwidth and memory. The goal is the right order of magnitude, not precision. Knowing whether a service needs 40 writes a second or 40,000 decides whether one database is enough or the data must be split across many.',
      'Every other article on this site uses the same reference numbers, collected here, so that their estimates can be compared with each other.',
    ],
    [
      'Ước lượng nhanh (back-of-the-envelope) biến vài thông tin về người dùng thành những con số định hình thiết kế: số yêu cầu mỗi giây, dung lượng lưu trữ, băng thông và bộ nhớ. Mục tiêu là đúng bậc độ lớn, không phải chính xác tuyệt đối. Biết dịch vụ cần 40 hay 40.000 lượt ghi mỗi giây sẽ quyết định một cơ sở dữ liệu là đủ hay phải chia dữ liệu ra nhiều máy.',
      'Mọi bài khác trên trang này dùng chung bộ số tham chiếu tập hợp ở đây, để các phép ước lượng có thể so sánh được với nhau.',
    ],
  ),

  how_it_works: prose(
    [
      'Start from what you know about people, then convert it step by step:',
      [
        'Daily active users × actions per user gives actions per day.',
        'Divide by 10⁵ seconds (a day is 86,400 s) for the average rate, and double it for the peak.',
        'Split reads from writes; their ratio decides where caches and replicas pay off.',
        'Writes per day × bytes per item × 365 gives yearly storage; multiply by 3 for replicas.',
        'Reads per second × bytes per response gives outgoing bandwidth.',
      ],
      'Keep every number round and write down each assumption next to it. A reviewer can then challenge “20 views per user per day” directly instead of untangling the arithmetic.',
      'Two shortcuts make the arithmetic quick. Powers of ten and powers of two line up: 2¹⁰ is about a thousand, 2²⁰ a million, 2³⁰ a billion. And latency comes in a few memorable steps: memory in about 100 nanoseconds, an SSD read in about 100 microseconds, a round trip inside a datacenter in about half a millisecond, and a round trip between continents in about 150 milliseconds.',
    ],
    [
      'Hãy bắt đầu từ những gì đã biết về con người, rồi quy đổi từng bước:',
      [
        'Số người dùng hoạt động mỗi ngày × số thao tác của mỗi người cho ra số thao tác mỗi ngày.',
        'Chia cho 10⁵ giây (một ngày có 86.400 giây) để được tốc độ trung bình, rồi nhân đôi để có mức cao điểm.',
        'Tách lượt đọc khỏi lượt ghi; tỉ lệ giữa chúng quyết định cache và bản sao có đáng hay không.',
        'Số lượt ghi mỗi ngày × số byte mỗi mục × 365 cho ra dung lượng mỗi năm; nhân 3 cho các bản sao.',
        'Số lượt đọc mỗi giây × số byte mỗi phản hồi cho ra băng thông đầu ra.',
      ],
      'Giữ mọi con số tròn và ghi giả định ngay bên cạnh. Người duyệt nhờ đó có thể phản biện thẳng vào “mỗi người xem 20 lần một ngày” thay vì phải gỡ rối phép tính.',
      'Hai mẹo giúp tính nhanh. Lũy thừa của 10 và của 2 khớp nhau: 2¹⁰ xấp xỉ một nghìn, 2²⁰ một triệu, 2³⁰ một tỷ. Còn độ trễ chỉ có vài nấc dễ nhớ: đọc bộ nhớ khoảng 100 nano giây, đọc SSD khoảng 100 micro giây, một vòng khứ hồi trong trung tâm dữ liệu khoảng nửa mili giây, và một vòng khứ hồi giữa hai châu lục khoảng 150 mili giây.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Before a country wedding, the family never counts grains of rice. They count guests, divide by six people per tray, and work out how many trays to cook and how many kitchens to borrow from the neighbours. Six hundred guests means a hundred trays; at twenty-five trays per kitchen, four kitchens. A few extra trays are prepared for late arrivals.',
      'System estimation follows the same habit. Guests are daily users, a tray is the batch each request serves, kitchens are servers, the extra trays are the peak factor and the spare dishes kept back are replicas. Round numbers are enough to decide how many pots to borrow; the code sample runs both calculations side by side.',
    ],
    [
      'Trước đám cưới ở quê, chẳng ai đếm từng hạt gạo. Người ta đếm khách, chia cho sáu người một mâm, rồi tính phải nấu bao nhiêu mâm và mượn mấy cái bếp của hàng xóm. Sáu trăm khách là một trăm mâm; mỗi bếp lo hai mươi lăm mâm thì cần bốn bếp. Thêm vài mâm dự phòng cho khách đến muộn.',
      'Ước lượng hệ thống cũng theo đúng thói quen ấy. Khách là người dùng mỗi ngày, mâm là phần việc mỗi yêu cầu phục vụ, bếp là máy chủ, mâm dự phòng là hệ số cao điểm, còn phần thức ăn để dành là các bản sao. Số tròn là đủ để biết phải mượn bao nhiêu nồi; đoạn mã mẫu chạy hai phép tính song song với nhau.',
    ],
  ),

  architecture: prose(
    [
      'The diagram is the photo-sharing service from the code sample, labelled with its estimates. Ten million daily users make 2,000 reads a second, so a cache holds the popular metadata. Photos are large, so they live in object storage and reach users through a CDN, which carries most of the 600 MB a second of outgoing traffic.',
    ],
    [
      'Sơ đồ là dịch vụ chia sẻ ảnh trong đoạn mã mẫu, có ghi kèm các con số ước lượng. Mười triệu người dùng mỗi ngày tạo 2.000 lượt đọc mỗi giây, nên một cache giữ phần siêu dữ liệu được xem nhiều. Ảnh có dung lượng lớn, nên được lưu trong kho đối tượng và tới tay người dùng qua CDN, nơi gánh phần lớn 600 MB mỗi giây lưu lượng đầu ra.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1, detail: ['10 M per day'] },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1, y: 1 },
      { id: 'web', label: 'Photo API', kind: 'service', x: 2, y: 1, detail: ['2,000 reads/s', '20 writes/s'] },
      { id: 'cache', label: 'Metadata cache', kind: 'cache', x: 2, y: 0 },
      { id: 'db', label: 'Metadata DB', kind: 'database', x: 3, y: 1 },
      { id: 'cdn', label: 'CDN', kind: 'cdn', x: 1, y: 2.2, detail: ['600 MB/s out'] },
      { id: 'blob', label: 'Photo storage', kind: 'storage', x: 3, y: 2.2, detail: ['657 TB per year'] },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request' },
      { from: 'lb', to: 'web', kind: 'request' },
      { from: 'web', to: 'cache', kind: 'data' },
      { from: 'web', to: 'db', kind: 'data' },
      { from: 'web', to: 'blob', kind: 'data', label: '600 GB/day' },
      { from: 'users', to: 'cdn', kind: 'request', label: 'photos' },
      { from: 'cdn', to: 'blob', kind: 'request', label: 'on miss' },
    ],
  },

  when_to_use: prose(
    [
      'Estimate before drawing boxes, and again whenever a requirement changes:',
      [
        'at the start of a design, to find which resource will run out first;',
        'when choosing between one database and a sharded one, or between disk and memory;',
        'when a cost question comes up, since storage and bandwidth translate directly into money;',
        'in an interview, where stating assumptions out loud matters as much as the result.',
      ],
    ],
    [
      'Hãy ước lượng trước khi vẽ sơ đồ, và làm lại mỗi khi yêu cầu thay đổi:',
      [
        'khi bắt đầu thiết kế, để biết tài nguyên nào sẽ cạn trước;',
        'khi phải chọn giữa một cơ sở dữ liệu hay nhiều phân mảnh, giữa ổ đĩa hay bộ nhớ;',
        'khi có câu hỏi về chi phí, vì dung lượng lưu trữ và băng thông quy thẳng ra tiền;',
        'trong buổi phỏng vấn, nơi việc nói rõ giả định quan trọng không kém kết quả.',
      ],
    ],
  ),

  figures: [
    figure(['Seconds in a day', 'Số giây trong một ngày'], ['≈ 10⁵', '≈ 10⁵'], ['86,400, rounded up so division is easy.', '86.400, làm tròn lên cho dễ chia.']),
    figure(['Peak load', 'Tải cao điểm'], ['2 × average', '2 × trung bình'], ['Daily traffic is not flat; most services peak in the evening.', 'Lưu lượng trong ngày không đều; phần lớn dịch vụ cao điểm vào buổi tối.']),
    figure(['Copies of each stored byte', 'Số bản sao của mỗi byte lưu trữ'], ['3', '3'], ['Survives one failure while another node is being repaired.', 'Chịu được một sự cố trong lúc một nút khác đang được sửa.']),
    figure(['99.9% availability', 'Tính sẵn sàng 99,9%'], ['8.76 h down / year', '8,76 giờ ngừng / năm'], ['0.1% of 8,760 hours. 99.99% allows 52.6 minutes.', '0,1% của 8.760 giờ. Mức 99,99% chỉ cho phép 52,6 phút.']),
  ],

  tradeoffs: [
    table(
      ['Latency reference numbers', 'Bảng độ trễ tham chiếu'],
      [['Operation', 'Thao tác'], ['Time', 'Thời gian'], ['What it means', 'Ý nghĩa']],
      [
        [['Read from main memory', 'Đọc bộ nhớ chính'], ['~100 ns', '~100 ns'], ['Ten million reads a second on one core', 'Mười triệu lượt đọc mỗi giây trên một nhân']],
        [['Random read from an SSD', 'Đọc ngẫu nhiên trên SSD'], ['~100 µs', '~100 µs'], ['A thousand times slower than memory', 'Chậm hơn bộ nhớ một nghìn lần']],
        [['Round trip in one datacenter', 'Khứ hồi trong một trung tâm dữ liệu'], ['~0.5 ms', '~0,5 ms'], ['Each call to another service costs this at least', 'Mỗi lần gọi dịch vụ khác tốn ít nhất chừng này']],
        [['Round trip between continents', 'Khứ hồi giữa hai châu lục'], ['~150 ms', '~150 ms'], ['Why global services keep copies near users', 'Lý do dịch vụ toàn cầu đặt bản sao gần người dùng']],
      ],
    ),
    table(
      ['Rounding shortcuts', 'Mẹo làm tròn'],
      [['Quantity', 'Đại lượng'], ['Exact', 'Chính xác'], ['Use', 'Dùng']],
      [
        [['2¹⁰ bytes', '2¹⁰ byte'], ['1,024', '1.024'], ['1 thousand (KB)', '1 nghìn (KB)']],
        [['2³⁰ bytes', '2³⁰ byte'], ['1,073,741,824', '1.073.741.824'], ['1 billion (GB)', '1 tỷ (GB)']],
        [['Seconds in a month', 'Số giây trong một tháng'], ['2,592,000', '2.592.000'], ['2.5 million', '2,5 triệu']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'False precision: “2,314 requests a second” suggests a certainty the inputs never had. Round to one or two significant digits.',
      'Forgetting the multipliers: peak traffic, replicas, indexes and backups can each double or triple the plain figure.',
      'Mixing bits and bytes: network links are sold in bits per second, so 600 MB/s is 4.8 Gbit/s.',
      'Hiding assumptions inside the arithmetic, so nobody can see which one is wrong.',
      'Estimating only today’s load and forgetting growth over the system’s lifetime.',
    ]],
    [[
      'Chính xác giả tạo: “2.314 yêu cầu mỗi giây” gợi một sự chắc chắn mà dữ liệu đầu vào chưa từng có. Hãy làm tròn tới một hai chữ số có nghĩa.',
      'Quên các hệ số nhân: cao điểm, bản sao, chỉ mục và bản sao lưu đều có thể làm con số gốc tăng gấp đôi, gấp ba.',
      'Nhầm bit với byte: đường truyền mạng được bán theo bit mỗi giây, nên 600 MB/giây là 4,8 Gbit/giây.',
      'Giấu giả định trong phép tính, khiến không ai nhìn ra giả định nào sai.',
      'Chỉ ước lượng tải hôm nay mà quên mức tăng trưởng trong suốt vòng đời hệ thống.',
    ]],
  ),

  related: ['scalability', 'latency-throughput', 'availability', 'url-shortener', 'caching'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
