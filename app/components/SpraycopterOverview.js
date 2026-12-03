"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    title: "Adjustable spray modes",
    desc: "Choose from various spray patterns and flow rates to match different crop types and application requirements.",
  },
  {
    title: "Smart mapping technology",
    desc: "With GPS and advanced sensors, SprayCopter maps the field and identifies areas that need attention, ensuring targeted spraying.",
  },
  {
    title: "Variable tank sizes",
    desc: "Available in different capacities to suit small to large-scale operations, minimizing the need for frequent refills.",
  },
  {
    title: "Weather adaptability",
    desc: "Built to perform efficiently in diverse weather conditions, ensuring reliability throughout the year.",
  },
  {
    title: "User-friendly controls",
    desc: "Operate the drone easily with an intuitive interface, making it accessible for farmers with minimal technical expertise.",
  },
];

const documents = [
  {
    title: "Specifications",
    href: "/specifications.webp",
  },
  {
    title: "Maintenance manual",
    href: "/maintenance-manual.pdf",
  },
  {
    title: "Flight manual",
    href: "/flight-manual.pdf",
  },
];

const leadText =
  "A smart agricultural drone designed to transform farming into a smarter, more efficient process. This advanced drone enhances precision, ensuring that fertilizers, pesticides, and nutrients are applied exactly where they are needed, reducing waste and maximizing crop health. Farmers can save time and effort as SprayCopter completes tasks much faster than traditional methods, significantly lowering operational costs by using resources wisely.";

