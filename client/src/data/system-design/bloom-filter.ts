import { figure, prose, table } from '../articleHelpers'
import type { ConceptArticle } from '../../types/systemDesign'
import python from './code/bloom-filter.py?raw'
import typescript from './code/bloom-filter.ts?raw'

const article: ConceptArticle = {
  kind: 'concept',

  overview: prose(
    [
      'A Bloom filter answers one question very cheaply: “have I seen this item before?” It can say “definitely not” with certainty, or “probably yes” with a small, tunable chance of being wrong. In exchange for that uncertainty it needs about ten bits per item, whatever the items are: a billion URLs fit in roughly 1.2 GB instead of the hundred gigabytes a hash set would need.',
      'Bloom filters rarely hold the answer themselves. They stand in front of something slow, such as a disk lookup, a network call or a database read, and let most “no” questions skip it entirely.',
    ],
    [
      'Bloom filter trả lời một câu hỏi với chi phí rất thấp: “mình đã gặp phần tử này chưa?” Nó có thể nói “chắc chắn chưa” một cách tuyệt đối, hoặc “có lẽ rồi” với một khả năng sai nhỏ và điều chỉnh được. Đổi lại sự không chắc chắn đó, nó chỉ cần khoảng mười bit cho mỗi phần tử, bất kể phần tử là gì: một tỷ URL vừa trong khoảng 1,2 GB thay vì hàng trăm gigabyte nếu dùng tập băm (hash set).',
      'Bloom filter hiếm khi tự nắm câu trả lời. Nó đứng trước một thứ chậm, như tra đĩa, gọi mạng hay đọc cơ sở dữ liệu, và giúp phần lớn câu hỏi “không có” bỏ qua hẳn bước đó.',
    ],
  ),

  how_it_works: prose(
    [
      'The filter is an array of m bits, all zero at the start, and k independent hash functions that each map an item to one position in the array.',
      [
        'Add: hash the item k times and set those k bits to 1.',
        'Query: hash the item the same k times. If any of those bits is 0, the item was never added. If all are 1, it was probably added, but other items may have set those bits by chance.',
      ],
      'The false-positive rate depends on bits per item and on k. With n items, the best k is (m / n) × ln 2, and the rate is then about 0.6185^(m/n). Ten bits per item give about 1%; fifteen give about 0.1%. In practice two base hashes are enough: position i is h1 + i × h2, which behaves like k independent hashes.',
      'A plain Bloom filter cannot delete, because clearing a bit might erase evidence of another item. A counting Bloom filter keeps a small counter instead of each bit, at four times the memory. Nor can it grow: once full, the false-positive rate climbs, so the filter must be sized for the final n or rebuilt larger.',
    ],
    [
      'Bộ lọc là một mảng m bit, ban đầu toàn 0, cùng k hàm băm độc lập, mỗi hàm ánh xạ một phần tử tới một vị trí trong mảng.',
      [
        'Thêm: băm phần tử k lần và đặt k bit đó thành 1.',
        'Hỏi: băm phần tử đúng k lần như vậy. Nếu có bất kỳ bit nào bằng 0, phần tử chưa từng được thêm. Nếu tất cả đều bằng 1, có lẽ nó đã được thêm, nhưng cũng có thể các phần tử khác đã tình cờ bật những bit đó.',
      ],
      'Tỉ lệ dương tính giả phụ thuộc vào số bit cho mỗi phần tử và vào k. Với n phần tử, k tốt nhất là (m / n) × ln 2, khi đó tỉ lệ sai vào khoảng 0,6185^(m/n). Mười bit mỗi phần tử cho khoảng 1%; mười lăm bit cho khoảng 0,1%. Trên thực tế chỉ cần hai hàm băm gốc: vị trí thứ i là h1 + i × h2, hoạt động gần như k hàm băm độc lập.',
      'Bloom filter cơ bản không xóa được, vì xóa một bit có thể xóa luôn dấu vết của phần tử khác. Bloom filter đếm (counting Bloom filter) giữ một bộ đếm nhỏ thay cho mỗi bit, tốn gấp bốn lần bộ nhớ. Nó cũng không lớn thêm được: khi đầy, tỉ lệ sai tăng vọt, nên phải chọn kích thước theo n cuối cùng hoặc dựng lại một bộ lọc lớn hơn.',
    ],
  ),

  metaphor_explained: prose(
    [
      'Picture an old village gate with a wooden board beside it. The watchman cannot write, so for each person who enters he cuts a few notches at places decided by the person’s name. Later someone asks: “did the salt trader pass today?” The watchman checks the places that name would have notched. If even one is smooth, the trader certainly never came. If all are cut, he probably did, though other visitors may have notched the same spots.',
      'The board is the bit array, the rule from name to places is the set of hash functions, and the smooth spot is the certain “no”. The board never records who came, only enough to rule people out, which is why it stays so small. And once notched, wood cannot be smoothed again: a plain Bloom filter cannot forget.',
    ],
    [
      'Hãy hình dung cổng làng xưa với tấm ván gỗ bên cạnh. Người gác cổng không biết chữ, nên mỗi khi có người vào, ông khắc vài vạch ở những chỗ do tên người đó quyết định. Sau đó có người hỏi: “hôm nay ông lái muối có qua cổng không?” Người gác xem những chỗ mà tên ấy lẽ ra đã được khắc. Chỉ cần một chỗ còn nhẵn là chắc chắn ông lái muối chưa đến. Nếu chỗ nào cũng có vạch thì có lẽ ông đã qua, dù cũng có thể những khách khác đã khắc trùng chỗ.',
      'Tấm ván là mảng bit, quy tắc từ tên ra vị trí là các hàm băm, còn chỗ nhẵn là câu trả lời “không” chắc chắn. Tấm ván không bao giờ ghi ai đã đến, chỉ ghi đủ để loại trừ, nên nó luôn nhỏ gọn. Và gỗ đã khắc thì không làm nhẵn lại được: Bloom filter cơ bản không thể quên.',
    ],
  ),

  architecture: prose(
    [
      'A storage engine built on sorted files, such as Cassandra or RocksDB, keeps one Bloom filter in memory for each file on disk. A read for a key asks every file’s filter first and opens only the files that answer “maybe”. Without the filters, a read for a missing key would touch every file; with them it usually touches none.',
    ],
    [
      'Một bộ máy lưu trữ dựa trên các tệp đã sắp xếp, như Cassandra hay RocksDB, giữ trong bộ nhớ một Bloom filter cho mỗi tệp trên đĩa. Lần đọc một khóa sẽ hỏi bộ lọc của từng tệp trước và chỉ mở những tệp trả lời “có thể”. Không có bộ lọc, đọc một khóa không tồn tại phải chạm tới mọi tệp; có bộ lọc, thường không phải chạm tệp nào.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', x: 0, y: 1 },
      { id: 'engine', label: 'Storage engine', kind: 'service', x: 1, y: 1, detail: ['GET key'] },
      { id: 'filters', label: 'Bloom filters', kind: 'cache', x: 2, y: 0, detail: ['in memory', '10 bits per key'] },
      { id: 'files', label: 'SSTable files', kind: 'database', x: 2, y: 2, detail: ['on disk'] },
    ],
    edges: [
      { from: 'client', to: 'engine', kind: 'request', label: 'read key' },
      { from: 'engine', to: 'filters', kind: 'data', label: 'maybe here?' },
      { from: 'engine', to: 'files', kind: 'data', label: 'only on “maybe”' },
    ],
  },

  when_to_use: prose(
    [
      'Reach for a Bloom filter when:',
      [
        'most lookups are for items that are absent, and checking costs a disk read or a network hop;',
        'an occasional false “maybe” is harmless, because the slow check behind it gives the real answer;',
        'the set is too large to keep exactly in memory, such as every URL a crawler has visited or every weak password.',
      ],
      'Avoid it when a false positive does damage on its own, for example rejecting a username as taken with no way to confirm, or when items must be deleted often.',
    ],
    [
      'Nên dùng Bloom filter khi:',
      [
        'phần lớn lượt tra là cho phần tử không có, và việc kiểm tra tốn một lần đọc đĩa hay một chặng mạng;',
        'thỉnh thoảng trả lời sai “có thể” cũng không sao, vì bước kiểm tra chậm phía sau sẽ cho câu trả lời thật;',
        'tập hợp quá lớn để giữ chính xác trong bộ nhớ, như mọi URL một trình thu thập web đã ghé hay mọi mật khẩu yếu.',
      ],
      'Tránh dùng khi bản thân một lần dương tính giả đã gây hại, chẳng hạn từ chối một tên người dùng vì “đã có người dùng” mà không có cách xác minh, hoặc khi phải xóa phần tử thường xuyên.',
    ],
  ),

  figures: [
    figure(['Memory at 1% false positives', 'Bộ nhớ với 1% dương tính giả'], ['~9.6 bits per item', '~9,6 bit mỗi phần tử'], ['−ln(0.01) / (ln 2)² ≈ 9.6, with k = 7 hash positions.', '−ln(0,01) / (ln 2)² ≈ 9,6, với k = 7 vị trí băm.']),
    figure(['One billion URLs', 'Một tỷ URL'], ['~1.2 GB', '~1,2 GB'], ['10⁹ × 9.6 bits ÷ 8, against about 100 GB as a hash set.', '10⁹ × 9,6 bit ÷ 8, so với khoảng 100 GB nếu dùng tập băm.']),
    figure(['Each extra 4.8 bits per item', 'Thêm mỗi 4,8 bit cho một phần tử'], ['10× fewer false positives', 'Dương tính giả giảm 10 lần'], ['1% at 9.6 bits, 0.1% at 14.4 bits.', '1% với 9,6 bit, 0,1% với 14,4 bit.']),
  ],

  tradeoffs: [
    table(
      ['Membership structures', 'Các cấu trúc kiểm tra thành viên'],
      [['Structure', 'Cấu trúc'], ['Memory per item', 'Bộ nhớ mỗi phần tử'], ['Errors', 'Sai số'], ['Delete', 'Xóa']],
      [
        [['Hash set', 'Tập băm'], ['The whole item plus overhead', 'Cả phần tử cộng phần phụ trội'], ['None', 'Không có'], ['Yes', 'Được']],
        [['Bloom filter', 'Bloom filter'], ['~10 bits', '~10 bit'], ['False positives only', 'Chỉ dương tính giả'], ['No', 'Không']],
        [['Counting Bloom filter', 'Bloom filter đếm'], ['~40 bits', '~40 bit'], ['False positives only', 'Chỉ dương tính giả'], ['Yes', 'Được']],
        [['Cuckoo filter', 'Cuckoo filter'], ['~12 bits', '~12 bit'], ['False positives only', 'Chỉ dương tính giả'], ['Yes', 'Được']],
      ],
    ),
  ],

  pitfalls: prose(
    [
      [
        'Sizing for today’s data: when n grows past the planned size, the error rate rises sharply. Size for the final count, or chain a new, larger filter when one fills up.',
        'Using a weak or correlated hash, so the k positions cluster and the real error rate is far above the formula.',
        'Treating “maybe” as “yes” where it matters, for example telling a user an email address is already registered.',
        'Trying to remove items from a plain filter by clearing bits, which silently creates false negatives for other items.',
      ],
    ],
    [
      [
        'Chọn kích thước theo dữ liệu hôm nay: khi n vượt quá mức dự tính, tỉ lệ sai tăng vọt. Hãy chọn theo số lượng cuối cùng, hoặc nối thêm một bộ lọc mới lớn hơn khi bộ cũ đầy.',
        'Dùng hàm băm yếu hoặc tương quan nhau, khiến k vị trí dồn cục và tỉ lệ sai thực tế cao hơn hẳn công thức.',
        'Coi “có thể” là “có” ở chỗ quan trọng, chẳng hạn báo với người dùng rằng địa chỉ email đã được đăng ký.',
        'Cố xóa phần tử khỏi bộ lọc cơ bản bằng cách tắt bit, âm thầm tạo ra âm tính giả cho phần tử khác.',
      ],
    ],
  ),

  related: ['cardinality-sketches', 'key-value-store', 'indexing', 'caching', 'web-crawler'],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
