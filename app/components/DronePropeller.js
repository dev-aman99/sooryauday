export default function DronePropeller({ className = "", style = {} }) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Semi-transparent rotor motion disk */}
      <circle
        cx="0"
        cy="0"
        r="44"
        fill="rgba(15, 23, 42, 0.14)"
        stroke="rgba(255, 255, 255, 0.3)"
        strokeWidth="0.8"
      />
      {/* Center motor hub */}
      <circle cx="0" cy="0" r="4.5" fill="#1e293b" />
      {/* Two propeller blades */}
      <g fill="#0f172a" opacity="0.88">
        <path d="M 0 -5 C 5 -15 10 -34 3 -44 C -3 -38 -5 -18 -3 -5 Z" />
        <path d="M 0 5 C -5 15 -10 34 -3 44 C 3 38 5 18 3 5 Z" />
      </g>
      {/* Center highlight */}
      <circle cx="0" cy="0" r="1.8" fill="#cbd5e1" />
    </svg>
  );
}
