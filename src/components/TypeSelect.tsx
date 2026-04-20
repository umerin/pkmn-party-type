import { TYPES, TYPE_BG_CLASS, TYPE_LABEL_JA, type PokeType } from '../data/types'

type Props = {
  value: PokeType | null
  onChange: (v: PokeType | null) => void
  disabled?: boolean
  placeholder?: string
}

export const TypeSelect = ({ value, onChange, disabled, placeholder = '—' }: Props) => {
  return (
    <select
      value={value ?? ''}
      disabled={disabled}
      onChange={(e) => {
        const v = e.target.value
        onChange(v === '' ? null : (v as PokeType))
      }}
      className={[
        'h-8 min-w-20 rounded px-2 text-sm font-medium border border-gray-300',
        value ? `${TYPE_BG_CLASS[value]} text-white` : 'bg-white text-gray-700',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
      ].join(' ')}
    >
      <option value="" className="bg-white text-gray-700">
        {placeholder}
      </option>
      {TYPES.map((t) => (
        <option key={t} value={t} className="bg-white text-gray-700">
          {TYPE_LABEL_JA[t]}
        </option>
      ))}
    </select>
  )
}
