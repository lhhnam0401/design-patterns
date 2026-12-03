import { prose, table } from '../articleHelpers'
import type { PrincipleArticle } from '../../types/principles'
import python from './code/encapsulation.py?raw'
import typescript from './code/encapsulation.ts?raw'

const article: PrincipleArticle = {
  kind: 'principle',

  overview: prose(
    [
      'Encapsulation keeps data together with the operations that are allowed to change it, so that the rules protecting the data cannot be bypassed. Information hiding, David Parnas\'s idea, goes one step further: each module should hide a design decision that is likely to change, such as a data format or an algorithm, behind an interface that is not likely to change.',
      'The two ideas work together. Encapsulation protects invariants: a stock count that never goes below zero, a balance that always matches its transactions. Information hiding protects callers from change: if nobody outside the class knows how the stock is stored, the storage can be replaced without touching them. A class with public fields offers neither protection, whatever its methods look like.',
    ],
    [
      'Đóng gói giữ dữ liệu cùng với những thao tác được phép thay đổi nó, để không ai có thể lách qua các quy tắc bảo vệ dữ liệu. Che giấu thông tin, ý tưởng của David Parnas, đi thêm một bước: mỗi module nên giấu một quyết định thiết kế dễ thay đổi, như một định dạng dữ liệu hay một thuật toán, sau một interface khó thay đổi.',
      'Hai ý tưởng đi cùng nhau. Đóng gói bảo vệ các bất biến: số hàng tồn không bao giờ xuống dưới không, số dư luôn khớp với các giao dịch. Che giấu thông tin bảo vệ nơi gọi khỏi thay đổi: nếu không ai bên ngoài lớp biết hàng tồn được lưu thế nào, cách lưu có thể được thay mà không chạm tới họ. Một lớp có các trường công khai không mang lại sự bảo vệ nào trong hai thứ đó, dù các phương thức của nó trông thế nào.',
    ],
  ),

  metaphor_explained: prose(
    [
      'In Hanoi\'s old quarter, a family has made green rice cakes the same way for four generations. The shop sells the cakes to anyone, but the recipe stays in the back room, and only the family decides how many batches to make and when the last cake is sold. Customers deal with the counter, not with the kitchen.',
      'That counter is the interface. Behind it, the family can change the supplier of young rice or the order of steps, and no customer notices. In the code, FamilyBakery keeps its recipe and stock private, and only bake, sell and inStock face the street.',
    ],
    [
      'Ở phố cổ Hà Nội, có những gia đình làm bánh cốm theo cùng một cách qua bốn thế hệ. Cửa hàng bán bánh cho bất kỳ ai, nhưng công thức nằm trong gian sau, và chỉ người nhà quyết định làm bao nhiêu mẻ và khi nào chiếc bánh cuối cùng được bán. Khách làm việc với quầy hàng, không làm việc với gian bếp.',
      'Quầy hàng ấy chính là interface. Phía sau nó, gia đình có thể đổi nơi cung cấp cốm hay thứ tự các bước, mà không khách nào nhận ra. Trong mã, FamilyBakery giữ công thức và hàng tồn ở chế độ riêng tư, chỉ có bake, sell và inStock quay ra mặt phố.',
    ],
  ),

  violation: prose(
    [
      'OpenKitchen exposes recipe and stock as public fields. Anyone can read the recipe and print it on the counter, and anyone can subtract from stock directly. The run sells five cakes that were never baked and leaves the stock at minus five. The class has data but no guardian:',
      [
        'the rule "never sell more than you have" must be repeated by every caller, and one forgot;',
        'changing stock from a number to a list of batches with expiry dates would break every caller that does arithmetic on it;',
        'the secret is not a secret.',
      ],
    ],
    [
      'OpenKitchen để lộ recipe và stock dưới dạng trường công khai. Ai cũng có thể đọc công thức rồi in nó ra quầy, và ai cũng có thể trừ thẳng vào stock. Lần chạy bán năm chiếc bánh chưa từng được làm và để hàng tồn ở mức âm năm. Lớp này có dữ liệu nhưng không có người canh giữ:',
      [
        'quy tắc "không bao giờ bán nhiều hơn mình có" phải được lặp lại ở mọi nơi gọi, và đã có một nơi quên;',
        'đổi stock từ một con số thành danh sách các mẻ có hạn dùng sẽ làm hỏng mọi nơi gọi đang làm phép tính trên nó;',
        'bí quyết không còn là bí quyết.',
      ],
    ],
  ),

  applying: prose(
    [
      'The refactored FamilyBakery makes recipe and stock private. bake adds to the stock and is the only code that reads the recipe. sell checks the stock before taking from it and refuses politely when there is not enough. inStock reports the count without letting anyone change it.',
      'In the diagram, the minus signs on the two fields are the point: nothing outside the box can reach them. The run shows the invariant holding. Selling thirty cakes when only fifteen remain is refused by the class itself, so no caller needs to remember the rule.',
    ],
    [
      'FamilyBakery sau khi tái cấu trúc để recipe và stock ở chế độ riêng tư. bake cộng thêm vào hàng tồn và là đoạn mã duy nhất đọc công thức. sell kiểm tra hàng tồn trước khi lấy ra và lịch sự từ chối khi không đủ. inStock báo số lượng mà không để ai thay đổi nó.',
      'Trong sơ đồ, dấu trừ trước hai trường chính là điểm mấu chốt: không gì bên ngoài chiếc hộp chạm tới được chúng. Lần chạy cho thấy bất biến được giữ vững. Bán ba mươi chiếc khi chỉ còn mười lăm bị chính lớp đó từ chối, nên không nơi gọi nào cần nhớ quy tắc.',
    ],
  ),

  diagram: {
    nodes: [
      { id: 'client', label: 'Client', kind: 'class', x: 0, y: 0, role: 'Client' },
      { id: 'bakery', label: 'FamilyBakery', kind: 'class', x: 2, y: 0, methods: ['- recipe: string[]', '- stock: number', '+ bake(batches): string', '+ sell(count): string', '+ inStock(): number'], role: 'Guards its data' },
    ],
    edges: [
      { from: 'client', to: 'bakery', kind: 'associates', label: 'buys' },
    ],
  },

  in_patterns: prose(
    [
      'Memento is encapsulation under pressure: it saves an object\'s state for later without exposing that state to whoever holds the snapshot. Iterator lets callers walk a collection without knowing whether it is a list, a tree or a page of database rows. State hides which state an object is in behind the same set of methods, so the rules for each state stay inside their own class.',
    ],
    [
      'Memento là đóng gói khi bị thử thách: nó lưu trạng thái của một đối tượng để dùng sau mà không để lộ trạng thái ấy cho người giữ bản chụp. Iterator cho nơi gọi duyệt một tập hợp mà không cần biết đó là danh sách, cây hay một trang dữ liệu từ cơ sở dữ liệu. State giấu việc đối tượng đang ở trạng thái nào sau cùng một bộ phương thức, để quy tắc của từng trạng thái nằm trong lớp riêng của nó.',
    ],
  ),

  pitfalls: prose(
    [
      [
        'Getters and setters for every field: a public setter on stock is a public field with extra steps. Expose operations that keep the rules, not raw access.',
        'Returning internal collections: handing out the real list lets callers change it behind the class\'s back. Return a copy or a read-only view.',
        'Hiding the wrong thing: hide the decisions that are likely to change, not the ones every caller genuinely needs to know.',
        'Trusting the language alone: Python\'s underscore is a convention, not a lock. The discipline matters more than the keyword.',
      ],
    ],
    [
      [
        'Getter và setter cho mọi trường: một setter công khai cho stock chỉ là trường công khai thêm vài bước. Hãy mở ra những thao tác giữ quy tắc, không phải quyền truy cập thô.',
        'Trả về tập hợp bên trong: đưa ra danh sách thật cho phép nơi gọi sửa nó sau lưng lớp. Hãy trả về một bản sao hoặc một khung nhìn chỉ đọc.',
        'Giấu nhầm thứ: hãy giấu những quyết định dễ thay đổi, không phải những điều mọi nơi gọi thực sự cần biết.',
        'Chỉ trông vào ngôn ngữ: dấu gạch dưới của Python là quy ước, không phải ổ khóa. Kỷ luật quan trọng hơn từ khóa.',
      ],
    ],
  ),

  tradeoffs: [
    table(
      ['Open fields or guarded operations', 'Trường công khai hay thao tác được canh giữ'],
      [['Aspect', 'Khía cạnh'], ['Public data', 'Dữ liệu công khai'], ['Encapsulated data', 'Dữ liệu được đóng gói']],
      [
        [['Writing the class', 'Viết lớp'], ['Fastest', 'Nhanh nhất'], ['Must design the operations', 'Phải thiết kế các thao tác']],
        [['Keeping the rules', 'Giữ quy tắc'], ['Every caller\'s job', 'Việc của mọi nơi gọi'], ['The class\'s job', 'Việc của chính lớp']],
        [['Changing the storage', 'Đổi cách lưu trữ'], ['Breaks every caller', 'Làm hỏng mọi nơi gọi'], ['Invisible outside', 'Bên ngoài không thấy']],
        [['A need the class did not foresee', 'Nhu cầu lớp chưa lường trước'], ['Caller does it directly', 'Nơi gọi tự làm trực tiếp'], ['Add an operation first', 'Phải thêm một thao tác trước']],
      ],
    ),
  ],

  related: ['coupling-cohesion', 'law-of-demeter', 'separation-of-concerns', 'dry'],
  cross: [
    { track: 'software-architecture', slug: 'aggregate' },
    { track: 'software-architecture', slug: 'entity-value-object' },
  ],

  code_examples: [
    { language: 'python', label: 'Python', code: python },
    { language: 'typescript', label: 'TypeScript', code: typescript },
  ],
}

export default article
