import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Bamboo, GroundBand, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Boat, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const loadBalancer: TopicPlateDefinition = {
  slug: 'load-balancer',
  title: { en: 'Load balancer: the attendant at a busy river landing', vi: 'Cân bằng tải: người điều đò ở bến đông khách' },
  setting: 'dawn',
  pins: [
    { nodeId: 'users', caption: { en: 'groups of travellers arriving at the steps', vi: 'từng tốp khách tới bậc bến' }, at: [56, 368] },
    { nodeId: 'lb', caption: { en: 'the attendant who only decides, never rows', vi: 'người điều đò chỉ phân khách, không chèo' }, at: [190, 290] },
    { nodeId: 'web1', caption: { en: 'the big boat, three groups in every four', vi: 'đò lớn, bốn tốp nhận ba' }, at: [380, 236], showName: false },
    { nodeId: 'web2', caption: { en: 'a small boat, one group in four', vi: 'đò nhỏ, bốn tốp nhận một' }, at: [560, 300], showName: false },
    { nodeId: 'web3', caption: { en: 'the boat with a cracked oar, waved off', vi: 'đò gãy mái chèo, bị cho nghỉ' }, at: [720, 236], showName: false },
    { nodeId: 'sessions', caption: { en: 'the far-bank ledger every boat can check', vi: 'cuốn sổ ở bờ bên kia, đò nào cũng tra được' }, at: [884, 396], side: 'left' },
  ],
  calls: [
    { id: 'arrive', from: 'users', to: 'lb', label: 'HTTPS', d: 'M90,288 C110,250 140,244 166,258' },
    { id: 'big', from: 'lb', to: 'web1', label: '75%', d: 'M214,262 C260,220 300,220 334,262' },
    { id: 'small', from: 'lb', to: 'web2', label: '25%', d: 'M210,246 C320,150 470,160 520,300' },
    { id: 'cracked', from: 'lb', to: 'web3', label: 'health check fails', d: 'M206,234 C340,100 600,96 690,250' },
    { id: 'log1', from: 'web1', to: 'sessions', d: 'M444,312 C600,396 740,392 830,356' },
    { id: 'log2', from: 'web2', to: 'sessions', d: 'M612,336 C700,330 780,322 836,320' },
  ],
  steps: [
    {
      calls: ['arrive'],
      nodes: ['users', 'lb'],
      at: [108, 200],
      caption: { en: 'Every group stops at the attendant on the steps, who tells them which boat to board.', vi: 'Tốp khách nào cũng dừng ở người điều đò trên bậc bến để được chỉ lên đò nào.' },
    },
    {
      calls: ['big', 'small'],
      nodes: ['lb', 'web1', 'web2'],
      at: [300, 150],
      caption: { en: 'The big boat gets three groups for every one a small boat gets: weighted round robin.', vi: 'Đò lớn nhận ba tốp thì đò nhỏ mới nhận một: chia vòng có trọng số.' },
    },
    {
      calls: ['cracked'],
      nodes: ['lb', 'web3'],
      at: [600, 100],
      caption: { en: 'A boat with a cracked oar is waved off until it is repaired: the health check.', vi: 'Đò gãy mái chèo bị cho nghỉ đến khi sửa xong: kiểm tra sức khỏe.' },
    },
    {
      calls: ['log1', 'log2'],
      nodes: ['web1', 'web2', 'sessions'],
      at: [760, 160],
      caption: { en: 'Tickets are written in one ledger on the far bank, so a group need not ride the same boat twice.', vi: 'Vé ghi chung một cuốn sổ ở bờ bên kia, nên khách không cần đi đúng chiếc đò cũ.' },
    },
  ],
  untagged: [],
  Art: function LoadBalancerArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={880} y={66} r={28} />
          <GroundBand />
          <River top={246} bottom={440} x0={262} x1={800} seed={21} />
          <Ripples x0={280} x1={780} y={380} />
          <Bamboo x={10} y={384} h={150} seed={14} count={3} pale />
          {/* The landing steps */}
          {[0, 1, 2].map(i => (
            <rect key={i} x={226 + i * 12} y={352 + i * 10} width={36} height={10} fill={PIGMENT.stone} stroke={INK} strokeWidth={1.6} />
          ))}
          <Caption x={520} y={58}>{lang === 'vi' ? 'Ba tốp lên đò lớn, một tốp lên đò nhỏ' : 'Three groups to the big boat, one to the small'}</Caption>
        </Backdrop>

        <Part node="users">
          <Crowd x={56} y={380} count={3} s={1.15} spacing={32} seed={9} />
        </Part>

        {/* The attendant, pointing each group to a boat */}
        <Part node="lb">
          <Person x={190} y={380} s={1.3} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point" />
        </Part>

        {/* The big boat */}
        <Part node="web1">
          <Boat x={390} y={300} w={150} roof={false} color={PIGMENT.amber}>
            <Crowd x={372} y={290} count={3} s={0.6} spacing={20} seed={2} />
          </Boat>
        </Part>

        {/* The small boat */}
        <Part node="web2">
          <Boat x={566} y={352} w={100} roof={false} color={PIGMENT.wood}>
            <Person x={560} y={342} s={0.6} robe={PIGMENT.green} hat="nonLa" />
          </Boat>
        </Part>

        {/* The boat with the cracked oar, held back */}
        <Part node="web3">
          <Boat x={720} y={300} w={100} roof={false} color={PIGMENT.stone} />
          <path d="M742,268 L758,290 M762,286 L780,312" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M742,268 L758,290 M762,286 L780,312" stroke={PIGMENT.wood} strokeWidth={2} strokeLinecap="round" />
        </Part>

        {/* The ticket ledger on the far bank */}
        <Part node="sessions">
          <path d="M800,380 L960,380 L960,440 L800,440 Z" fill={PIGMENT.straw} opacity={0.5} />
          <Hut cx={880} y={380} w={120} h={60} wall={PIGMENT.straw} />
          <Table x={830} y={380} w={70} h={22} />
          <Ledger x={846} y={354} w={38} h={22} rows={3} />
        </Part>
      </>
    )
  },
}

export default loadBalancer
