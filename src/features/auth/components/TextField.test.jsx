import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TextField from '../components/TextField';

describe('TextField', () => {
  it('renders the label and links it to the input', () => {
    render(<TextField id="email" label="Email" value="" onChange={() => {}} />);
    const input = screen.getByLabelText(/^Email/);
    expect(input).toBeInTheDocument();
  });

  it('shows a required marker when required', () => {
    render(<TextField id="email" label="Email" required value="" onChange={() => {}} />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('calls onChange as the user types', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    render(<TextField id="email" label="Email" value="" onChange={handleChange} />);

    await user.type(screen.getByLabelText(/^Email/), 'a');
    expect(handleChange).toHaveBeenCalled();
  });

  it('renders and associates an error message', () => {
    render(
      <TextField id="email" label="Email" value="" onChange={() => {}} error="Enter a valid email address." />
    );
    const input = screen.getByLabelText(/^Email/);
    const error = screen.getByText('Enter a valid email address.');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', error.id);
  });
});