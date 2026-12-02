import { Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { FilmScreen, Projector } from '../print/media'
import { GroundBand, Moon, Stars } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Chest, Ledger } from '../print/records'
import { Basket } from '../print/market'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A film reel seen face on. */
function Reel({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PIGMENT.iron} stroke={INK} strokeWidth={2} />
      <circle cx={x} cy={y} r={r * 0.35} fill={PIGMENT.steel} stroke={INK} strokeWidth={1.4} />
      {[0, 120, 240].map(a => (
        <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * r * 0.65} cy={y + Math.sin((a * Math.PI) / 180) * r * 0.65} r={r * 0.18} fill={PIGMENT.steel} />
      ))}
    </g>
  )
}

const videoStreaming: TopicPlateDefinition = {
  slug: 'video-streaming',
  title: { en: 'Video streaming: the travelling film team', vi: 'Phát video trực tuyến: đội chiếu phim lưu động' },
  setting: 'night',
  pins: [
    { nodeId: 'creator', caption: { en: 'the film studio with its master print', vi: 'xưởng phim với bản gốc' }, at: [46, 368], showName: false },
    { nodeId: 'upload', caption: { en: 'the clerk who books the film in', vi: 'thư ký nhận phim vào sổ' }, at: [150, 300], showName: false },
    { nodeId: 'meta', caption: { en: 'the catalogue of films', vi: 'danh mục phim' }, at: [250, 350], showName: false },
    { nodeId: 'originals', caption: { en: 'the master reels, kept safe', vi: 'các cuộn phim gốc, cất giữ cẩn thận' }, at: [350, 300], showName: false },
    { nodeId: 'jobs', caption: { en: 'the reels waiting to be copied', vi: 'các cuộn phim chờ sao chép' }, at: [450, 350], showName: false },
    { nodeId: 'workers', caption: { en: 'copyists making simpler and finer copies', vi: 'thợ in phim làm bản thường và bản đẹp' }, at: [560, 290], showName: false },
    { nodeId: 'segments', caption: { en: 'copies, cut into reels shown one after another', vi: 'bản sao chia thành từng cuộn chiếu nối nhau' }, at: [660, 350], showName: false },
    { nodeId: 'cdn', caption: { en: 'the provincial film team with its cart', vi: 'đội chiếu phim của tỉnh cùng xe kéo' }, at: [770, 300] },
    { nodeId: 'viewer', caption: { en: 'villagers watching in the commune yard', vi: 'dân làng xem phim ở sân xã' }, at: [904, 368], side: 'left', showName: false },
  ],
  calls: [
    { id: 'book', from: 'creator', to: 'upload', label: 'get upload URL', d: 'M78,290 C98,258 118,252 134,262' },
    { id: 'list', from: 'upload', to: 'meta', d: 'M174,300 C200,300 220,310 232,326' },
    { id: 'send', from: 'creator', to: 'originals', label: 'multipart upload', d: 'M66,262 C140,140 270,140 330,262' },
    { id: 'queue', from: 'originals', to: 'jobs', label: 'uploaded', d: 'M376,310 C400,310 420,318 432,330' },
    { id: 'take', from: 'jobs', to: 'workers', d: 'M472,330 C500,306 520,296 540,294' },
    { id: 'copy', from: 'workers', to: 'segments', d: 'M584,300 C610,304 630,316 644,332' },
    { id: 'fetch', from: 'cdn', to: 'segments', label: 'on miss', d: 'M746,316 C720,326 700,334 684,344' },
    { id: 'watch', from: 'viewer', to: 'cdn', label: 'segments', d: 'M880,330 C850,300 820,290 796,290' },
  ],
  steps: [
    {
      calls: ['book', 'list', 'send'],
      nodes: ['creator', 'upload', 'meta', 'originals'],
      at: [200, 180],
      caption: { en: 'The studio books its film in and sends the master reels to the vault, in parts.', vi: 'Xưởng phim ghi phim vào sổ rồi gửi các cuộn gốc vào kho, từng phần một.' },
    },
    {
      calls: ['queue', 'take', 'copy'],
      nodes: ['originals', 'jobs', 'workers', 'segments'],
      at: [500, 200],
      caption: { en: 'Copyists make simpler and finer copies, each film cut into reels shown one after another: segments.', vi: 'Thợ in làm bản thường và bản đẹp, mỗi phim chia thành nhiều cuộn chiếu nối nhau: các đoạn.' },
    },
    {
      calls: ['watch', 'fetch'],
      nodes: ['viewer', 'cdn', 'segments'],
      at: [840, 160],
      caption: { en: 'The provincial team brings copies to the village, simpler ones where the generator is weak.', vi: 'Đội chiếu tỉnh mang bản sao về làng, bản đơn giản hơn ở nơi máy phát yếu.' },
    },
  ],
  untagged: [],
  Art: function VideoStreamingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Moon x={480} y={50} r={18} />
          <Stars seed={91} count={12} x0={20} x1={700} y0={14} y1={90} />
          <Hall cx={250} y={230} w={380} h={40} doors={4} glow={false} pale />
          <GroundBand />
          <Caption x={250} y={110}>{lang === 'vi' ? 'Xưởng phim' : 'The film studio'}</Caption>
          <Caption x={860} y={424}>{lang === 'vi' ? 'Sân xã' : 'Commune yard'}</Caption>
        </Backdrop>

        <Part node="creator">
          <Person x={46} y={380} s={1.1} robe={PIGMENT.blueDark} hat="khanXep" pose="hold" />
          <Reel x={46} y={314} />
        </Part>
        <Part node="upload">
          <Person x={150} y={380} s={1.05} robe={PIGMENT.amber} hat="khanXep" pose="reach" />
        </Part>
        <Part node="meta">
          <Table x={222} y={380} w={60} h={24} />
          <Ledger x={252} y={349} w={36} h={20} rows={2} />
        </Part>
        <Part node="originals">
          <Chest x={350} y={380} w={64} h={42} color={PIGMENT.iron} />
          <Reel x={350} y={322} r={16} />
        </Part>
        <Part node="jobs">
          <Basket x={450} y={380} w={50} fill={PIGMENT.iron} />
        </Part>
        <Part node="workers">
          <Person x={560} y={380} s={1.05} robe={PIGMENT.green} hat="khanXep" pose="work" />
        </Part>
        <Part node="segments">
          {[0, 1, 2].map(i => <Reel key={i} x={644 + i * 16} y={366 - (i % 2) * 18} r={13} />)}
        </Part>
        <Part node="cdn">
          <Cart x={756} y={380} w={70} load={PIGMENT.iron} />
          <Projector x={810} y={380} />
        </Part>
        <Part node="viewer">
          <FilmScreen x={888} y={380} w={96} h={64} lift={110} />
          <Crowd x={900} y={380} count={3} s={0.8} spacing={24} seed={95} flip />
        </Part>
      </>
    )
  },
}

export default videoStreaming
