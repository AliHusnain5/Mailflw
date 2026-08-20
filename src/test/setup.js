import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Har test ke baad DOM ko clean kar deta hai, taake tests ek dusre ko affect na karein
afterEach(() => {
  cleanup()
})

// jsdom mein matchMedia by default nahi hota — agar koi component
// (dark mode, responsive hook, etc.) use karta hai to mock zaroori hai
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// jsdom mein scrollTo bhi implement nahi hota, kai components isse call karte hain
window.scrollTo = vi.fn()