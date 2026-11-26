// Recriação vetorial do selo da Raiz Jiu-Jitsu (círculo, "R" e raízes).
// Para usar a logo oficial, substitua por <img src="/logo.png" /> em public/.
export default function Logo({ size = 56, className = '' }) {
  const rays = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2
    const r1 = 54
    const r2 = i % 2 ? 59 : 62
    return (
      <line
        key={i}
        x1={60 + Math.cos(a) * r1}
        y1={60 + Math.sin(a) * r1}
        x2={60 + Math.cos(a) * r2}
        y2={60 + Math.sin(a) * r2}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    )
  })

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="-4 -4 128 128"
      role="img"
      aria-label="Logo Raiz Jiu-Jitsu"
    >
      <g className="logo-rays">{rays}</g>
      <circle cx="60" cy="60" r="49" fill="#111" stroke="var(--red)" strokeWidth="3" />
      <defs>
        <path id="logo-arc" d="M 22 60 A 38 38 0 0 1 98 60" />
      </defs>
      <text fill="#fff" fontSize="10" fontWeight="800" letterSpacing="2.2">
        <textPath href="#logo-arc" startOffset="50%" textAnchor="middle">
          RAIZ JIU JITSU
        </textPath>
      </text>
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fontSize="44"
        fontWeight="900"
        fill="#fff"
        fontFamily="'Archivo Black', 'Arial Black', sans-serif"
      >
        R
      </text>
      <g stroke="var(--red)" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M60 80 C60 88 52 92 44 96" />
        <path d="M60 80 C60 90 66 94 76 97" />
        <path d="M60 82 C58 92 60 98 58 104" />
        <path d="M52 91 C48 92 44 90 40 88" />
        <path d="M68 92 C72 92 76 90 80 87" />
      </g>
    </svg>
  )
}
