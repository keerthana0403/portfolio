"use client";

import { useEffect, useRef, useState } from "react";
import { roles } from "@/lib/data";

type Token = { text: string; className: string };

const snippet: Token[] = [
  { text: "const", className: "text-accent-2" },
  { text: " Developer", className: "text-accent" },
  { text: " = () => {\n  ", className: "text-paper" },
  { text: "return", className: "text-accent-2" },
  { text: " {\n    ", className: "text-paper" },
  { text: "name", className: "text-paper" },
  { text: ": ", className: "text-paper" },
  { text: "'Keerthana'", className: "text-[#B7C99A]" },
  { text: ",\n    ", className: "text-paper" },
  { text: "focus", className: "text-paper" },
  { text: ": ", className: "text-paper" },
  { text: "'React & MERN'", className: "text-[#B7C99A]" },
  { text: ",\n    ", className: "text-paper" },
  { text: "building", className: "text-paper" },
  { text: ": ", className: "text-paper" },
  { text: "true", className: "text-accent-2" },
  { text: ",\n  ", className: "text-paper" },
  { text: "};\n};", className: "text-paper" },
];

const flatChars = snippet.flatMap((token) =>
  token.text.split("").map((ch) => ({ ch, className: token.className }))
);

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [typedCount, setTypedCount] = useState(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion.current) {
      setTypedCount(flatChars.length);
      return;
    }

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length);
        setVisible(true);
      }, 300);
    }, 2600);

    let idx = 0;
    function typeNext() {
      idx += 1;
      setTypedCount(idx);
      if (idx < flatChars.length) {
        const delay = flatChars[idx - 1]?.ch === "\n" ? 60 : 22;
        setTimeout(typeNext, delay);
      }
    }
    const startDelay = setTimeout(typeNext, 400);

    return () => {
      clearInterval(interval);
      clearTimeout(startDelay);
    };
  }, []);

  return (
    <section className="grid grid-cols-1 items-center gap-14 py-24 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-32">
      <div>
        <p className="mb-5 font-mono text-[12.5px] tracking-widest text-accent-2">
          AVAILABLE FOR NEW ROLES
        </p>
        <h1 className="text-[34px] font-semibold leading-[1.1] sm:text-5xl lg:text-[54px]">
          Keerthana builds
          <br />
          <span
            className={`inline-block border-b-2 border-accent text-accent transition-opacity duration-300 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            {roles[roleIndex]}
          </span>
        </h1>
        <p className="my-6 max-w-[480px] text-[17px] text-slate">
          I design and build production React applications — from enterprise
          workflow tools to full-stack products with AI integrations.
          Detail-driven, outcome-focused, and comfortable owning a feature
          end to end.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-[#DBAE66]"
          >
            View my work →
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-ink-2">
        <div className="flex items-center gap-2 border-b border-line bg-ink-3 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5675A]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5B95A]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5AA875]" />
          <span className="ml-2 font-mono text-xs text-slate">
            Profile.tsx
          </span>
        </div>
        <pre className="min-h-[220px] whitespace-pre-wrap p-5 font-mono text-[13px] leading-[1.8]">
          {flatChars.slice(0, typedCount).map((c, i) => (
            <span key={i} className={c.className}>
              {c.ch}
            </span>
          ))}
          {typedCount >= flatChars.length && (
            <span className="ml-0.5 inline-block w-[7px] animate-pulse bg-accent align-middle">
              &nbsp;
            </span>
          )}
        </pre>
      </div>
    </section>
  );
}
