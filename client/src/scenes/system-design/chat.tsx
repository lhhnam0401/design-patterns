import { Crowd, Person } from '../print/figures'
import { Bamboo, GroundBand, Moon, Stars } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Signpost } from '../print/architecture'
import { Backdrop, Caption, Part } from '../print/structure'
import { Boat, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const chat: TopicPlateDefinition = {
  slug: 'chat',
  title: { en: 'Chat: call-and-response singing across the river', vi: 'Chat: hát đối đáp hai bên bờ sông' },
  setting: 'night',
  pins: [
    { nodeId: 'an', caption: { en: 'An, singing a verse', vi: 'An cất câu hát' }, at: [50, 368] },
    { nodeId: 'serverA', caption: { en: 'the singers on the near bank, staying for the whole exchange', vi: 'phường hát bờ này, ở lại suốt cuộc hát' }, at: [176, 290], showName: false },
    { nodeId: 'sessions', caption: { en: 'the lookout who knows who stands on which bank', vi: 'người canh biết ai đứng bờ nào' }, at: [300, 186], showName: false },
    { nodeId: 'store', caption: { en: 'the song book, every verse written in order', vi: 'sổ hát, ghi từng câu theo thứ tự' }, at: [354, 350], showName: false },
    { nodeId: 'bus', caption: { en: 'the boat that carries each verse over the water', vi: 'con đò chở từng câu hát qua sông' }, at: [480, 300], showName: false },
    { nodeId: 'serverB', caption: { en: 'the singers on the far bank', vi: 'phường hát bờ bên kia' }, at: [640, 290], showName: false },
    { nodeId: 'binh', caption: { en: 'Bình, answering', vi: 'Bình đáp lời' }, at: [780, 368] },
    { nodeId: 'push', caption: { en: 'a child sent to fetch a singer who stepped away', vi: 'đứa trẻ chạy đi gọi người vừa rời đi' }, at: [900, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'sing', from: 'an', to: 'serverA', label: 'WebSocket', d: 'M82,290 C110,252 136,248 156,262' },
    { id: 'where', from: 'serverA', to: 'sessions', label: 'where is Bình?', d: 'M196,256 C220,210 250,192 276,190' },
    { id: 'write', from: 'serverA', to: 'store', label: 'append', d: 'M208,300 C250,320 284,326 304,338' },
    { id: 'carry', from: 'serverA', to: 'bus', d: 'M200,240 C300,170 400,190 450,276' },
    { id: 'cross', from: 'bus', to: 'serverB', d: 'M520,286 C560,250 590,250 616,268' },
    { id: 'hear', from: 'serverB', to: 'binh', label: 'WebSocket', d: 'M674,300 C706,286 734,292 754,316' },
    { id: 'fetch', from: 'serverB', to: 'push', label: 'if offline', d: 'M660,252 C740,180 830,190 880,268' },
  ],
  steps: [
    {
      calls: ['sing', 'write'],
      nodes: ['an', 'serverA', 'store'],
      at: [110, 196],
      caption: { en: 'An sings a verse; it is written in the song book in order, so every answer follows the verse it answers.', vi: 'An hát một câu; câu ấy được ghi vào sổ theo thứ tự, để câu đáp luôn theo đúng câu hỏi.' },
    },
    {
      calls: ['where', 'carry', 'cross'],
      nodes: ['serverA', 'sessions', 'bus', 'serverB'],
      at: [400, 160],
      caption: { en: 'The lookout knows Bình is on the far bank, and the boat carries the verse across.', vi: 'Người canh biết Bình ở bờ bên kia, và con đò chở câu hát qua sông.' },
    },
    {
      calls: ['hear'],
      nodes: ['serverB', 'binh'],
      at: [732, 196],
      caption: { en: 'Both groups stay at the water’s edge for the whole song, and a wave of the hand says the verse was heard.', vi: 'Hai phường đứng bên bờ suốt cuộc hát, và một cái vẫy tay báo câu hát đã được nghe.' },
    },
    {
      calls: ['fetch'],
      nodes: ['serverB', 'push'],
      at: [840, 160],
      caption: { en: 'If Bình has stepped away, a child runs to fetch Bình, and the verse is sung again on return.', vi: 'Nếu Bình vừa đi đâu, đứa trẻ chạy đi gọi, và câu hát được hát lại khi Bình quay về.' },
    },
  ],
  untagged: [],
  Art: function ChatArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Moon x={480} y={50} r={20} />
          <Stars seed={61} count={12} x0={40} x1={920} y0={14} y1={90} />
          <River top={250} bottom={440} x0={380} x1={590} seed={17} />
          <Ripples x0={390} x1={580} y={400} />
          <GroundBand />
          <Bamboo x={10} y={384} h={150} seed={22} count={2} pale />
          <Caption x={480} y={120}>{lang === 'vi' ? 'Câu hỏi, câu đáp, nối nhau qua sông' : 'Verse and answer, back and forth across the river'}</Caption>
        </Backdrop>

        <Part node="an">
          <Person x={50} y={380} s={1.15} robe={PIGMENT.red} hat="nonLa" pose="wave" />
        </Part>
        <Part node="serverA">
          <Crowd x={176} y={380} count={2} s={1.0} spacing={28} seed={60} />
        </Part>
        <Part node="sessions">
          <Signpost x={300} y={380} h={170} bw={56} bh={24} />
        </Part>
        <Part node="store">
          <Table x={322} y={380} w={64} h={24} />
          <Ledger x={356} y={347} w={36} h={20} rows={2} />
        </Part>
        <Part node="bus">
          <Boat x={484} y={320} w={130} roof={false} color={PIGMENT.amber}>
            <Person x={520} y={310} s={0.62} robe={PIGMENT.blue} hat="nonLa" pose="work" />
          </Boat>
        </Part>
        <Part node="serverB">
          <Crowd x={650} y={380} count={2} s={1.0} spacing={28} seed={66} flip />
        </Part>
        <Part node="binh">
          <Person x={780} y={380} s={1.15} robe={PIGMENT.green} hat="bun" pose="wave" flip />
        </Part>
        <Part node="push">
          <Person x={900} y={380} s={0.85} robe={PIGMENT.amber} hat="topknot" long={false} pose="point" />
        </Part>
      </>
    )
  },
}

export default chat
