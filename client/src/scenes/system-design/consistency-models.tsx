import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { Basket, Stall } from '../print/market'
import { GroundBand, Hills, Path, Sun, Tree } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Scroll } from '../print/props'
import { NoticeBoard, SealMark } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const consistencyModels: TopicPlateDefinition = {
  slug: 'consistency-models',
  title: { en: 'Consistency models: a village order read at the communal house or heard at the market', vi: 'Các mô hình nhất quán: lệnh làng nghe đọc ở đình hay nghe kể ở chợ' },
  setting: 'dawn',
  pins: [
    { nodeId: 'writer', caption: { en: 'the council clerk with a new order', vi: 'thư ký hội đồng làng mang lệnh mới' }, at: [60, 368] },
    { nodeId: 'leader', caption: { en: 'the original, posted at the communal house', vi: 'bản gốc, dán ở đình' }, at: [230, 300] },
    { nodeId: 'follower', caption: { en: 'the market, where news arrives by word of mouth', vi: 'chợ, nơi tin đến bằng lời truyền miệng' }, at: [640, 300] },
    { nodeId: 'readerA', caption: { en: 'walks to the communal house and reads it', vi: 'đi tận đình đọc lệnh' }, at: [370, 368] },
    { nodeId: 'readerB', caption: { en: 'hears it at the market, maybe last week’s', vi: 'nghe ở chợ, có khi là lệnh tuần trước' }, at: [860, 368], side: 'left' },
  ],
  calls: [
    { id: 'post', from: 'writer', to: 'leader', label: 'write v2', d: 'M96,270 C128,222 168,214 194,232' },
    { id: 'read-a', from: 'readerA', to: 'leader', label: 'sees v2', d: 'M352,300 C336,290 322,288 308,292' },
    { id: 'tell', from: 'leader', to: 'follower', label: 'async', d: 'M300,226 C400,148 540,148 612,236' },
    { id: 'read-b', from: 'readerB', to: 'follower', label: 'may see v1', d: 'M834,276 C800,246 760,244 726,256' },
  ],
  steps: [
    {
      calls: ['post'],
      nodes: ['writer', 'leader'],
      at: [140, 206],
      caption: { en: 'The council clerk posts the new order on the board at the communal house.', vi: 'Thư ký hội đồng làng dán lệnh mới lên bảng ở đình.' },
    },
    {
      calls: ['read-a'],
      nodes: ['readerA', 'leader'],
      at: [330, 236],
      caption: { en: 'Whoever walks to the communal house reads the current order, but has to make the trip: strong consistency.', vi: 'Ai đi tận đình sẽ đọc đúng lệnh mới nhất, nhưng phải mất công đi: nhất quán mạnh.' },
    },
    {
      calls: ['tell'],
      nodes: ['leader', 'follower'],
      at: [460, 150],
      caption: { en: 'The news reaches the market by word of mouth, and that takes a while.', vi: 'Tin truyền miệng ra đến chợ, và việc đó cần thời gian.' },
    },
    {
      calls: ['read-b'],
      nodes: ['readerB', 'follower'],
      at: [790, 216],
      caption: { en: 'Until it arrives, a shopper may still hear last week’s order; sooner or later everyone knows: eventual consistency.', vi: 'Trước khi tin tới, người đi chợ có thể vẫn nghe lệnh tuần trước; sớm muộn ai cũng biết: nhất quán cuối cùng.' },
    },
  ],
  untagged: [],
  Art: function ConsistencyModelsArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={880} y={70} r={28} />
          <Hills y={300} amp={30} seed={17} />
          <Hall cx={214} y={300} w={230} h={64} doors={3} glow={false} pale />
          <GroundBand />
          <Path points={[[300, 384], [460, 392], [600, 384], [760, 392], [960, 386]]} width={18} />
          <Tree x={500} y={300} s={0.8} pale />
          <Caption x={214} y={130}>{lang === 'vi' ? 'Đình làng' : 'Communal house'}</Caption>
          <Caption x={700} y={130}>{lang === 'vi' ? 'Chợ' : 'Market'}</Caption>
        </Backdrop>

        {/* The clerk carrying the new order */}
        <Part node="writer">
          <Person x={60} y={380} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="official" pose="reach" />
          <Scroll x={88} y={294} w={30} h={36} lines={2} rotate={6} />
        </Part>

        {/* The original order on the communal notice board */}
        <Part node="leader">
          <NoticeBoard x={230} y={380} w={150} h={92} notes={2} />
          <SealMark x={262} y={306} size={12} />
        </Part>

        {/* The villager who walked to the communal house */}
        <Part node="readerA">
          <Person x={370} y={380} s={1.15} robe={PIGMENT.amber} hat="nonLa" long={false} flip />
        </Part>

        {/* The market vendor repeating what she has heard */}
        <Part node="follower">
          <Person x={640} y={362} s={1.1} robe={PIGMENT.red} hat="bun" pose="wave" />
          <Stall x={640} y={380} w={140} h={108} awning={PIGMENT.green}>
            <Basket x={610} y={346} w={40} />
            <Basket x={668} y={346} w={40} fill={PIGMENT.leaf} />
          </Stall>
          {[0, 1, 2].map(i => (
            <path key={i} d={`M${700 + i * 9},${244 - i * 3} q6,8 0,16`} stroke={PIGMENT.yellowDark} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          ))}
        </Part>

        {/* The shopper who hears it at the market */}
        <Part node="readerB">
          <Person x={860} y={380} s={1.15} robe={PIGMENT.leaf} hat="khanXep" flip>
            <line x1={-18} y1={-40} x2={-18} y2={-30} stroke={PIGMENT.wood} strokeWidth={2} />
          </Person>
        </Part>
      </>
    )
  },
}

export default consistencyModels
