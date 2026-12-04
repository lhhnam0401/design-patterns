import { Person } from '../print/figures'
import { Basket, Sack } from '../print/market'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Lantern, Scroll, Shelf } from '../print/props'
import { Abacus, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'
import { Counter } from './parts/kitchen'

const FEET = 378

const unitOfWork: PlateDefinition<SceneCall> = {
  slug: 'unit-of-work',
  title: { en: 'Unit of work: one basket, one trip to the counter', vi: 'Unit of work: một giỏ hàng, một lần ra quầy' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'a shopper who changes her mind as she goes', vi: 'người đi chợ, vừa đi vừa đổi ý' }, at: [56, 300] },
    { nodeId: 'uow', methods: ['get', 'registerNew', 'registerDirty', 'commit'], caption: { en: 'the basket: it remembers every change until checkout', vi: 'cái giỏ: nhớ mọi thay đổi cho đến lúc tính tiền' }, at: [170, 200] },
    { nodeId: 'item', caption: { en: 'packets of rice on the shelf: the same rice twice is one line', vi: 'gói gạo trên kệ: lấy hai lần vẫn là một dòng' }, at: [400, 290] },
    { nodeId: 'sale', caption: { en: 'a new line on the tab', vi: 'một dòng mới trên phiếu ghi nợ' }, at: [560, 170] },
    { nodeId: 'db', methods: ['load', 'execute'], caption: { en: 'the counter and its book: everything goes in together, or nothing does', vi: 'quầy và cuốn sổ: ghi tất cả cùng lúc, hoặc không ghi gì' }, at: [800, 230], side: 'left' },
  ],
  calls: [
    { id: 'get', nodeId: 'uow', method: 'get', d: 'M86,284 C110,250 130,230 150,222' },
    { id: 'load', nodeId: 'db', method: 'load', d: 'M196,186 C400,90 650,110 784,206' },
    { id: 'dirty', nodeId: 'uow', method: 'registerDirty', d: 'M80,300 C100,268 124,246 148,234' },
    { id: 'new', nodeId: 'uow', method: 'registerNew', d: 'M96,292 C126,262 150,246 168,230' },
    { id: 'commit', nodeId: 'uow', method: 'commit', d: 'M92,314 C130,296 160,262 176,232' },
    { id: 'execute', nodeId: 'db', method: 'execute', d: 'M190,232 C400,334 650,322 780,256' },
  ],
  steps: [
    {
      calls: ['get', 'load'],
      nodes: ['client', 'uow', 'db'],
      at: [300, 100],
      caption: { en: 'She asks for rice. The basket looks it up once; asked again, it hands back the same packet.', vi: 'Chị hỏi gạo. Giỏ tra một lần; hỏi lại, giỏ đưa đúng gói ấy.' },
    },
    {
      calls: ['dirty'],
      nodes: ['client', 'uow', 'item'],
      at: [420, 200],
      caption: { en: 'She takes two packets instead of one. The basket notes the change; nothing is paid yet.', vi: 'Chị lấy hai gói thay vì một. Giỏ ghi nhận thay đổi; chưa trả tiền gì cả.' },
    },
    {
      calls: ['new'],
      nodes: ['client', 'uow', 'sale'],
      at: [660, 290],
      caption: { en: 'A new line is added to the tab, waiting in the basket with the rest.', vi: 'Một dòng mới được thêm vào phiếu, nằm chờ trong giỏ cùng mọi thứ khác.' },
    },
    {
      calls: ['commit', 'execute'],
      nodes: ['client', 'uow', 'db', 'item', 'sale'],
      at: [900, 330],
      caption: { en: 'At the counter everything is written in one go. If payment fails, nothing is bought.', vi: 'Ra quầy, mọi thứ được ghi một lượt. Nếu trả tiền không được, coi như chưa mua gì.' },
    },
  ],
  untagged: [],
  Art: function UnitOfWorkArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={96} width={960} height={284} fill={TINT.yellow} opacity={0.5} />
          <Lantern x={300} y={140} r={13} color={PIGMENT.red} cord={30} />
          <Lantern x={640} y={140} r={13} color={PIGMENT.red} cord={30} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={INK} strokeWidth={2.4} />
          <Caption x={330} y={424}>{vi ? 'Trong cửa hàng tạp hóa' : 'Inside the grocery shop'}</Caption>
          <Caption x={800} y={424}>{vi ? 'Quầy tính tiền' : 'The checkout'}</Caption>
        </Backdrop>

        {/* The shopper */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.1} robe={PIGMENT.pink} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" />
        </Part>

        {/* The basket on her arm, a packet already in it */}
        <Part node="uow">
          <Basket x={150} y={FEET - 30} w={60} fill={PIGMENT.straw} />
          <path d={`M124,${FEET - 52} Q150,${FEET - 92} 176,${FEET - 52}`} fill="none" stroke={PIGMENT.strawDark} strokeWidth={4} />
        </Part>

        {/* Packets of rice on the shelf */}
        <Part node="item">
          <Shelf x={330} y={FEET} w={140} h={150} rows={2} />
          {[0, 1].map(row => [0, 1, 2].map(i => (
            <Sack key={`${row}${i}`} x={356 + i * 44} y={[372, 328][row]} s={0.5} color={PIGMENT.white} tag={PIGMENT.green} />
          )))}
        </Part>

        {/* The tab slip, pinned on the post */}
        <Part node="sale">
          <rect x={556} y={180} width={10} height={198} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
          <Scroll x={532} y={210} w={58} h={64} lines={4} seal={false} />
        </Part>

        {/* The counter, its book and the cashier */}
        <Part node="db">
          <Counter x={790} y={FEET} w={180} h={60} />
          <Ledger x={760} y={FEET - 70} w={66} h={30} rows={3} />
          <Abacus x={810} y={FEET - 70} w={60} h={30} />
          <Person x={910} y={FEET - 40} s={0.95} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="khanXep" pose="work" flip />
        </Part>
      </>
    )
  },
}

export default unitOfWork
