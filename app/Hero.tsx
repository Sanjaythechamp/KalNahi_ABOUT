'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Download, Mic } from 'lucide-react';
import s from './about.module.css';
import { APP, BASE } from './site';

// The opening card: the name split around a phone, and a mic button that plays a short scripted demo on that phone.
// The demo records nothing. It shows the three moments of one task: you say it, you check the plan, kalNahi rings.
const SAY = 'Remind me to call the plumber at 6 PM';
const shots = [
  ['home', 'The kalNahi home screen with today’s tasks and a microphone button'],
  ['review', 'The Review your plan screen with one task ready to create'],
  ['call', 'kalNahi ringing like a phone call, with Decline, Snooze and Answer buttons'],
];
// 0 waiting, 1 listening, 2 the plan to check, 3 the call.
const screen = [0, 0, 1, 2];

export default function Hero({ apk, brand, facts }: { apk: string; brand: ReactNode; facts: string }) {
  const [stage, setStage] = useState(0);
  const [typed, setTyped] = useState(0);
  const timers = useRef<number[]>([]);
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const play = () => {
    stop();
    setTyped(0);
    setStage(1);
    const later = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
    for (let n = 1; n <= SAY.length; n++) later(250 + n * 52, () => setTyped(n));
    later(3000, () => setStage(2));
    later(6000, () => setStage(3));
    later(11500, () => setStage(0));
  };
  useEffect(() => {
    // Plays once by itself after the page has opened, so the mic is seen doing something. Not for people who ask for less motion.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return stop;
    const wait = document.documentElement.classList.contains('seen') ? 2200 : 4300;
    timers.current.push(window.setTimeout(play, wait));
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const says = [
    'Try it',
    SAY.slice(0, typed),
    'Plan ready. You check it before it is saved.',
    'It is 6 PM. kalNahi is calling you.',
  ][stage];
  return (
    <section className={s.hero}>
      <div className={s.card}>
        <div className={s.cardBg} aria-hidden="true">
          <i />
          <i />
        </div>
        <div className={s.cardTop}>
          {brand}
          <a className={s.pill} href="#get">
            Get the app
          </a>
        </div>
        {/* The name is printed one letter at a time. Read aloud it is still two words. */}
        <h1 className={s.title} aria-label="Kal nahi">
          {['Kal', 'nahi'].map((word, w) => (
            <span key={word} className={s.line} aria-hidden="true">
              {[...word].map((letter, n) => (
                <span key={n} style={{ ['--n' as string]: w * 4 + n }}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className={s.heroPhone + (stage === 3 ? ' ' + s.ringing : '')}>
          <div className={s.rings} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className={s.phone}>
            {shots.map(([name, alt], n) => (
              <img
                key={name}
                src={BASE + '/guide/' + name + '.webp'}
                alt={n === screen[stage] ? alt : ''}
                width={390}
                height={844}
                className={n === screen[stage] ? s.on : undefined}
              />
            ))}
          </div>
        </div>
        <div className={s.pitch}>
          <p>The assistant that rings your phone when it is time.</p>
          <a className={s.pill} href={apk} download>
            <Download size={18} aria-hidden="true" />
            Download for Android
          </a>
        </div>
        <p className={s.gloss}>
          <span lang="hi">कल नहीं। आज।</span>
          Not tomorrow. Today.
        </p>
        <button
          type="button"
          className={s.mic + (stage ? ' ' + s.live : '') + (stage === 1 ? ' ' + s.hearing : '')}
          onClick={() => (stage ? (stop(), setStage(0)) : play())}
          aria-pressed={stage > 0}
          aria-label={stage ? 'Stop the demo' : 'Play a short demo: add a task by voice'}
        >
          <span className={s.knob}>
            <Mic size={30} aria-hidden="true" />
          </span>
          <span className={s.micText} aria-live="polite">
            {says}
          </span>
        </button>
      </div>
      <p className={s.facts}>
        {facts}. On iPhone or a computer, <a href={APP}>use kalNahi in your browser</a>.
      </p>
    </section>
  );
}
