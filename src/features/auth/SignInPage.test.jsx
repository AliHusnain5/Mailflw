import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SignInPage from './SignInPage';
import { useAuth } from '../../context/AuthContext';

vi.mock('../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

const mockedNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedNavigate,
  };
});

function renderSignIn() {
  return render(
    <MemoryRouter>
      <SignInPage />
    </MemoryRouter>
  );
}

describe('SignInPage', () => {
  let signIn;

  beforeEach(() => {
    signIn = vi.fn();
    useAuth.mockReturnValue({ signIn });
    mockedNavigate.mockClear();
  });

  it('shows validation errors and never calls the API for an empty form', async () => {
    const user = userEvent.setup();
    renderSignIn();

    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText('Email is required.')).toBeInTheDocument();
    expect(screen.getByText('Password is required.')).toBeInTheDocument();
    expect(signIn).not.toHaveBeenCalled();
  });

  it('rejects an obviously invalid email without hitting the API', async () => {
    const user = userEvent.setup();
    renderSignIn();

    await user.type(screen.getByLabelText(/^Email/), 'not-an-email');
    await user.type(screen.getByLabelText(/^Password/), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument();
    expect(signIn).not.toHaveBeenCalled();
  });

  it('submits valid credentials and redirects to the dashboard on success', async () => {
    signIn.mockResolvedValueOnce({ id: '1', email: 'jordan@example.com' });
    const user = userEvent.setup();
    renderSignIn();

    await user.type(screen.getByLabelText(/^Email/), 'jordan@example.com');
    await user.type(screen.getByLabelText(/^Password/), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(signIn).toHaveBeenCalledWith({ email: 'jordan@example.com', password: 'password123' });
      expect(mockedNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
    });
  });

  it('surfaces a backend error message without redirecting', async () => {
    signIn.mockRejectedValueOnce(new Error('Invalid email or password.'));
    const user = userEvent.setup();
    renderSignIn();

    await user.type(screen.getByLabelText(/^Email/), 'jordan@example.com');
    await user.type(screen.getByLabelText(/^Password/), 'wrongpass');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText('Invalid email or password.')).toBeInTheDocument();
    expect(mockedNavigate).not.toHaveBeenCalled();
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    renderSignIn();

    const passwordInput = screen.getByLabelText(/^Password/);
    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');
  });
});