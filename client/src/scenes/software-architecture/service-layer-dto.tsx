import { Person } from '../print/figures'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Scroll, Shelf, Table } from '../print/props'
import { Ledger, SealMark } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'
import { Counter } from './parts/kitchen'

const FEET = 378
/** The wall between the counter and the departments behind it. */
const BACK = 540

const serviceLayerDto: PlateDefinition<SceneCall> = {
  slug: 'service-layer-dto',
  title: { en: 'Service layer and DTO: the one-stop counter at the ward office', vi: 'Service layer và DTO: bộ phận một cửa ở phường' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'a citizen moving house', vi: 'người dân chuyển chỗ ở' }, at: [56, 310] },
    { nodeId: 'request', caption: { en: 'the form: plain paper in a fixed layout', vi: 'tờ khai: giấy trơn theo mẫu cố định' }, at: [200, 230], showName: false },
    { nodeId: 'service', methods: ['registerResidence'], caption: { en: 'the counter: the only place a citizen deals with', vi: 'quầy một cửa: nơi duy nhất người dân làm việc' }, at: [320, 150] },
    { nodeId: 'receipt', caption: { en: 'the stamped receipt that comes back', vi: 'tờ biên nhận có đóng dấu được trả lại' }, at: [450, 250], showName: false },
    { nodeId: 'registry', methods: ['get', 'save'], caption: { en: 'the residence registers, kept behind the counter', vi: 'sổ hộ khẩu, cất phía sau quầy' }, at: [650, 230] },
    { nodeId: 'resident', methods: ['moveTo'], caption: { en: 'the resident’s own record, which never leaves the office', vi: 'hồ sơ của người dân, không bao giờ rời khỏi phường' }, at: [860, 320], side: 'left' },
  ],
  calls: [
    { id: 'register', nodeId: 'service', method: 'registerResidence', d: 'M90,296 C150,202 230,172 292,158' },
    { id: 'get', nodeId: 'registry', method: 'get', d: 'M350,170 C450,170 560,200 622,226' },
    { id: 'move', nodeId: 'resident', method: 'moveTo', d: 'M360,182 C560,242 760,262 840,302' },
    { id: 'save', nodeId: 'registry', method: 'save', d: 'M346,194 C440,232 540,252 622,248' },
  ],
  steps: [
    {
      calls: ['register'],
      nodes: ['client', 'request', 'service'],
      at: [130, 130],
      caption: { en: 'The citizen hands a filled-in form over the counter. The form only carries data; it does nothing.', vi: 'Người dân đưa tờ khai đã điền qua quầy. Tờ khai chỉ chở thông tin, không tự làm gì.' },
    },
    {
      calls: ['get'],
      nodes: ['service', 'registry'],
      at: [520, 100],
      caption: { en: 'Behind the counter, the clerk takes the resident’s record from the registers.', vi: 'Phía sau quầy, cán bộ lấy hồ sơ của người dân ra từ sổ.' },
    },
    {
      calls: ['move'],
      nodes: ['service', 'resident'],
      at: [760, 140],
      caption: { en: 'The record itself applies the move, by its own rules.', vi: 'Chính hồ sơ ghi nhận việc chuyển chỗ ở, theo quy tắc của nó.' },
    },
    {
      calls: ['save'],
      nodes: ['service', 'registry', 'receipt', 'client'],
      at: [560, 360],
      caption: { en: 'The record is filed again and a receipt goes back. The citizen never sees the registers.', vi: 'Hồ sơ được cất lại và tờ biên nhận được trả ra. Người dân không bao giờ thấy sổ sách bên trong.' },
    },
  ],
  untagged: [],
  Art: function ServiceLayerDtoArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={96} width={BACK} height={284} fill={TINT.yellow} opacity={0.6} />
          <rect x={BACK} y={96} width={960 - BACK} height={284} fill={TINT.ink} opacity={0.45} />
          <rect x={BACK - 7} y={96} width={14} height={284} fill={TINT.amber} stroke={INK} strokeOpacity={0.5} strokeWidth={1.6} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={INK} strokeWidth={2.4} />
          <Caption x={270} y={424}>{vi ? 'Bộ phận một cửa' : 'The one-stop counter'}</Caption>
          <Caption x={750} y={424}>{vi ? 'Phía sau quầy' : 'Behind the counter'}</Caption>
        </Backdrop>

        {/* The citizen */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="nonLa" pose="reach" />
        </Part>

        {/* The counter and its clerk */}
        <Part node="service">
          <Person x={330} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="hold" flip />
          <Counter x={300} y={FEET} w={240} h={60} />
        </Part>

        {/* The filled-in form, slid onto the counter */}
        <Part node="request">
          <Scroll x={184} y={FEET - 92} w={44} h={30} lines={3} seal={false} rotate={-6} />
        </Part>

        {/* The stamped receipt */}
        <Part node="receipt">
          <Scroll x={420} y={FEET - 92} w={44} h={30} lines={2} seal={false} rotate={5} />
          <SealMark x={452} y={FEET - 72} size={12} />
        </Part>

        {/* The registers on their shelves */}
        <Part node="registry">
          <Shelf x={590} y={FEET} w={120} h={170} rows={3} />
          {[0, 1, 2].map(row => [0, 1, 2, 3].map(i => (
            <rect key={`${row}${i}`} x={600 + i * 26} y={[330, 288, 245][row] - 30} width={20} height={30} fill={i % 2 ? PIGMENT.red : PIGMENT.blue} stroke={INK} strokeWidth={1.6} />
          )))}
        </Part>

        {/* One resident's record, open on the back desk */}
        <Part node="resident">
          <Table x={760} y={FEET} w={130} h={40} color={PIGMENT.woodDark} />
          <Ledger x={826} y={FEET - 44} w={70} h={40} rows={4} />
          <Person x={920} y={FEET} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="official" pose="work" flip />
        </Part>
      </>
    )
  },
}

export default serviceLayerDto
