import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SignUpPage from './SignUpPage';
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

function renderSignUp() {
  return render(
    <MemoryRouter>
      <SignUpPage />
    </MemoryRouter>
  );
}

const STRONG_PASSWORD = 'Xk9#mQ2vLpRz!';

async function fillRequiredFields(user, { skipTerms = false } = {}) {
  await user.type(screen.getByLabelText(/^Your name/), 'Jordan Smith');
  await user.type(screen.getByLabelText(/^Company name/), 'Acme Corp');
  await user.type(screen.getByLabelText(/^Work email/), 'jordan@acme.com');
  await user.type(screen.getByLabelText(/^Password/, { exact: false }), STRONG_PASSWORD);
  await user.type(screen.getByLabelText(/^Confirm password/), STRONG_PASSWORD);
  if (!skipTerms) {
    await user.click(screen.getByRole('checkbox', { name: /agree to the/i }));
  }
}

describe('SignUpPage (simplified registration)', () => {
  let signUp;

  beforeEach(() => {
    signUp = vi.fn();
    useAuth.mockReturnValue({ signUp });
    mockedNavigate.mockClear();
  });

  it('only asks for name, company name, email, and password', () => {
    renderSignUp();

    expect(screen.getByLabelText(/^Your name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Company name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Work email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password/, { exact: false })).toBeInTheDocument();
    expect(screen.getByLabelText(/^Confirm password/)).toBeInTheDocument();

    // Fields deferred to onboarding must NOT be on this form.
    expect(screen.queryByLabelText(/address/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/website/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/contact person/i)).not.toBeInTheDocument();
  });

  it('requires name, company name, and email', async () => {
    const user = userEvent.setup();
    renderSignUp();

    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(await screen.findByText('Your name is required.')).toBeInTheDocument();
    expect(screen.getByText('Company name is required.')).toBeInTheDocument();
    expect(screen.getByText('Work email is required.')).toBeInTheDocument();
    expect(signUp).not.toHaveBeenCalled();
  });

  it('requires the terms checkbox', async () => {
    const user = userEvent.setup();
    renderSignUp();

    await fillRequiredFields(user, { skipTerms: true });
    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(await screen.findByText(/agree to the terms/i)).toBeInTheDocument();
    expect(signUp).not.toHaveBeenCalled();
  });

  it('shows a live password match indicator', async () => {
    const user = userEvent.setup();
    renderSignUp();

    await user.type(screen.getByLabelText(/^Password/, { exact: false }), STRONG_PASSWORD);
    await user.type(screen.getByLabelText(/^Confirm password/), 'Different1!Xx');
    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/^Confirm password/));
    await user.type(screen.getByLabelText(/^Confirm password/), STRONG_PASSWORD);
    expect(await screen.findByText('Passwords match')).toBeInTheDocument();
  });

  it('rejects a weak/common password', async () => {
    const user = userEvent.setup();
    renderSignUp();

    await user.type(screen.getByLabelText(/^Your name/), 'Jordan Smith');
    await user.type(screen.getByLabelText(/^Company name/), 'Acme Corp');
    await user.type(screen.getByLabelText(/^Work email/), 'jordan@acme.com');
    await user.type(screen.getByLabelText(/^Password/, { exact: false }), 'password123');
    await user.type(screen.getByLabelText(/^Confirm password/), 'password123');
    await user.click(screen.getByRole('checkbox', { name: /agree to the/i }));
    await user.click(screen.getByRole('button', { name: /create account/i }));

    const matches = await screen.findAllByText(/too common/i);
    expect(matches.length).toBeGreaterThan(0);
    expect(signUp).not.toHaveBeenCalled();
  });

  it('submits with exactly the simplified payload', async () => {
    signUp.mockResolvedValueOnce({ id: '1', name: 'Jordan Smith' });
    const user = userEvent.setup();
    renderSignUp();

    await fillRequiredFields(user);
    await user.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(signUp).toHaveBeenCalledWith({
        name: 'Jordan Smith',
        companyName: 'Acme Corp',
        email: 'jordan@acme.com',
        password: STRONG_PASSWORD,
        termsAccepted: true,
      });
      expect(mockedNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
    });
  });

  it('redirects to the verification notice when email verification is required', async () => {
    signUp.mockResolvedValueOnce({ requiresEmailVerification: true });
    const user = userEvent.setup();
    renderSignUp();

    await fillRequiredFields(user);
    await user.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(mockedNavigate).toHaveBeenCalledWith(
        '/verify-email',
        expect.objectContaining({ state: { email: 'jordan@acme.com' } })
      );
    });
  });
});