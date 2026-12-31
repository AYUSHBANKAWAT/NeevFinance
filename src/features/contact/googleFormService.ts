import { envConfig, type GoogleFormEnvConfig } from '../../shared/config/env';

export interface InquiryPayload {
  name: string;
  email: string;
  mobile: string;
  topic: string;
  message: string;
  honeypot?: string;
}

export type InquirySubmitResult =
  | { status: 'submitted' }
  | { status: 'unconfigured' }
  | { status: 'error'; error: string };

const SUBMIT_TIMEOUT_MS = 10_000;

export async function submitInquiryToGoogleForm(
  payload: InquiryPayload,
  config: GoogleFormEnvConfig | undefined = envConfig.googleForm
): Promise<InquirySubmitResult> {
  if (!config) {
    return { status: 'unconfigured' };
  }

  // Basic bot honeypot: pretend success without calling Google Forms
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { status: 'submitted' };
  }

  const body = new URLSearchParams({
    [config.entries.name]: payload.name.trim(),
    [config.entries.email]: payload.email.trim(),
    [config.entries.mobile]: payload.mobile.trim(),
    [config.entries.topic]: payload.topic.trim(),
    [config.entries.message]: payload.message.trim(),
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    // Google Forms does not send CORS headers, so use mode: 'no-cors' (opaque response).
    // Any network failure or timeout still rejects and surfaces an actionable error.
    await fetch(config.actionUrl, {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
      body: body.toString(),
      signal: controller.signal,
    });
    return { status: 'submitted' };
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return {
      status: 'error',
      error: isTimeout
        ? 'Request timed out. Please try again or email us directly.'
        : 'Could not reach Google Forms. Please check your connection and try again.',
    };
  } finally {
    clearTimeout(timeout);
  }
}
