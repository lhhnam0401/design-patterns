import { Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { GroundBand, Hills, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Banner } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A village elder raising a hand to vote. */
function Elder({ x, robe, flip = false }: { x: number; robe: string; flip?: boolean }) {
  return <Person x={x} y={380} s={1.05} robe={robe} hat="khanXep" pose="wave" flip={flip} />
}

const consensus: TopicPlateDefinition = {
  slug: 'consensus',
  title: { en: 'Consensus: the village elects its headman', vi: 'Đồng thuận: làng bầu lý trưởng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'clients', caption: { en: 'villagers bringing a matter to decide', vi: 'dân làng mang việc cần quyết' }, at: [56, 368], showName: false },
    { nodeId: 'leader', caption: { en: 'the headman, elected for this term by a majority', vi: 'lý trưởng, được quá nửa bầu cho nhiệm kỳ này' }, at: [220, 236] },
    { nodeId: 'b', caption: { en: 'an elder, one vote per term', vi: 'một bô lão, mỗi nhiệm kỳ một phiếu' }, at: [400, 290], showName: false },
    { nodeId: 'c', caption: { en: 'a second elder', vi: 'bô lão thứ hai' }, at: [520, 340], showName: false },
    { nodeId: 'd', caption: { en: 'an elder further down the village', vi: 'bô lão ở cuối làng' }, at: [760, 290], showName: false },
    { nodeId: 'e', caption: { en: 'the fifth elder', vi: 'bô lão thứ năm' }, at: [880, 340], side: 'left', showName: false },
  ],
  calls: [
    { id: 'matter', from: 'clients', to: 'leader', label: 'write', d: 'M90,288 C120,236 160,222 190,236' },
    { id: 'tell-b', from: 'leader', to: 'b', label: 'heartbeat + entries', d: 'M250,264 C300,236 350,236 378,262' },
    { id: 'tell-c', from: 'leader', to: 'c', d: 'M248,280 C340,290 440,290 496,312' },
    { id: 'tell-d', from: 'leader', to: 'd', d: 'M240,216 C380,110 640,110 736,258' },
    { id: 'tell-e', from: 'leader', to: 'e', d: 'M236,204 C400,60 800,60 868,306' },
  ],
  steps: [
    {
      calls: ['matter'],
      nodes: ['clients', 'leader'],
      at: [110, 190],
      caption: { en: 'Villagers bring a new rule to the headman; only he may propose it to the elders.', vi: 'Dân làng mang việc mới đến lý trưởng; chỉ lý trưởng được đưa ra hỏi các bô lão.' },
    },
    {
      calls: ['tell-b', 'tell-c'],
      nodes: ['leader', 'b', 'c'],
      at: [440, 166],
      caption: { en: 'Once more than half of the five agree, three including himself, the rule stands: a majority.', vi: 'Khi hơn nửa số năm người đồng ý, tính cả lý trưởng là ba, việc được thông qua: đa số.' },
    },
    {
      calls: ['tell-d', 'tell-e'],
      nodes: ['leader', 'd', 'e'],
      at: [640, 100],
      caption: { en: 'He sends word to everyone regularly; an elder who hears nothing for too long calls a new election, in a newer term.', vi: 'Lý trưởng báo tin đều đặn; bô lão nào lâu không nghe tin sẽ đòi bầu lại, ở một nhiệm kỳ mới.' },
    },
  ],
  untagged: [],
  Art: function ConsensusArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={880} y={60} r={24} />
          <Hills y={300} amp={24} seed={63} />
          <Hall cx={240} y={300} w={260} h={50} doors={3} glow={false} pale />
          <GroundBand />
          <Caption x={460} y={424}>{lang === 'vi' ? 'Quá nửa mới thành' : 'More than half, or nothing'}</Caption>
        </Backdrop>

        {/* The villagers */}
        <Part node="clients">
          <Crowd x={56} y={380} count={2} s={1.1} spacing={30} seed={36} />
        </Part>

        {/* The headman under his banner */}
        <Part node="leader">
          <Banner x={260} y={380} h={160} w={30} color={PIGMENT.red} />
          <Person x={220} y={380} s={1.3} robe={PIGMENT.blueDark} hat="official" pose="point" />
        </Part>

        <Part node="b">
          <Elder x={400} robe={PIGMENT.amber} />
        </Part>
        <Part node="c">
          <Elder x={520} robe={PIGMENT.green} />
        </Part>
        <Part node="d">
          <Elder x={760} robe={PIGMENT.leaf} flip />
        </Part>
        <Part node="e">
          <Elder x={880} robe={PIGMENT.wood} flip />
        </Part>
      </>
    )
  },
}

export default consensus
