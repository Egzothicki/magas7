"use client";

import { useEffect, useRef, useState } from "react";
import "./dreamscribe.css";

const MAIL = "mailto:hello@magas7.com?subject=Dreamscribe%20early%20access";

/* ---------- small helpers ---------- */

function useInView<T extends HTMLElement>(margin = "0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** A muted looping clip that only plays while it is on screen. */
function Clip({ src, poster, className, label }: { src: string; poster: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

/** Adds .in to [data-rv] elements as they scroll into view. */
function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("ds-rv");
    const els = document.querySelectorAll<HTMLElement>("[data-rv]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- brand mark ---------- */

function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="ds-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ef0d4" />
          <stop offset=".55" stopColor="#86b4ff" />
          <stop offset="1" stopColor="#c7abff" />
        </linearGradient>
      </defs>
      <path d="M20.5 3.5a12.5 12.5 0 1 0 8 21.7A10 10 0 0 1 20.5 3.5Z" fill="url(#ds-mark)" />
      <path d="M8 21.5c3-1.2 5.2-3.9 7.4-7.2 1.1-1.6 2.6-3.5 4.6-4.3" stroke="#081226" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="21" cy="9.6" r="1.6" fill="#081226" />
    </svg>
  );
}

/* ---------- hero: the call ---------- */

const PEOPLE = [
  { n: "Sam", clip: 1 },
  { n: "Priya", clip: 2 },
  { n: "Leo", clip: 3 },
  { n: "Maya", clip: 4 },
  null,
  { n: "Jon", clip: 5 },
  { n: "Ana", clip: 6 },
  { n: "Rui", clip: 7 },
  { n: "Kai", clip: 8 },
] as const;

const SCRIPT: { who: string; pre: string; task?: string; card?: string }[] = [
  { who: "Priya", pre: "The landing copy is nearly done, I just need the new photos." },
  { who: "Sam", pre: "", task: "Claude, ask Leo to send Priya the photos by Thursday.", card: "Leo · send Priya the photos · Thursday" },
  { who: "Leo", pre: "On it. Should the launch email go out Monday?" },
  { who: "Maya", pre: "", task: "Claude, remind me to book the Monday email send.", card: "Maya · book the Monday email send" },
  { who: "Kai", pre: "Then I'll update the pricing page after lunch." },
];

function Call() {
  const [i, setI] = useState(0);
  const [chars, setChars] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const line = SCRIPT[i];
  const text = line.task ?? line.pre;

  useEffect(() => {
    if (reduced) {
      setI(1);
      setChars(SCRIPT[1].task!.length);
      setToast(SCRIPT[1].card!);
      return;
    }
    if (!inView) return;
    if (chars < text.length) {
      const t = setTimeout(() => setChars((c) => Math.min(text.length, c + 2)), 38);
      return () => clearTimeout(t);
    }
    if (line.card) setToast(line.card);
    const t = setTimeout(() => {
      setChars(0);
      setI((x) => (x + 1) % SCRIPT.length);
    }, line.card ? 3200 : 1900);
    return () => clearTimeout(t);
  }, [chars, text, inView, reduced, line.card]);

  useEffect(() => {
    if (!toast || reduced) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast, reduced]);

  const shown = text.slice(0, chars);
  const capturedWord = line.task ? Math.min(chars, 7) : 0;

  return (
    <div className="ds-call" ref={ref}>
      <div className="ds-call-frame">
        <div className="ds-call-top">
          <span className="ds-rec" aria-hidden="true" />
          <span>Weekly launch sync</span>
          <span className="ds-call-time">00:23:41</span>
        </div>
        <div className="ds-grid">
          {PEOPLE.map((p, k) =>
            p ? (
              <div key={k} className={`ds-tile ${p.n === line.who ? "speaking" : ""}`}>
                <Clip src={`/ds/tile${p.clip}.mp4`} poster={`/ds/tile${p.clip}.jpg`} className="ds-tile-v" />
                <span className="ds-name">{p.n}</span>
              </div>
            ) : (
              <div key={k} className={`ds-tile ds-tile-bot ${line.task && chars > 0 ? "listening" : ""}`}>
                <div className="ds-orb" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="ds-name ds-name-bot">
                  <Mark size={14} /> <span className="ds-m7">Magas7 </span>Dreamscribe
                </span>
              </div>
            ),
          )}
        </div>
        <div className="ds-caption" aria-live="off">
          <b>{line.who}</b>
          <span>
            {line.task ? (
              <>
                <mark className={capturedWord >= 7 ? "on" : ""}>{shown.slice(0, 7)}</mark>
                {shown.slice(7)}
              </>
            ) : (
              shown
            )}
            <i className="ds-caret" aria-hidden="true" />
          </span>
        </div>
      </div>
      <div className={`ds-toast ${toast ? "show" : ""}`} role="status">
        <span className="ds-toast-ico" aria-hidden="true">✓</span>
        <span>
          <small>Sent to your WhatsApp</small>
          {toast ?? SCRIPT[1].card}
        </span>
      </div>
    </div>
  );
}

/* ---------- demo: one call, start to finish ---------- */

const DEMO: { t: string; who: string; say: string; task?: string }[] = [
  { t: "09:02", who: "Sam", say: "Morning. Quick one today, three things." },
  { t: "09:04", who: "Priya", say: "The partner deck is still missing last month's numbers." },
  { t: "09:04", who: "Sam", say: "Claude, ask Leo for last month's numbers for the deck.", task: "Ask Leo for last month's numbers for the partner deck" },
  { t: "09:07", who: "Leo", say: "Sure. Also the onboarding email has a broken link." },
  { t: "09:08", who: "Sam", say: "Claude, fix the onboarding email link, Leo checks it after.", task: "Fix the broken link in the onboarding email, then Leo checks it" },
  { t: "09:12", who: "Maya", say: "Can we move the review call to Friday?" },
  { t: "09:12", who: "Sam", say: "Claude, move the review call to Friday at three.", task: "Move the review call to Friday 15:00" },
];

function Demo() {
  const [ref, inView] = useInView<HTMLDivElement>("-20% 0px");
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const done = step > DEMO.length;

  useEffect(() => {
    if (reduced) {
      setStep(DEMO.length + 1);
      return;
    }
    if (!inView) return;
    const t = setTimeout(() => setStep((s) => (s > DEMO.length + 3 ? 0 : s + 1)), step === 0 ? 400 : done ? 2600 : 1500);
    return () => clearTimeout(t);
  }, [step, inView, reduced, done]);

  const lines = DEMO.slice(0, Math.min(step, DEMO.length));
  const tasks = lines.filter((l) => l.task);

  return (
    <div className="ds-demo" ref={ref}>
      <div className="ds-transcript">
        <div className="ds-panel-head">
          <span className="ds-rec" aria-hidden="true" /> Listening in Google Meet
          <span className="ds-faces" aria-hidden="true">
            {[1, 2, 3, 4].map((n, k) => (
              <img
                key={n}
                src={`/ds/tile${n}.jpg`}
                alt=""
                className={lines.length && lines[lines.length - 1].who === ["Sam", "Priya", "Leo", "Maya"][k] ? "on" : ""}
              />
            ))}
          </span>
        </div>
        <ol>
          {lines.map((l, k) => (
            <li key={k} className={l.task ? "is-task" : ""}>
              <time>{l.t}</time>
              <b>{l.who}</b>
              <p>{l.say}</p>
            </li>
          ))}
          {!done && step < DEMO.length && (
            <li className="ds-typing" aria-hidden="true">
              <span />
              <span />
              <span />
            </li>
          )}
          {done && <li className="ds-ended">Call ended at 09:15</li>}
        </ol>
      </div>

      <div className="ds-phone" aria-label="WhatsApp messages from Dreamscribe">
        <div className="ds-phone-head">
          <Mark size={30} />
          <div>
            <b>Magas7 Dreamscribe</b>
            <small>{done ? "online" : "in your call"}</small>
          </div>
        </div>
        <div className="ds-chat">
          {tasks.map((l, k) => (
            <div key={k} className="ds-bubble">
              <small>Task from Sam · {l.t}</small>
              {l.task}
            </div>
          ))}
          {done && (
            <div className="ds-bubble ds-notes">
              <small>Call notes · 13 min</small>
              <strong>Weekly sync</strong>
              <ul>
                <li>Partner deck waits on last month&apos;s numbers</li>
                <li>Onboarding email link is broken</li>
                <li>Review call moves to Friday</li>
              </ul>
              <span className="ds-count">3 tasks sent during the call</span>
            </div>
          )}
          {tasks.length === 0 && !done && <div className="ds-chat-empty">Tasks land here while you talk.</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------- bento mini views ---------- */

function MiniGroup() {
  return (
    <div className="mini mini-group" aria-hidden="true">
      <div className="mg-msg">
        <b>Priya</b>
        Starting now: meet.google.com/kfp-rwta-nzq
      </div>
      <div className="mg-join">
        <Mark size={16} /> Dreamscribe is joining
      </div>
    </div>
  );
}

function MiniSpeakers() {
  return (
    <div className="mini mini-speakers" aria-hidden="true">
      {[
        ["Sam", true],
        ["Maya", true],
        ["Guest", false],
        ["Leo", false],
      ].map(([n, ok]) => (
        <span key={n as string} className={ok ? "ok" : ""}>
          {n as string}
          <em>{ok ? "can give tasks" : "heard, no tasks"}</em>
        </span>
      ))}
    </div>
  );
}

function MiniOnce() {
  return (
    <div className="mini mini-once" aria-hidden="true">
      <span>link posted</span>
      <span>posted again</span>
      <span className="one">1 bot in the call</span>
    </div>
  );
}

function MiniForget() {
  return (
    <div className="mini mini-forget" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, k) => (
        <i key={k} style={{ ["--k" as string]: k }} />
      ))}
      <span>Transcript deleted on day 14</span>
    </div>
  );
}

function MiniNotes() {
  return (
    <div className="mini mini-notes" aria-hidden="true">
      <div className="mn-wave">
        {Array.from({ length: 22 }).map((_, k) => (
          <i key={k} style={{ ["--k" as string]: k }} />
        ))}
      </div>
      <div className="mn-card">
        <b>Call notes · 13 min</b>
        <span style={{ ["--k" as string]: 0 }} />
        <span style={{ ["--k" as string]: 1 }} />
        <span style={{ ["--k" as string]: 2 }} />
      </div>
    </div>
  );
}

/* ---------- page ---------- */

const STEPS = [
  { h: "Post the Meet link in your team's WhatsApp group", p: "The way you already share it. Dreamscribe sees the link and heads for the call." },
  { h: "Let it in", p: "It knocks like any guest, named Magas7 Dreamscribe. One click on Admit." },
  { h: "Say “Claude, …”", p: "Anything after it becomes a task. Everyone else keeps talking normally." },
  { h: "Read your WhatsApp", p: "Each task arrives as you say it. A short set of call notes follows when the call ends." },
];

const FAQ = [
  {
    q: "Which meeting apps does it work with?",
    a: "Google Meet today. It joins from a normal Meet link, so nobody needs to install anything.",
  },
  {
    q: "Does it hear everything that's said?",
    a: "It listens to the whole call so the notes make sense, but only the people you choose can hand it tasks. Everyone in the call can see it in the participant list, and nobody can be recorded without letting it in first.",
  },
  {
    q: "How long do you keep the transcript?",
    a: "Fourteen days, then it's deleted. The tasks and notes stay in your WhatsApp, where you control them.",
  },
  {
    q: "What if two people post the same link?",
    a: "It sends one Dreamscribe per call, however many times the link is shared.",
  },
  {
    q: "Can it do the task, not just write it down?",
    a: "That's the next step we're building: it will answer out loud and carry out simple tasks on the spot, after reading the task back and hearing your yes.",
  },
];

export function Dreamscribe() {
  useReveal();
  return (
    <div className="ds">
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,300..700,50..100&family=Figtree:wght@400;500;600;700&display=swap"
      />
      <div className="ds-sky" aria-hidden="true">
        <span className="ds-aurora a1" />
        <span className="ds-aurora a2" />
        <span className="ds-stars" />
      </div>

      <header className="ds-head">
        <a href="/dreamscribe" className="ds-brand" aria-label="Magas7 Dreamscribe">
          <Mark />
          <span>
            <small>Magas7</small> Dreamscribe
          </span>
        </a>
        <nav>
          <a href="#how">How it works</a>
          <a href="#faq">Questions</a>
          <a href={MAIL} className="ds-btn ds-btn-sm">
            Get early access
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="ds-hero">
          <div className="ds-hero-copy">
            <p className="ds-kicker" data-rv>
              A note-taker that joins your Google Meet calls
            </p>
            <h1 data-rv>
              Say it in the meeting. It&apos;s on your WhatsApp before the call&nbsp;ends.
            </h1>
            <p className="ds-lede" data-rv>
              Dreamscribe sits in your call, listens, and turns every “Claude, …” into a task in your WhatsApp,
              while you&apos;re still talking. Nobody has to take notes.
            </p>
            <div className="ds-ctas" data-rv>
              <a href={MAIL} className="ds-btn">
                Get early access
              </a>
              <a href="#demo" className="ds-btn ds-btn-ghost">
                Watch a call
              </a>
            </div>
          </div>
          <Call />
        </section>

        <section id="demo" className="ds-sec">
          <div className="ds-sec-head" data-rv>
            <h2>One call, from hello to follow-up.</h2>
            <p>Thirteen minutes, three tasks, no one typing. This is what your phone shows while the team talks.</p>
          </div>
          <div data-rv>
            <Demo />
          </div>
        </section>

        <section id="how" className="ds-sec">
          <div className="ds-sec-head" data-rv>
            <h2>Four steps, and you already do the first one.</h2>
          </div>
          <ol className="ds-steps">
            {STEPS.map((s, k) => (
              <li key={k} data-rv style={{ ["--d" as string]: k }}>
                <span className="ds-step-n">{k + 1}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ds-sec">
          <div className="ds-sec-head" data-rv>
            <h2>Made for the way your team already meets.</h2>
          </div>
          <div className="ds-bento">
            <article className="ds-card c-wide" data-rv>
              <MiniGroup />
              <h3>Joins on its own</h3>
              <p>Drop the Meet link in your WhatsApp group as usual. Dreamscribe picks it up and asks to join. No invites to forward.</p>
            </article>
            <article className="ds-card" data-rv>
              <MiniSpeakers />
              <h3>Takes orders from you, not the room</h3>
              <p>Choose who can hand out tasks. A guest saying “Claude” changes nothing.</p>
            </article>
            <article className="ds-card" data-rv>
              <MiniOnce />
              <h3>One bot per call</h3>
              <p>Link shared three times? Still one Dreamscribe in the room.</p>
            </article>
            <article className="ds-card" data-rv>
              <MiniForget />
              <h3>Forgets on purpose</h3>
              <p>Transcripts are deleted after 14 days. Your tasks and notes stay in your chat.</p>
            </article>
            <article className="ds-card" data-rv>
              <MiniNotes />
              <h3>Notes when you hang up</h3>
              <p>A short summary of what was decided and what&apos;s open, in the same chat as your tasks, right after the call.</p>
            </article>
          </div>
        </section>

        <section className="ds-band" aria-label="A team talking together">
          <Clip src="/ds/band.mp4" poster="/ds/band.jpg" className="ds-band-v" label="Colleagues laughing in a meeting" />
          <div className="ds-band-shade" />
          <p data-rv>Everyone stays in the conversation. Nobody is stuck being the note-taker.</p>
        </section>

        <section className="ds-sec">
          <div className="ds-next">
            <div data-rv>
              <h2>Next, it talks back.</h2>
              <p>
                We&apos;re teaching Dreamscribe to answer in the call and get simple things done before the meeting ends. It will
                always read the task back and wait for your yes before it acts.
              </p>
            </div>
            <div className="ds-next-chat" data-rv aria-hidden="true">
              <div className="nc you">Claude, how many sign-ups did we get this week?</div>
              <div className="nc bot">
                <Mark size={16} /> 214 so far, up from 180 last week.
              </div>
              <div className="nc you">Claude, send that to the team chat.</div>
              <div className="nc bot">
                <Mark size={16} /> Posting “214 sign-ups this week” to the team chat. Go ahead?
              </div>
              <div className="nc you">Yes.</div>
              <span className="nc-tag">Coming next · example conversation</span>
            </div>
          </div>
        </section>

        <section id="faq" className="ds-sec ds-faq">
          <div className="ds-sec-head" data-rv>
            <h2>Questions people ask first.</h2>
          </div>
          <div className="ds-faq-list">
            {FAQ.map((f) => (
              <details key={f.q} data-rv>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ds-final">
          <div data-rv>
            <Mark size={48} />
            <h2>Bring Dreamscribe to your next call.</h2>
            <p>Early access is open for small teams on Google Meet and WhatsApp.</p>
            <a href={MAIL} className="ds-btn">
              Get early access
            </a>
          </div>
        </section>
      </main>

      <footer className="ds-foot">
        <a href="/">Part of Magas7</a>
        <a href="mailto:hello@magas7.com">hello@magas7.com</a>
        <span>Video: Pexels</span>
      </footer>
    </div>
  );
}
