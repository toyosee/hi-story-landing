import { ArrowLeft, Check, Download, Share2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import toyse from '../assets/toyse-stage.webp';
import { DrumShape, Logo, Motif, Wordmark } from '../components/brand';
import { JoinForm } from '../components/JoinForm';
import { Copyright } from '../components/Shell';
import { GREETINGS, GUIDE_PDF, LAUNCH, PRIVACY_URL } from '../content';
import { playDrum } from '../drum';

/** Scripted lines, not live AI. The page says so, because Toyse's promise is honesty. */
const OPENING = [
  'You found me! I am Toyse, your guide to Nigerian history, people and culture.',
  'The stage is not ready yet. I am still arranging kingdoms, dusting old books and tuning this drum.',
  `Hi-Story opens ${LAUNCH}. Ask me something while you wait?`,
];

const TOPICS = [
  {
    q: 'What can I do there?',
    a: 'Play story quests, take daily quizzes, chat with legends like Queen Amina, and find heritage places on a map. And ask me things, of course. I show my sources.',
  },
  {
    q: 'Tell me a story',
    a: 'Tradition says Prince Oranyan followed a boa to find his city. Where it stayed seven days and disappeared, he was to build. That city was Oyo. Samuel Johnson wrote it down: The History of the Yorubas, 1921, page 11.',
  },
  {
    q: 'When exactly?',
    a: 'Later in 2027. I could make up a date, but I do not say things I cannot back up.',
  },
  {
    q: 'Can I get paid?',
    a: 'If you are a professor, doctor, lecturer, history teacher or a careful editor, that is the plan. Add or check what I learn, and approved work gets paid. The details are in the guide below.',
  },
];

interface Message {
  me: boolean;
  text: string;
}

function ShareButton() {
  const [done, setDone] = useState(false);
  const share = async () => {
    const data = {
      title: 'Hi-Story',
      text: 'Say hi to the people who made Nigeria. Hi-Story is coming soon.',
      url: location.origin,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(data.url);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    } catch {
      // The person closed the share sheet, or the browser refused. Nothing to do.
    }
  };
  return (
    <button type="button" className="btn btn-gold" onClick={share}>
      {done ? <Check size={18} aria-hidden="true" /> : <Share2 size={18} aria-hidden="true" />}
      <span aria-live="polite">{done ? 'Link copied' : 'Tell a friend'}</span>
    </button>
  );
}

export function ComingSoon() {
  const [hello, setHello] = useState(0);
  const [beat, setBeat] = useState(0);
  const [log, setLog] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const feed = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (log.length) feed.current?.scrollTo({ top: feed.current.scrollHeight, behavior: 'smooth' });
  }, [log, typing]);

  const drum = () => {
    setBeat((n) => n + 1);
    setHello((n) => (n + 1) % GREETINGS.length);
    playDrum();
  };

  const ask = (t: (typeof TOPICS)[number]) => {
    setAsked((x) => [...x, t.q]);
    setLog((l) => [...l, { me: true, text: t.q }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setLog((l) => [...l, { me: false, text: t.a }]);
    }, 1100);
  };

  const joined = () =>
    setLog((l) => [...l, { me: false, text: 'You are on the list! I will keep a seat for you.' }]);

  const left = TOPICS.filter((t) => !asked.includes(t.q));
  const g = GREETINGS[hello] ?? GREETINGS[0];

  return (
    <div className="soon">
      <div className="soon-sky" aria-hidden="true" />
      <header className="wrap soon-top">
        <a href="/" className="brand" aria-label="Hi-Story home">
          <Logo />
          <Wordmark />
        </a>
        <a href="/" className="back">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to the site
        </a>
      </header>

      <main className="wrap soon-grid">
        <div className="stage">
          <div className="floaters" aria-hidden="true">
            <Motif name="arewa" />
            <Motif name="uli" />
            <Motif name="benin" />
            <Motif name="weave" />
            <Motif name="zanko" />
          </div>
          <div className="toyse">
            <div className="rays" aria-hidden="true" />
            <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="95" />
              <circle cx="100" cy="100" r="95" />
              <circle cx="100" cy="100" r="95" />
            </svg>
            <div className="figure" key={`f${beat}`}>
              <img
                src={toyse}
                alt="Toyse, the Hi-Story guide, in a grey hoodie, one hand out in welcome and a Hi-Story book in the other"
                width={840}
                height={804}
                fetchPriority="high"
              />
            </div>
            <div className="floor" aria-hidden="true" />
            <p className="hello" key={`h${hello}`}>
              <b lang={g.code}>{g.word}!</b> <span>{g.lang}</span>
            </p>
            <button
              type="button"
              className="drum"
              onClick={drum}
              aria-label="Play the talking drum"
            >
              <svg
                viewBox="8 4 48 56"
                key={beat}
                className={beat ? 'hit' : undefined}
                aria-hidden="true"
              >
                <DrumShape />
                <path className="wave" d="M42 25a9 9 0 0 1 0 14" />
                <path className="wave" d="M47 20a16 16 0 0 1 0 24" />
              </svg>
              <span>Tap the drum</span>
            </button>
          </div>
        </div>

        <h1>Coming soon. Toyse is setting the stage.</h1>

        <JoinForm onJoined={joined} />

        <div className="soon-side">
          <section className="chat" aria-label="Chat with Toyse">
            <div className="feed" ref={feed} tabIndex={0} role="log" aria-label="Messages">
              {OPENING.map((t) => (
                <div key={t} className="say">
                  <span className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <p className="bub">{t}</p>
                </div>
              ))}
              {log.map((m, i) => (
                <p key={i} className={m.me ? 'bub me pop' : 'bub pop'}>
                  {m.text}
                </p>
              ))}
              {typing && (
                <span className="dots on" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>
            <div className="asks">
              {left.map((t) => (
                <button key={t.q} type="button" disabled={typing} onClick={() => ask(t)}>
                  {t.q}
                </button>
              ))}
              {!left.length && !typing && <p>That is all I can say for now. See you {LAUNCH}.</p>}
            </div>
          </section>
          <p className="fine">
            These replies are written by our team. The real Toyse arrives with the app.
          </p>
          <div className="row">
            <ShareButton />
            <a href={GUIDE_PDF} className="btn btn-line" download>
              <Download size={18} aria-hidden="true" />
              Meet Hi-Story (PDF)
            </a>
          </div>
        </div>
      </main>
      <footer>
        <div className="aso" aria-hidden="true" />
        <p className="wrap soon-foot">
          <Copyright />
          <a href={PRIVACY_URL}>Privacy</a>
        </p>
      </footer>
    </div>
  );
}
