interface Turnstile {
  render(container: HTMLElement, options: {
    sitekey: string;
    action: string;
    size: 'flexible';
    callback(token: string): void;
    'error-callback'(): void;
    'expired-callback'(): void;
  }): string;
  remove(id: string): void;
}

const sitekey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY;
const endpoint = 'https://api.whitepenstudios.com/';
let loading: Promise<Turnstile> | undefined;

function loadTurnstile() {
  return loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;

    function fail() {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('Turnstile is unavailable.'));
    }

    const timeout = window.setTimeout(fail, 15000);
    script.onerror = fail;
    script.onload = () => {
      const api = (window as Window & { turnstile?: Turnstile }).turnstile;
      if (!api) return fail();
      clearTimeout(timeout);
      resolve(api);
    };
    document.head.append(script);
  }).catch(error => {
    loading = undefined;
    throw error;
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-protected-form]')) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const container = form.querySelector<HTMLElement>('[data-verification]')!;
  const action = form.dataset.protectedForm!;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    if (!sitekey) {
      status.textContent = 'Online submissions are currently unavailable.';
      return;
    }

    const fields = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.textContent = 'Loading verification…';
    let widget: string | undefined;
    let api: Turnstile | undefined;

    try {
      api = await loadTurnstile();
      status.textContent = 'Complete the verification to submit.';
      const token = await new Promise<string>((resolve, reject) => {
        widget = api!.render(container, {
          sitekey,
          action,
          size: 'flexible',
          callback: resolve,
          'error-callback': () => reject(new Error('Verification failed. Please try again.')),
          'expired-callback': () => reject(new Error('Verification expired. Please try again.')),
        });
      });

      status.textContent = 'Submitting…';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...fields, 'cf-turnstile-response': token }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('The submission could not be accepted. Please try again.');

      form.reset();
      status.textContent = action === 'contact' ? 'Message sent.' : 'You’re subscribed.';
    } catch (error) {
      status.textContent = error instanceof Error && error.message.startsWith('Verification')
        ? error.message
        : 'Could not submit right now. Please try again.';
    } finally {
      if (widget !== undefined) api?.remove(widget);
      button.disabled = false;
    }
  });
}
