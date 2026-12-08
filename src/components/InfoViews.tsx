import { ArrowRight, GraduationCap, ShieldCheck, Store } from 'lucide-react';
import { ContextPanel } from './ContextPanel';

interface InfoViewProps {
  onStartSurvey: () => void;
}

export function AboutProjectView({ onStartSurvey }: InfoViewProps) {
  return (
    <div className="editorial-grid">
      <div className="hero-column">
        <div className="eyebrow-badge">
          <span className="eyebrow-pulse" aria-hidden="true" />
          <span>Semester 4 · Community Engagement Project</span>
        </div>

        <h1 className="hero-headline" id="main-heading" tabIndex={-1}>
          About This{' '}
          <span className="hero-headline-accent">Project.</span>
        </h1>

        <p className="hero-lead">
          Public Awareness &amp; Usage of Websites for Local Small Businesses
        </p>

        <div className="editorial-page-stack">
          <article className="editorial-detail-card">
            <h2>
              <Store size={18} style={{ color: 'var(--coral-deep)' }} aria-hidden="true" />
              Why Local Digital Presence Matters
            </h2>
            <p>
              Many neighborhood shops, family-run stores, and independent service
              providers rely solely on foot traffic or word of mouth. This
              project studies how everyday customers search for local shops and
              what website features help small businesses earn trust and grow.
            </p>
          </article>

          <article className="editorial-detail-card">
            <h2>
              <GraduationCap size={18} style={{ color: 'var(--coral-deep)' }} aria-hidden="true" />
              Key Research Objectives
            </h2>
            <ul>
              <li>Understand how people discover local small businesses today.</li>
              <li>
                Examine online searching and pre-visit product checking habits.
              </li>
              <li>
                Evaluate whether people feel local businesses need dedicated
                websites.
              </li>
              <li>
                Identify practical features—such as price lists, catalogues,
                WhatsApp contact, and Google Maps—that customers value most.
              </li>
              <li>
                Assess the potential impact of websites on small business
                growth.
              </li>
            </ul>
          </article>

          <article className="editorial-detail-card">
            <h2>Who Can Participate?</h2>
            <p>
              Students, working professionals, business owners, homemakers, and
              everyday shoppers are invited to share their perspective in 2–3
              minutes.
            </p>
            <div style={{ marginTop: '16px' }}>
              <button
                type="button"
                className="btn-cta"
                onClick={onStartSurvey}
              >
                <span>Take the 15-Question Survey</span>
                <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>

      <ContextPanel />
    </div>
  );
}

export function PrivacyPurposeView({ onStartSurvey }: InfoViewProps) {
  return (
    <div className="editorial-grid">
      <div className="hero-column">
        <div className="eyebrow-badge">
          <span className="eyebrow-pulse" aria-hidden="true" />
          <span>Transparency &amp; Academic Ethics</span>
        </div>

        <h1 className="hero-headline" id="main-heading" tabIndex={-1}>
          Privacy &amp;{' '}
          <span className="hero-headline-accent">Purpose.</span>
        </h1>

        <p className="hero-lead">
          How your anonymous responses are collected, verified, and used
          exclusively for academic study.
        </p>

        <div className="editorial-page-stack">
          <article className="editorial-detail-card">
            <h2>
              <ShieldCheck size={18} style={{ color: 'var(--coral-deep)' }} aria-hidden="true" />
              Anonymous Participation
            </h2>
            <p>
              This survey does not ask for your name, email address, phone
              number, or Google account login. Your answers are analyzed in
              aggregate to understand community trends.
            </p>
          </article>

          <article className="editorial-detail-card">
            <h2>Academic-Only Usage</h2>
            <p>
              All responses are recorded securely for our Semester 4 Community
              Engagement Project (CEP) research report. Findings will never be
              sold, shared with advertisers, or used for commercial marketing.
            </p>
          </article>

          <article className="editorial-detail-card">
            <h2>Verified Recording</h2>
            <p>
              When you submit at Question 15, our verification endpoint confirms
              that your response has been accepted by Google Forms before
              displaying the completion confirmation screen.
            </p>
            <div style={{ marginTop: '16px' }}>
              <button
                type="button"
                className="btn-cta"
                onClick={onStartSurvey}
              >
                <span>Start Anonymous Survey</span>
                <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>

      <ContextPanel />
    </div>
  );
}
