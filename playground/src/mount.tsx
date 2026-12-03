import { Component, StrictMode, type ComponentType, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

/** Keeps one failing demo from taking the others down. */
class DemoBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return <p className="demo-wait">This demo stopped with an error. Reload the page to try again.</p>
    return this.props.children
  }
}

/** Replaces the slot's placeholder with the demo. */
export function mount(slot: HTMLElement, Demo: ComponentType) {
  slot.dataset.ready = ''
  createRoot(slot).render(
    <StrictMode>
      <DemoBoundary>
        <Demo />
      </DemoBoundary>
    </StrictMode>,
  )
}
