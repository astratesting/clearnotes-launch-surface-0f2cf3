import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Hero from '@/components/Hero'

describe('Hero Component', () => {
  it('renders the main headline', () => {
    render(<Hero />)
    const headline = screen.getByText(/Your meetings, cleared/i)
    expect(headline).toBeInTheDocument()
  })

  it('renders the subheadline', () => {
    render(<Hero />)
    const subheadline = screen.getByText(/AI-powered meeting notes/i)
    expect(subheadline).toBeInTheDocument()
  })

  it('renders the CTA button', () => {
    render(<Hero />)
    const ctaButton = screen.getByRole('link', { name: /Get early access/i })
    expect(ctaButton).toBeInTheDocument()
  })

  it('renders the secondary CTA', () => {
    render(<Hero />)
    const secondaryCta = screen.getByRole('link', { name: /See how it works/i })
    expect(secondaryCta).toBeInTheDocument()
  })

  it('has the correct link for waitlist', () => {
    render(<Hero />)
    const waitlistLink = screen.getByRole('link', { name: /Get early access/i })
    expect(waitlistLink).toHaveAttribute('href', '#waitlist')
  })
})
