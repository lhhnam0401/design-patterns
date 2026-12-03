import type { LocalizedText } from '../types/pattern'
import type { PrincipleGroup, PrincipleTopic } from '../types/principles'
import { principleArticles } from './principleArticles'

export const PRINCIPLE_GROUPS: PrincipleGroup[] = ['solid', 'core', 'object-design']

type Pair = [en: string, vi: string]
const text = ([en, vi]: Pair): LocalizedText => ({ en, vi })

function principle(slug: string, group: PrincipleGroup, name: Pair, summary: Pair, metaphor: Pair, patterns: string[]): PrincipleTopic {
  const status = principleArticles.has(slug) ? 'published' : 'planned'
  return { collection: 'design-principles', slug, group, name: text(name), summary: text(summary), metaphor: text(metaphor), status, patterns }
}

export const principleTopics: PrincipleTopic[] = [
  // ── 01 SOLID ────────────────────────────────────────────────
  principle('single-responsibility', 'solid',
    ['Single Responsibility Principle', 'Nguyên lý đơn trách nhiệm'],
    ['A class should have one reason to change: one job, answering to one group of people.',
      'Mỗi lớp chỉ nên có một lý do để thay đổi: một việc, và chỉ phục vụ một nhóm người.'],
    ['The phở carrier sells only phở', 'Gánh phở chỉ bán phở'],
    ['builder', 'iterator', 'command', 'visitor']),
  principle('open-closed', 'solid',
    ['Open/Closed Principle', 'Nguyên lý đóng/mở'],
    ['Code should be open to extension but closed to modification: new behaviour arrives as new code, not as edits to code that already works.',
      'Mã nên mở để mở rộng nhưng đóng với sửa đổi: hành vi mới đến dưới dạng mã mới, không phải bằng cách sửa phần mã đang chạy tốt.'],
    ['Adding a lean-to without cutting the frame of the house', 'Nhà ba gian thêm chái, không đục cột'],
    ['strategy', 'decorator', 'observer', 'template-method']),
  principle('liskov-substitution', 'solid',
    ['Liskov Substitution Principle', 'Nguyên lý thay thế Liskov'],
    ['A subtype must keep every promise of its base type, so code written for the base keeps working with any subtype.',
      'Kiểu con phải giữ mọi cam kết của kiểu cha, để mã viết cho kiểu cha vẫn chạy đúng với bất kỳ kiểu con nào.'],
    ['The understudy in a chèo troupe', 'Đào kép thế vai trong gánh chèo'],
    ['composite', 'decorator', 'proxy']),
  principle('interface-segregation', 'solid',
    ['Interface Segregation Principle', 'Nguyên lý phân tách interface'],
    ['Clients should not depend on methods they do not use; split wide interfaces into small ones shaped around each role.',
      'Client không nên phụ thuộc vào những phương thức nó không dùng; hãy tách interface lớn thành các interface nhỏ theo từng vai trò.'],
    ['A form that asks only what it needs', 'Tờ khai chỉ hỏi điều cần hỏi'],
    ['adapter', 'observer', 'facade']),
  principle('dependency-inversion', 'solid',
    ['Dependency Inversion Principle', 'Nguyên lý đảo ngược phụ thuộc'],
    ['High-level policy and low-level details should both depend on an abstraction that the policy side owns.',
      'Chính sách cấp cao và chi tiết cấp thấp đều nên phụ thuộc vào một lớp trừu tượng do phía chính sách định ra.'],
    ['The bánh chưng mould every household packs into', 'Khuôn bánh chưng: nhà nào gói cũng theo khuôn'],
    ['factory-method', 'abstract-factory', 'bridge', 'observer']),

  // ── 02 Core principles ──────────────────────────────────────
  principle('dry', 'core',
    ['DRY: Don’t Repeat Yourself', 'DRY: đừng lặp lại'],
    ['Every piece of knowledge should have one authoritative place in the code, so that a change is made once.',
      'Mỗi phần kiến thức nên có đúng một chỗ chính thức trong mã, để mỗi thay đổi chỉ phải sửa một lần.'],
    ['A tale retold in every village, each with its own version', 'Truyện truyền miệng, mỗi làng một dị bản'],
    ['template-method', 'flyweight', 'prototype']),
  principle('kiss', 'core',
    ['KISS: Keep It Simple', 'KISS: giữ mọi thứ đơn giản'],
    ['Prefer the simplest design that solves today’s problem; every piece of complexity has to earn its place.',
      'Ưu tiên thiết kế đơn giản nhất giải quyết được vấn đề hôm nay; mỗi phần phức tạp đều phải chứng minh được giá trị của nó.'],
    ['The carrying pole', 'Chiếc đòn gánh'],
    ['facade']),
  principle('yagni', 'core',
    ['YAGNI: You Aren’t Gonna Need It', 'YAGNI: chưa cần thì chưa làm'],
    ['Do not build for requirements you only imagine; add the flexibility when a real need arrives.',
      'Đừng xây cho những yêu cầu mới chỉ tưởng tượng ra; hãy thêm độ linh hoạt khi nhu cầu thật xuất hiện.'],
    ['Building a five-room house for a couple of two', 'Xây nhà năm gian khi mới có hai người'],
    []),
  principle('separation-of-concerns', 'core',
    ['Separation of Concerns', 'Tách biệt mối quan tâm'],
    ['Divide a program into parts that each deal with one concern, such as display, business rules or storage.',
      'Chia chương trình thành các phần, mỗi phần lo một mối quan tâm, như hiển thị, quy tắc nghiệp vụ hay lưu trữ.'],
    ['The main house, the side house and the kitchen', 'Nhà trên, nhà ngang, gian bếp'],
    ['observer', 'mediator', 'chain-of-responsibility', 'producer-consumer', 'event-loop-reactor']),
  principle('encapsulation', 'core',
    ['Encapsulation & Information Hiding', 'Đóng gói và che giấu thông tin'],
    ['Keep data together with the rules that protect it, and hide the decisions most likely to change behind a stable interface.',
      'Giữ dữ liệu cùng các quy tắc bảo vệ nó ở một chỗ, và giấu những quyết định dễ thay đổi nhất sau một interface ổn định.'],
    ['The family recipe: sell the cake, keep the recipe', 'Bí quyết gia truyền: bán bánh, không bán công thức'],
    ['memento', 'iterator', 'state', 'mutex-monitor', 'actor']),
  principle('coupling-cohesion', 'core',
    ['Coupling & Cohesion', 'Độ phụ thuộc và độ gắn kết'],
    ['Keep what changes together inside one module, and keep the links between modules few and narrow.',
      'Giữ những thứ thay đổi cùng nhau trong một module, và giữ các mối nối giữa các module thật ít và thật hẹp.'],
    ['Neighbours who help each other, but each house cooks in its own kitchen', 'Tối lửa tắt đèn có nhau, nhưng mỗi nhà một bếp'],
    ['mediator', 'facade', 'observer', 'producer-consumer', 'actor']),

  // ── 03 Object design ────────────────────────────────────────
  principle('program-to-interface', 'object-design',
    ['Program to an Interface', 'Lập trình theo interface'],
    ['Depend on what an object can do, not on which class it is, so that implementations can be swapped freely.',
      'Phụ thuộc vào việc một đối tượng làm được gì, không phải nó thuộc lớp nào, để có thể thay cài đặt một cách tự do.'],
    ['Calling for a carpenter, not for Mr Ba by name', 'Gọi thợ mộc, không gọi riêng ông Ba'],
    ['strategy', 'iterator', 'abstract-factory', 'proxy']),
  principle('composition-over-inheritance', 'object-design',
    ['Composition over Inheritance', 'Ưu tiên kết hợp hơn kế thừa'],
    ['Build behaviour by combining small objects rather than by extending class hierarchies that fix every choice in advance.',
      'Tạo hành vi bằng cách ghép các đối tượng nhỏ thay vì mở rộng cây kế thừa vốn chốt cứng mọi lựa chọn từ trước.'],
    ['A trade handed down from father to son, or a toolkit you assemble yourself', 'Nghề cha truyền con nối và bộ đồ nghề tự ghép'],
    ['strategy', 'decorator', 'composite', 'bridge', 'state']),
  principle('law-of-demeter', 'object-design',
    ['Law of Demeter', 'Định luật Demeter'],
    ['Talk only to your immediate collaborators; tell objects what to do instead of reaching through them for their parts.',
      'Chỉ nói chuyện với những đối tượng cộng tác trực tiếp; hãy bảo đối tượng làm việc thay vì thò tay qua nó để lấy các bộ phận bên trong.'],
    ['Village business goes through the hamlet head', 'Việc làng qua trưởng thôn'],
    ['facade', 'mediator']),
  principle('dependency-injection', 'object-design',
    ['Dependency Injection & IoC', 'Tiêm phụ thuộc và đảo ngược điều khiển'],
    ['Hand an object its collaborators from outside instead of letting it create or look them up, so the wiring lives in one place.',
      'Đưa cho đối tượng các cộng sự của nó từ bên ngoài thay vì để nó tự tạo hay tự đi tìm, để việc nối ghép nằm ở một chỗ.'],
    ['The matchmaker who brings the two families together', 'Bà mối se duyên'],
    ['abstract-factory', 'factory-method', 'strategy', 'singleton']),
]

export const principlesByGroup: Record<PrincipleGroup, PrincipleTopic[]> = Object.fromEntries(
  PRINCIPLE_GROUPS.map(group => [group, principleTopics.filter(item => item.group === group)]),
) as Record<PrincipleGroup, PrincipleTopic[]>

export function getPrinciple(slug: string): PrincipleTopic | undefined {
  return principleTopics.find(item => item.slug === slug)
}

/** The principles a design pattern is built on, for the "principles behind this pattern" links. */
export function principlesBehind(patternSlug: string): PrincipleTopic[] {
  return principleTopics.filter(item => item.patterns.includes(patternSlug))
}
