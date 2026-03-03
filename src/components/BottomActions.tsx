type BottomActionsProps = {
  onTryOn: () => void
  onExportRecipe: () => void
}

export function BottomActions({ onTryOn, onExportRecipe }: BottomActionsProps) {
  return (
    <footer className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_56px_56px_1fr]">
      <button
        type="button"
        className="min-h-14 cursor-pointer border-2 border-black bg-[#d2499e] px-3 text-[clamp(0.95rem,3vw,1.2rem)] tracking-[0.01em] text-white md:text-[1.55rem]"
        onClick={onTryOn}
      >
        Try On Camera
      </button>
      <button
        type="button"
        className="min-h-14 cursor-pointer border-2 border-black bg-[#d2499e] px-3 text-[clamp(0.95rem,3vw,1.2rem)] tracking-[0.01em] text-white md:text-[1.55rem]"
        onClick={onExportRecipe}
      >
        Export Recipe
      </button>
      <button
        type="button"
        className="order-4 grid min-h-14 cursor-pointer place-items-center border-2 border-black bg-[#8fd7cf] text-[#232323] md:order-3"
        aria-label="Share recipe"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="h-6 w-6"
        >
          <circle cx="6" cy="12" r="2.3" />
          <circle cx="18" cy="6" r="2.3" />
          <circle cx="18" cy="18" r="2.3" />
          <path d="M8 11 16 7" />
          <path d="m8 13 8 4" />
        </svg>
      </button>
      <button
        type="button"
        className="order-5 grid min-h-14 cursor-pointer place-items-center border-2 border-black bg-[#8fd7cf] text-[#232323] md:order-4"
        aria-label="Save recipe"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="h-6 w-6"
        >
          <path d="M6 4h12v16l-6-4-6 4V4z" />
        </svg>
      </button>
      <button
        type="button"
        className="col-span-2 min-h-14 cursor-pointer border-2 border-black bg-[#14151b] px-3 text-[clamp(0.95rem,3vw,1.2rem)] tracking-[0.01em] text-white md:col-span-1 md:text-[1.55rem]"
      >
        Add to Cart
      </button>
    </footer>
  )
}
