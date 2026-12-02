import { Person } from '../print/figures'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { DrawerCabinet } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A slip of paper tucked into a cabinet, a note to pass on later. */
function Slip({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 10} y={y - 14} width={20} height={14} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.6} transform={`rotate(-8 ${x} ${y})`} />
      <line x1={x - 6} y1={y - 8} x2={x + 6} y2={y - 9} stroke={PIGMENT.red} strokeWidth={1.6} />
    </g>
  )
}

const keyValueStore: TopicPlateDefinition = {
  slug: 'key-value-store',
  title: { en: 'Key-value store: the herbalist’s cabinet of a hundred drawers', vi: 'Kho khóa–giá trị: tủ thuốc Bắc trăm ngăn' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'a customer with a prescription', vi: 'khách cầm đơn thuốc' }, at: [56, 368] },
    { nodeId: 'coord', caption: { en: 'the herbalist’s cabinet: read the label, open one drawer', vi: 'tủ của thầy thuốc: đọc nhãn, mở đúng một ngăn' }, at: [196, 228] },
    { nodeId: 'n2', caption: { en: 'a second cabinet with the same herbs', vi: 'tủ thứ hai đựng cùng các vị thuốc' }, at: [400, 230], showName: false },
    { nodeId: 'n3', caption: { en: 'a third cabinet with the same herbs', vi: 'tủ thứ ba đựng cùng các vị thuốc' }, at: [560, 230], showName: false },
    { nodeId: 'n5', caption: { en: 'a stand-in cabinet keeping a slip for later', vi: 'tủ thay thế, giữ tờ ghi để chuyển sau' }, at: [720, 230], showName: false },
    { nodeId: 'n4', caption: { en: 'a cabinet away being restocked', vi: 'tủ đang được bổ sung hàng' }, at: [884, 290], side: 'left', showName: false },
  ],
  calls: [
    { id: 'put', from: 'client', to: 'coord', label: 'PUT giỏ:an', d: 'M90,288 C120,240 150,226 176,236' },
    { id: 'copy-2', from: 'coord', to: 'n2', label: 'ack', d: 'M262,206 C300,170 340,170 370,206' },
    { id: 'copy-3', from: 'coord', to: 'n3', label: 'ack', d: 'M256,192 C340,120 470,120 530,204' },
    { id: 'stand-in', from: 'coord', to: 'n5', label: 'stand-in', d: 'M250,180 C380,60 620,60 694,204' },
    { id: 'hand-off', from: 'n5', to: 'n4', label: 'hand off later', d: 'M760,250 C800,240 836,250 860,268' },
  ],
  steps: [
    {
      calls: ['put'],
      nodes: ['client', 'coord'],
      at: [110, 186],
      caption: { en: 'The herbalist never searches the whole cabinet: she reads the label and opens one drawer.', vi: 'Thầy thuốc không lục cả tủ: đọc nhãn rồi mở đúng một ngăn.' },
    },
    {
      calls: ['copy-2', 'copy-3'],
      nodes: ['coord', 'n2', 'n3'],
      at: [470, 120],
      caption: { en: 'The same herbs go into the next cabinets too, so one can be restocked while another serves: replicas.', vi: 'Cùng vị thuốc ấy được bỏ vào các tủ kế bên, nên tủ này bổ sung hàng thì tủ kia vẫn bán: bản sao.' },
    },
    {
      calls: ['stand-in'],
      nodes: ['coord', 'n5', 'n4'],
      at: [640, 100],
      caption: { en: 'One cabinet is away being restocked, so the next one along keeps its share, with a slip saying whose it is.', vi: 'Một tủ đang được bổ sung hàng, nên tủ kế tiếp giữ hộ phần của nó, kèm tờ ghi của ai.' },
    },
    {
      calls: ['hand-off'],
      nodes: ['n5', 'n4'],
      at: [820, 190],
      caption: { en: 'When the cabinet is back, the slip and the herbs are handed over: hinted handoff.', vi: 'Khi tủ ấy quay lại, tờ ghi và vị thuốc được giao trả: bàn giao có ghi chú.' },
    },
  ],
  untagged: [],
  Art: function KeyValueStoreArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <LanternString x0={300} x1={940} y={20} sag={12} count={5} />
          <GroundBand />
          <Caption x={480} y={424}>{lang === 'vi' ? 'Mỗi ngăn một nhãn, mỗi nhãn một vị' : 'One label per drawer, one herb per label'}</Caption>
        </Backdrop>

        <Part node="client">
          <Person x={56} y={380} s={1.15} robe={PIGMENT.leaf} hat="nonLa" long={false} pose="reach" />
        </Part>

        <Part node="coord">
          <DrawerCabinet x={170} y={380} w={110} h={140} cols={4} rows={6} open={[1, 2]} />
          <Person x={310} y={380} s={1.05} robe={PIGMENT.blueDark} hat="bun" pose="reach" flip />
        </Part>
        <Part node="n2">
          <DrawerCabinet x={350} y={380} w={100} h={130} cols={4} rows={6} />
        </Part>
        <Part node="n3">
          <DrawerCabinet x={510} y={380} w={100} h={130} cols={4} rows={6} />
        </Part>
        <Part node="n5">
          <DrawerCabinet x={670} y={380} w={100} h={130} cols={4} rows={6} />
          <Slip x={720} y={260} />
        </Part>
        <Part node="n4">
          <DrawerCabinet x={830} y={380} w={100} h={130} cols={4} rows={6} open={[0, 0]} />
          <Person x={920} y={380} s={1.0} robe={PIGMENT.amber} hat="khanXep" long={false} pose="work" flip />
        </Part>
      </>
    )
  },
}

export default keyValueStore
