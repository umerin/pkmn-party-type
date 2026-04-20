import { TYPE_BG_CLASS, TYPE_LABEL_JA, type PokeType } from '../data/types'

export const TypeBadge = ({ type }: { type: PokeType }) => (
  <span
    className={`inline-block rounded px-2 py-0.5 text-xs font-medium text-white ${TYPE_BG_CLASS[type]}`}
  >
    {TYPE_LABEL_JA[type]}
  </span>
)
