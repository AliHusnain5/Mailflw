import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import PasswordField from '../components/PasswordField';

describe('PasswordField', () => {
  it('masks the password by default', () => {
    render(<PasswordField id="pw" label="Password" value="secret" onChange={() => {}} />);
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('type', 'password');
  });

  it('reveals the password when the toggle is clicked', async () => {
    const user = userEvent.setup();
    render(<PasswordField id="pw" label="Password" value="secret" onChange={() => {}} />);

    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: /hide password/i }));
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('type', 'password');
  });
});