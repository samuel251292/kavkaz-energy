export type SubmitResult = 'success' | 'not-configured' | 'error';

/**
 * Sends form data as JSON to VITE_FORM_ENDPOINT.
 * Without a configured endpoint nothing is sent and the UI says so honestly.
 */
export async function submitForm(form: string, data: Record<string, unknown>): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (!endpoint) return 'not-configured';
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form, ...data, submittedAt: new Date().toISOString() }),
    });
    return res.ok ? 'success' : 'error';
  } catch {
    return 'error';
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
