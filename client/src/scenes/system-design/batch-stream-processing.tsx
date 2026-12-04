import { Granary, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Sack } from '../print/market'
import { Cloud, GroundBand, Hills, Paddy, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Boat, River, SluiceGate } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const batchStreamProcessing: TopicPlateDefinition = {
  slug: 'batch-stream-processing',
  title: { en: 'Batch and stream processing: the harvest and the canal', vi: 'Xử lý theo lô và theo luồng: mùa gặt và con mương' },
  setting: 'dawn',
  pins: [
    { nodeId: 'apps', caption: { en: 'the fields upstream, where everything starts', vi: 'những thửa ruộng thượng nguồn, nơi mọi thứ bắt đầu' }, at: [80, 236] },
    { nodeId: 'kafka', caption: { en: 'the canal that carries water and rice boats past every field', vi: 'con mương chở nước và thuyền thóc qua từng thửa ruộng' }, at: [230, 344], showName: false },
    { nodeId: 'flink', caption: { en: 'the farmer at the sluice gate, deciding as the water flows', vi: 'người nông dân ở cửa cống, quyết định ngay khi nước chảy qua' }, at: [420, 236], showName: false },
    { nodeId: 'serve', caption: { en: 'the field book everyone reads', vi: 'cuốn sổ ruộng ai cũng đọc' }, at: [600, 196], showName: false },
    { nodeId: 'lake', caption: { en: 'the granary, where every basket of the season is kept', vi: 'kho thóc, nơi giữ mọi thúng thóc của cả vụ' }, at: [740, 300], showName: false },
    { nodeId: 'spark', caption: { en: 'the harvest crew who measure the whole store again', vi: 'tốp thợ gặt đong lại cả kho thóc' }, at: [880, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'flow', from: 'apps', to: 'kafka', label: 'events', d: 'M96,262 C120,300 160,330 204,340' },
    { id: 'watch', from: 'kafka', to: 'flink', d: 'M256,330 C300,300 360,260 394,244' },
    { id: 'fresh', from: 'flink', to: 'serve', label: 'fresh results', d: 'M444,222 C490,196 540,188 574,192' },
    { id: 'store', from: 'kafka', to: 'lake', label: 'archive', d: 'M256,356 C400,400 600,392 714,318' },
    { id: 'measure', from: 'lake', to: 'spark', d: 'M764,286 C800,262 830,250 854,250' },
    { id: 'correct', from: 'spark', to: 'serve', label: 'corrected', d: 'M864,226 C820,170 700,160 628,186' },
  ],
  steps: [
    {
      calls: ['flow', 'watch', 'fresh'],
      nodes: ['apps', 'kafka', 'flink', 'serve'],
      at: [330, 160],
      caption: { en: 'Water never stops; the farmer opens and shuts the gate as it passes and notes each field within moments.', vi: 'Nước không bao giờ dừng; người nông dân đóng mở cửa cống khi nước qua và ghi từng ruộng ngay tức khắc.' },
    },
    {
      calls: ['watch', 'fresh'],
      nodes: ['kafka', 'flink', 'serve'],
      at: [510, 120],
      caption: { en: 'After rain, some water comes late from upstream, so he waits a little before calling a field full: the watermark.', vi: 'Sau mưa, có nước từ thượng nguồn về muộn, nên ông chờ thêm một chút rồi mới cho là ruộng đủ nước: watermark.' },
    },
    {
      calls: ['store', 'measure'],
      nodes: ['kafka', 'lake', 'spark'],
      at: [560, 300],
      caption: { en: 'Everything the canal carried is also kept in the granary; at season’s end the crew measures it all again.', vi: 'Mọi thứ con mương chở qua cũng được cất vào kho; cuối vụ, tốp thợ đong lại toàn bộ.' },
    },
    {
      calls: ['correct'],
      nodes: ['spark', 'serve'],
      at: [760, 130],
      caption: { en: 'The careful measure replaces the quick one in the field book: bounded input, official numbers.', vi: 'Số đong cẩn thận thay số ước nhanh trong sổ ruộng: đầu vào có giới hạn, con số chính thức.' },
    },
  ],
  untagged: [],
  Art: function BatchStreamProcessingArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={64} r={24} />
          <Cloud x={200} y={70} s={0.9} />
          <Hills y={230} amp={22} seed={52} step={100} />
          <GroundBand />
          <Caption x={240} y={424}>{vi ? 'Nhịp mương: không ngừng' : 'The canal: never stops'}</Caption>
          <Caption x={760} y={424}>{vi ? 'Nhịp gặt: theo vụ' : 'The harvest: by season'}</Caption>
        </Backdrop>

        {/* The fields upstream */}
        <Part node="apps">
          <Paddy x={30} y={262} w={110} h={34} rows={2} />
          <Paddy x={20} y={300} w={130} h={22} rows={1} />
        </Part>

        {/* The canal and its rice boat */}
        <Part node="kafka">
          <River top={330} bottom={376} x0={0} x1={470} seed={11} color={PIGMENT.blue} />
          <Boat x={230} y={368} w={110} roof={false}>
            <Sack x={214} y={352} s={0.45} />
            <Sack x={244} y={352} s={0.45} />
          </Boat>
        </Part>

        {/* The farmer at the sluice gate */}
        <Part node="flink">
          <SluiceGate x={380} y={380} w={64} h={70} open />
          <Person x={440} y={330} s={1} robe={PIGMENT.green} hat="nonLa" pose="work" flip />
          <rect x={410} y={330} width={70} height={8} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
        </Part>

        {/* The field book under a little shelter */}
        <Part node="serve">
          <Hut cx={600} y={300} w={110} h={56} />
          <Table x={566} y={300} w={68} h={20} />
          <Ledger x={600} y={278} w={50} h={20} rows={2} />
        </Part>

        {/* The granary */}
        <Part node="lake">
          <Granary cx={740} y={380} w={120} h={86} />
          <Sack x={676} y={380} s={0.6} />
        </Part>

        {/* The harvest crew measuring the store again */}
        <Part node="spark">
          <Person x={880} y={380} s={1.1} robe={PIGMENT.amber} hat="nonLa" pose="hold" flip />
          <rect x={846} y={336} width={28} height={22} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.2} />
          <path d="M846,336 Q860,326 874,336" fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.6} />
          <Sack x={920} y={380} s={0.55} />
        </Part>
      </>
    )
  },
}

export default batchStreamProcessing
