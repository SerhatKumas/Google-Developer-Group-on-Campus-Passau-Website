"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { balloonSpecs } from "@/components/team/profile/Balloons";
import { cn } from "@/lib/utils";

// Team page: all four Google colours on white, kept faint. Profile page: the hero is blue, so the
// circles keep their own yellow / red / green and full strength.
const COLOURS = ["blue", "red", "yellow", "green"] as const;

interface Droplet {
  dx: number;
  dy: number;
  size: number;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  size: number;
  colour: string;
  droplets: Droplet[];
}

const random = (min: number, max: number) => min + Math.random() * (max - min);

interface PoppableBalloonsProps {
  variant?: "team" | "profile";
}

/** Drifting circles you can click: a click pops the circle for good (until the page is reloaded). */
export function PoppableBalloons({ variant = "team" }: PoppableBalloonsProps) {
  const faint = variant === "team";
  const deco = useRef<HTMLDivElement>(null);
  const timer = useRef<number[]>([]);
  const nextId = useRef(0);
  const [popped, setPopped] = useState<number[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    const pending = timer.current;
    return () => pending.forEach(window.clearTimeout);
  }, []);

  const pop = (element: Element, index: number) => {
    const area = deco.current?.getBoundingClientRect();
    if (!area) return;
    const [size, , , ownColour] = balloonSpecs[index];
    const colour = faint ? COLOURS[index % 4] : ownColour;
    const rect = element.getBoundingClientRect();
    const id = nextId.current++;

    const droplets: Droplet[] = Array.from({ length: 8 }, (_, i) => {
      const angle = (i / 8) * Math.PI * 2 + random(-0.25, 0.25);
      const distance = random(size * 0.5, size * 0.8) + 14;
      return {
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        size: random(5, 9),
      };
    });

    setPopped((list) => [...list, index]);
    setBursts((list) => [
      ...list,
      {
        id,
        x: rect.left + rect.width / 2 - area.left,
        y: rect.top + rect.height / 2 - area.top,
        size,
        colour,
        droplets,
      },
    ]);
    timer.current.push(
      window.setTimeout(
        () => setBursts((list) => list.filter((item) => item.id !== id)),
        1300,
      ),
    );
  };

  // Text and cards sit on top of the circles. A click on them still pops a circle drifting behind.
  const onPageClick = useRef<(event: globalThis.MouseEvent) => void>(() => {});
  useEffect(() => {
    onPageClick.current = (event) => {
      const target = event.target as Element | null;
      if (
        target?.closest("a, button, input, textarea, select, [role='button']")
      )
        return;
      const hit = document
        .elementsFromPoint(event.clientX, event.clientY)
        .find(
          (el) =>
            el.classList.contains("tp-balloon") && deco.current?.contains(el),
        );
      // Circles that are on top already handled the click through their own onClick.
      if (hit && hit !== target)
        pop(hit, Number((hit as HTMLElement).dataset.index));
    };
  });
  useEffect(() => {
    const listener = (event: globalThis.MouseEvent) =>
      onPageClick.current(event);
    document.addEventListener("click", listener);
    return () => document.removeEventListener("click", listener);
  }, []);

  return (
    <div ref={deco} className="tp-deco" aria-hidden="true">
      {balloonSpecs.map(([size, top, left, ownColour, seconds], index) => {
        const colour = faint ? COLOURS[index % 4] : ownColour;
        const isPopped = popped.includes(index);
        return (
          <span
            key={index}
            className={cn(
              "tp-balloon pointer-events-auto cursor-pointer",
              faint && "opacity-40",
              isPopped && "hidden",
            )}
            data-index={index}
            onClick={(event) => pop(event.currentTarget, index)}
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
        );
      })}

      {bursts.map((item) => (
        <span
          key={item.id}
          className="tp-burst"
          style={{ left: item.x, top: item.y }}
        >
          <span
            className="tp-ring"
            style={{
              width: item.size,
              height: item.size,
              borderColor: `var(--google-${item.colour})`,
            }}
          />
          {item.droplets.map((droplet, i) => (
            <span
              key={i}
              className="tp-piece"
              style={
                {
                  width: droplet.size,
                  height: droplet.size,
                  backgroundColor: `var(--google-${item.colour})`,
                  "--dx": `${droplet.dx}px`,
                  "--dy": `${droplet.dy}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      ))}
    </div>
  );
}
