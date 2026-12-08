import { BrandMark } from './BrandMark';

export type AppView = 'overview' | 'survey' | 'complete';

interface SidebarNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export function SidebarNav({ activeView, onNavigate }: SidebarNavProps) {
  return (
    <header
      className="lp-header reveal-item"
      style={{ '--stagger': 0 } as React.CSSProperties}
    >
      <button
        type="button"
        className="lp-brand-btn"
        onClick={() => onNavigate('overview')}
        aria-label="LocalTech Home"
      >
        <BrandMark size="md" />
        <span className="lp-brand-text">
          <span className="lp-brand-name">LocalTech</span>
          <span className="lp-brand-sub">CEP • SEM 4</span>
        </span>
      </button>

      {activeView !== 'overview' && (
        <button
          type="button"
          className="lp-nav-pill lp-nav-pill--active"
          onClick={() => onNavigate('overview')}
        >
          Back to Home
        </button>
      )}
    </header>
  );
}
