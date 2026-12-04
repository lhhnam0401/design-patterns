import type { ReactNode } from 'react'
import { Roof } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Plate } from '../print/food'
import { Basket } from '../print/market'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Jar, Pot, Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A round wooden feast tray (mâm) on a low table, `x` its centre and `y` the floor. */
function Tray({ x, y, w = 96, children }: { x: number; y: number; w?: number; children?: ReactNode }) {
  return (
    <g>
      <Table x={x - w / 2} y={y} w={w} h={16} color={PIGMENT.redDark} />
      <ellipse cx={x} cy={y - 20} rx={w / 2 - 4} ry={8} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.2} />
      {children}
    </g>
  )
}

/** A boiled chicken on a plate, `x, y` the plate centre. */
function Chicken({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Plate x={x} y={y} w={60} />
      <ellipse cx={x} cy={y - 10} rx={20} ry={12} fill={PIGMENT.yellow} stroke={INK} strokeWidth={2} />
      <path d={`M${x + 14},${y - 16} q10,-12 4,-20 q-6,2 -6,8`} fill={PIGMENT.yellow} stroke={INK} strokeWidth={2} />
      <path d={`M${x + 16},${y - 36} l4,-5 l3,5`} fill={PIGMENT.red} stroke={INK} strokeWidth={1.2} />
    </g>
  )
}

