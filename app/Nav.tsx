'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { Download } from 'lucide-react';
import s from './about.module.css';

// A bar that drops in once the opening card has scrolled away, so every section and the download stay one tap away.
const links = [
  ['what', 'What it does'],
  ['demo', 'Demo'],
  ['how', 'How to use'],
  ['ring', 'Alerts'],
  ['questions', 'Questions'],
];

export default function Nav({ apk, mark }: { apk: string; mark: ReactNode }) {
  const [shown, setShown] = useState(false);
  const [here, setHere] = useState('');
  useEffect(() => {
    const onScroll = () => setShown(scrollY > innerHeight * 0.6);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    // The section crossing the upper part of the window is the one marked in the bar.
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setHere(e.target.id);
      },
      { rootMargin: '-30% 0px -69% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((el) => watch.observe(el));
    return () => {
      removeEventListener('scroll', onScroll);
      watch.disconnect();
    };
  }, []);
  return (
    <nav className={s.nav + (shown ? ' ' + s.navOn : '')} aria-label="Sections" inert={!shown}>
      <a className={s.navBrand} href="#top" aria-label="kalNahi AI, top of page">
        {mark}
        <span>kalNahi</span>
      </a>
      <div className={s.navLinks}>
        {links.map(([id, label]) => (
          <a key={id} href={'#' + id} aria-current={here === id ? 'true' : undefined}>
            {label}
          </a>
        ))}
      </div>
      <a className={s.navGet} href={apk} download>
        <Download size={16} aria-hidden="true" />
        Download
      </a>
    </nav>
  );
}
