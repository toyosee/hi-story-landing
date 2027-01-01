import { Check, LoaderCircle, Lock, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PRIVACY_URL } from '../content';

/**
 * Netlify Forms receives this (coming-soon.html holds the copy Netlify scans at deploy time,
 * with the same field names). Without JavaScript it still works as an ordinary form and
 * lands on /thank-you. `website` is a trap: people never see it, and Netlify drops any
 * entry that fills it in.
 */
export const FORM_NAME = 'launch-list';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = 'idle' | 'sending' | 'done' | 'failed';
type Problem = { field: 'email' | 'consent'; text: string };

export function JoinForm({ onJoined }: { onJoined: () => void }) {
  const [status, setStatus] = useState<Status>('idle');
  const [problem, setProblem] = useState<Problem | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    const fail = (p: Problem) => {
      setProblem(p);
      setStatus('idle');
      form.querySelector<HTMLInputElement>(`[name="${p.field}"]`)?.focus();
    };
    if (email.length > 254 || !EMAIL.test(email))
      return fail({ field: 'email', text: 'Enter an email address, like ada@example.com.' });
    if (!data.get('consent'))
      return fail({ field: 'consent', text: 'Tick the box so we are allowed to email you.' });
    setProblem(null);
    setStatus('sending');

    const body = new URLSearchParams();
    for (const [key, value] of data) body.set(key, String(value));
    body.set('email', email);
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        credentials: 'omit',
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
      onJoined();
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'done') {
    return (
      <div className="join join-done" role="status">
        <Check size={26} strokeWidth={3} aria-hidden="true" />
        <div>
          <h2>You are on the list</h2>
          <p>We will email you when Hi-Story opens.</p>
        </div>
      </div>
    );
  }

  const invalid = (field: Problem['field']) =>
    problem?.field === field
      ? ({ 'aria-invalid': true, 'aria-describedby': 'join-problem' } as const)
      : {};

  return (
    <form
      className="join"
      name={FORM_NAME}
      method="post"
      action="/thank-you"
      onSubmit={submit}
      noValidate
    >
      <h2>Be first through the door</h2>
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label htmlFor="join-email">Email address</label>

      <input
        id="join-email"
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        maxLength={254}
        required
        {...invalid('email')}
      />
      <label className="tick">
        <input type="checkbox" name="consent" value="yes" required {...invalid('consent')} />
        <span>I am 18 or older, and Hi-Story may email me about its opening.</span>
      </label>

      <button type="submit" className="btn btn-forest" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <LoaderCircle className="spin" size={18} aria-hidden="true" />
        ) : (
          <Send size={18} aria-hidden="true" />
        )}
        {status === 'sending' ? 'Sending' : 'Tell me first'}
      </button>
      <p id="join-problem" className="join-problem" role="alert">
        {problem?.text}
        {status === 'failed' &&
          'That did not go through. Check your connection and try again in a moment.'}
      </p>
      <p className="join-note">
        <Lock size={15} aria-hidden="true" />
        <span>
          Used only for that, never sold or shared for advertising. Leave any time. Read the{' '}
          <a href={PRIVACY_URL}>privacy notice</a>.
        </span>
      </p>
    </form>
  );
}
