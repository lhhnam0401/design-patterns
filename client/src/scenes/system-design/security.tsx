import { Gate, Hall, Wall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Shelf, Table } from '../print/props'
import { Chest, SealStamp, Tally } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A guard holding out a hand to check the tablet he is shown. */
function Guard({ x, flip = false }: { x: number; flip?: boolean }) {
  return <Person x={x} y={380} s={1.0} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="helmet" armor pose="reach" flip={flip} />
}

const security: TopicPlateDefinition = {
  slug: 'security',
  title: { en: 'Security: the imperial seal and the officials’ tablets', vi: 'Bảo mật: ấn triện và thẻ bài của quan lại' },
  setting: 'dawn',
  pins: [
    { nodeId: 'browser', caption: { en: 'an official carrying his tablet', vi: 'vị quan mang thẻ bài' }, at: [56, 368], showName: false },
    { nodeId: 'idp', caption: { en: 'the court, the only one who can stamp the seal', vi: 'triều đình, nơi duy nhất đóng được ấn' }, at: [196, 398] },
    { nodeId: 'gateway', caption: { en: 'the outer gate, where the tablet is checked', vi: 'cổng ngoài, nơi kiểm tra thẻ bài' }, at: [380, 236], showName: false },
    { nodeId: 'orders', caption: { en: 'an inner hall whose guard checks again', vi: 'điện trong, lính gác kiểm tra lại' }, at: [570, 236], showName: false },
    { nodeId: 'secrets', caption: { en: 'the keeper of keys, who hands them out briefly', vi: 'người giữ chìa khóa, chỉ giao trong chốc lát' }, at: [730, 300], showName: false },
    { nodeId: 'db', caption: { en: 'the archive at the heart of the palace', vi: 'kho lưu trữ giữa cung điện' }, at: [880, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'login', from: 'browser', to: 'idp', label: '1. log in', d: 'M90,288 C112,252 140,246 166,258' },
    { id: 'enter', from: 'browser', to: 'gateway', label: '2. Bearer token', d: 'M80,264 C150,130 290,120 350,206' },
    { id: 'inner', from: 'gateway', to: 'orders', label: '3. mTLS', d: 'M410,214 C460,170 510,170 544,210' },
    { id: 'key', from: 'orders', to: 'secrets', label: 'DB credentials', d: 'M604,262 C650,252 690,258 710,280' },
    { id: 'archive', from: 'orders', to: 'db', label: 'TLS', d: 'M598,216 C680,150 800,150 856,220' },
  ],
  steps: [
    {
      calls: ['login'],
      nodes: ['browser', 'idp'],
      at: [110, 190],
      caption: { en: 'Only the court can stamp the seal, but anyone can recognise it: a signed token.', vi: 'Chỉ triều đình đóng được ấn, nhưng ai cũng nhận ra ấn thật: token có chữ ký.' },
    },
    {
      calls: ['enter'],
      nodes: ['browser', 'gateway'],
      at: [250, 110],
      caption: { en: 'At the outer gate the guard reads the tablet to see which halls this official may enter.', vi: 'Ở cổng ngoài, lính gác xem thẻ bài để biết vị quan này được vào những điện nào.' },
    },
    {
      calls: ['inner'],
      nodes: ['gateway', 'orders'],
      at: [476, 120],
      caption: { en: 'The inner guard checks again rather than trusting the outer wall: every service verifies every request.', vi: 'Lính gác điện trong kiểm tra lại, không tin vào cổng ngoài: dịch vụ nào cũng kiểm tra mọi yêu cầu.' },
    },
    {
      calls: ['key', 'archive'],
      nodes: ['orders', 'secrets', 'db'],
      at: [790, 120],
      caption: { en: 'Keys to the archive are handed out only for a while; a dismissed official’s tablet opens nothing.', vi: 'Chìa khóa kho chỉ được giao trong chốc lát; thẻ bài của quan bị cách chức không mở được cửa nào.' },
    },
  ],
  untagged: [],
  Art: function SecurityArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={860} y={60} r={24} />
          <Wall x={300} y={346} w={660} h={34} pale />
          <GroundBand />
          <Caption x={630} y={424}>{lang === 'vi' ? 'Cửa nào cũng xem thẻ' : 'Every gate checks the tablet'}</Caption>
        </Backdrop>

        {/* The official with his tablet */}
        <Part node="browser">
          <Person x={56} y={380} s={1.2} robe={PIGMENT.blueDark} hat="official" pose="reach">
            <Tally x={32} y={-52} w={12} h={34} color={PIGMENT.yellow} />
          </Person>
        </Part>

        {/* The court and its seal */}
        <Part node="idp">
          <Table x={160} y={380} w={76} h={28} />
          <SealStamp x={186} y={342} s={0.9} />
          <Person x={250} y={380} s={1.05} robe={PIGMENT.yellow} pants={PIGMENT.yellowDark} hat="crown" pose="hold" flip />
        </Part>

        {/* The outer gate */}
        <Part node="gateway">
          <Gate cx={380} y={380} w={140} h={110} />
          <Guard x={330} />
        </Part>

        {/* An inner hall */}
        <Part node="orders">
          <Hall cx={580} y={380} w={130} h={50} doors={2} glow={false} />
          <Guard x={520} />
        </Part>

        {/* The keeper of keys */}
        <Part node="secrets">
          <Person x={730} y={380} s={1.05} robe={PIGMENT.green} hat="khanXep" pose="hold" />
          <Chest x={770} y={380} w={40} h={30} color={PIGMENT.redDark} />
        </Part>

        {/* The archive */}
        <Part node="db">
          <Shelf x={820} y={380} w={120} h={130} rows={2} />
          {[0, 1].map(r => [0, 1, 2].map(c => (
            <Chest key={`${r}${c}`} x={846 + c * 34} y={336 - r * 43} w={28} h={24} color={PIGMENT.red} />
          )))}
        </Part>
      </>
    )
  },
}

export default security
