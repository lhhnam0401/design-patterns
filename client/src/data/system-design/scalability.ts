import { prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'Scalability is a system’s ability to handle more load, more users, more data or more requests, by adding resources, with cost growing roughly in step with the load. It is different from performance. Performance asks how fast the system is for one user today; scalability asks whether it stays that fast when there are a hundred times as many users.',
      'There are two basic moves: make one machine bigger, or add more machines. Almost every large system uses both, in different layers.',
    ],
    [
      'Khả năng mở rộng (scalability) là khả năng hệ thống gánh được nhiều tải hơn, nhiều người dùng, dữ liệu hay yêu cầu hơn, bằng cách thêm tài nguyên, với chi phí tăng gần tương ứng với tải. Nó khác với hiệu năng. Hiệu năng hỏi hệ thống nhanh tới đâu với một người dùng hôm nay; khả năng mở rộng hỏi liệu nó có giữ được tốc độ ấy khi số người dùng tăng gấp trăm lần hay không.',
      'Có hai nước đi cơ bản: làm một máy to hơn, hoặc thêm nhiều máy. Gần như mọi hệ thống lớn đều dùng cả hai, ở những tầng khác nhau.',
    ],
  ),

  how_it_works: prose(
    [
      'Vertical scaling (scaling up) moves the workload to a machine with more CPU, memory or faster disks. No code changes, no coordination, and one machine is easy to reason about. But there is a ceiling, prices climb steeply near the top of the range, upgrades usually mean downtime, and the single machine remains a single point of failure.',
      'Horizontal scaling (scaling out) runs many copies of a component behind a load balancer. There is no hard ceiling and losing one copy only removes a slice of capacity. The price is design work: any copy must be able to serve any request, so session data and files move out of the servers into shared caches, databases and object storage. Such servers are called stateless.',
      'The stateless application tier is the easy part. The data tier is harder because data has to live somewhere: read replicas spread reads, caches absorb repeated reads, and sharding splits the data itself so that writes spread too. A useful map is the scale cube:',
      [
        'X axis: clone the same service many times behind a load balancer.',
        'Y axis: split by function, so orders, payments and search scale separately.',
        'Z axis: split by data, so each server or database owns a range of customers or keys.',
      ],
    ],
    [
      'Mở rộng theo chiều dọc (scale up) chuyển khối việc sang một máy có nhiều CPU, bộ nhớ hơn hoặc ổ đĩa nhanh hơn. Không phải sửa mã, không phải phối hợp, và một máy thì dễ hình dung. Nhưng có giới hạn trần, giá tăng vọt ở những cấu hình cao nhất, nâng cấp thường phải tạm dừng, và cái máy duy nhất ấy vẫn là điểm lỗi đơn.',
      'Mở rộng theo chiều ngang (scale out) chạy nhiều bản sao của một thành phần sau bộ cân bằng tải. Không có giới hạn trần cứng, và mất một bản sao chỉ mất một phần công suất. Cái giá là công sức thiết kế: bản sao nào cũng phải phục vụ được mọi yêu cầu, nên dữ liệu phiên và tệp được chuyển ra khỏi máy chủ, vào cache, cơ sở dữ liệu và kho đối tượng dùng chung. Những máy chủ như vậy được gọi là không giữ trạng thái (stateless).',
      'Tầng ứng dụng không giữ trạng thái là phần dễ. Tầng dữ liệu khó hơn vì dữ liệu phải nằm ở đâu đó: bản sao chỉ đọc chia bớt lượt đọc, cache hứng những lượt đọc lặp lại, còn phân mảnh (sharding) chia chính dữ liệu để lượt ghi cũng được chia ra. Một tấm bản đồ hữu ích là khối lập phương mở rộng (scale cube):',
      [
        'Trục X: nhân bản cùng một dịch vụ thành nhiều bản sau bộ cân bằng tải.',
        'Trục Y: tách theo chức năng, để đặt hàng, thanh toán và tìm kiếm mở rộng riêng.',
        'Trục Z: tách theo dữ liệu, để mỗi máy chủ hay cơ sở dữ liệu giữ một nhóm khách hàng hoặc một dải khóa.',
      ],
    ],
  ),

  metaphor_explained: prose(
    [
      'When a village prepares a feast at the đình for fifty people, one large pot and one cook are enough. When the guest list grows to five hundred, there are two choices. Buy a bigger pot: simple, but the market only sells pots up to a certain size, and if that one pot cracks the whole feast is lost. Or light more stoves and call in more cooks: there is no limit, but now everyone must follow the same recipe so every pot tastes the same, someone must hand out the work, and the rice store must be shared or divided.',
      'A bigger pot is vertical scaling. More stoves are horizontal scaling, the shared recipe is stateless code, the person handing out work is the load balancer, and dividing the rice store between kitchens is sharding.',
    ],
    [
      'Khi làng làm cỗ ở đình cho năm mươi người, một nồi lớn và một người nấu là đủ. Khi khách tăng lên năm trăm, có hai lựa chọn. Mua nồi to hơn: đơn giản, nhưng chợ chỉ bán nồi tới một cỡ nhất định, và nếu cái nồi duy nhất ấy nứt thì hỏng cả cỗ. Hoặc đỏ thêm bếp, gọi thêm người nấu: không có giới hạn, nhưng mọi người phải nấu theo cùng một công thức để nồi nào cũng cùng vị, phải có người chia việc, và kho gạo phải dùng chung hoặc chia ra.',
      'Nồi to hơn là mở rộng theo chiều dọc. Thêm bếp là mở rộng theo chiều ngang; công thức chung là mã không giữ trạng thái, người chia việc là bộ cân bằng tải, còn việc chia kho gạo cho từng gian bếp là phân mảnh dữ liệu.',
    ],
  ),

  architecture: prose(
    [
      'Three identical, stateless application servers sit behind a load balancer, so adding a fourth is a configuration change. They share one primary database, which takes every write; two read replicas copy it and serve the read traffic. When writes outgrow the primary, the next step along the Z axis is to shard it.',
    ],
    [
      'Ba máy chủ ứng dụng giống hệt nhau, không giữ trạng thái, đứng sau bộ cân bằng tải, nên thêm máy thứ tư chỉ là đổi cấu hình. Chúng dùng chung một cơ sở dữ liệu chính nhận mọi lượt ghi; hai bản sao chỉ đọc chép lại từ bản chính và phục vụ lượt đọc. Khi lượt ghi vượt sức bản chính, bước tiếp theo trên trục Z là phân mảnh nó.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'users', label: 'Users', kind: 'client', x: 0, y: 1 },
      { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 1, y: 1 },
      { id: 'app1', label: 'App server 1', kind: 'service', x: 2, y: 0, detail: ['stateless'] },
      { id: 'app2', label: 'App server 2', kind: 'service', x: 2, y: 1, detail: ['stateless'] },
      { id: 'app3', label: 'App server 3', kind: 'service', x: 2, y: 2, detail: ['stateless'] },
      { id: 'db', label: 'Primary DB', kind: 'database', x: 3, y: 1, detail: ['all writes'] },
      { id: 'r1', label: 'Replica 1', kind: 'database', x: 4, y: 0.4 },
      { id: 'r2', label: 'Replica 2', kind: 'database', x: 4, y: 1.6 },
    ],
    edges: [
      { from: 'users', to: 'lb', kind: 'request' },
      { from: 'lb', to: 'app1', kind: 'request' },
      { from: 'lb', to: 'app2', kind: 'request' },
      { from: 'lb', to: 'app3', kind: 'request' },
      { from: 'app1', to: 'db', kind: 'data' },
      { from: 'app2', to: 'db', kind: 'data' },
      { from: 'app3', to: 'db', kind: 'data' },
      { from: 'db', to: 'r1', kind: 'replicates' },
      { from: 'db', to: 'r2', kind: 'replicates' },
    ],
  },

  when_to_use: prose(
    [
      'Scale up first while a bigger machine is cheap and fast to get; it buys time without design work. Scale out when:',
      [
        'the largest affordable machine is within sight of its limits;',
        'one machine failing would cause an unacceptable outage;',
        'load swings through the day and capacity should follow it automatically;',
        'different parts of the system grow at very different rates.',
      ],
    ],
    [
      'Hãy mở rộng theo chiều dọc trước khi máy to hơn còn rẻ và dễ có; cách này mua thêm thời gian mà không tốn công thiết kế. Chuyển sang mở rộng theo chiều ngang khi:',
      [
        'chiếc máy lớn nhất còn chi trả được đã gần chạm giới hạn;',
        'một máy hỏng sẽ gây gián đoạn không chấp nhận được;',
        'tải dao động trong ngày và công suất cần tự động chạy theo;',
        'các phần của hệ thống tăng trưởng với tốc độ rất khác nhau.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Scaling up or out', 'Mở rộng dọc hay ngang'],
      [['Aspect', 'Khía cạnh'], ['Vertical', 'Theo chiều dọc'], ['Horizontal', 'Theo chiều ngang']],
      [
        [['Limit', 'Giới hạn'], ['The largest machine on sale', 'Chiếc máy lớn nhất bán trên thị trường'], ['Practically none for stateless tiers', 'Gần như không có với tầng không giữ trạng thái']],
        [['Failure', 'Khi có sự cố'], ['One machine down means the service is down', 'Một máy hỏng là cả dịch vụ ngừng'], ['Losing one node removes a slice of capacity', 'Mất một nút chỉ mất một phần công suất']],
        [['Cost curve', 'Đường chi phí'], ['Steep near the top of the range', 'Tăng vọt ở những cấu hình cao nhất'], ['Roughly linear in commodity machines', 'Gần tuyến tính với máy phổ thông']],
        [['Design effort', 'Công sức thiết kế'], ['None', 'Không có'], ['Stateless servers, shared state, partitioned data', 'Máy chủ không trạng thái, trạng thái dùng chung, dữ liệu phân mảnh']],
      ],
    ),
    table(
      ['The scale cube', 'Khối lập phương mở rộng'],
      [['Axis', 'Trục'], ['Splits by', 'Chia theo'], ['Typical tool', 'Công cụ điển hình']],
      [
        [['X', 'X'], ['Identical copies', 'Các bản sao giống hệt nhau'], ['Load balancer, read replicas', 'Bộ cân bằng tải, bản sao chỉ đọc']],
        [['Y', 'Y'], ['Function or service', 'Chức năng hoặc dịch vụ'], ['Microservices', 'Microservices']],
        [['Z', 'Z'], ['Data ownership', 'Quyền sở hữu dữ liệu'], ['Sharding by customer or key', 'Phân mảnh theo khách hàng hoặc khóa']],
      ],
    ),
  ],

  pitfalls: prose(
    [[
      'Keeping sessions in server memory, which forces sticky sessions and loses users when a server restarts.',
      'Scaling the application tier while the database is the real bottleneck; more servers then only add connections.',
      'Expecting linear gains: shared locks, coordination and the parts that must run in sequence limit how far adding machines helps.',
      'Autoscaling that reacts too slowly, or new nodes that start with cold caches during a traffic spike.',
      'Never load-testing beyond today’s traffic, so the first limit is discovered in production.',
    ]],
    [[
      'Giữ phiên làm việc trong bộ nhớ máy chủ, buộc phải dùng phiên dính (sticky session) và đánh mất người dùng mỗi khi máy khởi động lại.',
      'Mở rộng tầng ứng dụng trong khi nút thắt thật nằm ở cơ sở dữ liệu; thêm máy chủ lúc đó chỉ thêm kết nối.',
      'Kỳ vọng tăng tuyến tính: khóa dùng chung, việc phối hợp và những phần buộc phải chạy tuần tự giới hạn lợi ích của việc thêm máy.',
      'Tự động mở rộng phản ứng quá chậm, hoặc máy mới khởi động với cache trống ngay giữa đợt tăng tải.',
      'Không bao giờ thử tải vượt mức hôm nay, nên giới hạn đầu tiên chỉ được phát hiện trên môi trường thật.',
    ]],
  ),

  related: ['load-balancer', 'caching', 'sharding', 'replication', 'microservices'],
}

export default article
