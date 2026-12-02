import { Granary, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Sack } from '../print/market'
import { GroundBand, Hills, Paddy, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const objectStorage: TopicPlateDefinition = {
  slug: 'object-storage',
  title: { en: 'Object storage: whole sacks in the village granary', vi: 'Lưu trữ đối tượng: những bao thóc nguyên trong kho làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'phone', caption: { en: 'a farmer bringing in a whole sack', vi: 'người nông dân mang cả bao thóc tới' }, at: [56, 368], showName: false },
    { nodeId: 'app', caption: { en: 'the keeper at the door who notes each sack', vi: 'người giữ kho ghi từng bao ở cửa' }, at: [200, 290], showName: false },
    { nodeId: 'meta', caption: { en: 'the register: whose sack, which harvest, which shelf', vi: 'sổ kho: bao của ai, vụ nào, kệ nào' }, at: [330, 340], showName: false },
    { nodeId: 'bucket', caption: { en: 'the granary: sacks go in and out whole', vi: 'kho thóc: bao vào ra nguyên vẹn' }, at: [540, 236] },
    { nodeId: 'archive', caption: { en: 'the far storehouse: cheap to keep, slow to reach', vi: 'kho xa: giữ rẻ, lấy lâu' }, at: [870, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'announce', from: 'phone', to: 'app', label: 'POST /uploads', d: 'M90,288 C116,252 146,246 172,258' },
    { id: 'note', from: 'app', to: 'meta', label: 'key, owner', d: 'M228,282 C262,266 292,274 308,304' },
    { id: 'carry', from: 'phone', to: 'bucket', label: 'PUT signed URL', d: 'M80,262 C160,120 400,110 500,220' },
    { id: 'age', from: 'bucket', to: 'archive', label: 'lifecycle rule', d: 'M620,260 C700,200 780,200 836,236' },
  ],
  steps: [
    {
      calls: ['announce', 'note'],
      nodes: ['phone', 'app', 'meta'],
      at: [130, 190],
      caption: { en: 'At the door the keeper writes down whose sack it is, which harvest, and which shelf it goes on: the metadata.', vi: 'Ở cửa, người giữ kho ghi bao của ai, vụ nào, để kệ nào: đó là siêu dữ liệu.' },
    },
    {
      calls: ['carry'],
      nodes: ['phone', 'bucket'],
      at: [300, 110],
      caption: { en: 'The farmer carries the whole sack straight in; nobody scoops out a few grains: objects are written whole.', vi: 'Người nông dân mang thẳng cả bao vào kho; không ai xúc ra vài hạt: đối tượng được ghi nguyên khối.' },
    },
    {
      calls: ['age'],
      nodes: ['bucket', 'archive'],
      at: [730, 160],
      caption: { en: 'Last year’s harvest moves to the far storehouse, cheaper to keep but slower to reach: a cold tier.', vi: 'Thóc vụ năm ngoái chuyển sang kho xa, giữ rẻ hơn nhưng lấy chậm hơn: tầng lưu trữ lạnh.' },
    },
  ],
  untagged: [],
  Art: function ObjectStorageArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={760} y={66} r={26} />
          <Hills y={280} amp={22} seed={45} />
          <Paddy x={640} y={330} w={320} h={50} gold pale />
          <GroundBand />
          <Caption x={540} y={424}>{lang === 'vi' ? 'Kho thóc của làng' : 'The village granary'}</Caption>
          <Caption x={860} y={424}>{lang === 'vi' ? 'Kho xa' : 'Far storehouse'}</Caption>
        </Backdrop>

        {/* The farmer with a whole sack */}
        <Part node="phone">
          <Person x={56} y={380} s={1.15} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" />
          <Sack x={56} y={330} s={0.6} color={PIGMENT.straw} tag={PIGMENT.red} />
        </Part>

        {/* The keeper at the door */}
        <Part node="app">
          <Person x={200} y={380} s={1.2} robe={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The register */}
        <Part node="meta">
          <Table x={290} y={380} w={84} h={26} />
          <Ledger x={332} y={345} w={50} h={28} rows={4} />
        </Part>

        {/* The granary and its labelled sacks */}
        <Part node="bucket">
          <Granary cx={540} y={380} w={170} h={120} />
          <Sack x={440} y={380} s={0.62} color={PIGMENT.straw} tag={PIGMENT.blue} />
          <Sack x={640} y={380} s={0.62} color={PIGMENT.straw} tag={PIGMENT.green} />
        </Part>

        {/* The far storehouse, with last year's harvest on its way */}
        <Part node="archive">
          <Hut cx={870} y={380} w={120} h={56} wall={PIGMENT.stone} />
          <Cart x={760} y={380} w={74} load={PIGMENT.strawDark} />
        </Part>
      </>
    )
  },
}

export default objectStorage
