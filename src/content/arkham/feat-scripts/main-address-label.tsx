import { createRoot } from 'react-dom/client'

import { ChainType } from '@common/constants'

import { MainPrivateLabel } from '../components'

const renderMainAddressLabel = (target: Element, address: string) => {
  const container = document.createElement('div')
  container.id = '__metadock-main-address-label__'
  target.append(container)

  const root = createRoot(container)
  root.render(<MainPrivateLabel chainType={ChainType.EVM} address={address} />)

  return {
    container,
    unmount() {
      root.unmount()
      container.remove()
    }
  }
}

export default renderMainAddressLabel
