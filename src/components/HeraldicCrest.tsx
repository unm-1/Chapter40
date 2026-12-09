import { useId } from 'react';
import type { HouseKey } from '../data/lore';

interface HeraldicCrestProps {
  house: HouseKey;
  className?: string;
  label?: string;
}

const HOUSE_PALETTES: Record<
  HouseKey,
  { field: string; metalLight: string; metalMid: string }
> = {
  arden: { field: '#192f49', metalLight: '#f8e5a5', metalMid: '#c9a259' },
  eisenhart: { field: '#242932', metalLight: '#e6edf2', metalMid: '#a7b6c3' },
  valentia: { field: '#66283d', metalLight: '#f7dda0', metalMid: '#c49a53' },
  rosenberg: { field: '#425869', metalLight: '#e5ecf0', metalMid: '#a9b9ca' },
  eberhardt: { field: '#4c3865', metalLight: '#f0edff', metalMid: '#b4b9cd' },
  bern: { field: '#23483b', metalLight: '#fae2a1', metalMid: '#c4a052' },
  monterre: { field: '#203b58', metalLight: '#f9e2a4', metalMid: '#c8a354' },
  lowell: { field: '#788b68', metalLight: '#fffdf0', metalMid: '#e0dfc6' },
};

export function HeraldicCrest({ house, className = 'w-12 h-14', label }: HeraldicCrestProps) {
  const uid = useId().replace(/:/g, '');
  const fieldId = `${house}-field-${uid}`;
  const metalId = `${house}-metal-${uid}`;
  const clipId = `${house}-clip-${uid}`;
  const pal = HOUSE_PALETTES[house];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 146"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
      className={className}
    >
      <defs>
        <linearGradient id={fieldId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={pal.field} />
          <stop offset=".48" stopColor={pal.field} />
          <stop offset="1" stopColor="#151b20" stopOpacity=".93" />
        </linearGradient>
        <linearGradient id={metalId} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor={pal.metalLight} />
          <stop offset=".35" stopColor={pal.metalMid} />
          <stop offset=".57" stopColor={pal.metalLight} />
          <stop offset="1" stopColor={pal.metalMid} />
        </linearGradient>
        <clipPath id={clipId}>
          <path d="M9 9 Q60 16 111 9V72C111 102 91 123 60 139C29 123 9 102 9 72Z" />
        </clipPath>
      </defs>

      <path
        d="M9 9 Q60 16 111 9V72C111 102 91 123 60 139C29 123 9 102 9 72Z"
        fill={`url(#${fieldId})`}
        stroke={`url(#${metalId})`}
        strokeWidth="4"
      />
      <path
        d="M9 9 Q60 16 111 9V72C111 102 91 123 60 139C29 123 9 102 9 72Z"
        fill="none"
        stroke="#201d1a"
        strokeOpacity=".55"
        strokeWidth=".9"
        transform="translate(4 5) scale(.933 .925)"
      />

      <g clipPath={`url(#${clipId})`}>
        <path
          d="M15 17H105V78Q101 110 60 132Q19 110 15 78Z"
          fill="none"
          stroke={pal.metalMid}
          strokeOpacity=".55"
          strokeWidth=".8"
        />
        <path
          d="M18 20Q60 26 102 20M24 99Q60 132 96 99"
          fill="none"
          stroke={pal.metalMid}
          strokeOpacity=".3"
          strokeWidth=".7"
        />

        {house === 'arden' && (
          <>
            <g fill={`url(#${metalId})`} transform="translate(0 10)">
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <path
                  key={deg}
                  d="M60 28 L56 19 L60 8 L64 19Z"
                  transform={`rotate(${deg} 60 47)`}
                />
              ))}
              <circle cx="60" cy="47" r="16" stroke="#584122" strokeWidth="1.5" />
              <circle cx="60" cy="47" r="11" fill="none" stroke="#8c6b34" />
            </g>
            <path
              d="M34 84 L30 62 43 73 60 56 77 73 90 62 86 84Z"
              fill={`url(#${metalId})`}
              stroke="#7f5b27"
              strokeWidth="1.5"
            />
            <path d="M35 89H85V96H35Z" fill={`url(#${metalId})`} />
            <g fill="#823443">
              <circle cx="43" cy="80" r="3" />
              <circle cx="60" cy="80" r="3" />
              <circle cx="77" cy="80" r="3" />
            </g>
          </>
        )}

        {house === 'eisenhart' && (
          <>
            <path d="M15 79L39 36 52 55 70 23 106 79Z" fill="#e6edf2" />
            <path
              d="M29 54L39 36 51 55 40 48 34 57ZM56 47L70 23 87 49 71 41 66 52 62 43Z"
              fill="#f8fafb"
            />
            <path
              d="M16 81L39 55 52 70 70 43 104 81"
              fill="none"
              stroke="#55616c"
              strokeWidth="1.8"
            />
            <path
              d="M31 87L29 65 47 75 60 68 73 75 91 65 88 87 77 100 60 119 43 100Z"
              fill="#11151b"
              stroke="#bfcbd3"
              strokeWidth="1.4"
            />
            <path d="M40 85L52 90 46 93ZM80 85L68 90 74 93Z" fill="#a83f46" />
            <path d="M55 100L65 100 60 105Z" fill="#b6c3cc" />
            <path
              d="M46 97L53 103 60 109 67 103 74 97"
              fill="none"
              stroke="#65717c"
              strokeWidth="1.5"
            />
          </>
        )}

        {house === 'valentia' && (
          <>
            <g
              fill="none"
              stroke={`url(#${metalId})`}
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M60 60V107 M60 90Q48 82 37 83 M60 98Q72 86 83 87" />
            </g>
            <path
              d="M59 91Q35 93 30 73Q53 73 59 91M61 98Q85 102 90 81Q68 81 61 98"
              fill={`url(#${metalId})`}
              stroke="#754d30"
              strokeWidth="1.2"
            />
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={`outer-${deg}`}
                transform={`translate(60 52) rotate(${deg}) scale(0.9333)`}
                d="M0 5 C-9 -4 -22 -7 -21 -19 Q-14 -37 0 -28 Q14 -37 21 -19 C22 -7 9 -4 0 5Z"
                fill={`url(#${metalId})`}
                stroke="#7d542b"
                strokeWidth="1.5"
              />
            ))}
            {[36, 108, 180, 252, 324].map((deg) => (
              <path
                key={`inner-${deg}`}
                transform={`translate(60 52) rotate(${deg}) scale(0.9333)`}
                d="M0 2 Q-13 -3 -12 -13 Q-4 -22 4 -15 Q15 -9 0 2Z"
                fill={`url(#${metalId})`}
                stroke="#7d542b"
                strokeWidth="1.2"
              />
            ))}
            <circle cx="60" cy="52" r="5.32" fill="#7d542b" />
            <circle cx="60" cy="52" r="2.38" fill={`url(#${metalId})`} />
          </>
        )}

        {house === 'rosenberg' && (
          <>
            {[37, -37].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 60 65)`}>
                <g fill={`url(#${metalId})`} stroke="#263544" strokeWidth="1.2">
                  <path d="M57 20L60 11 63 20 65 85 55 85Z" />
                  <path d="M47 84H73V90H47Z" />
                  <path d="M57 90H63V108H57Z" fill="#cfb17b" />
                  <circle cx="60" cy="111" r="5" />
                </g>
              </g>
            ))}
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={`ro-${deg}`}
                transform={`translate(60 63) rotate(${deg}) scale(0.7)`}
                d="M0 5 C-9 -4 -22 -7 -21 -19 Q-14 -37 0 -28 Q14 -37 21 -19 C22 -7 9 -4 0 5Z"
                fill="#ae424b"
                stroke="#642730"
                strokeWidth="1.5"
              />
            ))}
            {[36, 108, 180, 252, 324].map((deg) => (
              <path
                key={`ri-${deg}`}
                transform={`translate(60 63) rotate(${deg}) scale(0.7)`}
                d="M0 2 Q-13 -3 -12 -13 Q-4 -22 4 -15 Q15 -9 0 2Z"
                fill="#ae424b"
                stroke="#642730"
                strokeWidth="1.2"
              />
            ))}
            <circle cx="60" cy="63" r="4" fill="#642730" />
            <circle cx="60" cy="63" r="1.8" fill="#ae424b" />
          </>
        )}

        {house === 'eberhardt' && (
          <>
            <g stroke="#e3e2f0" strokeWidth="1.4" strokeLinejoin="round">
              <path d="M60 20L83 42 78 83 60 110 42 83 37 42Z" fill="#a6a8c5" />
              <path d="M60 20L60 50 37 42ZM60 20L83 42 60 50Z" fill="#f0edff" />
              <path d="M60 50L83 42 78 83 60 110Z" fill="#888cab" />
              <path d="M60 50L37 42 42 83 60 110Z" fill="#c8c9de" />
              <path d="M60 50L49 80 60 110 72 80Z" fill="#eeedf7" />
            </g>
            <g fill="#f0edff">
              <path d="M25 34L28 42 36 45 28 48 25 56 22 48 14 45 22 42ZM94 67L97 75 105 78 97 81 94 89 91 81 83 78 91 75Z" />
            </g>
          </>
        )}

        {house === 'bern' && (
          <g
            stroke={`url(#${metalId})`}
            strokeWidth="2.3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M60 28V103 M27 44Q60 33 93 44 M31 44L17 78H45ZM89 44L75 78H103Z" />
            <circle cx="60" cy="25" r="4" fill={`url(#${metalId})`} />
            <path
              d="M47 104Q60 92 73 104L83 108H37Z"
              fill={`url(#${metalId})`}
            />
            <path
              d="M16 78Q30 101 46 78Z M74 78Q89 101 104 78Z"
              fill={`url(#${metalId})`}
            />
            <circle cx="60" cy="44" r="5" fill={`url(#${metalId})`} />
          </g>
        )}

        {house === 'monterre' && (
          <>
            <g
              fill={`url(#${metalId})`}
              stroke="#89632d"
              strokeWidth="1.2"
              strokeLinejoin="round"
            >
              <path d="M17 85L104 85 91 101H34Z" />
              <path d="M57 22H61V85H57Z M80 40H83V85H80Z M34 48H37V85H34Z" />
              <path d="M61 22L81 29 61 34Z" />
              <path d="M55 31Q35 50 29 77H55Z M64 33Q84 50 86 77H64Z M39 50Q22 62 17 77H39Z M85 48Q98 61 104 77H85Z" />
            </g>
            <g
              fill="none"
              stroke={`url(#${metalId})`}
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M22 107Q30 102 38 107T54 107T70 107T86 107T102 107M33 114Q41 109 49 114T65 114T81 114T97 114" />
            </g>
          </>
        )}

        {house === 'lowell' && (
          <>
            <path
              d="M60 57Q58 84 61 108"
              fill="none"
              stroke="#e8ebd4"
              strokeWidth="3"
            />
            <path
              d="M60 91Q35 91 32 72Q50 73 60 91M60 100Q87 92 87 75Q66 80 60 100"
              fill="#e0e8cd"
              stroke="#4a664c"
              strokeWidth="1.1"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="60"
                cy="39"
                rx="9"
                ry="15"
                transform={`rotate(${deg} 60 53)`}
                fill="#fffdf0"
                stroke="#b8bda4"
                strokeWidth="1"
              />
            ))}
            <circle cx="60" cy="53" r="8" fill="#d6bb69" />
            <circle cx="60" cy="53" r="4" fill="#a58b48" />
          </>
        )}
      </g>

      <g fill={pal.metalLight}>
        <path d="M60 12l3 3-3 3-3-3zM60 132l2 3-2 2-2-2z" />
      </g>
    </svg>
  );
}
