import { useState } from 'react'
import { HolesDisplay } from './components/HolesDisplay'
import { PokemonSlotView } from './components/PokemonSlot'
import { emptySlot, type PokemonSlot } from './lib/calc'

const initialParty = (): PokemonSlot[] => Array.from({ length: 6 }, emptySlot)

function App() {
  const [party, setParty] = useState<PokemonSlot[]>(initialParty)

  const updateSlot = (i: number, slot: PokemonSlot) => {
    setParty((prev) => prev.map((p, idx) => (idx === i ? slot : p)))
  }

  const reset = () => setParty(initialParty())

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">
          ポケモン パーティタイプ分析
        </h1>
        <button
          type="button"
          onClick={reset}
          className="rounded border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700 hover:bg-gray-50"
        >
          リセット
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 text-sm font-semibold text-gray-600">パーティ入力</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {party.map((slot, i) => (
              <PokemonSlotView
                key={i}
                index={i}
                slot={slot}
                onChange={(s) => updateSlot(i, s)}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold text-gray-600">分析結果</h2>
          <HolesDisplay party={party} />
        </section>
      </div>
    </div>
  )
}

export default App
