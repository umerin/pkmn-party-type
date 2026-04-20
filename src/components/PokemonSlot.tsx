import type { PokeType } from '../data/types'
import type { PokemonSlot as Slot } from '../lib/calc'
import { TypeSelect } from './TypeSelect'

type Props = {
  index: number
  slot: Slot
  onChange: (s: Slot) => void
}

const setAt = <T,>(arr: T[], i: number, v: T | null): T[] => {
  const next = [...arr]
  if (v === null) {
    next.splice(i, 1)
  } else {
    next[i] = v
  }
  return next.filter(Boolean) as T[]
}

const upsertAt = <T,>(arr: T[], i: number, v: T | null): T[] => {
  if (v === null) {
    if (i >= arr.length) return arr
    const next = [...arr]
    next.splice(i, 1)
    return next
  }
  const next = [...arr]
  next[i] = v
  return next
}

export const PokemonSlotView = ({ index, slot, onChange }: Props) => {
  const setType = (i: number, v: PokeType | null) =>
    onChange({ ...slot, types: upsertAt(slot.types, i, v) })
  const setExtra = (i: number, v: PokeType | null) =>
    onChange({ ...slot, extraTypes: upsertAt(slot.extraTypes, i, v) })
  const setMove = (i: number, v: PokeType | null) =>
    onChange({ ...slot, moves: upsertAt(slot.moves, i, v) })
  void setAt

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-600">#{index + 1}</span>
        <label className="flex items-center gap-1 text-xs text-gray-600">
          <input
            type="checkbox"
            checked={slot.isProtean}
            onChange={(e) => onChange({ ...slot, isProtean: e.target.checked })}
          />
          へんげんじざい/リベロ
        </label>
      </div>

      <div className="mb-2">
        <div className="mb-1 text-xs text-gray-500">タイプ</div>
        <div className="flex flex-wrap gap-1">
          <TypeSelect
            value={slot.types[0] ?? null}
            onChange={(v) => setType(0, v)}
            disabled={slot.isProtean}
          />
          <TypeSelect
            value={slot.types[1] ?? null}
            onChange={(v) => setType(1, v)}
            disabled={slot.isProtean || slot.types.length < 1}
          />
        </div>
      </div>

      <div className="mb-2">
        <div className="mb-1 text-xs text-gray-500">追加タイプ（もりののろい/ハロウィン）</div>
        <div className="flex flex-wrap gap-1">
          <TypeSelect
            value={slot.extraTypes[0] ?? null}
            onChange={(v) => setExtra(0, v)}
            disabled={slot.isProtean}
          />
        </div>
      </div>

      <div>
        <div className="mb-1 text-xs text-gray-500">わざのタイプ</div>
        <div className="flex flex-wrap gap-1">
          {[0, 1, 2, 3].map((i) => (
            <TypeSelect
              key={i}
              value={slot.moves[i] ?? null}
              onChange={(v) => setMove(i, v)}
              disabled={i > 0 && slot.moves.length < i}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
