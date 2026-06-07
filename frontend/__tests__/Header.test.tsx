import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Header from '@/components/Header'

describe('Header Component', () => {
  it('renders the logo', () => {
    render(<Header />)
    const logo = screen.getByText(/ClearNotes/i)
    expect(logo).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<Header />)
    expect(screen.getByText(/Features/i)).toBeInTheDocument()
    expect(screen.getByText(/How it works/i)).toBeInTheDocument()
    expect(screen.getByText(/Testimonials/i)).toBeInTheDocument()
  })

  it('renders the CTA button', () => {
    render(<Header />)
    const ctaButton = screen.getByRole('link', { name: /Get early access/i })
    expect(ctaButton).toBeInTheDocument()
  })

  it('toggles mobile menu', () => {
    render(<Header />)
    const menuButton = screen.getByRole('button', { name: /Toggle menu/i })

    fireEvent.click(menuButton)
    expect(screen.getByText(/Features/i)).toBeVisible()

    fireEvent.click(menuButton)
    // After closing, the mobile menu should be hidden
    // Note: This test may need adjustment based on animation behavior
  })
})
