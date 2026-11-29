import { useState, useEffect, useRef } from 'react';
import CountUp from './CountUp';
import './Hero.css';

const stats = [
  { end: 50,  suffix: '+',  label: 'Clients Served' },
  { end: 12,  suffix: '+',  label: 'Industries' },
  { end: 340, suffix: '%',  label: 'Avg. ROI' },
  { end: 24,  suffix: '/7', label: 'Support' },
];

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}

export default function Hero() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.1 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero">
      {/* The headline is part of the artwork, so the H1 repeats it as text for
          search engines and screen readers. fetchPriority high because the
          banner is the LCP element; the dimensions reserve its box. */}
      <h1 className="sr-only">Built on Leading AI Technologies. We Automate Your Business.</h1>
      <picture className="hero-banner">
        <source media="(max-width: 640px)" srcSet="/banners/hero/hero-ai-mobile.webp" width="722" height="650" />
        <img
          src="/banners/hero/hero-ai-desktop.webp"
          width="1671"
          height="941"
          alt="An AI globe surrounded by technology brands including OpenAI, Anthropic, Google, Microsoft, AWS, Meta and NVIDIA"
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      <div className="hero-intro">
        <div className="hero-copy">
          <p className="hero-sub">
            From AI infrastructure to paid acquisition — one team owns
            the full journey. No handoffs, no gaps, no excuses.
          </p>

          <div className="hero-ctas">
            <button type="button" className="btn-primary" onClick={() => scrollToSection('contact')}>
              Start a Project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button type="button" className="btn-ghost" onClick={() => scrollToSection('services')}>
              See What We Do
            </button>
          </div>
        </div>

        <dl className="hero-stats" ref={statsRef}>
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-num">
                <CountUp end={s.end} suffix={s.suffix} active={statsVisible} />
              </dd>
            </div>
          ))}
        </dl>

        <p className="hero-trademarks">
          Product names and logos belong to their owners and do not imply partnership or endorsement.
        </p>
      </div>
    </section>
  );
}
