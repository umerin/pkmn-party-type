import type { PokeType } from '../data/types'
import type { DualHole, PokemonSlot } from '../lib/calc'
import {
  findDefensiveHoles,
  findOffensiveHolesDual,
  findOffensiveHolesSingle,
} from '../lib/calc'
import { TypeBadge } from './TypeBadge'

const Section = ({
  title,
  desc,
  children,
}: {
  title: string
  desc: string
  children: React.ReactNode
}) => (
  <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
    <h2 className="mb-1 text-base font-bold text-gray-800">{title}</h2>
    <p className="mb-3 text-xs text-gray-500">{desc}</p>
    {children}
  </div>
)

const TypeList = ({ types }: { types: PokeType[] }) =>
  types.length === 0 ? (
    <p className="text-sm text-gray-400">穴なし</p>
  ) : (
    <div className="flex flex-wrap gap-1">
      {types.map((t) => (
        <TypeBadge key={t} type={t} />
      ))}
    </div>
  )

const DualList = ({ holes }: { holes: DualHole[] }) =>
  holes.length === 0 ? (
    <p className="text-sm text-gray-400">穴なし</p>
  ) : (
    <div className="flex flex-wrap gap-1">
      {holes.map((h) => (
        <div
          key={`${h.a}_${h.b}`}
          className="flex items-center gap-0.5 rounded border border-gray-200 bg-gray-50 px-1 py-0.5"
        >
          <TypeBadge type={h.a} />
          {h.a !== h.b && <TypeBadge type={h.b} />}
        </div>
      ))}
    </div>
  )

export const HolesDisplay = ({ party }: { party: PokemonSlot[] }) => {
  const def = findDefensiveHoles(party)
  const offSingle = findOffensiveHolesSingle(party)
  const offDual = findOffensiveHolesDual(party)

  return (
    <div className="flex flex-col gap-4">
      <Section
        title="防御の穴"
        desc="このタイプの攻撃を半減できるポケモンがパーティに1匹もいない"
      >
        <TypeList types={def} />
      </Section>
      <Section
        title="攻撃の穴（単タイプ）"
        desc="2倍以上のダメージを出せるわざがパーティに1つもない単タイプ"
      >
        <TypeList types={offSingle} />
      </Section>
      <Section
        title={`攻撃の穴（複合タイプ） ${offDual.length}/171`}
        desc="合計2倍以上を出せるわざがパーティに1つもないタイプ組み合わせ"
      >
        <DualList holes={offDual} />
      </Section>
    </div>
  )
}
