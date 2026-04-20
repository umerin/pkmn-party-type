import { describe, expect, it } from 'vitest'
import {
  calcDefensiveMultiplier,
  calcOffensiveMultiplier,
  emptySlot,
  findDefensiveHoles,
  findOffensiveHolesDual,
  findOffensiveHolesSingle,
  type PokemonSlot,
} from './calc'

const slot = (over: Partial<PokemonSlot>): PokemonSlot => ({
  ...emptySlot(),
  ...over,
})

describe('calcDefensiveMultiplier', () => {
  it('single type: electric vs water = 2', () => {
    expect(calcDefensiveMultiplier('electric', ['water'])).toBe(2)
  })
  it('dual type: electric vs water/flying = 4', () => {
    expect(calcDefensiveMultiplier('electric', ['water', 'flying'])).toBe(4)
  })
  it('dual type: electric vs water/ground = 0 (immune)', () => {
    expect(calcDefensiveMultiplier('electric', ['water', 'ground'])).toBe(0)
  })
  it('dual type: electric vs water/flying with extra grass = 1x (2*2*0.5=2? actually 2*2*0.5=2)', () => {
    expect(calcDefensiveMultiplier('electric', ['water', 'flying', 'grass'])).toBe(2)
  })
  it('empty defender → 1 (no-op)', () => {
    expect(calcDefensiveMultiplier('electric', [])).toBe(1)
  })
})

describe('calcOffensiveMultiplier', () => {
  it('fire vs grass/steel = 4', () => {
    expect(calcOffensiveMultiplier('fire', ['grass', 'steel'])).toBe(4)
  })
  it('normal vs ghost = 0', () => {
    expect(calcOffensiveMultiplier('normal', ['ghost'])).toBe(0)
  })
})

describe('findDefensiveHoles', () => {
  it('single steel pokemon resists many types; fire/fighting/ground are holes', () => {
    const party = [slot({ types: ['steel'] })]
    const holes = findDefensiveHoles(party)
    expect(holes).toContain('fire')
    expect(holes).toContain('fighting')
    expect(holes).toContain('ground')
    expect(holes).not.toContain('grass') // steel resists grass
  })

  it('protean uses moves for defensive calc', () => {
    const party = [
      slot({ isProtean: true, moves: ['steel'] }), // steel resists grass
    ]
    const holes = findDefensiveHoles(party)
    expect(holes).not.toContain('grass')
    expect(holes).toContain('fire') // steel does not resist fire
  })

  it('empty party (nothing configured) returns []', () => {
    expect(findDefensiveHoles([emptySlot()])).toEqual([])
  })

  it('extra types (Halloween) add ghost and grant immunity to normal attacks', () => {
    // normal type alone takes 1x from normal; adding ghost makes it 1 * 0 = 0 (immune)
    const party = [slot({ types: ['normal'], extraTypes: ['ghost'] })]
    const holes = findDefensiveHoles(party)
    expect(holes).not.toContain('normal')
    expect(holes).not.toContain('fighting') // ghost immune to fighting, normal 1x → 0x
  })
})

describe('findOffensiveHolesSingle', () => {
  it('party with no moves returns []', () => {
    expect(findOffensiveHolesSingle([slot({ types: ['fire'] })])).toEqual([])
  })

  it('single fire move: many types are holes', () => {
    const party = [slot({ types: ['fire'], moves: ['fire'] })]
    const holes = findOffensiveHolesSingle(party)
    expect(holes).toContain('fire') // fire vs fire = 0.5
    expect(holes).toContain('water')
    expect(holes).not.toContain('grass') // fire vs grass = 2
  })
})

describe('findOffensiveHolesDual', () => {
  it('returns 171 entries when no moves cover anything', () => {
    const party = [slot({ moves: ['normal'] })] // normal never >=2
    const holes = findOffensiveHolesDual(party)
    expect(holes.length).toBe(171)
  })

  it('party with no moves returns []', () => {
    expect(findOffensiveHolesDual([slot({ types: ['fire'] })])).toEqual([])
  })
})
