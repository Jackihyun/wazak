type TopBarProps = {
  onReset: () => void
}

export function TopBar({ onReset }: TopBarProps) {
  return (
    <header className="mb-5 flex items-center justify-between">
      <h1 className="m-0 font-[var(--font-display)] text-[clamp(2rem,6vw,2.8rem)] leading-[0.95] tracking-[0.02em] text-[#d2499e]">
        WAZAK
      </h1>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-full border-0 bg-transparent text-[#14151b] transition hover:bg-white/60"
          onClick={onReset}
          aria-label="Reset beads"
        >
          <span className="block h-7 w-7">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M20 10a8 8 0 1 0 2.35 5.65" />
              <path d="M20 4v6h-6" />
            </svg>
          </span>
        </button>
        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-full border-0 bg-transparent text-[#14151b] transition hover:bg-white/60"
          aria-label="Close simulator"
        >
          <span className="block h-7 w-7">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="m4 4 16 16" />
              <path d="M20 4 4 20" />
            </svg>
          </span>
        </button>
      </div>
    </header>
  )
}
