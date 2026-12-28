import { afterEach, expect, test, vi } from 'vitest'

import { renderMainAddressLabel } from '@src/content/arkham/feat-scripts'
import initAddressPageScript from '@src/content/arkham/page-scripts/address'

vi.mock('@src/content/arkham/feat-scripts', () => ({
  renderMainAddressLabel: vi.fn(() => ({
    container: { isConnected: true },
    unmount: vi.fn()
  }))
}))

const address = '0x8A7c2F017d57AD5249AE9f37DFf49E65A2eadb80'
const other = '0x1111111111111111111111111111111111111111'
const render = vi.mocked(renderMainAddressLabel)

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

function setup() {
  const location = { pathname: `/explorer/address/${address}` }
  const disconnect = vi.fn()
  let changed!: () => void
  vi.stubGlobal('window', { location })
  vi.stubGlobal(
    'MutationObserver',
    class {
      constructor(callback: () => void) {
        changed = callback
      }
      observe = vi.fn()
      disconnect = disconnect
    }
  )

  const column = { querySelector: () => null }
  const heading = {
    textContent: address.toLowerCase(),
    closest: (selector: string) =>
      selector === 'main div.flex-col' ? column : null
  }
  const querySelector = vi.fn((selector: string) =>
    selector === 'main h1' ? heading : null
  )
  vi.stubGlobal('document', { querySelector })
  return {
    column,
    heading,
    location,
    querySelector,
    disconnect,
    update: () => changed()
  }
}

test('mounts outside the address heading without requiring any identity links', () => {
  const page = setup()
  const cleanup = initAddressPageScript()
  expect(render).toHaveBeenCalledWith(page.column, address)
  page.update()
  expect(render).toHaveBeenCalledTimes(1)

  const first = render.mock.results[0].value
  first.container.isConnected = false
  page.update()
  expect(first.unmount).toHaveBeenCalledOnce()
  expect(render).toHaveBeenCalledTimes(2)
  cleanup?.()
  expect(page.disconnect).toHaveBeenCalledOnce()
  expect(render.mock.results[1].value.unmount).toHaveBeenCalledOnce()
})

test('never uses transfer links while waiting for the address header', () => {
  const page = setup()
  page.querySelector.mockReturnValue(null)
  const cleanup = initAddressPageScript()
  expect(render).not.toHaveBeenCalled()
  for (const [selector] of page.querySelector.mock.calls) {
    expect(selector).not.toContain('data-identity-hover-key')
  }
  cleanup?.()
})

test('waits for the matching address and ignores updates after navigation', () => {
  const page = setup()
  page.heading.textContent = other
  const cleanup = initAddressPageScript()
  expect(render).not.toHaveBeenCalled()
  page.heading.textContent = address
  page.update()
  expect(render).toHaveBeenCalledWith(page.column, address)
  page.location.pathname = `/explorer/address/${other}`
  render.mock.results[0].value.container.isConnected = false
  page.update()
  expect(render).toHaveBeenCalledTimes(1)
  cleanup?.()
})
