import { ARKHAM_PAGES } from '@common/constants'

import { renderMainAddressLabel } from '../feat-scripts'
import { findAddressLabelTarget } from '../helper'

const initAddressPageScript = () => {
  const pathname = window.location.pathname
  const address = pathname.match(ARKHAM_PAGES.ADDRESS.pattern)?.[1]
  if (!address) return

  let label: ReturnType<typeof renderMainAddressLabel> | undefined
  const mount = () => {
    if (window.location.pathname !== pathname || label?.container.isConnected)
      return

    label?.unmount()
    const target = findAddressLabelTarget(address)
    label = target ? renderMainAddressLabel(target, address) : undefined
  }

  // Arkham can replace the entire header after hydration or sign-in.
  const observer = new MutationObserver(mount)
  observer.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true
  })
  mount()

  return () => {
    observer.disconnect()
    label?.unmount()
  }
}

export default initAddressPageScript
