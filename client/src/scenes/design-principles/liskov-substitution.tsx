import { Person } from '../print/figures'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Banner } from '../print/props'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const LEAD = 620
const UNDER = 780

const liskovSubstitution: PlateDefinition<SceneCall> = {
  slug: 'liskov-substitution',
  title: { en: 'Liskov Substitution: the understudy knows every verse', vi: 'Thay thế Liskov: người đóng thế thuộc từng câu hát' },
  setting: 'night',
  pins: [
    { nodeId: 'client', caption: { en: 'the village that books the troupe', vi: 'làng mời đoàn chèo về diễn' }, at: [60, 200] },
    { nodeId: 'clown', methods: ['jest'], caption: { en: 'the clown has his own part between the acts', vi: 'anh hề có vai riêng giữa các màn' }, at: [190, 290] },
    { nodeId: 'show', methods: ['run'], caption: { en: 'the play and its musicians, who play as if the lead were there', vi: 'vở diễn và phường nhạc, cứ chơi như có đào chính' }, at: [380, 160] },
    { nodeId: 'performer', methods: ['perform'], caption: { en: 'the role: whoever takes it sings every scene', vi: 'vai diễn: ai nhận vai thì hát mọi cảnh' }, at: [600, 44], side: 'left' },
    { nodeId: 'lead', caption: { en: 'the lead actress', vi: 'đào chính' }, at: [LEAD, 220] },
    { nodeId: 'under', caption: { en: 'the understudy: a beat slower, every verse', vi: 'người đóng thế: chậm một nhịp, đủ mọi câu' }, at: [UNDER, 290], side: 'left' },
  ],
  calls: [
    { id: 'run', nodeId: 'show', method: 'run', d: 'M96,252 C180,190 270,182 330,214' },
    { id: 'perform-lead', nodeId: 'performer', method: 'perform', d: 'M440,260 C510,234 560,234 594,252' },
    { id: 'perform-under', nodeId: 'performer', method: 'perform', d: 'M440,240 C530,150 700,150 756,226' },
    { id: 'jest', nodeId: 'clown', method: 'jest', d: 'M96,318 C120,344 140,348 160,340' },
  ],
  steps: [
    {
      calls: ['run'],
      nodes: ['client', 'show'],
      at: [230, 140],
      caption: { en: 'The village stages two scenes: the lament at the pagoda gate and the farewell by the river.', vi: 'Làng mời diễn hai cảnh: khóc ở cổng chùa và tiễn biệt bên sông.' },
    },
    {
      calls: ['perform-lead'],
      nodes: ['show', 'performer', 'lead'],
      at: [500, 290],
      caption: { en: 'The play asks the role to perform each scene. Tonight the lead sings it.', vi: 'Vở diễn gọi vai diễn hát từng cảnh. Đêm nay đào chính hát.' },
    },
    {
      calls: ['run', 'perform-under'],
      nodes: ['client', 'show', 'performer', 'under'],
      at: [700, 150],
      caption: { en: 'Next night the lead is ill. The understudy sings the same scenes, a beat slower, and the play runs on.', vi: 'Đêm sau đào chính ốm. Người đóng thế hát đúng các cảnh ấy, chậm một nhịp, và vở diễn vẫn chạy.' },
    },
    {
      calls: ['jest'],
      nodes: ['client', 'clown'],
      at: [110, 400],
      caption: { en: 'The clown cannot sing the role, so he is not cast in it. He tells his joke between the acts.', vi: 'Anh hề không hát được vai ấy, nên không ai giao vai cho anh. Anh pha trò giữa các màn.' },
    },
  ],
  untagged: [],
  Art: function LiskovSubstitutionArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={290} y={140} width={620} height={150} fill={TINT.red} stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} />
          <LanternString x0={290} x1={910} y={150} sag={14} count={6} />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Chèo ở sân đình' : 'Chèo in the communal courtyard'}</Caption>
        </Backdrop>

        <Part node="performer">
          <Signboard x={700} w={260} tone="abstract" span={[LEAD, UNDER]} ticks={[LEAD, UNDER]}>
            <Caption x={720} y={53}>{vi ? 'Vai đào chính' : 'The leading role'}</Caption>
          </Signboard>
        </Part>

        {/* Village elders who booked the troupe */}
        <Part node="client">
          <Person x={64} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The clown in his own corner, off the stage */}
        <Part node="clown">
          <Person x={196} y={FEET} s={1.05} robe={PIGMENT.yellow} pants={PIGMENT.red} hat="topknot" pose="wave" long={false}>
            <circle cx={0} cy={-80} r={3} fill={PIGMENT.red} />
          </Person>
        </Part>

        {/* The play: the stage and the musicians at its side */}
        <Part node="show">
          <rect x={290} y={FEET - 34} width={620} height={34} fill={PIGMENT.wood} stroke={INK} strokeWidth={3} />
          <line x1={294} y1={FEET - 24} x2={906} y2={FEET - 24} stroke={PIGMENT.woodDark} strokeWidth={2} />
          <Banner x={300} y={FEET - 34} h={150} w={30} color={PIGMENT.red} trim={PIGMENT.yellow} />
          <Person x={360} y={FEET - 34} s={1} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="khanXep" pose="work" />
          <ellipse cx={400} cy={FEET - 50} rx={16} ry={14} fill={PIGMENT.red} stroke={INK} strokeWidth={2} />
          <Person x={440} y={FEET - 34} s={1} robe={PIGMENT.blue} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" />
        </Part>

        {/* The lead actress */}
        <Part node="lead">
          <Person x={LEAD} y={FEET - 34} s={1.2} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="nonLa" hatColor={PIGMENT.yellow} pose="wave" />
        </Part>

        {/* The understudy in the same costume */}
        <Part node="under">
          <Person x={UNDER} y={FEET - 34} s={1.2} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="nonLa" hatColor={PIGMENT.yellow} pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default liskovSubstitution
