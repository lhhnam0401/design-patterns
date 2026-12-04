import { Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Bamboo, GroundBand, Paddy } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import { Dispatch } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const HEADS = [460, 560] as const
const HOUSES = [690, 790, 890] as const

const lawOfDemeter: PlateDefinition<SceneCall> = {
  slug: 'law-of-demeter',
  title: { en: 'Law of Demeter: the notice goes through the hamlet head', vi: 'Nguyên lý Demeter: thông báo đi qua trưởng thôn' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the district officer: talks only to the commune', vi: 'cán bộ huyện: chỉ làm việc với xã' }, at: [70, 200] },
    { nodeId: 'commune', methods: ['announce'], caption: { en: 'the commune hands the notice to each hamlet head', vi: 'xã chuyển thông báo cho từng trưởng thôn' }, at: [260, 140] },
    { nodeId: 'hamlet', methods: ['announce'], caption: { en: 'each hamlet head knows his own households', vi: 'trưởng thôn nào biết hộ của thôn ấy' }, at: [500, 200] },
    { nodeId: 'house', methods: ['receive'], caption: { en: 'each family pins the notice up where it likes', vi: 'mỗi nhà tự dán thông báo ở chỗ mình muốn' }, at: [800, 290], side: 'left' },
  ],
  calls: [
    { id: 'tell-commune', nodeId: 'commune', method: 'announce', d: 'M108,282 C150,254 180,250 206,262' },
    { id: 'tell-dong', nodeId: 'hamlet', method: 'announce', d: 'M330,300 C370,282 404,282 432,296' },
    { id: 'tell-doai', nodeId: 'hamlet', method: 'announce', d: 'M330,324 C400,352 490,352 534,330' },
    { id: 'receive-ba', nodeId: 'house', method: 'receive', d: 'M486,272 C560,244 620,250 654,290' },
    { id: 'receive-tu', nodeId: 'house', method: 'receive', d: 'M484,250 C560,180 720,188 770,272' },
    { id: 'receive-nam', nodeId: 'house', method: 'receive', d: 'M588,262 C680,200 820,200 872,272' },
    { id: 'count', nodeId: 'commune', method: 'announce', kind: 'return', d: 'M214,330 C180,352 144,352 112,334' },
  ],
  steps: [
    {
      calls: ['tell-commune'],
      nodes: ['client', 'commune'],
      at: [160, 120],
      caption: { en: 'The district officer brings one notice, “Vaccination day on Monday”, to the commune and nowhere else.', vi: 'Cán bộ huyện mang một thông báo, “Thứ Hai tiêm chủng”, đến xã và chỉ đến đó.' },
    },
    {
      calls: ['tell-dong', 'tell-doai'],
      nodes: ['commune', 'hamlet'],
      at: [380, 230],
      caption: { en: 'The commune passes it to the heads of Đông and Đoài hamlets. It does not know which gate is whose.', vi: 'Xã chuyển cho trưởng thôn Đông và thôn Đoài. Xã không cần biết cổng nào nhà ai.' },
    },
    {
      calls: ['receive-ba', 'receive-tu', 'receive-nam'],
      nodes: ['hamlet', 'house'],
      at: [660, 360],
      caption: { en: 'Each head walks his own lanes: Ba and Tư in Đông, Nam in Đoài.', vi: 'Mỗi trưởng thôn đi đường làng của mình: nhà Ba và nhà Tư ở thôn Đông, nhà Nam ở thôn Đoài.' },
    },
    {
      calls: ['count'],
      nodes: ['client', 'commune'],
      at: [160, 404],
      caption: { en: 'The answer comes back the same way: 3 houses told. Split a hamlet in two and the officer’s route is still right.', vi: 'Câu trả lời đi ngược lại: đã báo 3 nhà. Tách một thôn làm hai, đường đi của cán bộ huyện vẫn đúng.' },
    },
  ],
  untagged: [],
  Art: function LawOfDemeterArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Paddy x={600} y={150} w={340} h={60} water={TINT.blue} plant={TINT.green} rows={3} pale />
          <Bamboo x={930} y={FEET} h={200} count={3} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Thông báo về làng' : 'A notice comes to the village'}</Caption>
        </Backdrop>

        {/* The district officer with his dispatch */}
        <Part node="client">
          <Person x={74} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="official" pose="reach">
            <rect x={22} y={-70} width={22} height={16} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.4} />
          </Person>
        </Part>

        {/* The commune hall */}
        <Part node="commune">
          <Hall cx={270} y={FEET} w={120} h={90} roofH={56} doors={2} />
        </Part>

        {/* Two hamlet heads, each with the notice for his own hamlet */}
        <Part node="hamlet">
          {HEADS.map((x, i) => (
            <Person key={x} x={x} y={FEET} s={1.1} robe={i ? PIGMENT.amber : PIGMENT.green} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" />
          ))}
          {HEADS.map(x => <Dispatch key={x} x={x} y={FEET - 62} w={26} h={18} />)}
        </Part>

        {/* Three households, each with its own gate and its own notice */}
        <Part node="house">
          {HOUSES.map(x => <Hut key={x} cx={x} y={FEET} w={84} h={66} />)}
          {HOUSES.map(x => (
            <rect key={x} x={x + 18} y={FEET - 52} width={14} height={18} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.4} />
          ))}
        </Part>
      </>
    )
  },
}

export default lawOfDemeter
