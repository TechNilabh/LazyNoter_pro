import { apiFetch } from './apiConfig';

export async function submitOtp(email: string, code?: string): Promise<void> {
  const verifying = code !== undefined;
  const path = verifying ? '/api/v1/auth/verify-otp' : '/api/v1/auth/request-otp';
  let response: Response;
  try {
    response = await apiFetch(path, {
      method: 'POST',
      body: JSON.stringify({ email, code }),
    });
  } catch {
    throw new Error('Could not reach LazyNoter. Check your connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (typeof data?.error === 'string' && data.error.trim()) {
      throw new Error(data.error);
    }
    if (response.status === 429) {
      throw new Error('Too many requests. Wait a few minutes before trying again.');
    }
    throw new Error('Sign-in is temporarily unavailable. Please try again later.');
  }

  // An HTML hosting page can return 200 without sending or verifying a code.
  if (verifying ? !data?.user?.id : !data?.message) {
    throw new Error('LazyNoter could not confirm the request. Please try again.');
  }
}
