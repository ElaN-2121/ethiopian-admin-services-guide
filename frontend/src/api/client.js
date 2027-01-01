const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function apiRequest(endpoint, options = {}) {
  const headers = {
    ...(options.body && !(options.body instanceof FormData)
      ? { 'Content-Type': 'application/json' }
      : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const error = payload?.error || {
      code: 'REQUEST_FAILED',
      message: 'Request failed. Please try again.',
    };
    const err = new Error(error.message);
    err.code = error.code;
    err.status = response.status;
    throw err;
  }

  return payload?.data ?? payload;
}
