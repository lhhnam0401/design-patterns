import { Gate, Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Tree } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import { NoticeBoard } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378

const separationOfConcerns: PlateDefinition<SceneCall> = {
  slug: 'separation-of-concerns',
  title: { en: 'Separation of Concerns: a homestead of separate houses', vi: 'Tách biệt mối quan tâm: khu nhà có nhiều nếp nhà riêng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the family planning the wedding', vi: 'gia đình lo đám cưới' }, at: [60, 200] },
    { nodeId: 'reader', methods: ['read'], caption: { en: 'the gate: where replies come in, and nothing else', vi: 'cổng ngõ: nơi lời hồi âm đi vào, không làm gì khác' }, at: [200, 150] },
    { nodeId: 'guest', caption: { en: 'each reply: a name, and coming or not', vi: 'mỗi lời hồi âm: một cái tên, đến hay không' }, at: [320, 250] },
    { nodeId: 'seating', methods: ['assign'], caption: { en: 'the main house, where the decisions are made', vi: 'nhà chính, nơi mọi quyết định được đưa ra' }, at: [520, 110] },
    { nodeId: 'chart', methods: ['render'], caption: { en: 'the courtyard board, where the result is shown', vi: 'tấm bảng ngoài sân, nơi kết quả được bày ra' }, at: [790, 200], side: 'left' },
  ],
  calls: [
    { id: 'read', nodeId: 'reader', method: 'read', d: 'M100,272 C124,250 146,248 166,258' },
    { id: 'assign', nodeId: 'seating', method: 'assign', d: 'M86,228 C190,70 400,64 470,170' },
    { id: 'render', nodeId: 'chart', method: 'render', d: 'M104,330 C300,420 640,420 740,340' },
  ],
  steps: [
    {
      calls: ['read'],
      nodes: ['client', 'reader', 'guest'],
      at: [130, 330],
      caption: { en: 'Replies arrive at the gate: “Lan: yes”, “Minh: no”. The gate turns them into guests and decides nothing.', vi: 'Hồi âm đến cổng: “Lan: có”, “Minh: không”. Cổng biến chúng thành khách mời và không quyết định gì.' },
    },
    {
      calls: ['assign'],
      nodes: ['client', 'seating', 'guest'],
      at: [440, 190],
      caption: { en: 'In the main house the guests who are coming are seated, two to a table. No text is read here.', vi: 'Trong nhà chính, khách sẽ đến được xếp chỗ, hai người một mâm. Ở đây không đọc chữ nào.' },
    },
    {
      calls: ['render'],
      nodes: ['client', 'chart'],
      at: [660, 290],
      caption: { en: 'The courtyard board writes the tables out for everyone to read.', vi: 'Tấm bảng ngoài sân viết các mâm ra cho mọi người đọc.' },
    },
    {
      calls: ['assign', 'render'],
      nodes: ['client', 'seating', 'chart', 'guest'],
      at: [650, 380],
      caption: { en: 'Three to a table instead? Only the main house changes its rule; the gate and the board are untouched.', vi: 'Muốn ba người một mâm? Chỉ nhà chính đổi quy tắc; cổng và tấm bảng giữ nguyên.' },
    },
  ],
  untagged: [],
  Art: function SeparationOfConcernsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hut cx={690} y={FEET} w={90} h={60} pale />
          <Tree x={920} y={FEET} s={0.8} pale />
          <GroundBand />
          <Caption x={690} y={300}>{vi ? 'Bếp' : 'Kitchen'}</Caption>
          <Caption x={420} y={424}>{vi ? 'Khu nhà nông thôn Bắc Bộ' : 'A northern homestead'}</Caption>
        </Backdrop>

        <Part node="client">
          <Person x={64} y={FEET} s={1.15} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The gate where replies come in */}
        <Part node="reader">
          <Gate cx={210} y={FEET} w={130} h={100} />
        </Part>

        {/* The replies: guests, each with a name and a yes or no */}
        <Part node="guest">
          {[300, 344].map((x, i) => (
            <Person key={x} x={x} y={FEET} s={0.95} robe={i ? PIGMENT.amber : PIGMENT.green} pants={PIGMENT.woodDark} hat={i ? 'bun' : 'none'} pose="hold">
              <rect x={-8} y={-66} width={16} height={12} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.2} />
              <circle cx={0} cy={-60} r={2.4} fill={i ? PIGMENT.red : PIGMENT.leaf} />
            </Person>
          ))}
        </Part>

        {/* The main house, where the seating is decided */}
        <Part node="seating">
          <Hall cx={520} y={FEET} w={170} h={110} roofH={66} doors={3} />
        </Part>

        {/* The courtyard board with the tables written out */}
        <Part node="chart">
          <NoticeBoard x={820} y={FEET} w={150} h={110} notes={3} legs={50} />
          <rect x={760} y={FEET - 16} width={120} height={16} fill={TINT.amber} stroke={INK} strokeWidth={1.6} />
        </Part>
      </>
    )
  },
}

export default separationOfConcerns
