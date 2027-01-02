import { useId } from 'react';
import './brand.css';

/** Exact Ethiopia outline path reused from design/WayPoint_ET_full_site_mockup.html */
const ETHIOPIA_PATH =
  'M313.8 20.0 L349.9 47.2 L384.7 33.1 L399.0 45.7 L439.7 46.4 L491.3 70.4 L506.7 91.2 L533.0 110.4 L557.4 145.6 L577.6 165.0 L556.8 191.6 L536.7 219.7 L541.3 236.3 L542.3 254.5 L575.4 255.5 L589.7 251.3 L602.9 262.0 L589.9 283.2 L611.9 316.2 L633.8 345.1 L656.4 366.6 L850.4 437.8 L900.3 437.4 L732.7 617.5 L655.3 620.1 L602.5 662.4 L564.4 663.5 L548.2 682.4 L507.6 682.4 L483.7 662.1 L429.5 687.2 L412.0 712.2 L372.4 707.5 L359.2 700.6 L345.4 702.3 L326.6 701.6 L251.5 650.7 L210.2 650.7 L189.9 630.9 L189.9 597.3 L159.1 587.2 L124.0 521.9 L96.9 508.0 L86.5 484.0 L56.4 454.8 L20.0 450.5 L40.2 416.3 L71.7 414.8 L80.6 396.5 L79.8 342.6 L97.3 279.8 L125.4 263.0 L131.4 238.4 L156.9 192.6 L192.6 162.9 L216.8 103.8 L226.2 52.2 L295.3 64.8 L313.8 20.0Z';

const ROUTE_PATH = 'M406.7 107.6 C416.7 197.6, 459.1 262.2, 549.1 342.2 S453.9 305.8, 363.9 375.8';

/**
 * Glowing Ethiopia outline map matching the mockup hero.
 * Uses unique SVG IDs per instance so multiple maps can render safely on one page.
 */
export function EthiopiaMap({
  glow = true,
  showRoute = false,
  labels = ['1 Find', '2 Prepare', '3 Visit'],
  className,
  style,
  ariaHidden = true,
}) {
  const uid = useId().replace(/:/g, '');
  const fillId = `${uid}-mfill`;
  const blurId = `${uid}-gb`;
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <svg
      viewBox="0 0 920 732"
      className={['wp-eth-map', className].filter(Boolean).join(' ')}
      style={style}
      aria-hidden={ariaHidden}
    >
      <defs>
        <radialGradient id={fillId} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#CFAA7F" stopOpacity="0.28" />
          <stop offset="1" stopColor="#3D6BC4" stopOpacity="0.08" />
        </radialGradient>
        <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path d={ETHIOPIA_PATH} fill={`url(#${fillId})`} className="wp-eth-map__fill" />
      {glow && (
        <path
          d={ETHIOPIA_PATH}
          filter={`url(#${blurId})`}
          className="wp-eth-map__glow"
        />
      )}
      <path d={ETHIOPIA_PATH} pathLength="1" className="wp-eth-map__line" />

      {showRoute && (
        <>
          <path d={ROUTE_PATH} className="wp-eth-map__route" />
          <g className="wp-eth-map__stops">
            <circle cx="406.7" cy="107.6" r="6" className="wp-eth-map__stop" />
            <circle cx="549.1" cy="342.2" r="6" className="wp-eth-map__stop" />
          </g>
          <text x="392.7" y="95.6" textAnchor="end" className="wp-eth-map__label">
            {labels[0]}
          </text>
          <text x="537.1" y="368.2" textAnchor="end" className="wp-eth-map__label">
            {labels[1]}
          </text>
          <text x="363.9" y="409.8" textAnchor="middle" className="wp-eth-map__label">
            {labels[2]}
          </text>

          <g transform="translate(363.9 375.8)">
            <circle className="wp-eth-map__ring" r="18" />
            <circle
              className="wp-eth-map__ring"
              r="18"
              style={{ animationDelay: '1.4s' }}
            />
            <g transform="translate(-22 -42) scale(1.375)" className="wp-eth-map__pin">
              <path
                d="M16 2C9.4 2 5 6.7 5 12.6 5 20 16 30 16 30s11-10 11-17.4C27 6.7 22.6 2 16 2z"
                fill="#CFAA7F"
              />
              <path
                d="M16 7.5l5.5 5.5-5.5 5.5L10.5 13z"
                fill="none"
                stroke="#0F1E3F"
                strokeWidth="2.2"
              />
              <circle cx="16" cy="13" r="1.6" fill="#0F1E3F" />
            </g>
          </g>

          {!reducedMotion && (
            <g>
              <animateMotion
                dur="9s"
                repeatCount="indefinite"
                calcMode="linear"
                keyPoints="0;0;.5;.5;1;1"
                keyTimes="0;.1;.34;.58;.82;1"
                path={ROUTE_PATH}
              />
              <g transform="translate(-11 -21) scale(0.75)">
                <path
                  d="M16 2C9.4 2 5 6.7 5 12.6 5 20 16 30 16 30s11-10 11-17.4C27 6.7 22.6 2 16 2z"
                  fill="#CFAA7F"
                />
                <path
                  d="M16 7.5l5.5 5.5-5.5 5.5L10.5 13z"
                  fill="none"
                  stroke="#0F1E3F"
                  strokeWidth="2.2"
                />
                <circle cx="16" cy="13" r="1.6" fill="#0F1E3F" />
              </g>
            </g>
          )}
        </>
      )}
    </svg>
  );
}
