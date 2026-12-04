import { Roof } from '../print/architecture'
import { Person } from '../print/figures'
import { Hills, Paddy } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { RolledScroll, Scroll, Table } from '../print/props'
import { Chest, Ledger, SealStamp } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378

const eventSourcing: TopicPlateDefinition = {
  slug: 'event-sourcing',
  title: { en: 'Event sourcing: the chest of land deeds', vi: 'Event sourcing: rương văn tự ruộng đất' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'a family member who wants to sell part of the field', vi: 'người trong họ muốn bán một phần ruộng' }, at: [50, 300] },
    { nodeId: 'handler', caption: { en: 'the village scribe, who reads the deeds and seals new ones', vi: 'thầy đồ của làng, đọc văn tự và đóng dấu văn tự mới' }, at: [200, 200] },
    { nodeId: 'store', caption: { en: 'the chest: deeds are only ever added, never crossed out', vi: 'cái rương: văn tự chỉ thêm vào, không bao giờ gạch bỏ' }, at: [350, 300], showName: false },
    { nodeId: 'projector', caption: { en: 'a clerk who copies each new deed into the owners’ book', vi: 'người thư lại chép mỗi văn tự mới vào sổ chủ ruộng' }, at: [500, 260] },
    { nodeId: 'view', caption: { en: 'the book of who owns what today', vi: 'cuốn sổ ghi ai đang giữ thửa nào' }, at: [620, 150] },
    { nodeId: 'plot', caption: { en: 'the field itself: its owner and size are whatever the deeds add up to', vi: 'chính thửa ruộng: chủ và diện tích là kết quả cộng dồn các văn tự' }, at: [820, 250] },
  ],
  calls: [
    { id: 'sell', from: 'client', to: 'handler', label: 'sell plot', d: 'M80,288 C110,252 140,238 176,234' },
    { id: 'load', from: 'handler', to: 'store', label: 'load', d: 'M216,234 C260,250 300,270 328,290' },
    { id: 'deeds', from: 'store', to: 'handler', kind: 'return', d: 'M326,322 C280,322 240,300 214,270' },
    { id: 'replay', from: 'handler', to: 'plot', label: 'replay, decide', d: 'M226,186 C400,80 700,100 806,226' },
    { id: 'append', from: 'handler', to: 'store', label: 'append', d: 'M240,222 C290,226 330,250 350,276' },
    { id: 'notify', from: 'store', to: 'projector', label: 'new deeds', d: 'M372,292 C410,270 440,262 476,262' },
    { id: 'copy', from: 'projector', to: 'view', d: 'M520,236 C550,200 572,180 598,168' },
  ],
  steps: [
    {
      calls: ['sell'],
      nodes: ['client', 'handler'],
      at: [120, 120],
      caption: { en: 'A family member asks the scribe to sell the eastern half of the field.', vi: 'Một người trong họ nhờ thầy đồ bán nửa phía đông của thửa ruộng.' },
    },
    {
      calls: ['load', 'deeds', 'replay'],
      nodes: ['handler', 'store', 'plot'],
      at: [440, 110],
      caption: { en: 'The scribe reads every deed from the oldest on. Only then does he know who owns the field and how large it is.', vi: 'Thầy đồ đọc mọi văn tự từ cũ nhất trở đi. Chỉ khi ấy mới biết ai giữ ruộng và ruộng rộng bao nhiêu.' },
    },
    {
      calls: ['append'],
      nodes: ['handler', 'store'],
      at: [270, 380],
      caption: { en: 'The sale becomes one more deed on top of the pile. If someone added a deed meanwhile, he refuses to seal it.', vi: 'Việc bán thành thêm một văn tự đặt lên trên cùng. Nếu trong lúc ấy có ai thêm văn tự khác, thầy không đóng dấu.' },
    },
    {
      calls: ['notify', 'copy'],
      nodes: ['store', 'projector', 'view'],
      at: [560, 340],
      caption: { en: 'A clerk copies each new deed into the owners’ book, so nobody has to open the chest just to ask.', vi: 'Người thư lại chép mỗi văn tự mới vào sổ chủ ruộng, để ai muốn hỏi cũng không phải mở rương.' },
    },
  ],
  untagged: [],
  Art: function EventSourcingArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={250} amp={24} seed={41} step={100} color={TINT.green} />
          <rect x={0} y={150} width={672} height={230} fill={TINT.amber} opacity={0.55} />
          <Roof cx={336} y={150} w={700} h={56} tile={TINT.red} pale />
          {[16, 656].map(x => <rect key={x} x={x - 7} y={150} width={14} height={230} fill={TINT.red} stroke={INK} strokeOpacity={0.5} strokeWidth={1.6} />)}
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={330} y={424}>{vi ? 'Nhà thầy đồ' : 'The scribe’s house'}</Caption>
          <Caption x={818} y={424}>{vi ? 'Ruộng nhà họ Lê' : 'The family field'}</Caption>
        </Backdrop>

        {/* The family member */}
        <Part node="client">
          <Person x={58} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="reach" />
        </Part>

        {/* The village scribe at his table, with his seal */}
        <Part node="handler">
          <Table x={150} y={FEET} w={110} h={30} />
          <SealStamp x={170} y={FEET - 34} />
          <Scroll x={190} y={FEET - 66} w={46} h={30} lines={2} rotate={-6} />
          <Person x={250} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="hold" flip />
        </Part>

        {/* The chest, deeds stacked oldest at the bottom */}
        <Part node="store">
          <Chest x={350} y={FEET} w={96} h={50} open />
          {[0, 1, 2, 3].map(i => (
            <RolledScroll key={i} x={318 + (i % 2) * 8} y={FEET - 58 - i * 9} w={58} ribbon={i === 3 ? PIGMENT.red : PIGMENT.amber} />
          ))}
        </Part>

        {/* The clerk, copying deeds */}
        <Part node="projector">
          <Person x={490} y={FEET} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="topknot" pose="work">
            <line x1={24} y1={-52} x2={34} y2={-70} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
          </Person>
        </Part>

        {/* The owners' book on a low table */}
        <Part node="view">
          <Table x={540} y={FEET} w={100} h={34} color={PIGMENT.woodDark} />
          <Ledger x={592} y={FEET - 38} w={72} h={40} rows={4} />
        </Part>

        {/* The field, with a boundary stake where it was split */}
        <Part node="plot">
          <Paddy x={700} y={318} w={240} h={56} rows={4} />
          <line x1={820} y1={378} x2={820} y2={296} stroke={PIGMENT.woodDark} strokeWidth={5} strokeLinecap="round" />
          <rect x={808} y={290} width={24} height={14} fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} />
        </Part>
      </>
    )
  },
}

export default eventSourcing