const backendsForFrontends: TopicPlateDefinition = {
  slug: 'backends-for-frontends',
  title: { en: 'Backends for frontends: one kitchen, a tray laid for each table', vi: 'Backend cho từng frontend: một gian bếp, mỗi mâm một người sắp' },
  setting: 'interior',
  pins: [
    { nodeId: 'web', caption: { en: 'the elders’ tray on the upper mat', vi: 'mâm các cụ ở chiếu trên' }, at: [70, 176] },
    { nodeId: 'mobile', caption: { en: 'the children’s tray', vi: 'mâm trẻ con' }, at: [70, 316] },
    { nodeId: 'gw', caption: { en: 'the host at the door, who knows every guest', vi: 'người đón khách ở cửa, biết mặt từng người' }, at: [226, 250], showName: false },
    { nodeId: 'webbff', caption: { en: 'the woman who lays the elders’ tray: chicken head and wine', vi: 'người sắp mâm các cụ: đầu gà và rượu' }, at: [360, 170], showName: false },
    { nodeId: 'mobff', caption: { en: 'the woman who lays the children’s tray: soft, sweet, cut small', vi: 'người sắp mâm trẻ con: món mềm, ngọt, cắt nhỏ' }, at: [400, 300], showName: false },
    { nodeId: 'catalog', caption: { en: 'the pot of boiled chicken', vi: 'nồi gà luộc' }, at: [590, 230], showName: false },
    { nodeId: 'orders', caption: { en: 'the xôi steamer both trays take from', vi: 'chõ xôi cả hai mâm đều lấy' }, at: [730, 270], showName: false },
    { nodeId: 'recs', caption: { en: 'the sweets set aside for the children', vi: 'đĩa bánh ngọt để riêng cho trẻ con' }, at: [870, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'eldersAsk', from: 'web', to: 'gw', d: 'M102,180 C150,190 182,212 204,234' },
    { id: 'kidsAsk', from: 'mobile', to: 'gw', d: 'M102,310 C150,300 182,284 204,268' },
    { id: 'toElders', from: 'gw', to: 'webbff', d: 'M240,226 C266,196 300,176 332,172' },
    { id: 'toKids', from: 'gw', to: 'mobff', d: 'M252,262 C300,276 344,290 372,298' },
    { id: 'chicken', from: 'webbff', to: 'catalog', d: 'M388,162 C460,140 530,170 566,214' },
    { id: 'xoiElders', from: 'webbff', to: 'orders', d: 'M384,184 C500,190 650,200 710,252' },
    { id: 'xoiKids', from: 'mobff', to: 'orders', d: 'M428,306 C540,330 650,320 704,282' },
    { id: 'sweets', from: 'mobff', to: 'recs', d: 'M420,320 C560,370 760,370 846,312' },
  ],
  steps: [
    {
      calls: ['eldersAsk', 'toElders', 'chicken', 'xoiElders'],
      nodes: ['web', 'gw', 'webbff', 'catalog', 'orders'],
      at: [470, 110],
      caption: { en: 'The host seats the elders; their tray is laid from the kitchen with the best pieces and a jug of wine.', vi: 'Người đón khách mời các cụ lên chiếu trên; mâm các cụ được sắp từ bếp, có miếng ngon nhất và rượu.' },
    },
    {
      calls: ['kidsAsk', 'toKids', 'xoiKids', 'sweets'],
      nodes: ['mobile', 'gw', 'mobff', 'orders', 'recs'],
      at: [300, 386],
      caption: { en: 'The children’s tray comes from the same kitchen, cut small and sweet, and with no wine.', vi: 'Mâm trẻ con lấy từ cùng gian bếp, cắt nhỏ, ngọt, và không có rượu.' },
    },
    {
      calls: ['xoiElders', 'xoiKids'],
      nodes: ['webbff', 'mobff', 'orders'],
      at: [640, 130],
      caption: { en: 'Neither tray-layer fixes the recipe: if the xôi is hard, it is cooked again in the kitchen.', vi: 'Người sắp mâm không sửa công thức: xôi cứng thì phải đồ lại trong bếp.' },
    },
  ],
  untagged: [],
  Art: function BackendsForFrontendsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <path d="M520,190 L960,190 L960,380 L520,380 Z" fill={TINT.amber} opacity={0.6} />
          <Roof cx={740} y={196} w={470} h={60} pale />
          <LanternString x0={0} x1={500} y={70} count={5} />
          <GroundBand />
          <Caption x={200} y={424}>{vi ? 'Sân đình' : 'The communal hall'}</Caption>
          <Caption x={740} y={424}>{vi ? 'Gian bếp chung' : 'The shared kitchen'}</Caption>
        </Backdrop>

        {/* The elders on the upper mat */}
        <Part node="web">
          <path d="M0,280 L150,280 L150,296 L0,296 Z" fill={PIGMENT.straw} stroke={INK} strokeWidth={2} />
          <Person x={40} y={280} s={0.95} robe={PIGMENT.blueDark} hat="khanXep" />
          <Person x={100} y={280} s={0.95} robe={PIGMENT.green} hat="khanXep" pose="hold" />
          <Jar x={138} y={280} s={0.4} color={PIGMENT.amberDark} />
        </Part>

        {/* The children's tray */}
        <Part node="mobile">
          <Crowd x={70} y={380} count={3} s={0.7} spacing={30} seed={2} />
        </Part>

        {/* The host at the door */}
        <Part node="gw">
          <Person x={226} y={380} s={1.2} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="wave" />
        </Part>

        {/* Laying the elders' tray */}
        <Part node="webbff">
          <Tray x={330} y={280} w={90}>
            <Chicken x={318} y={254} />
            <Jar x={356} y={262} s={0.36} color={PIGMENT.amberDark} />
          </Tray>
          <Person x={384} y={280} s={0.95} robe={PIGMENT.blue} hat="bun" pose="reach" flip />
        </Part>

        {/* Laying the children's tray */}
        <Part node="mobff">
          <Tray x={370} y={380} w={96}>
            <Plate x={350} y={356} w={34} />
            <Plate x={388} y={356} w={34} />
          </Tray>
          <Person x={436} y={380} s={0.95} robe={PIGMENT.leaf} hat="bun" pose="hold" flip />
        </Part>

        {/* The kitchen: chicken, xôi, sweets */}
        <Part node="catalog">
          <Pot x={590} y={380} w={74} broth={PIGMENT.yellow} />
          <Person x={560} y={380} s={1} robe={PIGMENT.amber} hat="nonLa" pose="work" />
        </Part>
        <Part node="orders">
          <Pot x={730} y={380} w={64} color={PIGMENT.bronze} steam />
          <path d="M704,320 L756,320 L750,290 L710,290 Z" fill={PIGMENT.straw} stroke={INK} strokeWidth={2.2} />
          <ellipse cx={730} cy={290} rx={20} ry={6} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} />
        </Part>
        <Part node="recs">
          <Table x={830} y={380} w={90} h={34} />
          <Basket x={854} y={346} w={46} fill={PIGMENT.pink} />
          <Plate x={880} y={338} w={36} />
        </Part>
      </>
    )
  },
}

export default backendsForFrontends
