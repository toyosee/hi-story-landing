import {
  ArrowDown,
  Banknote,
  BookMarked,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Store,
} from 'lucide-react';
import { Fragment, useEffect, useState, type ReactNode } from 'react';
import cover from '../assets/meet-hi-story.webp';
import toyse from '../assets/toyse.webp';
import { Motif } from '../components/brand';
import { JoinButton, Page } from '../components/Shell';
import {
  EARN_STEPS,
  FAQS,
  GREETINGS,
  GUIDE_PDF,
  LAUNCH,
  LEVELS,
  MAIN_FEATURES,
  MORE_FEATURES,
  NUMBERS,
  RECORD,
  ROLES,
  SCREENS,
  TRUST,
} from '../content';

function Greeting() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2600);
    return () => clearInterval(id);
  }, []);
  const g = GREETINGS[i] ?? GREETINGS[0];
  return (
    <p className="greet" aria-hidden="true">
      <span key={g.lang}>
        <b lang={g.code}>{g.word}!</b> {g.lang}
      </span>
    </p>
  );
}

/** Stops the name breaking across two lines at its hyphen. */
function keepName(text: string): ReactNode {
  return text.split('Hi-Story').map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <span className="nb">Hi-Story</span>}
      {part}
    </Fragment>
  ));
}

