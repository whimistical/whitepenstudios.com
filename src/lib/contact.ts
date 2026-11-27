/** Replace this adapter only after a server endpoint and privacy policy are ready. */
export function previewContact(form: HTMLFormElement): string {
  return form.checkValidity()
    ? 'Demo only — no message was sent. Your sample passed validation.'
    : 'Please review the highlighted fields.';
}
