import { Clock, ListChecks, Lock } from 'lucide-react';
import { BrandMark } from './BrandMark';

export function ContextPanel() {
  return (
    <aside
      className="quick-guide-panel reveal-item"
      aria-label="Quick guide before you begin"
      style={{ '--stagger': 4 } as React.CSSProperties}
    >
      <div className="guide-hero-band">
        <div className="guide-dot-halo" aria-hidden="true" />
        <BrandMark size="lg" />
        <h2 className="guide-heading">Quick Guide Before You Begin</h2>
        <p className="guide-subtext">
          Your perspective helps local shops build clearer, more helpful digital
          storefronts.
        </p>
      </div>

      <div className="guide-rows">
        <div className="guide-row-item">
          <span className="guide-peach-medallion" aria-hidden="true">
            <ListChecks size={17} />
          </span>
          <div>
            <span className="guide-row-label">Survey Length</span>
            <span className="guide-row-value">15 Short Questions</span>
          </div>
        </div>

        <div className="guide-row-item">
          <span className="guide-peach-medallion" aria-hidden="true">
            <Clock size={17} />
          </span>
          <div>
            <span className="guide-row-label">Estimated Time</span>
            <span className="guide-row-value">2–3 Minutes</span>
          </div>
        </div>

        <div className="guide-row-item">
          <span className="guide-peach-medallion" aria-hidden="true">
            <Lock size={17} />
          </span>
          <div>
            <span className="guide-row-label">Participation</span>
            <span className="guide-row-value">100% Anonymous</span>
          </div>
        </div>
      </div>

      <div className="guide-instructions-card">
        <h3 className="guide-instructions-title">Survey Instructions</h3>
        <ul className="guide-instructions-list">
          <li>One question appears at a time for focused reading.</li>
          <li>Questions 8 and 12 allow selecting multiple options.</li>
          <li>Use Previous anytime to review or revise your answers.</li>
          <li>No Google account or personal contact details required.</li>
        </ul>
      </div>
    </aside>
  );
}
