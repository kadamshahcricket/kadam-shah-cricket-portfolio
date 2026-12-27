import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Navbar from '../components/Navbar.jsx'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.setAttribute('data-theme', 'dark')
})

afterEach(() => {
  vi.restoreAllMocks()
  document.documentElement.removeAttribute('data-theme')
})

describe('Navbar theme switcher', () => {
  it('shows the Sun icon and light-theme action in dark mode', () => {
    render(<Navbar />)

    const button = screen.getByRole('button', { name: 'Switch to light theme' })
    expect(button.querySelector('svg').getAttribute('aria-hidden')).toBe('true')
    expect(button.querySelector('circle')).not.toBeNull()
  })

  it('shows the Moon icon and dark-theme action in light mode', () => {
    document.documentElement.setAttribute('data-theme', 'light')
    render(<Navbar />)

    const button = screen.getByRole('button', { name: 'Switch to dark theme' })
    expect(button.querySelector('svg').getAttribute('aria-hidden')).toBe('true')
    expect(button.querySelector('circle')).toBeNull()
    expect(button.querySelector('path')).not.toBeNull()
  })

  it('switches from dark to light when the Sun control is clicked', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeTruthy()
  })

  it('switches from light to dark when the Moon control is clicked', async () => {
    const user = userEvent.setup()
    document.documentElement.setAttribute('data-theme', 'light')
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeTruthy()
  })

  it('persists both selected theme values under the theme key', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(window.localStorage.getItem('theme')).toBe('light')

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(window.localStorage.getItem('theme')).toBe('dark')
  })

  it('continues switching during the session if storage writes fail', async () => {
    const user = userEvent.setup()
    vi.spyOn(window.Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('localStorage unavailable')
    })
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeTruthy()
  })
})

describe('Navbar navigation regression', () => {
  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const openButton = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(openButton.getAttribute('aria-expanded')).toBe('false')

    await user.click(openButton)
    const closeButton = screen.getByRole('button', { name: 'Close navigation menu' })
    expect(closeButton.getAttribute('aria-expanded')).toBe('true')

    await user.click(closeButton)
    expect(screen.getByRole('button', { name: 'Open navigation menu' }).getAttribute('aria-expanded')).toBe('false')
  })

  it('closes the mobile menu when a navigation link is selected', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('link', { name: 'About' }))

    expect(screen.getByRole('button', { name: 'Open navigation menu' }).getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByRole('link', { name: 'About' }).getAttribute('href')).toBe('#about')
  })

  it('keeps the theme switcher accessible while the mobile menu is collapsed', () => {
    render(<Navbar />)

    const themeButton = screen.getByRole('button', { name: 'Switch to light theme' })
    const navigation = document.getElementById('primary-navigation')

    expect(themeButton).toBeTruthy()
    expect(navigation.classList.contains('active')).toBe(false)
    expect(navigation.contains(themeButton)).toBe(false)
  })
})
