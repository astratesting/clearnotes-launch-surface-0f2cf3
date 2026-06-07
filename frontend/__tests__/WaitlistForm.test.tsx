import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import WaitlistForm from '@/components/WaitlistForm'

// Mock fetch
global.fetch = jest.fn()

describe('WaitlistForm Component', () => {
  beforeEach(() => {
    ;(fetch as jest.Mock).mockClear()
  })

  it('renders the form heading', () => {
    render(<WaitlistForm />)
    const heading = screen.getByText(/Be the first to experience/i)
    expect(heading).toBeInTheDocument()
  })

  it('renders email input', () => {
    render(<WaitlistForm />)
    const emailInput = screen.getByLabelText(/Work email/i)
    expect(emailInput).toBeInTheDocument()
  })

  it('renders name input', () => {
    render(<WaitlistForm />)
    const nameInput = screen.getByLabelText(/Full name/i)
    expect(nameInput).toBeInTheDocument()
  })

  it('shows validation error for invalid email', async () => {
    render(<WaitlistForm />)
    const emailInput = screen.getByLabelText(/Work email/i)
    const submitButton = screen.getByRole('button', { name: /Get early access/i })

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid email/i)).toBeInTheDocument()
    })
  })

  it('submits form with valid data', async () => {
    ;(fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    })

    render(<WaitlistForm />)

    const emailInput = screen.getByLabelText(/Work email/i)
    const nameInput = screen.getByLabelText(/Full name/i)
    const submitButton = screen.getByRole('button', { name: /Get early access/i })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/waitlist'),
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
      )
    })
  })
})
