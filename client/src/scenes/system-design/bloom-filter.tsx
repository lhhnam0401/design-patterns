import { Gate, Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Bamboo, GroundBand, Hills, Path, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { PlankBoard } from './parts/boards'

/** Spots on the board: true where a notch has been cut, false where the wood is still smooth. */
const NOTCHES = [true, false, true, true, false, true, false, true, true, false, true, true]

const bloomFilter: TopicPlateDefinition = {
  slug: 'bloom-filter',
  title: { en: 'Bloom filter: the notched board at the village gate', vi: 'Bloom filter: tấm ván khắc vạch ở cổng làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'a woman asking whether the salt trader came today', vi: 'người hỏi hôm nay ông lái muối có qua không' }, at: [70, 324] },
    { nodeId: 'engine', caption: { en: 'the watchman, who cannot write', vi: 'người gác cổng không biết chữ' }, at: [196, 250], showName: false },
    { nodeId: 'filters', caption: { en: 'the board: a few notches per visitor, at places set by the name', vi: 'tấm ván: mỗi khách vài vạch, ở chỗ do tên quyết định' }, at: [330, 170] },
    { nodeId: 'files', caption: { en: 'the houses of the village: the slow way to find out for sure', vi: 'những nếp nhà trong làng: đi hỏi tận nơi thì chắc, nhưng chậm' }, at: [790, 250], side: 'left' },
  ],
  calls: [
    { id: 'ask', from: 'client', to: 'engine', label: 'read key', d: 'M100,312 C130,280 150,258 170,252' },
    { id: 'look', from: 'engine', to: 'filters', label: 'maybe here?', d: 'M214,228 C240,190 272,174 302,170' },
    { id: 'smooth', from: 'filters', to: 'engine', kind: 'return', d: 'M318,198 C296,236 258,256 222,262' },
    { id: 'no', from: 'engine', to: 'client', kind: 'return', d: 'M176,276 C160,300 130,330 100,334' },
    { id: 'walk', from: 'engine', to: 'files', label: 'only on “maybe”', d: 'M222,240 C380,120 640,120 764,236' },
  ],
  steps: [
    {
      calls: ['ask', 'look'],
      nodes: ['client', 'engine', 'filters'],
      at: [130, 160],
      caption: { en: 'Did the salt trader pass? The watchman checks the places that name would have notched.', vi: 'Ông lái muối có qua không? Người gác xem những chỗ mà tên ấy lẽ ra đã được khắc.' },
    },
    {
      calls: ['smooth', 'no'],
      nodes: ['filters', 'engine', 'client'],
      at: [272, 330],
      caption: { en: 'One spot is still smooth, so he certainly never came: a sure “no”, and nobody walks into the village.', vi: 'Có một chỗ còn nhẵn, vậy chắc chắn ông chưa đến: câu “không” chắc chắn, chẳng ai phải vào làng.' },
    },
    {
      calls: ['look', 'walk'],
      nodes: ['engine', 'filters', 'files'],
      at: [500, 110],
      caption: { en: 'Every spot cut? He probably came, though others may have notched the same spots: only now is it worth asking house to house.', vi: 'Chỗ nào cũng có vạch? Có lẽ ông đã qua, dù khách khác có thể khắc trùng: chỉ lúc này mới đáng vào hỏi từng nhà.' },
    },
  ],
  untagged: [],
  Art: function BloomFilterArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={62} r={24} />
          <Hills y={250} amp={22} seed={8} step={100} />
          <Bamboo x={430} y={380} h={170} seed={4} count={3} pale />
          <Gate cx={540} y={380} w={170} h={92} pale />
          <GroundBand />
          <Path points={[[0, 396], [300, 392], [560, 398], [960, 394]]} width={14} />
          <Caption x={540} y={424}>{vi ? 'Cổng làng' : 'The village gate'}</Caption>
        </Backdrop>

        {/* The woman asking */}
        <Part node="client">
          <Person x={70} y={380} s={1.05} robe={PIGMENT.leaf} hat="nonLa" pose="wave" />
        </Part>

        {/* The watchman */}
        <Part node="engine">
          <Person x={196} y={380} s={1.2} robe={PIGMENT.blueDark} hat="khanXep" pose="point" />
          <rect x={150} y={250} width={5} height={130} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.6} />
        </Part>

        {/* The notched board */}
        <Part node="filters">
          <PlankBoard x={330} y={380} w={150} h={64} legs={110} face={PIGMENT.straw}>
            {NOTCHES.map((cut, i) => {
              const nx = 270 + i * 11
              return cut
                ? <path key={i} d={`M${nx - 4},224 L${nx},248 L${nx + 4},224`} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.4} />
                : <circle key={i} cx={nx} cy={236} r={2} fill={PIGMENT.white} stroke={INK} strokeWidth={1} />
            })}
          </PlankBoard>
        </Part>

        {/* The houses beyond the gate */}
        <Part node="files">
          <Hall cx={760} y={380} w={130} h={48} doors={3} glow={false} />
          <Hut cx={890} y={380} w={90} h={56} />
        </Part>
      </>
    )
  },
}

export default bloomFilter
