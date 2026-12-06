import type { CSSProperties } from "react";

// [size px, top %, resting x %, colour, seconds to cross]. Large circles hug the top and bottom
// edges so the text stays readable. Fixed values avoid hydration mismatches.
export const balloonSpecs = [
  [200, -16, 86, "yellow", 26], [110, 86, 2, "green", 22], [76, 2, 46, "red", 18],
  [150, 82, 58, "red", 28], [130, -14, 14, "green", 30], [96, 84, 30, "yellow", 24],
  [44, 12, 70, "green", 14], [34, 74, 44, "yellow", 12], [56, 40, 92, "red", 17],
  [22, 22, 30, "yellow", 10], [18, 60, 8, "red", 11], [28, 6, 62, "yellow", 13],
  [14, 48, 52, "green", 9], [40, 68, 76, "green", 15], [12, 30, 84, "red", 8],
  [64, 52, 38, "yellow", 21], [20, 90, 90, "green", 10], [16, 16, 4, "red", 12],
] as const;

export function Balloons() {
  return (
    <div className="tp-deco" aria-hidden="true">
      {balloonSpecs.map(([size, top, left, colour, seconds], index) => (
        <span
          key={index}
          className="tp-balloon"
          style={
            {
              "--s": `${size}px`,
              "--y": `${top}%`,
              "--x": `${left}%`,
              "--c": `var(--google-${colour})`,
              "--t": `${seconds}s`,
              "--dl": `-${((((index * 7) % 18) / 18) * seconds).toFixed(1)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
