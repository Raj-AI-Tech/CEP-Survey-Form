import { ArrowRight, Clock, ListChecks, Lock } from 'lucide-react';
import liquidHeroRibbon from '../assets/liquid-hero-ribbon.jpg';

interface OverviewViewProps {
  onStartSurvey: () => void;
  answeredCount: number;
  totalQuestions: number;
}

export function OverviewView({
  onStartSurvey,
  answeredCount,
  totalQuestions,
}: OverviewViewProps) {
  const hasProgress = answeredCount > 0 && answeredCount < totalQuestions;

  return (
    <div className="landing-stage">
      <div className="hero-column">
        <div
          className="eyebrow-badge reveal-item"
          style={{ '--stagger': 1 } as React.CSSProperties}
        >
          <span className="eyebrow-pulse" aria-hidden="true" />
          <span>Community Engagement Project · Semester 4</span>
        </div>

        <h1
          className="hero-headline reveal-item"
          id="main-heading"
          tabIndex={-1}
          style={{ '--stagger': 2 } as React.CSSProperties}
        >
          <span className="hero-headline-line">Discover.</span>
          <span className="hero-headline-line">Support.</span>
          <span className="hero-headline-line hero-headline-accent">Grow.</span>
        </h1>

        <p
          className="hero-lead reveal-item"
          style={{ '--stagger': 3 } as React.CSSProperties}
        >
          Help us understand how people discover and interact with local small
          businesses in today&apos;s digital world.
        </p>

        {/* Signature Featured Survey Card */}
        <section
          className="featured-survey-wrap reveal-item"
          aria-labelledby="featured-survey-heading"
          style={{ '--stagger': 4 } as React.CSSProperties}
        >
          <div className="featured-ambient-glow" aria-hidden="true" />
          <div className="featured-survey-card">
            <img
              src={liquidHeroRibbon}
              alt=""
              className="featured-card-art"
              aria-hidden="true"
            />
            <div className="featured-card-iridescence" aria-hidden="true" />
            <div className="featured-card-scrim" aria-hidden="true" />

            <div className="featured-card-glass-body">
              <div className="featured-card-header">
                <div>
                  <p className="featured-kicker">Featured Public Survey</p>
                  <h2 className="featured-title" id="featured-survey-heading">
                    Your Opinion Matters
                  </h2>
                  <p className="featured-desc">
                    A short public survey exploring how websites and digital
                    presence can help local businesses connect with more
                    customers.
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-cta"
                  onClick={onStartSurvey}
                >
                  <span>{hasProgress ? 'Resume Survey' : 'Start Survey'}</span>
                  <ArrowRight
                    size={18}
                    className="btn-arrow"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                className="chips-row reveal-item"
                aria-label="Survey details"
                style={{ '--stagger': 5 } as React.CSSProperties}
              >
                <span className="info-chip">
                  <ListChecks
                    size={14}
                    className="info-chip-icon"
                    aria-hidden="true"
                  />
                  15 Questions
                </span>
                <span className="info-chip">
                  <Clock
                    size={14}
                    className="info-chip-icon"
                    aria-hidden="true"
                  />
                  2–3 Minutes
                </span>
                <span className="info-chip">
                  <Lock
                    size={14}
                    className="info-chip-icon"
                    aria-hidden="true"
                  />
                  Anonymous
                </span>
              </div>
            </div>
          </div>
        </section>

        <p
          className="landing-reassurance reveal-item"
          style={{ '--stagger': 6 } as React.CSSProperties}
        >
          Your responses are anonymous and used exclusively for academic
          research.
        </p>
      </div>
    </div>
  );
}
