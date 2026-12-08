import { Home } from 'lucide-react';
import { TOTAL_QUESTIONS } from '../data/surveyQuestions';

interface CompletionViewProps {
  onReturnHome: () => void;
}

export function CompletionView({ onReturnHome }: CompletionViewProps) {
  return (
    <div className="thankyou-stage">
      <div className="thankyou-glow" aria-hidden="true" />

      <section
        className="thankyou-card reveal-item"
        aria-labelledby="completion-heading"
        aria-live="polite"
      >
        <div className="thankyou-particles" aria-hidden="true">
          <span className="particle-dot particle-dot--1" />
          <span className="particle-dot particle-dot--2" />
          <span className="particle-dot particle-dot--3" />
          <span className="particle-dot particle-dot--4" />
          <span className="particle-dot particle-dot--5" />
          <span className="particle-dot particle-dot--6" />
        </div>

        <div className="thankyou-emblem" aria-hidden="true">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="thankyou-check-path"
              d="M9 18.5L15.2 24.5L27 12"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="eyebrow-badge">
          <span className="eyebrow-pulse" aria-hidden="true" />
          <span>LocalTech · Response Verified</span>
        </div>

        <h1 className="thankyou-heading" id="completion-heading" tabIndex={-1}>
          Thank You for Being Part of the{' '}
          <span className="hero-headline-accent">Change!</span>
        </h1>

        <p className="thankyou-lead">
          Your response has been successfully submitted.
        </p>

        <p className="thankyou-sub">
          Your perspective helps us understand how local businesses can connect
          better with their communities.
        </p>

        <div className="thankyou-meta-grid">
          <div className="thankyou-meta-tile">
            <strong>
              {TOTAL_QUESTIONS} / {TOTAL_QUESTIONS}
            </strong>
            <span>Questions Completed</span>
          </div>
          <div className="thankyou-meta-tile">
            <strong>Verified</strong>
            <span>Recorded in Google Forms</span>
          </div>
          <div className="thankyou-meta-tile">
            <strong>Anonymous</strong>
            <span>Academic Research</span>
          </div>
        </div>

        <div style={{ marginTop: '10px' }}>
          <button
            type="button"
            className="btn-cta"
            onClick={onReturnHome}
          >
            <Home size={17} aria-hidden="true" />
            <span>Return to Homepage</span>
          </button>
        </div>
      </section>
    </div>
  );
}
