"use client";

import { useEffect } from "react";
import { isFestiveThemeActive } from "../lib/festive-theme";
import { FestiveGarland } from "./festive-garland";

const snowDots = [
  { left: "6%", size: 3, duration: "18s", delay: "0s", drift: "12px", opacity: 0.7 },
  { left: "14%", size: 2, duration: "14s", delay: "-4s", drift: "-9px", opacity: 0.55 },
  { left: "23%", size: 4, duration: "20s", delay: "-8s", drift: "15px", opacity: 0.62 },
  { left: "31%", size: 2, duration: "13s", delay: "-2s", drift: "-11px", opacity: 0.48 },
  { left: "42%", size: 3, duration: "17s", delay: "-11s", drift: "10px", opacity: 0.58 },
  { left: "51%", size: 2, duration: "15s", delay: "-6s", drift: "-13px", opacity: 0.5 },
  { left: "63%", size: 4, duration: "21s", delay: "-3s", drift: "14px", opacity: 0.6 },
  { left: "72%", size: 2, duration: "12s", delay: "-9s", drift: "-8px", opacity: 0.46 },
  { left: "81%", size: 3, duration: "19s", delay: "-5s", drift: "11px", opacity: 0.56 },
  { left: "91%", size: 2, duration: "16s", delay: "-12s", drift: "-10px", opacity: 0.5 },
  { left: "18%", size: 2, duration: "23s", delay: "-15s", drift: "16px", opacity: 0.4 },
  { left: "57%", size: 3, duration: "22s", delay: "-17s", drift: "-14px", opacity: 0.42 },
  { left: "76%", size: 2, duration: "24s", delay: "-19s", drift: "9px", opacity: 0.38 },
  { left: "9%", size: 2, duration: "26s", delay: "-7s", drift: "8px", opacity: 0.34 },
  { left: "47%", size: 3, duration: "25s", delay: "-13s", drift: "-15px", opacity: 0.36 },
  { left: "88%", size: 2, duration: "27s", delay: "-21s", drift: "13px", opacity: 0.32 },
] as const;

const snowflakes = [
  { left: "12%", size: 13, duration: "19s", delay: "-3s", drift: "14px", opacity: 0.62 },
  { left: "29%", size: 10, duration: "16s", delay: "-8s", drift: "-11px", opacity: 0.52 },
  { left: "47%", size: 15, duration: "22s", delay: "-1s", drift: "16px", opacity: 0.48 },
  { left: "66%", size: 11, duration: "18s", delay: "-11s", drift: "-12px", opacity: 0.5 },
  { left: "84%", size: 12, duration: "20s", delay: "-5s", drift: "10px", opacity: 0.46 },
  { left: "38%", size: 9, duration: "24s", delay: "-16s", drift: "13px", opacity: 0.34 },
  { left: "21%", size: 8, duration: "27s", delay: "-9s", drift: "-10px", opacity: 0.3 },
  { left: "73%", size: 10, duration: "25s", delay: "-14s", drift: "12px", opacity: 0.32 },
] as const;

const bokeh = [
  { left: "18%", size: 18, duration: "28s", delay: "-4s", drift: "10px", opacity: 0.22 },
  { left: "44%", size: 22, duration: "32s", delay: "-12s", drift: "-14px", opacity: 0.18 },
  { left: "69%", size: 16, duration: "30s", delay: "-8s", drift: "11px", opacity: 0.2 },
  { left: "86%", size: 20, duration: "34s", delay: "-18s", drift: "-9px", opacity: 0.16 },
] as const;

function SnowflakeIcon() {
  return (
    <svg viewBox="0 0 24 24" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round">
        <path d="M12 2.2v19.6" />
        <path d="M3.6 7.1 20.4 16.9" />
        <path d="M20.4 7.1 3.6 16.9" />
        <path d="M12 6.1 9.5 4.2M12 6.1 14.5 4.2" />
        <path d="M12 17.9 9.5 19.8M12 17.9 14.5 19.8" />
        <path d="M7.2 8.7 4.6 8.1M7.2 8.7 6.3 6.2" />
        <path d="M16.8 15.3 19.4 15.9M16.8 15.3 17.7 17.8" />
        <path d="M16.8 8.7 19.4 8.1M16.8 8.7 17.7 6.2" />
        <path d="M7.2 15.3 4.6 15.9M7.2 15.3 6.3 17.8" />
        <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function BannerOrnament() {
  return (
    <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path
        d="M12 2.4 13.7 8h5.9l-4.8 3.5 1.8 5.6L12 13.8 7.4 17.1l1.8-5.6L4.4 8h5.9L12 2.4Z"
        fill="#f0d27a"
      />
    </svg>
  );
}

export function FestiveTheme() {
  useEffect(() => {
    const root = document.documentElement;

    function syncFestiveTheme() {
      if (isFestiveThemeActive()) {
        root.setAttribute("data-festive", "on");
      } else {
        root.removeAttribute("data-festive");
      }
    }

    syncFestiveTheme();
    const timer = window.setInterval(syncFestiveTheme, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="festive-banner" role="status">
        <div className="container festive-banner-inner">
          <span className="festive-banner-ornament">
            <BannerOrnament />
          </span>
          <p className="festive-banner-copy">Season’s greetings from AuraStudioZa.</p>
          <span className="festive-banner-ornament">
            <BannerOrnament />
          </span>
        </div>
      </div>
      <FestiveGarland />
      <div className="festive-snow" aria-hidden="true">
        {bokeh.map((dot) => (
          <span
            key={`bokeh-${dot.left}-${dot.delay}`}
            className="festive-snow-bokeh"
            style={{
              left: dot.left,
              width: dot.size,
              height: dot.size,
              opacity: dot.opacity,
              animationDuration: dot.duration,
              animationDelay: dot.delay,
              ["--drift" as string]: dot.drift,
            }}
          />
        ))}
        {snowDots.map((dot) => (
          <span
            key={`dot-${dot.left}-${dot.delay}`}
            className="festive-snow-dot"
            style={{
              left: dot.left,
              width: dot.size,
              height: dot.size,
              opacity: dot.opacity,
              animationDuration: dot.duration,
              animationDelay: dot.delay,
              ["--drift" as string]: dot.drift,
            }}
          />
        ))}
        {snowflakes.map((flake) => (
          <span
            key={`flake-${flake.left}-${flake.delay}`}
            className="festive-flake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              ["--drift" as string]: flake.drift,
            }}
          >
            <SnowflakeIcon />
          </span>
        ))}
      </div>
    </>
  );
}
