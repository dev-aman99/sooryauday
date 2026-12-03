"use client";

export default function AnimatedDroneSVG({ className = "" }) {
  return (
    <div className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 240 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-[240px] drop-shadow-[0_12px_24px_rgba(7,52,92,0.15)]"
        style={{
          animation: "droneFloat 4s ease-in-out infinite",
          willChange: "transform",
        }}
        aria-label="Animated drone vector"
        role="img"
      >
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="60%" stopColor="#07345c" />
            <stop offset="100%" stopColor="#031a30" />
          </linearGradient>

          <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#00b0f0" />
          </linearGradient>
        </defs>

        <style>{`
          @keyframes droneFloat {
            0%, 100% { transform: translateY(0px) rotate(-1deg); }
            50% { transform: translateY(-10px) rotate(1.2deg); }
          }
          @keyframes rotorSpin1 {
            0% { transform: scaleX(0.18); }
            100% { transform: scaleX(1); }
          }
          @keyframes rotorSpin2 {
            0% { transform: scaleX(1); }
            100% { transform: scaleX(0.18); }
          }
          @keyframes ledBlink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.25; }
          }
          .ga-rotor-1 {
            transform-box: fill-box;
            transform-origin: center center;
            animation: rotorSpin1 0.08s linear infinite alternate;
          }
          .ga-rotor-2 {
            transform-box: fill-box;
            transform-origin: center center;
            animation: rotorSpin2 0.08s linear infinite alternate;
          }
          .drone-led {
            animation: ledBlink 1.4s ease-in-out infinite;
          }
        `}</style>

        {/* ── Landing Gear (underneath) ── */}
        <g stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Left Leg */}
          <line x1="102" y1="78" x2="90" y2="108" />
          <line x1="75" y1="108" x2="105" y2="108" strokeWidth="3" />
          {/* Right Leg */}
          <line x1="138" y1="78" x2="150" y2="108" />
          <line x1="135" y1="108" x2="165" y2="108" strokeWidth="3" />
        </g>

        {/* ── Carbon Fiber Arms ── */}
        <g stroke="#0f172a" strokeWidth="3.6" strokeLinecap="round">
          {/* Rear Left Arm */}
          <line x1="105" y1="64" x2="48" y2="38" />
          {/* Rear Right Arm */}
          <line x1="135" y1="64" x2="192" y2="38" />
          {/* Front Left Arm */}
          <line x1="104" y1="72" x2="38" y2="92" />
          {/* Front Right Arm */}
          <line x1="136" y1="72" x2="202" y2="92" />
        </g>

        {/* ── Gimbal Camera (Front-bottom) ── */}
        <ellipse cx="120" cy="83" rx="8" ry="7" fill="#0f172a" />
        <circle cx="120" cy="84" r="4" fill="#0284c7" />
        <circle cx="121" cy="83" r="1.5" fill="#ffffff" opacity="0.8" />

        {/* ── Main Drone Fuselage / Canopy ── */}
        {/* Shadow */}
        <ellipse cx="120" cy="74" rx="28" ry="12" fill="#031a30" opacity="0.4" />

        {/* Outer Hull */}
        <path
          d="M94 70 C94 56, 105 50, 120 50 C135 50, 146 56, 146 70 C146 80, 136 84, 120 84 C104 84, 94 80, 94 70 Z"
          fill="url(#bodyGrad)"
          stroke="#0284c7"
          strokeWidth="1.5"
        />

        {/* Sky-blue Aerodynamic Canopy Inset */}
        <path
          d="M102 67 C102 58, 110 54, 120 54 C130 54, 138 58, 138 67 C138 72, 130 75, 120 75 C110 75, 102 72, 102 67 Z"
          fill="url(#accentGrad)"
          opacity="0.95"
        />

        {/* Glossy Top Reflection */}
        <ellipse cx="120" cy="60" rx="10" ry="3.5" fill="#ffffff" opacity="0.45" />

        {/* GPS Mast on top */}
        <line x1="120" y1="50" x2="120" y2="40" stroke="#0f172a" strokeWidth="2" />
        <ellipse cx="120" cy="40" rx="5" ry="2.5" fill="#0f172a" stroke="#00b0f0" strokeWidth="1" />
        <circle cx="120" cy="38.5" r="1.5" fill="#38bdf8" />

        {/* Center Pilot Status LED */}
        <circle cx="120" cy="71" r="2.5" fill="#00b0f0" className="drone-led" />

        {/* ── 4 Rotor Assemblies with Locked In-Place Spinning Wings ── */}

        {/* 1. Rear-Left Rotor (48, 38) */}
        <g id="motor-rl">
          {/* Motion blur disc */}
          <ellipse cx="48" cy="38" rx="28" ry="6.5" fill="#00b0f0" fillOpacity="0.12" stroke="#00b0f0" strokeOpacity="0.3" strokeWidth="0.8" />
          {/* Motor Pod */}
          <ellipse cx="48" cy="38" rx="5" ry="3.5" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          {/* Spinning Propeller Wings (locked on motor) */}
          <g className="ga-rotor-1">
            <ellipse cx="48" cy="38" rx="26" ry="2.6" fill="#07345c" opacity="0.9" />
          </g>
          {/* Red Nav Light */}
          <circle cx="48" cy="41" r="1.8" fill="#ef4444" className="drone-led" />
          <circle cx="48" cy="38" r="1.8" fill="#94a3b8" />
        </g>

        {/* 2. Rear-Right Rotor (192, 38) */}
        <g id="motor-rr">
          <ellipse cx="192" cy="38" rx="28" ry="6.5" fill="#00b0f0" fillOpacity="0.12" stroke="#00b0f0" strokeOpacity="0.3" strokeWidth="0.8" />
          <ellipse cx="192" cy="38" rx="5" ry="3.5" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <g className="ga-rotor-2">
            <ellipse cx="192" cy="38" rx="26" ry="2.6" fill="#07345c" opacity="0.9" />
          </g>
          {/* Green Nav Light */}
          <circle cx="192" cy="41" r="1.8" fill="#22c55e" className="drone-led" />
          <circle cx="192" cy="38" r="1.8" fill="#94a3b8" />
        </g>

        {/* 3. Front-Left Rotor (38, 92) */}
        <g id="motor-fl">
          <ellipse cx="38" cy="92" rx="32" ry="7.5" fill="#00b0f0" fillOpacity="0.14" stroke="#00b0f0" strokeOpacity="0.35" strokeWidth="0.8" />
          <ellipse cx="38" cy="92" rx="6" ry="4" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <g className="ga-rotor-2">
            <ellipse cx="38" cy="92" rx="30" ry="3" fill="#07345c" opacity="0.92" />
          </g>
          {/* Sky-blue Front Nav Light */}
          <circle cx="38" cy="95" r="2" fill="#00b0f0" className="drone-led" />
          <circle cx="38" cy="92" r="2" fill="#cbd5e1" />
        </g>

        {/* 4. Front-Right Rotor (202, 92) */}
        <g id="motor-fr">
          <ellipse cx="202" cy="92" rx="32" ry="7.5" fill="#00b0f0" fillOpacity="0.14" stroke="#00b0f0" strokeOpacity="0.35" strokeWidth="0.8" />
          <ellipse cx="202" cy="92" rx="6" ry="4" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <g className="ga-rotor-1">
            <ellipse cx="202" cy="92" rx="30" ry="3" fill="#07345c" opacity="0.92" />
          </g>
          {/* Sky-blue Front Nav Light */}
          <circle cx="202" cy="95" r="2" fill="#00b0f0" className="drone-led" />
          <circle cx="202" cy="92" r="2" fill="#cbd5e1" />
        </g>
      </svg>
    </div>
  );
}
