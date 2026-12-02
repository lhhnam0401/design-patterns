import { Granary } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Cloud, GroundBand, Paddy } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import { Dike, River, SluiceGate } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const resilience: TopicPlateDefinition = {
  slug: 'resilience',
  title: { en: 'Resilience: sluice gates, embankments and a store of rice', vi: 'Khả năng chống chịu: cống đê, bờ ruộng và kho thóc dự trữ' },
  setting: 'dusk',
  pins: [
    { nodeId: 'users', caption: { en: 'the village behind the dike', vi: 'dân làng sau con đê' }, at: [56, 368], showName: false },
    { nodeId: 'api', caption: { en: 'the dike keeper who decides what flows', vi: 'người giữ đê quyết định nước vào ra' }, at: [190, 290] },
    { nodeId: 'reco', caption: { en: 'the sluice gate, shut while the river is high', vi: 'cống đê, đóng khi nước sông lên cao' }, at: [380, 200], showName: false },
    { nodeId: 'fallback', caption: { en: 'the rice store for the flood season', vi: 'kho thóc dự trữ mùa lũ' }, at: [600, 300], showName: false },
    { nodeId: 'orders', caption: { en: 'fields split by low embankments', vi: 'ruộng chia ô bằng những bờ thấp' }, at: [840, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'need', from: 'users', to: 'api', d: 'M90,288 C112,252 140,246 164,258' },
    { id: 'shut', from: 'api', to: 'reco', label: 'breaker open', d: 'M214,248 C260,186 310,170 350,190' },
    { id: 'eat', from: 'api', to: 'fallback', label: 'fallback', d: 'M220,276 C340,330 480,330 552,300' },
    { id: 'plots', from: 'api', to: 'orders', label: 'bulkhead', d: 'M212,234 C380,100 700,100 800,280' },
  ],
  steps: [
    {
      calls: ['need'],
      nodes: ['users', 'api'],
      at: [110, 190],
      caption: { en: 'The village depends on the keeper to let water in when it is safe and keep it out when it is not.', vi: 'Cả làng trông vào người giữ đê: cho nước vào khi an toàn, chặn lại khi nguy hiểm.' },
    },
    {
      calls: ['shut'],
      nodes: ['api', 'reco'],
      at: [270, 130],
      caption: { en: 'The river rises, so the gate is shut: an open breaker. Later he opens it a crack to test the water: half-open.', vi: 'Nước sông dâng, cống được đóng: cầu dao mở. Sau đó hé cống thử nước: trạng thái nửa mở.' },
    },
    {
      calls: ['eat'],
      nodes: ['api', 'fallback'],
      at: [420, 360],
      caption: { en: 'With the road to market cut, the village eats from its rice store: a fallback.', vi: 'Đường ra chợ bị cắt, làng ăn thóc trong kho dự trữ: phương án dự phòng.' },
    },
    {
      calls: ['plots'],
      nodes: ['api', 'orders'],
      at: [600, 110],
      caption: { en: 'Water breaking into one plot stays there, held by the low embankments: a bulkhead.', vi: 'Nước tràn vào một ô ruộng thì chỉ ở lại ô ấy, nhờ những bờ thấp: vách ngăn.' },
    },
  ],
  untagged: [],
  Art: function ResilienceArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Cloud x={560} y={50} s={1.1} />
          <Cloud x={820} y={70} s={0.9} />
          <River top={150} bottom={214} x0={0} x1={960} seed={31} />
          <Dike x={250} y={250} w={710} h={36} pale />
          <GroundBand />
          <Caption x={130} y={140}>{lang === 'vi' ? 'Nước sông lên' : 'The river is rising'}</Caption>
        </Backdrop>

        <Part node="users">
          <Crowd x={56} y={380} count={2} s={1.1} spacing={30} seed={48} />
        </Part>

        {/* The dike keeper */}
        <Part node="api">
          <Person x={190} y={380} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="nonLa" pose="point" />
        </Part>

        {/* The sluice gate, shut */}
        <Part node="reco">
          <SluiceGate x={380} y={250} w={84} h={96} />
          <path d="M346,212 l-12,-8 M346,222 l-14,0" stroke={INK} strokeWidth={2} strokeLinecap="round" />
        </Part>

        {/* The rice store */}
        <Part node="fallback">
          <Granary cx={600} y={380} w={140} h={100} />
        </Part>

        {/* Fields divided by embankments, one plot flooded */}
        <Part node="orders">
          <Paddy x={720} y={300} w={90} h={36} rows={2} />
          <Paddy x={830} y={300} w={100} h={36} rows={2} water={PIGMENT.blueDark} plant={PIGMENT.blue} />
          <Paddy x={720} y={344} w={90} h={36} rows={2} />
          <Paddy x={830} y={344} w={100} h={36} rows={2} />
        </Part>
      </>
    )
  },
}

export default resilience
