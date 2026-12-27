"use client";

import { useEffect, useState } from "react";

const MINUTE = 60_000;

/* Shows "--" in the prerendered HTML, then the visitor's own time left after load. */
export function Countdown({ title, date, dateLabel }: { title: string; date: string; dateLabel: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setLeft(new Date(date).getTime() - Date.now());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [date]);

  const ended = left !== null && left <= 0;
  const minutes = left === null ? null : Math.floor(left / MINUTE);
  const units = [
    { label: "days", value: minutes === null ? null : Math.floor(minutes / 1440) },
    { label: "hrs", value: minutes === null ? null : Math.floor(minutes / 60) % 24 },
    { label: "min", value: minutes === null ? null : minutes % 60 },
  ];

  return (
    <div className="launch">
      <div className="launch-name">
        {/* Eval results: one pass, one fail */}
        <svg className="launch-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path className="launch-icon-pass" d="M3 7.5l2.5 2.5L10 5" />
          <path d="M14 7.5h7M14 16.5h7" />
          <path className="launch-icon-fail" d="M4 14l5 5M9 14l-5 5" />
        </svg>
        <p className="launch-text">
          <strong>{title}</strong>
          <span>{ended ? "Coming soon" : `Coming ${dateLabel}`}</span>
        </p>
      </div>
      {!ended && (
        <div className="launch-units" aria-hidden="true">
          {units.map((u) => (
            <span key={u.label} className="launch-unit">
              <b>{u.value === null ? "--" : String(u.value).padStart(2, "0")}</b>
              {u.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
