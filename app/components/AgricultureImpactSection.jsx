"use client";

import { useState, useEffect, useRef } from "react";
import "./AgricultureImpactSection.css";

const impactStats = [
  {
    icon: "♙",
    label: "Farmers Reached",
    value: "5.5",
    suffix: " Lakh+",
    description: "Reached through spraying, advisory & support.",
  },
  {
    icon: "⚑",
    label: "Drones & Operators",
    value: "250",
    suffix: "+ Deployed",
    description: "Across field operations for faster agricultural service.",
  },
  {
    icon: "♧",
    label: "Water Saved",
    value: "30",
    suffix: " Million+",
    description: "Litres saved through precision drone spraying.",
  },
  {
    icon: "▦",
    label: "Active Presence",
    value: "6",
    suffix: " Active States",
    description:
      "Strong operational presence across key agricultural regions.",
  },
];

export default function AgricultureImpactSection() {
  const [seconds, setSeconds] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    const handleTimeUpdate = () => {
      if (video && !isNaN(video.currentTime)) {
        const sec = Math.floor(video.currentTime) % 25;
        setSeconds(sec);
      }
    };

    if (video) {
      video.addEventListener("timeupdate", handleTimeUpdate);
    }

    // Interval ensuring it ticks every second even before video loads or if autoplay lags
    const timer = setInterval(() => {
      if (!video || video.paused) {
        setSeconds((prev) => (prev >= 24 ? 0 : prev + 1));
      }
    }, 1000);

    return () => {
      if (video) video.removeEventListener("timeupdate", handleTimeUpdate);
      clearInterval(timer);
    };
  }, []);

  const formatTimer = (total) => {
    const hrs = "00";
    const mins = "00";
    const secs = String(total).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <section className="impact-section" aria-labelledby="impact-title">
      <div className="impact-container">
        <header className="impact-header">
          <h2 id="impact-title">
            Driving Measurable Impact
            <span>Across Indian Farms</span>
          </h2>
          <p>
            Technology, infrastructure, and trust powering measurable
            agricultural impact across India.
          </p>
        </header>

        <div className="impact-video-frame">
          <video
            ref={videoRef}
            aria-label="Aerial video of Indian farmland"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/agriculture.webp"
          >
            <source src="/Indian-Farms.mp4" type="video/mp4" />
          </video>

          <div className="impact-video-overlay" />

          <div className="impact-rec" aria-label="Recording">
            <span className="rec-dot" />
            REC {formatTimer(seconds)}
          </div>

          <div className="impact-camera-status" aria-hidden="true">
            ◈ &nbsp; ▥ &nbsp; 98%
          </div>

          <span className="impact-corner top-left" aria-hidden="true" />
          <span className="impact-corner top-right" aria-hidden="true" />
          <span className="impact-corner bottom-left" aria-hidden="true" />
          <span className="impact-corner bottom-right" aria-hidden="true" />

          <div className="impact-reticle" aria-hidden="true">
            <span />
          </div>

          <div className="impact-stats-grid">
            {impactStats.map((stat) => (
              <article className="impact-stat-card" key={stat.label}>
                <div className="impact-stat-label">
                  <span className="impact-stat-icon" aria-hidden="true">
                    {stat.icon}
                  </span>
                  <h3>{stat.label}</h3>
                </div>

                <div className="impact-stat-value">
                  {stat.value}
                  <small>{stat.suffix}</small>
                </div>

                <p>{stat.description}</p>
              </article>
            ))}
          </div>

          <div className="impact-camera-footer" aria-hidden="true">
            ALT 120m
            <br />
            SPD 2.6m/s
          </div>

          <div className="impact-camera-footer right" aria-hidden="true">
            RES 4K
            <br />
            ISO 100
          </div>
        </div>
      </div>
    </section>
  );
}
