import { Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Clapper } from '../print/media'
import { Bamboo, GroundBand, Path, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Dispatch, Ledger, NoticeBoard } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const notificationSystem: TopicPlateDefinition = {
  slug: 'notification-system',
  title: { en: 'Notification system: the village crier and his clapper', vi: 'Hệ thống thông báo: mõ làng đi rao tin' },
  setting: 'dawn',
  pins: [
    { nodeId: 'callers', caption: { en: 'village officials with news to announce', vi: 'chức sắc trong làng có tin cần báo' }, at: [56, 368], showName: false },
    { nodeId: 'api', caption: { en: 'the clerk who takes every announcement', vi: 'thư lại nhận mọi tin cần rao' }, at: [180, 290] },
    { nodeId: 'prefs', caption: { en: 'the list of houses that asked not to be disturbed', vi: 'danh sách nhà xin đừng làm phiền' }, at: [318, 340], showName: false },
    { nodeId: 'urgent', caption: { en: 'the flood warning, hung where it is seen first', vi: 'tin báo lũ, treo ở chỗ thấy trước tiên' }, at: [450, 200], showName: false },
    { nodeId: 'bulk', caption: { en: 'the tax notices, which can wait for the afternoon', vi: 'thông báo thu thuế, chờ được tới chiều' }, at: [470, 340], showName: false },
    { nodeId: 'workers', caption: { en: 'the crier, beating his clapper along the lanes', vi: 'mõ làng gõ mõ đi khắp ngõ' }, at: [630, 290], showName: false },
    { nodeId: 'providers', caption: { en: 'the households along the lanes', vi: 'các nhà dọc theo ngõ' }, at: [850, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'announce', from: 'callers', to: 'api', label: 'POST + key', d: 'M90,288 C112,252 136,246 156,258' },
    { id: 'check', from: 'api', to: 'prefs', d: 'M204,282 C244,270 278,276 296,304' },
    { id: 'flood', from: 'api', to: 'urgent', label: 'OTP, alerts', d: 'M200,240 C280,170 360,160 420,184' },
    { id: 'tax', from: 'api', to: 'bulk', label: 'campaigns', d: 'M210,306 C300,380 400,384 444,350' },
    { id: 'first', from: 'urgent', to: 'workers', label: 'first', d: 'M486,204 C550,200 590,220 608,258' },
    { id: 'later', from: 'bulk', to: 'workers', d: 'M500,326 C540,316 578,312 604,304' },
    { id: 'call', from: 'workers', to: 'providers', d: 'M660,262 C720,210 780,206 820,230' },
  ],
  steps: [
    {
      calls: ['announce', 'check'],
      nodes: ['callers', 'api', 'prefs'],
      at: [110, 190],
      caption: { en: 'Every announcement goes through the clerk, who checks which houses asked not to be disturbed.', vi: 'Tin nào cũng qua tay thư lại, người xem nhà nào đã xin đừng làm phiền.' },
    },
    {
      calls: ['flood', 'first'],
      nodes: ['api', 'urgent', 'workers'],
      at: [330, 140],
      caption: { en: 'A flood warning goes out first and at once, even in the night if the dike is breaking.', vi: 'Tin báo lũ được rao trước tiên và ngay lập tức, kể cả nửa đêm nếu đê sắp vỡ.' },
    },
    {
      calls: ['tax', 'later'],
      nodes: ['api', 'bulk', 'workers'],
      at: [556, 400],
      caption: { en: 'The tax notice waits for the afternoon round: two queues with different priorities.', vi: 'Thông báo thu thuế chờ tới vòng rao buổi chiều: hai hàng đợi, hai mức ưu tiên.' },
    },
    {
      calls: ['call'],
      nodes: ['workers', 'providers'],
      at: [740, 150],
      caption: { en: 'If nobody is home, the crier comes back on his next round instead of shouting ten times at the gate.', vi: 'Không ai ở nhà thì mõ quay lại ở vòng sau, chứ không đứng gào mười lần trước cổng.' },
    },
  ],
  untagged: [],
  Art: function NotificationSystemArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={90} y={60} r={24} />
          <Bamboo x={700} y={384} h={130} seed={12} count={2} pale />
          <GroundBand />
          <Path points={[[560, 396], [700, 390], [820, 396], [960, 390]]} width={14} />
          <Caption x={780} y={424}>{lang === 'vi' ? 'Các ngõ trong làng' : 'The village lanes'}</Caption>
        </Backdrop>

        <Part node="callers">
          <Person x={56} y={380} s={1.15} robe={PIGMENT.blueDark} hat="official" pose="hold" />
        </Part>
        <Part node="api">
          <Person x={180} y={380} s={1.15} robe={PIGMENT.blue} hat="khanXep" pose="reach" />
        </Part>
        <Part node="prefs">
          <Table x={280} y={380} w={76} h={26} />
          <Ledger x={318} y={346} w={44} h={24} rows={3} struck={1} />
        </Part>

        {/* The flood warning, hung high */}
        <Part node="urgent">
          <NoticeBoard x={450} y={260} w={70} h={50} notes={1} legs={0} />
          <Dispatch x={450} y={240} w={36} h={24} />
        </Part>

        {/* The pile of tax notices */}
        <Part node="bulk">
          <Table x={430} y={380} w={80} h={26} />
          {[0, 1, 2].map(i => <Dispatch key={i} x={460 + i * 4} y={346 - i * 6} w={34} h={20} rotate={i * 4 - 4} />)}
        </Part>

        {/* The crier */}
        <Part node="workers">
          <Person x={630} y={380} s={1.2} robe={PIGMENT.amber} hat="nonLa" long={false} pose="work">
            <Clapper />
          </Person>
        </Part>

        {/* The households */}
        <Part node="providers">
          <Hut cx={800} y={380} w={100} h={54} wall={PIGMENT.straw} />
          <Hut cx={900} y={380} w={100} h={60} wall={PIGMENT.amber} />
        </Part>
      </>
    )
  },
}

export default notificationSystem
