import { Motif } from '../components/brand';

/** Only seen when the form is sent without JavaScript. */
export function ThankYou() {
  return (
    <main className="lost">
      <Motif name="arewa" />
      <h1>You are on the list.</h1>
      <p>We will email you when Hi-Story opens.</p>
      <a className="btn btn-gold" href="/">
        Back to the site
      </a>
    </main>
  );
}