export default function SpraycopterOverview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const duration = 6000;

  // Auto-play loop
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeIndex, isPaused]);

  const handleSelect = (index) => {
    setActiveIndex(index);
  };

  return (
    <section id="sc-overview" aria-label="SprayCopter overview" className="sc-overview-root">
      <style jsx>{`
        .sc-overview-root {
          --navy: #07345c;
          --deep: #05233f;
          --blue: #1b6fce;
          --sky: #7dd3fc;
          --ink: #0e1b2b;
          --mute: #52627a;
          --line: #e2e8f0;
          font-family: var(--font-space-grotesk), "Space Grotesk", system-ui, sans-serif;
          color: var(--ink);
          background: #ffffff;
          padding: 24px 0 70px;
          overflow: hidden;
        }

        .wrap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Lead paragraph */
        .lead {
          position: relative;
          margin: 0 0 56px;
          padding-bottom: 28px;
          max-width: 1080px;
          font-size: clamp(17px, 2vw, 22px);
          line-height: 1.6;
          color: var(--ink);
          font-weight: 500;
        }

        .lead::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          height: 3px;
          width: 120px;
          background: var(--blue);
          border-radius: 3px;
          transform-origin: left;
          animation: scLine 1.2s cubic-bezier(0.3, 0.7, 0.2, 1) 0.3s both;
        }

        @keyframes scLine {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        .lead-word {
          display: inline-block;
          opacity: 0;
          transform: translateY(12px);
          animation: scWord 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
          margin-right: 0.25em;
        }

        @keyframes scWord {
          to {
            opacity: 1;
            transform: none;
          }
        }

        h3.sub {
          margin: 0 0 24px;
          font-size: clamp(20px, 2.2vw, 26px);
          font-weight: 700;
          color: var(--navy);
          letter-spacing: -0.02em;
        }

        /* Expanding panels rail */
        .rail {
          display: flex;
          gap: 12px;
          height: 280px;
        }

        .panel {
          position: relative;
          flex: 1;
          min-width: 0;
          border: 0;
          border-radius: 14px;
          padding: 0;
          overflow: hidden;
          cursor: pointer;
          text-align: left;
          font: inherit;
          color: #ffffff;
          background: linear-gradient(170deg, #0d4177, var(--deep));
          transition: flex-grow 0.6s cubic-bezier(0.65, 0, 0.2, 1), background 0.4s;
        }

        .panel.expanded {
          flex: 4.5;
          background: linear-gradient(150deg, #1259b8, #07345c 70%);
        }

        .panel:hover:not(.expanded) {
          background: linear-gradient(170deg, #12529a, #07345c);
        }

        .panel:focus-visible {
          outline: 3px solid var(--blue);
          outline-offset: 3px;
        }

        /* Collapsed vertical text */
        .vt {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 20px;
          display: flex;
          justify-content: center;
          transition: opacity 0.35s;
        }

        .vt span {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          font-size: 14px;
          font-weight: 500;
          color: #cfe0f5;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }

        .panel.expanded .vt {
          opacity: 0;
          pointer-events: none;
        }

        /* Glowing indicator dot */
        .dot {
          position: absolute;
          top: 18px;
          left: 50%;
          width: 8px;
          height: 8px;
          margin-left: -4px;
          border-radius: 50%;
          background: var(--sky);
          opacity: 0.8;
          transition: opacity 0.3s;
          animation: scBeat 2.4s ease-in-out infinite;
        }

        .panel.expanded .dot {
          opacity: 0;
        }

        @keyframes scBeat {
          50% {
            transform: scale(1.7);
            opacity: 0.3;
          }
        }

        /* Expanded content body */
        .body {
          position: absolute;
          left: 0;
          bottom: 0;
          width: min(520px, 100%);
          padding: 0 32px 26px;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.3s, transform 0.3s;
        }

        .panel.expanded .body {
          opacity: 1;
          transform: none;
          transition: opacity 0.5s 0.25s, transform 0.5s 0.25s;
        }

        .body h4 {
          margin: 0 0 8px;
          font-size: clamp(20px, 2.2vw, 26px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
        }

        .body p {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          color: #d6e6f8;
          max-width: 48ch;
        }

        /* Glow effect */
        .glow {
          position: absolute;
          right: -120px;
          top: -120px;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(110, 185, 255, 0.45), transparent 65%);
          opacity: 0;
          transition: opacity 0.6s;
        }

        .panel.expanded .glow {
          opacity: 1;
          animation: scDrift 7s ease-in-out infinite alternate;
        }

        @keyframes scDrift {
          to {
            transform: translate(-40px, 60px);
          }
        }

        /* Progress bottom bar */
        .bar {
          position: absolute;
          left: 0;
          bottom: 0;
          height: 4px;
          width: 100%;
          background: var(--sky);
          transform: scaleX(0);
          transform-origin: left;
        }

        .panel.expanded .bar {
          animation: scBar 6s linear forwards;
        }

        .rail.paused .bar {
          animation-play-state: paused !important;
        }

        @keyframes scBar {
          to {
            transform: scaleX(1);
          }
        }

        /* Manuals / Documents */
        .docs {
          margin-top: 72px;
        }

        .doclist {
          border-top: 1px solid var(--line);
        }

        .doc {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 12px;
          border-bottom: 1px solid var(--line);
          color: var(--ink);
          text-decoration: none;
          overflow: hidden;
          isolation: isolate;
          transition: color 0.4s, padding 0.4s;
        }

        .doc::before {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--navy);
          transform: scaleY(0);
          transform-origin: bottom;
          transition: transform 0.45s cubic-bezier(0.65, 0, 0.2, 1);
          z-index: -1;
        }

        .doc:hover,
        .doc:focus-visible {
          color: #ffffff;
          padding-left: 28px;
          padding-right: 28px;
          outline: none;
        }

        .doc:hover::before,
        .doc:focus-visible::before {
          transform: scaleY(1);
        }

        .doc strong {
          font-size: clamp(19px, 2.2vw, 28px);
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        .doc-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          font-weight: 500;
          color: var(--mute);
          transition: color 0.4s;
        }

        .doc:hover .doc-meta,
        .doc:focus-visible .doc-meta {
          color: #cfe0f5;
        }

        .doc-meta svg {
          width: 22px;
          height: 22px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
          transition: transform 0.35s;
        }

        .doc:hover .doc-meta svg {
          transform: translateY(4px);
        }

        @media (max-width: 860px) {
          .sc-overview-root {
            padding: 20px 0 48px;
          }
          .rail {
            display: flex;
            flex-direction: row;
            gap: 6px;
            height: 240px;
            width: 100%;
          }
          .panel {
            flex: 1;
            min-width: 28px;
            border-radius: 12px;
            transition: flex-grow 0.5s cubic-bezier(0.65, 0, 0.2, 1), background 0.4s;
          }
          .panel.expanded {
            flex: 4.8;
            min-width: 170px;
          }
          .vt {
            bottom: 14px;
          }
          .vt span {
            writing-mode: vertical-rl;
            transform: rotate(180deg);
            font-size: 11px;
            letter-spacing: 0;
          }
          .dot {
            top: 14px;
            width: 6px;
            height: 6px;
            margin-left: -3px;
          }
          .body {
            padding: 0 16px 16px;
            width: 100%;
          }
          .body h4 {
            margin: 0 0 6px;
            font-size: clamp(15px, 3.8vw, 20px);
            line-height: 1.2;
          }
          .body p {
            font-size: clamp(11.5px, 2.8vw, 13px);
            line-height: 1.45;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sc-overview-root * {
            animation: none !important;
            transition: none !important;
          }
          .lead-word {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="wrap">
        {/* Animated Lead Paragraph */}
        <p className="lead" id="sc-lead">
          {leadText.split(" ").map((word, i) => (
            <span
              key={i}
              className="lead-word"
              style={{ animationDelay: `${i * 18}ms` }}
            >
              {word}
            </span>
          ))}
        </p>

        {/* Customizable features expandable rail */}
        <h3 className="sub">Customizable features:</h3>
        <div
          className={`rail ${isPaused ? "paused" : ""}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {features.map((item, idx) => {
            const isExpanded = activeIndex === idx;
            return (
              <button
                key={item.title}
                type="button"
                className={`panel ${isExpanded ? "expanded" : ""}`}
                aria-expanded={isExpanded}
                onMouseEnter={() => handleSelect(idx)}
                onFocus={() => handleSelect(idx)}
                onClick={() => handleSelect(idx)}
              >
                <i className="glow" />
                <i
                  className="dot"
                  style={{ animationDelay: `${idx * 0.3}s` }}
                />
                <div className="vt">
                  <span>{item.title}</span>
                </div>
                <div className="body">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
                <i key={isExpanded ? `bar-${idx}-${activeIndex}` : undefined} className="bar" />
              </button>
            );
          })}
        </div>

        {/* Specification and Manuals */}
        <div className="docs">
          <h3 className="sub">SPRAYCOPTOR&apos;s Specification and Manuals:</h3>
          <div className="doclist">
            {documents.map((doc) => (
              <a
                key={doc.title}
                className="doc"
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>{doc.title}</strong>
                <span className="doc-meta">
                  Download PDF{" "}
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

