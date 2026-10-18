// Line-art lotus, echoing the mandala murals in the Dedeane yoga hall
export default function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" strokeWidth={0.8} className={className} aria-hidden>
      <path d="M60 8C71 24 71 46 60 62C49 46 49 24 60 8Z" />
      <path d="M60 62C46 52 36 37 37 20C49 26 58 41 60 62Z" />
      <path d="M60 62C74 52 84 37 83 20C71 26 62 41 60 62Z" />
      <path d="M60 62C40 61 22 51 13 36C30 33 48 43 60 62Z" />
      <path d="M60 62C80 61 98 51 107 36C90 33 72 43 60 62Z" />
      <path d="M60 62C38 67 18 63 4 52C22 47 44 52 60 62Z" />
      <path d="M60 62C82 67 102 63 116 52C98 47 76 52 60 62Z" />
      <path d="M28 72Q60 82 92 72" />
      <path d="M40 78Q60 84 80 78" />
      <circle cx="60" cy="4" r="1.2" />
    </svg>
  );
}