/** A still picture of a chat. The quotation is from Johnson (1921), p. 3, checked against the scan. */
function ChatPreview() {
  return (
    <div
      className="phone"
      role="img"
      aria-label="Example: Toyse answers a question about Yoruba origins and shows the book and page it used"
    >
      <div className="phone-head">
        <img src={toyse} alt="" width={40} height={40} />
        <span>
          <strong>Toyse</strong>
          <small>Answers only from reviewed sources</small>
        </span>
      </div>
      <div className="phone-body" aria-hidden="true">
        <p className="bub me d1">Where did the Yoruba come from?</p>
        <div className="bub d2">
          Samuel Johnson opens his history by admitting that “the origin of the Yoruba nation is
          involved in obscurity.” <i className="cite">1</i> In the tradition he records, Oduduwa
          settled at Ile Ife. <i className="cite">1</i>
          <span className="tag tag-gold">Tradition, not proven</span>
          <span className="src">
            <b>1</b> Johnson, <em>The History of the Yorubas</em> (1921), pp. 3–4
          </span>
        </div>
        <p className="bub me d3">Wetin happen next?</p>
        <p className="bub d4">Good question. Shall we play the Oyo quest and find out?</p>
      </div>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = '',
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`sec ${tone}`} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-h`}>{title}</h2>
          {lead && <p className="lead">{keepName(lead)}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Try it: the same tap-a-number citation the app uses. */
function CitationDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo">
      <p className="demo-label">Try it: tap the number</p>
      <p className="demo-text">
        Oranyan followed a boa to the foot of a hill called Ajaka, and built Oyo there.{' '}
        <button
          type="button"
          className="cite cite-btn"
          aria-expanded={open}
          aria-controls="demo-src"
          aria-label="Source 1"
          onClick={() => setOpen((v) => !v)}
        >
          1
        </button>
      </p>
      <div id="demo-src" className="demo-src" hidden={!open}>
        <BookMarked size={20} aria-hidden="true" />
        <div>
          <strong>Samuel Johnson, The History of the Yorubas (1921), p. 11</strong>
          <p>A tradition passed on by word of mouth and written down by a Yoruba historian.</p>
          <span className="tag tag-gold">Tradition, not proven</span>
        </div>
      </div>
    </div>
  );
}

export function Landing() {
  return (
    <Page>
      <section className="hero" aria-labelledby="title">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <Greeting />
            <h1 id="title">Say hi to the people who made Nigeria.</h1>
            <p className="lead">
              Hi-Story brings our history, people and culture to your phone: short stories, quests,
              quizzes, and Toyse, an AI guide who shows a source for every answer.
            </p>
            <div className="row">
              <JoinButton />
              <a href="#features" className="btn btn-line">
                See what is inside
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-note">Opening {LAUNCH}.</p>
          </div>
          <ChatPreview />
        </div>
      </section>

      <Section
        id="why"
        eyebrow="Why Hi-Story"
        title="Our stories deserve to be remembered"
        lead="Much of Nigeria’s past sits in old books, archives, museum stores and the memories of elders, while a lot of what circulates online has no source at all. Hi-Story gathers the record, has qualified people check it, and turns it into something worth opening every day."
      >
        <ul className="numbers">
          {NUMBERS.map((x) => (
            <li key={x.label}>
              <strong>{x.n}</strong>
              <b>{x.label}</b>
              <span>{x.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="features"
        tone="sand"
        eyebrow="What is inside"
        title="Read it, ask it, play it, visit it"
      >
        <div className="bento">
          {MAIN_FEATURES.map(({ icon: Icon, ...f }) => (
            <article key={f.title} className={`tile ${f.tone}`}>
              <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
        <h3 className="sub">And everything around it</h3>
        <ul className="more">
          {MORE_FEATURES.map(({ icon: Icon, ...f }) => (
            <li key={f.title}>
              <Icon size={22} aria-hidden="true" />
              <div>
                <strong>{f.title}</strong>
                <p>{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="tour"
        eyebrow="A first look"
        title="Screens from the app"
        lead="Taken from the version we are building. Some of the content shown is sample material still waiting for review."
      >
        <ul className="screens" tabIndex={0} aria-label="App screens">
          {SCREENS.map((s) => (
            <li key={s.title}>
              <figure>
                <img
                  src={s.src}
                  alt={s.alt}
                  width={420}
                  height={552}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{s.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="record"
        tone="night"
        eyebrow="From the record"
        title="Five moments, in the words of the books"
        lead="Lines from the public-domain books Hi-Story starts from. Open any of them and read the page yourself."
      >
        <ul className="record" tabIndex={0} aria-label="Moments from the record">
          {RECORD.map((r) => (
            <li key={r.place}>
              <Motif name={r.motif} className="record-motif" />
              <p className="record-when">
                <b>{r.place}</b> {r.when}
              </p>
              <blockquote cite={r.url}>“{r.quote}”</blockquote>
              <p>{r.text}</p>
              <span className={r.basis === 'Written record' ? 'tag' : 'tag tag-gold'}>
                {r.basis}
              </span>
              <a href={r.url} target="_blank" rel="noopener">
                {r.source}
                <ExternalLink size={14} aria-hidden="true" />
                <span className="sr"> (opens the book in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="fine">
          Most of these early books were written by outsiders. Reviewers add context and modern
          Nigerian scholarship before any story is published.
        </p>
      </Section>

      <Section
        id="sources"
        eyebrow="Trusted sources"
        title="If we cannot cite it, we do not say it"
      >
        <div className="trust">
          <ul className="ticks">
            {TRUST.map((t) => (
              <li key={t.title}>
                <Check size={18} strokeWidth={3} aria-hidden="true" />
                <div>
                  <strong>{t.title}</strong>
                  <p>{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <CitationDemo />
        </div>
      </Section>

      <Section
        id="earn"
        tone="gold"
        eyebrow="Earn with Hi-Story"
        title={'Knowledge is\u00a0work. It should pay.'}
        lead="Hi-Story is planned as a small economy around Nigerian history. The people who know it best are paid to add it and check it, and the businesses that keep culture alive can reach the people looking for them."
      >
        <div className="earn">
          <article className="card">
            <p className="card-tag">
              <Banknote size={20} aria-hidden="true" />
              For scholars, teachers and editors
            </p>
            <h3>Get paid to teach Toyse</h3>
            <p>
              Toyse learns only from what people like you add and check. Your verified qualification
              sets what you can approve.
            </p>
            <ol className="ladder">
              {LEVELS.map((l) => (
                <li key={l.level}>
                  <span className="lvl">Level {l.level}</span>
                  <div>
                    <strong>{l.who}</strong>
                    <p>{l.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
          <div className="earn-side">
            <article className="card">
              <h3>How payment works</h3>
              <ol className="steps">
                {EARN_STEPS.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </article>
            <article className="card">
              <p className="card-tag">
                <Store size={20} aria-hidden="true" />
                For festivals, resorts and artisans
              </p>
              <h3>Be found by people planning a visit</h3>
              <p>
                Pay by the week to appear beside Nigeria’s heritage places. Staff check every
                listing, it is always marked Sponsored, and it is kept apart from what Toyse
                teaches.
              </p>
            </article>
          </div>
        </div>
        <p className="fine">
          Payouts and listings open after launch, in stages. Rates are still being set.
        </p>
      </Section>

      <Section id="roles" eyebrow="Find your place" title="There is a role here for you">
        <ul className="roles">
          {ROLES.map(({ icon: Icon, ...r }) => (
            <li key={r.role}>
              <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
              <h3>{r.role}</h3>
              <strong>{r.title}</strong>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section id="guide" className="sec sand" aria-labelledby="guide-h">
        <div className="wrap guide">
          <img
            src={cover}
            alt="Cover of the Meet Hi-Story booklet"
            width={513}
            height={725}
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="eyebrow">The full picture</p>
            <h2 id="guide-h">Download Meet Hi-Story</h2>
            <p className="lead">
              Our illustrated introduction: why Hi-Story exists, every feature, how sources are
              checked, and how to earn or help. Good for sharing with a school, a colleague or a
              partner.
            </p>
            <a href={GUIDE_PDF} className="btn btn-forest" download>
              <Download size={18} aria-hidden="true" />
              Download the guide
            </a>
            <p className="fine">PDF, 10 pages, 2 MB</p>
          </div>
        </div>
      </section>

      <Section id="faq" eyebrow="Questions" title="Frequently asked questions">
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q} name="faq">
              <summary>
                {f.q}
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{keepName(f.a)}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="final" aria-labelledby="final-h">
        <div className="wrap">
          <img src={toyse} alt="" width={96} height={96} loading="lazy" />
          <h2 id="final-h">Toyse is waiting to say hi.</h2>
          <JoinButton />
        </div>
      </section>
    </Page>
  );
}
