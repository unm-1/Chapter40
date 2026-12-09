interface PixelBirdSpriteProps {
  birdId: string;
  flap?: boolean;
  loot?: boolean;
  resting?: boolean;
  className?: string;
}

/**
 * Crisp 16x16 pixel-art bird sprites for the interactive Etheria world map.
 * Each bird reflects its species, house colors, and quirky lore habits.
 */
export function PixelBirdSprite({
  birdId,
  flap = false,
  loot = false,
  resting = false,
  className = 'w-8 h-8',
}: PixelBirdSpriteProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* LULU: Snow-white silver-tipped hawk, loves shiny stolen goods */}
      {birdId === 'lulu' && (
        <g>
          {/* Tail & silver-grey wing tips */}
          <rect x="2" y="9" width="3" height="2" fill="#9fb0c1" />
          <rect x="1" y="10" width="2" height="2" fill="#7d90a3" />
          {/* Wing */}
          {flap ? (
            <>
              <rect x="5" y="2" width="4" height="3" fill="#ffffff" />
              <rect x="4" y="1" width="3" height="2" fill="#b4c3d1" />
              <rect x="6" y="4" width="3" height="2" fill="#e5edf4" />
            </>
          ) : (
            <>
              <rect x="4" y="8" width="5" height="3" fill="#e5edf4" />
              <rect x="3" y="10" width="3" height="2" fill="#9fb0c1" />
            </>
          )}
          {/* White body & head */}
          <rect x="5" y="6" width="6" height="5" fill="#ffffff" />
          <rect x="9" y="4" width="4" height="4" fill="#ffffff" />
          {/* Pale sky-blue eye */}
          <rect x="11" y="5" width="1" height="1" fill="#63b5e8" />
          {/* Hooked beak */}
          <rect x="13" y="5" width="2" height="1" fill="#d9a441" />
          <rect x="14" y="6" width="1" height="1" fill="#b57d24" />
          {/* Feet */}
          <rect x="7" y="11" width="1" height="2" fill="#d9a441" />
          <rect x="9" y="11" width="1" height="2" fill="#d9a441" />
          {/* Shiny stolen spoon / gem */}
          {loot && (
            <>
              <rect x="9" y="12" width="4" height="1" fill="#ffd95a" />
              <rect x="12" y="11" width="2" height="2" fill="#fff3b0" />
              <rect x="10" y="13" width="1" height="1" fill="#7be0ff" />
            </>
          )}
        </g>
      )}

      {/* ARGENT: Royal white falcon with gold band */}
      {birdId === 'argent' && (
        <g>
          <rect x="2" y="9" width="3" height="2" fill="#d3dde8" />
          {flap ? (
            <>
              <rect x="5" y="2" width="4" height="4" fill="#f8fafc" />
              <rect x="4" y="2" width="2" height="2" fill="#cbd5e1" />
            </>
          ) : (
            <rect x="4" y="8" width="5" height="3" fill="#e2e8f0" />
          )}
          <rect x="5" y="6" width="6" height="5" fill="#ffffff" />
          <rect x="9" y="4" width="4" height="4" fill="#ffffff" />
          <rect x="9" y="3" width="3" height="1" fill="#c9a259" />
          <rect x="11" y="5" width="1" height="1" fill="#1e3a5f" />
          <rect x="13" y="5" width="2" height="1" fill="#c9a259" />
          <rect x="7" y="11" width="2" height="2" fill="#c9a259" />
        </g>
      )}

      {/* NOX: Large black raven demanding walnuts */}
      {birdId === 'nox' && (
        <g>
          <rect x="2" y="9" width="3" height="2" fill="#1b1f26" />
          {flap ? (
            <>
              <rect x="4" y="2" width="5" height="4" fill="#2a313c" />
              <rect x="5" y="1" width="3" height="2" fill="#465161" />
            </>
          ) : (
            <rect x="4" y="8" width="5" height="3" fill="#323a46" />
          )}
          <rect x="5" y="6" width="6" height="5" fill="#1b1f26" />
          <rect x="9" y="4" width="4" height="4" fill="#1b1f26" />
          <rect x="11" y="5" width="1" height="1" fill="#e64848" />
          <rect x="13" y="5" width="2" height="2" fill="#9ca8b6" />
          <rect x="7" y="11" width="1" height="2" fill="#596370" />
          <rect x="9" y="11" width="1" height="2" fill="#596370" />
          {loot && (
            <>
              <rect x="13" y="7" width="2" height="2" fill="#9c6234" />
              <rect x="13" y="7" width="1" height="1" fill="#c48752" />
            </>
          )}
        </g>
      )}

      {/* THEO: Sleepy brown horned owl */}
      {birdId === 'theo' && (
        <g>
          {/* Ear tufts */}
          <rect x="6" y="2" width="1" height="2" fill="#634024" />
          <rect x="11" y="2" width="1" height="2" fill="#634024" />
          {/* Body */}
          <rect x="5" y="4" width="7" height="8" fill="#7d5331" />
          <rect x="6" y="7" width="5" height="4" fill="#d9b47e" />
          <rect x="7" y="8" width="1" height="1" fill="#7d5331" />
          <rect x="9" y="9" width="1" height="1" fill="#7d5331" />
          {/* Wings */}
          {flap && !resting ? (
            <>
              <rect x="2" y="4" width="3" height="3" fill="#634024" />
              <rect x="12" y="4" width="3" height="3" fill="#634024" />
            </>
          ) : (
            <>
              <rect x="4" y="6" width="1" height="5" fill="#634024" />
              <rect x="12" y="6" width="1" height="5" fill="#634024" />
            </>
          )}
          {/* Eyes (closed if sleeping) */}
          {resting ? (
            <>
              <rect x="6" y="5" width="2" height="1" fill="#2a1d12" />
              <rect x="10" y="5" width="2" height="1" fill="#2a1d12" />
            </>
          ) : (
            <>
              <rect x="6" y="5" width="2" height="2" fill="#f3c649" />
              <rect x="10" y="5" width="2" height="2" fill="#f3c649" />
              <rect x="7" y="5" width="1" height="1" fill="#1a140f" />
              <rect x="10" y="5" width="1" height="1" fill="#1a140f" />
            </>
          )}
          {/* Beak & feet */}
          <rect x="8" y="6" width="2" height="1" fill="#d99a34" />
          <rect x="6" y="12" width="1" height="1" fill="#d99a34" />
          <rect x="10" y="12" width="1" height="1" fill="#d99a34" />
        </g>
      )}

      {/* LILY: Fierce territorial white dove */}
      {birdId === 'lily' && (
        <g>
          <rect x="2" y="9" width="3" height="2" fill="#e5ebe3" />
          {flap ? (
            <rect x="4" y="2" width="5" height="4" fill="#ffffff" />
          ) : (
            <rect x="4" y="7" width="5" height="4" fill="#eef3ec" />
          )}
          <rect x="5" y="6" width="6" height="5" fill="#ffffff" />
          <rect x="9" y="4" width="4" height="4" fill="#ffffff" />
          {/* Angry brow + dark eye */}
          <rect x="10" y="4" width="2" height="1" fill="#b44c44" />
          <rect x="11" y="5" width="1" height="1" fill="#2a241e" />
          <rect x="13" y="5" width="2" height="1" fill="#d98778" />
          <rect x="7" y="11" width="1" height="2" fill="#c96b63" />
          <rect x="9" y="11" width="1" height="2" fill="#c96b63" />
        </g>
      )}

      {/* BELL: Chatty black-and-white socialite magpie */}
      {birdId === 'bell' && (
        <g>
          {/* Long iridescent tail */}
          <rect x="1" y="9" width="4" height="2" fill="#274e6b" />
          <rect x="3" y="9" width="2" height="1" fill="#1f242c" />
          {flap ? (
            <>
              <rect x="5" y="2" width="4" height="4" fill="#1f242c" />
              <rect x="6" y="3" width="2" height="2" fill="#ffffff" />
            </>
          ) : (
            <>
              <rect x="4" y="8" width="5" height="3" fill="#1f242c" />
              <rect x="5" y="8" width="3" height="2" fill="#ffffff" />
            </>
          )}
          {/* Belly & back */}
          <rect x="5" y="6" width="6" height="3" fill="#1f242c" />
          <rect x="6" y="8" width="4" height="3" fill="#ffffff" />
          <rect x="9" y="4" width="4" height="4" fill="#1f242c" />
          <rect x="11" y="5" width="1" height="1" fill="#f7e7bb" />
          <rect x="13" y="5" width="2" height="1" fill="#6b7280" />
          <rect x="7" y="11" width="1" height="2" fill="#4b5563" />
          <rect x="9" y="11" width="1" height="2" fill="#4b5563" />
        </g>
      )}

      {/* PICO: Timid green-and-gold parrot */}
      {birdId === 'pico' && (
        <g>
          <rect x="2" y="10" width="3" height="2" fill="#226f82" />
          {flap ? (
            <>
              <rect x="4" y="2" width="5" height="4" fill="#32a87f" />
              <rect x="5" y="3" width="2" height="2" fill="#e8b83e" />
            </>
          ) : (
            <>
              <rect x="4" y="8" width="5" height="3" fill="#288e6b" />
              <rect x="5" y="9" width="2" height="1" fill="#e8b83e" />
            </>
          )}
          <rect x="5" y="6" width="6" height="5" fill="#32a87f" />
          <rect x="8" y="8" width="3" height="3" fill="#e8b83e" />
          <rect x="9" y="4" width="4" height="4" fill="#32a87f" />
          <rect x="11" y="5" width="1" height="1" fill="#18181b" />
          <rect x="12" y="4" width="1" height="1" fill="#e0f2fe" />
          <rect x="13" y="5" width="2" height="2" fill="#e26746" />
          <rect x="7" y="11" width="1" height="2" fill="#9ca3af" />
          <rect x="9" y="11" width="1" height="2" fill="#9ca3af" />
        </g>
      )}
    </svg>
  );
}
