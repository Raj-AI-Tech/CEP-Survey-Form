export function AmbientBackdrop() {
  return (
    <>
      <div className="holographic-stage" aria-hidden="true">
        <div className="holo-wash holo-wash--peach" />
        <div className="holo-wash holo-wash--rose" />
        <div className="holo-wash holo-wash--lavender" />
        <div className="holo-wash holo-wash--cyan" />

        {/* Subtle flowing iridescent curves */}
        <svg
          className="holo-ribbon-svg holo-ribbon-svg--one"
          viewBox="0 0 1200 700"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="holoRibbonA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F1C1B2" stopOpacity="0.34" />
              <stop offset="42%" stopColor="#F4DDE1" stopOpacity="0.26" />
              <stop offset="76%" stopColor="#E7DFF0" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#DCEEF2" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M-80 460 C 200 290, 420 520, 720 320 C 940 175, 1080 260, 1280 120 L 1280 250 C 1080 390, 920 310, 700 450 C 420 630, 180 420, -80 580 Z"
            fill="url(#holoRibbonA)"
          />
        </svg>

        <svg
          className="holo-ribbon-svg holo-ribbon-svg--two"
          viewBox="0 0 1200 700"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="holoRibbonB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E7DFF0" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#F3E9DC" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#DE9185" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M-100 180 C 180 60, 480 250, 760 110 C 980 0, 1120 80, 1300 40 L 1300 140 C 1100 180, 960 110, 740 220 C 460 360, 180 170, -100 280 Z"
            fill="url(#holoRibbonB)"
          />
        </svg>
      </div>
      <div className="ambient-grain" aria-hidden="true" />
    </>
  );
}
