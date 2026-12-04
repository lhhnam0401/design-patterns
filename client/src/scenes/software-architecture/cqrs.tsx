import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { Tree } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Scroll, Table } from '../print/props'
import { Abacus, CoinStack, Ledger, NoticeBoard } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { SlipLine } from './parts/village'

const FEET = 378

const cqrs: TopicPlateDefinition = {
  slug: 'cqrs',
  title: { en: 'CQRS: the village fund’s ledger and its notice board', vi: 'CQRS: sổ quỹ làng và bảng tin ở đình' },
  setting: 'dawn',
  pins: [
    { nodeId: 'villager', caption: { en: 'villagers: one gives money, another only wants to read', vi: 'dân làng: người góp tiền, người chỉ muốn xem' }, at: [50, 300] },
    { nodeId: 'commands', caption: { en: 'the treasurer, who takes each gift or expense and checks it', vi: 'thủ quỹ, nhận từng khoản góp hay khoản chi và kiểm tra' }, at: [190, 200] },
    { nodeId: 'ledger', caption: { en: 'the ledger: only the treasurer writes in it', vi: 'sổ quỹ: chỉ thủ quỹ được ghi' }, at: [300, 280], showName: false },
    { nodeId: 'events', caption: { en: 'slips of what happened: “gave 200,000”, “bought a drum”', vi: 'những mảnh giấy ghi việc đã xảy ra: “góp 200.000”, “mua trống”' }, at: [420, 140] },
    { nodeId: 'projector', caption: { en: 'a scribe who copies the slips onto the board', vi: 'người chép các mảnh giấy lên bảng' }, at: [560, 250] },
    { nodeId: 'board', caption: { en: 'the notice board: a tidy list, shaped for reading', vi: 'bảng tin: danh sách gọn gàng, để đọc cho dễ' }, at: [720, 160], showName: false },
    { nodeId: 'queries', caption: { en: 'a young scholar who reads the board out for anyone who asks', vi: 'cậu học trò đọc bảng cho bất kỳ ai hỏi' }, at: [850, 260], showName: false },
  ],
  calls: [
    { id: 'command', from: 'villager', to: 'commands', label: 'command', d: 'M80,286 C110,250 140,236 166,232' },
    { id: 'write', from: 'commands', to: 'ledger', d: 'M216,232 C240,246 260,258 278,272' },
    { id: 'emits', from: 'ledger', to: 'events', label: 'emits', d: 'M314,256 C340,200 370,170 396,156' },
    { id: 'feed', from: 'events', to: 'projector', d: 'M446,162 C490,180 520,206 540,228' },
    { id: 'update', from: 'projector', to: 'board', label: 'update', d: 'M584,232 C620,200 660,180 696,172' },
    { id: 'query', from: 'villager', to: 'queries', label: 'query', d: 'M926,300 C910,288 892,276 874,268' },
    { id: 'read', from: 'queries', to: 'board', label: 'read', d: 'M836,238 C810,210 780,190 746,176' },
    { id: 'answer', from: 'board', to: 'queries', kind: 'return', d: 'M744,200 C780,230 806,250 826,262' },
  ],
  steps: [
    {
      calls: ['command', 'write'],
      nodes: ['villager', 'commands', 'ledger'],
      at: [110, 120],
      caption: { en: 'A villager gives money for the well. The treasurer checks it and writes it in the ledger: the write side.', vi: 'Một người góp tiền sửa giếng. Thủ quỹ kiểm tra rồi ghi vào sổ quỹ: phía ghi.' },
    },
    {
      calls: ['emits', 'feed', 'update'],
      nodes: ['ledger', 'events', 'projector', 'board'],
      at: [480, 340],
      caption: { en: 'Each entry leaves a slip; a scribe copies the slips onto the board. Until then, the board lags behind.', vi: 'Mỗi dòng ghi để lại một mảnh giấy; người chép đưa chúng lên bảng. Chép xong thì bảng mới theo kịp sổ.' },
    },
    {
      calls: ['query', 'read', 'answer'],
      nodes: ['villager', 'queries', 'board'],
      at: [900, 140],
      caption: { en: 'Someone asks who gave what. The answer comes from the board, never from the ledger: the read side.', vi: 'Có người hỏi ai đã góp bao nhiêu. Câu trả lời lấy từ bảng tin, không bao giờ từ sổ quỹ: phía đọc.' },
    },
  ],
  untagged: [],
  Art: function CqrsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hall cx={760} y={300} w={300} h={70} pale />
          <Tree x={400} y={FEET} s={0.9} pale />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={200} y={424}>{vi ? 'Nhà thủ quỹ: phía ghi' : 'The treasurer’s house: writing'}</Caption>
          <Caption x={740} y={424}>{vi ? 'Sân đình: phía đọc' : 'The communal yard: reading'}</Caption>
        </Backdrop>

        {/* A villager bringing money, and another who comes to read */}
        <Part node="villager">
          <Person x={56} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="reach" />
        </Part>
        <Part node="villager">
          <Person x={926} y={FEET} s={1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" pose="stand" flip />
        </Part>

        {/* The treasurer at his table */}
        <Part node="commands">
          <Person x={180} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="hold" />
          <CoinStack x={216} y={FEET - 34} count={4} />
        </Part>

        {/* The ledger, open on the table */}
        <Part node="ledger">
          <Table x={210} y={FEET} w={130} h={30} />
          <Ledger x={300} y={FEET - 34} w={66} h={38} rows={4} />
          <Abacus x={238} y={FEET - 34} w={40} h={26} />
        </Part>

        {/* Slips of what happened, hung on a cord */}
        <Part node="events">
          {[386, 470].map(x => <line key={x} x1={x} y1={FEET} x2={x} y2={FEET - 150} stroke={PIGMENT.woodDark} strokeWidth={5} />)}
          <SlipLine x0={386} x1={470} y={FEET - 144} count={3} />
        </Part>

        {/* The scribe, copying with a brush */}
        <Part node="projector">
          <Person x={566} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="topknot" pose="work">
            <line x1={24} y1={-52} x2={36} y2={-70} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
          </Person>
          <Scroll x={520} y={FEET - 70} w={40} h={28} lines={2} seal={false} rotate={-8} />
        </Part>

        {/* The notice board at the communal house */}
        <Part node="board">
          <NoticeBoard x={720} y={FEET} w={150} h={96} notes={4} legs={56} />
        </Part>

        {/* The young scholar reading the board aloud */}
        <Part node="queries">
          <Person x={846} y={FEET} s={0.95} robe={PIGMENT.white} pants={PIGMENT.iron} hat="topknot" pose="point" flip />
        </Part>
      </>
    )
  },
}

export default cqrs
