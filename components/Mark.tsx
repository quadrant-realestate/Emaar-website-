// Logo mark: an arch (the community's signature shape) holding an eight-point star.
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mark ${className}`.trim()} viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 46V22C5 11 11.5 3 20 3s15 8 15 19v24H5Z" />
      <path d="M15 17h10v10H15Z" />
      <path d="M20 14l8 8-8 8-8-8 8-8Z" />
    </svg>
  );
}
