import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Button from '../components/Button';

describe('Button', () => {
  it('renders children when not loading', () => {
    render(<Button>Sign In</Button>);
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeEnabled();
  });

  it('shows loading text and disables the button while loading', () => {
    render(
      <Button isLoading loadingText="Signing in…">
        Sign In
      </Button>
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('Signing in…');
  });

  it('shows default loadingText when none is provided', () => {
    render(<Button isLoading>Sign In</Button>);
    expect(screen.getByText('Please wait…')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is passed directly', () => {
    render(<Button disabled>Sign In</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('calls onClick when clicked and not loading/disabled', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={handleClick}>Sign In</Button>);

    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when isLoading is true', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button isLoading onClick={handleClick}>
        Sign In
      </Button>
    );

    await user.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('merges custom className with default classes', () => {
    render(<Button className="my-custom-class">Sign In</Button>);
    expect(screen.getByRole('button')).toHaveClass('my-custom-class');
  });

  it('passes through other native button props like type', () => {
    render(<Button type="submit">Sign In</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });
});