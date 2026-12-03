"use client";

import { useEffect, useRef, useState, useMemo } from "react";

const items = [
  {
    title: "Our Vision",
    text: "To create innovative, sustainable drone solutions that transform industries and improve lives through accessible, impactful technology.",
  },
  {
    title: "Our Mission",
    text: "To lead in unmanned vehicle technology with innovative, sustainable solutions for faster, more reliable industries.",
  },
];

function splitIntoLines(text, maxChars = 34) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  words.forEach((w) => {
    if ((cur + " " + w).trim().length > maxChars) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  });
  if (cur) lines.push(cur);
  return lines;
}

export default function VisionMissionSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const duration = 6000;

  const processedItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        lines: splitIntoLines(item.text, 34),
      })),
    []
  );

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      setActiveTab((prev) => (prev + 1) % items.length);
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeTab, isPaused]);

  const handleSelect = (index) => {
    setActiveTab(index);
  };

  return (
    <section id="sc-vm2" aria-label="Our vision and mission">
      <style jsx>{`
        #sc-vm2 {
          --navy: #07345c;
          --sky: #7dd3fc;
          --dur: 6s;
          font-family: var(--font-space-grotesk), "Space Grotesk", system-ui, sans-serif;
          background: var(--navy);
          color: #ffffff;
          padding: 100px 0;
          overflow: hidden;
        }

        #sc-vm2 * {
          box-sizing: border-box;
        }

        #sc-vm2 .wrap {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 70px;
          align-items: center;
        }

        #sc-vm2 .tabs {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        #sc-vm2 .tab {
          position: relative;
          display: block;
          width: fit-content;
          max-width: 100%;
          padding: 4px 0 14px;
          border: 0;
          background: none;
          cursor: pointer;
          font: inherit;
          text-align: left;
          font-size: clamp(44px, 6.8vw, 100px);
          line-height: 1;
          font-weight: 700;
          letter-spacing: -0.035em;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(207, 224, 245, 0.55);
          background-image: linear-gradient(90deg, #ffffff, #ffffff);
          background-repeat: no-repeat;
          background-size: 0% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          transition: background-size 0.9s cubic-bezier(0.65, 0, 0.2, 1),
            -webkit-text-stroke-color 0.4s;
        }

        #sc-vm2 .tab:hover {
          -webkit-text-stroke-color: #ffffff;
        }

        #sc-vm2 .tab[aria-selected="true"] {
          background-size: 100% 100%;
          -webkit-text-stroke-color: #ffffff;
        }

        #sc-vm2 .tab:focus-visible {
          outline: 3px solid var(--sky);
          outline-offset: 6px;
          border-radius: 6px;
        }

        #sc-vm2 .tab::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          height: 3px;
          width: 100%;
          background: var(--sky);
          border-radius: 3px;
          transform: scaleX(0);
          transform-origin: left;
        }

        #sc-vm2 .tab[aria-selected="true"]::after {
          animation: scProg 6s linear forwards;
        }

        #sc-vm2 .paused .tab::after {
          animation-play-state: paused !important;
        }

        @keyframes scProg {
          to {
            transform: scaleX(1);
          }
        }

        #sc-vm2 .stage {
          position: relative;
          min-height: 230px;
          padding-left: 34px;
          border-left: 2px solid rgba(143, 208, 255, 0.3);
        }

        #sc-vm2 .stage::before {
          content: "";
          position: absolute;
          left: -2px;
          top: 0;
          width: 2px;
          height: 38%;
          background: var(--sky);
          transition: transform 0.8s cubic-bezier(0.65, 0, 0.2, 1);
          transform: translateY(var(--ty, 0%));
        }

        #sc-vm2 .pane {
          position: absolute;
          inset: 0 0 auto 34px;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.01s 0.8s, visibility 0s 0.8s;
        }

        #sc-vm2 .pane.on {
          position: relative;
          inset: auto;
          opacity: 1;
          visibility: visible;
          transition: none;
        }

        #sc-vm2 .pane h3 {
          margin: 0 0 16px;
          font-size: 20px;
          font-weight: 700;
          color: var(--sky);
          overflow: hidden;
        }

        #sc-vm2 .pane p {
          margin: 0;
          max-width: 40ch;
          font-size: clamp(20px, 2.1vw, 27px);
          line-height: 1.55;
          color: #e6f0fb;
          font-weight: 500;
        }

        #sc-vm2 .pane .ln {
          display: block;
          overflow: hidden;
        }

        #sc-vm2 .pane .ln > span,
        #sc-vm2 .pane h3 > span {
          display: inline-block;
          transform: translateY(105%);
        }

        #sc-vm2 .pane.on .ln > span,
        #sc-vm2 .pane.on h3 > span {
          animation: scRise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          animation-delay: calc(var(--i) * 0.09s + 0.15s);
        }

        @keyframes scRise {
          to {
            transform: none;
          }
        }

        @media (max-width: 860px) {
          #sc-vm2 {
            padding: 60px 0;
          }
          #sc-vm2 .wrap {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          #sc-vm2 .stage {
            min-height: 0;
            padding-left: 22px;
          }
          #sc-vm2 .pane {
            left: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #sc-vm2 * {
            animation: none !important;
            transition: none !important;
          }
          #sc-vm2 .pane .ln > span,
          #sc-vm2 .pane h3 > span {
            transform: none !important;
          }
        }
      `}</style>

      <div
        className={`wrap ${isPaused ? "paused" : ""}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="tabs" role="tablist">
          {processedItems.map((item, idx) => {
            const isSelected = activeTab === idx;
            return (
              <button
                key={item.title}
                type="button"
                className="tab"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => handleSelect(idx)}
                onClick={() => handleSelect(idx)}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <div
          className="stage"
          style={{ "--ty": `${activeTab * 162}%` }}
          aria-live="polite"
        >
          {processedItems.map((item, idx) => {
            const isOn = activeTab === idx;
            return (
              <div
                key={`${item.title}-${isOn ? activeTab : "off"}`}
                className={`pane ${isOn ? "on" : ""}`}
                role="tabpanel"
              >
                <h3>
                  <span style={{ "--i": 0 }}>{item.title}</span>
                </h3>
                <p>
                  {item.lines.map((line, i) => (
                    <span key={i} className="ln">
                      <span style={{ "--i": i + 1 }}>{line}</span>
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

