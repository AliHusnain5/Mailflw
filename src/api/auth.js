import client, { setAccessToken } from './client';

function extractMessage(error, fallback) {
  return error?.response?.data?.message || fallback;
}

export async function login({ email, password }) {
  try {
    const { data } = await client.post('/auth/login', { email, password });
    setAccessToken(data.accessToken);
    return data.user;
  } catch (error) {
    throw new Error(extractMessage(error, 'Unable to sign in. Please try again.'));
  }
}

export async function signup(details) {
  try {
    const { data } = await client.post('/auth/signup', details);
    if (data.requiresEmailVerification) {
      return { requiresEmailVerification: true };
    }
    setAccessToken(data.accessToken);
    return data.user;
  } catch (error) {
    throw new Error(extractMessage(error, 'Unable to create your account. Please try again.'));
  }
}

export async function logout() {
  try {
    await client.post('/auth/logout');
  } finally {
    setAccessToken(null);
  }
}

export async function fetchCurrentUser() {
  const { data } = await client.get('/auth/me');
  return data.user;
}

export async function refreshSession() {
  const { data } = await client.post('/auth/refresh');
  setAccessToken(data.accessToken);
  return data.user;
}

export async function forgotPassword(email) {
  try {
    const { data } = await client.post('/auth/forgot-password', { email });
    return data.message;
  } catch (error) {
    throw new Error(extractMessage(error, 'Unable to send the reset link right now.'));
  }
}

export async function resetPassword(token, password) {
  try {
    const { data } = await client.patch(`/auth/reset-password/${token}`, { password });
    setAccessToken(data.accessToken);
    return data.user;
  } catch (error) {
    throw new Error(extractMessage(error, 'Unable to reset your password. The link may have expired.'));
  }
}

export async function verifyEmail(token) {
  try {
    const { data } = await client.get(`/auth/verify-email/${token}`);
    return data.message;
  } catch (error) {
    throw new Error(extractMessage(error, 'This verification link is invalid or has expired.'));
  }
}

export async function resendVerification(email) {
  try {
    const { data } = await client.post('/auth/resend-verification', { email });
    return data.message;
  } catch (error) {
    throw new Error(extractMessage(error, 'Unable to resend the verification email right now.'));
  }
}