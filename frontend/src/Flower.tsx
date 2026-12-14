export default function Flower({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 60"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 36} 30 30)`}>
          <path
            d="M30 26C24 21 22 13 30 4C38 13 36 21 30 26Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M30 9Q27 17 30 23" stroke="currentColor" strokeWidth=".8" />
        </g>
      ))}
      <circle cx="30" cy="30" r="5" fill="currentColor" />
    </svg>
  )
}
