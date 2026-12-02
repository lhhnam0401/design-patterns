import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Loudspeaker } from '../print/media'
import { GroundBand, Sun, Tree } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Dispatch, Ledger, SealStamp } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const networkProtocols: TopicPlateDefinition = {
  slug: 'network-protocols',
  title: { en: 'Network protocols: registered mail and the ward loudspeaker', vi: 'Giao thức mạng: thư bảo đảm và loa phường' },
  setting: 'dawn',
  pins: [
    { nodeId: 'browser', caption: { en: 'the sender with a numbered letter', vi: 'người gửi cầm lá thư đánh số' }, at: [56, 368] },
    { nodeId: 'edge', caption: { en: 'the local post office counter', vi: 'quầy bưu cục gần nhà' }, at: [196, 290], showName: false },
    { nodeId: 'lb', caption: { en: 'the sorting clerk who sends it on', vi: 'người chia thư chuyển tiếp' }, at: [340, 340], showName: false },
    { nodeId: 'api', caption: { en: 'the recipient, who signs for each letter in order', vi: 'người nhận, ký nhận từng lá theo thứ tự' }, at: [486, 290], showName: false },
    { nodeId: 'caller', caption: { en: 'the announcer reading the morning news', vi: 'người đọc tin buổi sáng' }, at: [660, 368] },
    { nodeId: 'relay', caption: { en: 'the loudspeaker: no one confirms they heard', vi: 'loa phường: không ai xác nhận đã nghe' }, at: [830, 300], side: 'left' },
  ],
  calls: [
    { id: 'post', from: 'browser', to: 'edge', label: 'HTTP/3 (QUIC)', d: 'M90,286 C112,250 140,244 162,256' },
    { id: 'sort', from: 'edge', to: 'lb', label: 'HTTP/2 over TLS', d: 'M232,274 C262,256 290,262 310,290' },
    { id: 'deliver', from: 'lb', to: 'api', label: 'gRPC', d: 'M372,302 C404,270 430,266 456,276' },
    { id: 'announce', from: 'caller', to: 'relay', label: 'RTP over UDP', kind: 'call', d: 'M690,300 C720,240 760,220 800,214' },
  ],
  steps: [
    {
      calls: ['post'],
      nodes: ['browser', 'edge'],
      at: [100, 196],
      caption: { en: 'The sender hands numbered letters to the nearest post office: TCP keeps count of every one.', vi: 'Người gửi đưa những lá thư đánh số cho bưu cục gần nhất: TCP đếm từng lá một.' },
    },
    {
      calls: ['sort', 'deliver'],
      nodes: ['edge', 'lb', 'api'],
      at: [400, 196],
      caption: { en: 'Each letter is signed for in order; a lost one is traced and sent again, holding up those behind it.', vi: 'Từng lá được ký nhận theo thứ tự; lá nào thất lạc thì tìm và gửi lại, các lá sau phải chờ.' },
    },
    {
      calls: ['announce'],
      nodes: ['caller', 'relay'],
      at: [700, 150],
      caption: { en: 'The loudspeaker broadcasts to everyone at once and waits for no one: UDP, right for live sound.', vi: 'Loa phường phát cho cả khu cùng lúc, không chờ ai: UDP, hợp với âm thanh trực tiếp.' },
    },
  ],
  untagged: [],
  Art: function NetworkProtocolsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={600} y={64} r={26} />
          <Tree x={580} y={384} s={0.9} pale />
          <GroundBand />
          <line x1={580} y1={120} x2={580} y2={430} stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="5 6" />
          <Caption x={280} y={96}>{vi ? 'Thư bảo đảm' : 'Registered mail'}</Caption>
          <Caption x={780} y={96}>{vi ? 'Loa phường' : 'The ward loudspeaker'}</Caption>
        </Backdrop>

        {/* The sender */}
        <Part node="browser">
          <Person x={56} y={380} s={1.2} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" />
          <Dispatch x={56} y={316} w={30} h={20} rotate={-6} />
        </Part>

        {/* The post office counter */}
        <Part node="edge">
          <Hut cx={196} y={380} w={116} h={62} wall={PIGMENT.yellow} />
          <SealStamp x={176} y={368} s={0.7} />
        </Part>

        {/* The sorting clerk */}
        <Part node="lb">
          <Table x={300} y={380} w={80} h={24} />
          {[0, 1, 2].map(i => <Dispatch key={i} x={318 + i * 12} y={346 - i * 4} w={26} h={16} rotate={i * 8 - 8} />)}
          <Person x={364} y={380} s={1.05} robe={PIGMENT.blue} hat="khanXep" pose="work" flip />
        </Part>

        {/* The recipient signing for each letter */}
        <Part node="api">
          <Person x={490} y={380} s={1.15} robe={PIGMENT.green} hat="bun" pose="hold" />
          <Ledger x={472} y={330} w={36} h={22} rows={2} />
        </Part>

        {/* The announcer */}
        <Part node="caller">
          <Person x={660} y={380} s={1.2} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="reach" />
        </Part>

        {/* The loudspeaker pole and the neighbourhood below it */}
        <Part node="relay">
          <Loudspeaker x={830} y={380} h={170} horns={2} />
          <Crowd x={880} y={380} count={2} s={0.85} spacing={30} seed={7} />
        </Part>
      </>
    )
  },
}

export default networkProtocols
