import { TYPES, type PokeType } from '../data/types'
import { TYPE_CHART } from '../data/typeChart'

export type PokemonSlot = {
  types: PokeType[]
  extraTypes: PokeType[]
  isProtean: boolean
  moves: PokeType[]
}

export const emptySlot = (): PokemonSlot => ({
  types: [],
  extraTypes: [],
  isProtean: false,
  moves: [],
})

export const calcDefensiveMultiplier = (
  attackType: PokeType,
  defenderTypes: PokeType[],
): number => {
  if (defenderTypes.length === 0) return 1
  let mult = 1
  for (const t of defenderTypes) {
    mult *= TYPE_CHART[attackType][t]
  }
  return mult
}

export const calcOffensiveMultiplier = (
  moveType: PokeType,
  targetTypes: PokeType[],
): number => {
  if (targetTypes.length === 0) return 1
  let mult = 1
  for (const t of targetTypes) {
    mult *= TYPE_CHART[moveType][t]
  }
  return mult
}

const slotResists = (slot: PokemonSlot, attackType: PokeType): boolean => {
  if (slot.isProtean) {
    if (slot.moves.length === 0) return false
    return slot.moves.some(
      (m) => calcDefensiveMultiplier(attackType, [m]) <= 0.5,
    )
  }
  const defenderTypes = [...slot.types, ...slot.extraTypes]
  if (defenderTypes.length === 0) return false
  return calcDefensiveMultiplier(attackType, defenderTypes) <= 0.5
}

const slotIsConfigured = (slot: PokemonSlot): boolean => {
  if (slot.isProtean) return slot.moves.length > 0
  return slot.types.length > 0
}

export const findDefensiveHoles = (party: PokemonSlot[]): PokeType[] => {
  const active = party.filter(slotIsConfigured)
  if (active.length === 0) return []
  return TYPES.filter((attackType) => !active.some((s) => slotResists(s, attackType)))
}

const partyCanHitSuper = (
  party: PokemonSlot[],
  targetTypes: PokeType[],
): boolean => {
  for (const slot of party) {
    for (const move of slot.moves) {
      if (calcOffensiveMultiplier(move, targetTypes) >= 2) return true
    }
  }
  return false
}

const hasAnyMove = (party: PokemonSlot[]): boolean =>
  party.some((s) => s.moves.length > 0)

export const findOffensiveHolesSingle = (party: PokemonSlot[]): PokeType[] => {
  if (!hasAnyMove(party)) return []
  return TYPES.filter((t) => !partyCanHitSuper(party, [t]))
}

export type DualHole = { a: PokeType; b: PokeType }

export const findOffensiveHolesDual = (party: PokemonSlot[]): DualHole[] => {
  if (!hasAnyMove(party)) return []
  const out: DualHole[] = []
  for (let i = 0; i < TYPES.length; i++) {
    for (let j = i; j < TYPES.length; j++) {
      const a = TYPES[i]
      const b = TYPES[j]
      const target = a === b ? [a] : [a, b]
      if (!partyCanHitSuper(party, target)) {
        out.push({ a, b })
      }
    }
  }
  return out
}
