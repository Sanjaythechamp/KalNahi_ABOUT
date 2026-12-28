'use client';
import { useEffect, useRef, useState } from 'react';
import s from './about.module.css';
import { BASE } from './site';

// Four steps beside one phone. On a wide screen the phone stays in place and its screen changes to the step
// being read; on a narrow screen each step carries its own picture instead.
const steps = [
  {
    shot: 'home',
    title: 'Say or type what you need',
    text: 'Tap the microphone and speak, or type in the box. Use your own words, for example “Remind me to call the plumber at 6 PM.”',
    alt: 'The kalNahi home screen with today’s tasks, a microphone button and a box to type in',
  },
  {
    shot: 'review',
    title: 'Check the plan',
    text: 'kalNahi shows what it understood: each task, email or calendar block, with its time. Tap one to change it. Nothing is saved until you press Create task.',
    alt: 'The Review your plan screen with one task and a Create task button',
  },
  {
    shot: 'call',
    title: 'Pick up when it rings',
    text: 'At the time you chose, kalNahi rings like a phone call. Answer and talk: say “I have done it” to finish, or “remind me in one hour” to move it. Snooze or decline if you are busy.',
    alt: 'An incoming kalNahi call about the plumber, with Decline, Snooze and Answer buttons',
  },
  {
    shot: 'done',
    title: 'Mark it complete',
    text: 'When the work is finished the reminder stops. The Tasks tab keeps everything: what is pending, what needs you and what is done.',
    alt: 'The Tasks screen with the plumber task marked Completed',
  },
];

export default function Story() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    // The step crossing the middle of the window is the one the phone shows.
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.n));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const el of items.current) if (el) watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <div className={s.story}>
      <div className={s.stage} aria-hidden="true">
        <div className={s.phone}>
          {steps.map((step, n) => (
            <img
              key={step.shot}
              src={BASE + '/guide/' + step.shot + '.webp'}
              alt=""
              width={390}
              height={844}
              className={n === active ? s.on : undefined}
              loading="lazy"
            />
          ))}
        </div>
      </div>
      <ol className={s.steps}>
        {steps.map((step, n) => (
          <li
            key={step.shot}
            data-n={n}
            ref={(el) => {
              items.current[n] = el;
            }}
            className={n === active ? s.on : undefined}
          >
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <div className={s.phone + ' ' + s.inline}>
              <img
                src={BASE + '/guide/' + step.shot + '.webp'}
                alt={step.alt}
                width={390}
                height={844}
                loading="lazy"
                className={s.on}
              />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
