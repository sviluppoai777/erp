import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Input } from '@components/ui/Input'

describe('Input Component', () => {
  it('renders input with label', () => {
    render(<Input label="Test Label" />)
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument()
  })

  it('renders input without label', () => {
    render(<Input placeholder="Test placeholder" />)
    expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument()
  })

  it('shows error message', () => {
    render(<Input error="This is an error" />)
    expect(screen.getByText('This is an error')).toBeInTheDocument()
  })

  it('shows helper text', () => {
    render(<Input helperText="This is helper text" />)
    expect(screen.getByText('This is helper text')).toBeInTheDocument()
  })

  it('applies error styles when error is present', () => {
    render(<Input error="Error message" />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('border-red-300', 'focus:ring-red-500')
  })

  it('does not show helper text when error is present', () => {
    render(<Input error="Error message" helperText="Helper text" />)
    expect(screen.queryByText('Helper text')).not.toBeInTheDocument()
    expect(screen.getByText('Error message')).toBeInTheDocument()
  })

  it('renders with left icon', () => {
    render(<Input leftIcon={<span data-testid="left-icon">@</span>} />)
    expect(screen.getByTestId('left-icon')).toBeInTheDocument()
  })

  it('renders with right icon', () => {
    render(<Input rightIcon={<span data-testid="right-icon">$</span>} />)
    expect(screen.getByTestId('right-icon')).toBeInTheDocument()
  })
})
