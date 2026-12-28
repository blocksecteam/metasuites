import '@common/styles/inject.common'
import { store } from '@src/store'
import { isAllowed, getPageName } from '@common/utils'
import { ARKHAM_PAGES } from '@common/constants'

import { initAddressPageScript, initTxPageScript } from './page-scripts'

let cleanupAddressPage: (() => void) | undefined

const execute = async () => {
  const [supportWebList, options] = await Promise.all([
    store.get('supportWebList'),
    store.get('options')
  ])

  cleanupAddressPage?.()
  cleanupAddressPage = undefined

  const allowed = isAllowed(Object.values(supportWebList))

  if (!allowed) return

  const pageName = getPageName()

  switch (pageName) {
    case ARKHAM_PAGES.ADDRESS.name:
      if (options.enablePrivateLabels)
        cleanupAddressPage = initAddressPageScript()
      break
    case ARKHAM_PAGES.TX.name:
      initTxPageScript()
      break
  }
}

export default execute
