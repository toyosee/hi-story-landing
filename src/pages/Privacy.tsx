import type { ReactNode } from 'react';
import { Page } from '../components/Shell';
import { CONTACT_EMAIL, OWNER } from '../content';

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Covers this website only. The app has its own, longer policy (hi-story, docs/LEGAL.md). */
export function Privacy() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <Page>
      <article className="wrap legal">
        <h1>Privacy notice</h1>
        <p className="fine">For this website. Last updated 1 January 2027.</p>
        <p>
          This site tells people about Hi-Story before it opens. You can read all of it without
          giving us anything. The app will have its own privacy policy.
        </p>
        <Part title="Who is responsible">
          <p>
            <a href={OWNER.url}>{OWNER.name}</a> (RC 9346924), Abuja, Nigeria. Write to {mail} about
            anything on this page.
          </p>
        </Part>
        <Part title="What we collect, and why">
          <p>
            If you join the launch list: your email address, your confirmation that you are 18 or
            older and agree to be emailed, and the time you joined. We use it only to tell you about
            Hi-Story opening. Our legal basis is your consent, and joining is your choice.
          </p>
          <p>
            Our hosting provider also records technical details such as IP address and browser type,
            to deliver the site, stop abuse and filter spam.
          </p>
        </Part>
        <Part title="What we do not do">
          <p>
            We set no cookies on this site and use no analytics or advertising trackers. We do not
            sell your details or share them for advertising.
          </p>
        </Part>
        <Part title="Who handles it">
          <p>
            <a href="https://www.netlify.com/privacy/" rel="noopener">
              Netlify
            </a>{' '}
            hosts this site and stores the launch list for us. A copy of each sign-up is sent to our
            team by email. These providers may store data outside Nigeria, including in the United
            States.
          </p>
        </Part>
        <Part title="How long we keep it">
          <p>
            Until we have written to you about the opening or you ask to leave, and never longer
            than 12 months.
          </p>
        </Part>
        <Part title="Your rights">
          <p>
            You can ask to see, correct or delete your details, or withdraw your consent, at any
            time. Write to {mail} from the address you signed up with. You can also complain to the{' '}
            <a href="https://ndpc.gov.ng/" rel="noopener">
              Nigeria Data Protection Commission
            </a>
            .
          </p>
        </Part>
        <Part title="Under 18">
          <p>
            The launch list is for adults. If a child has signed up, tell us and we will delete the
            entry.
          </p>
        </Part>
      </article>
    </Page>
  );
}
