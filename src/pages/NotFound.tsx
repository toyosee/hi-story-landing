import { Motif } from '../components/brand';
import { JOIN_URL } from '../content';

export function NotFound() {
  return (
    <main className="lost">
      <Motif name="uli" />
      <h1>This page is not in the record.</h1>
      <p>The address may be wrong, or the page has moved.</p>
      <p className="row">
        <a className="btn btn-gold" href="/">
          Go to the home page
        </a>
        <a className="btn btn-line" href={JOIN_URL}>
          Join Hi-Story
        </a>
      </p>
    </main>
  );
}
