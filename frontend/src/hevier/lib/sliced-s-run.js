// A component's S that is drawn again only when a field it reads changes (the eighth audit, 2026-11-22).
import { useShallow } from 'zustand/react/shallow'
import { useStore } from '../../store/useStore.js'

/** S, drawn again only when one of the fields `keys` (a constant list) changes, not on every store
 *  write. The helpers still get the whole S: one reads further than a page can list. */
export function useSlicedS(keys) {
  useStore(useShallow(s => keys.map(k => s.S[k])))
  return useStore.getState().S
}
