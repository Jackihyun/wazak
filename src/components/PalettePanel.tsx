import { CORE_BEADS, ENHANCER_BEADS } from '../data/beads'

type PalettePanelProps = {
  selectedCounts: Record<string, number>
  totalCore: number
  totalEnhancer: number
  totalSelected: number
  onAddBead: (beadId: string) => void
  onRemoveBead: (beadId: string) => void
}

type BeadRowProps = {
  title: string
  beadIds: {
    id: string
    label: string
    hex: string
    enhancer?: boolean
  }[]
  selectedCounts: Record<string, number>
  onAddBead: (beadId: string) => void
  onRemoveBead: (beadId: string) => void
}

const PEARL_ENHANCERS = new Set(['enh-pearl', 'enh-champagne', 'enh-lilac', 'enh-rose'])

const enhancerBackground = (beadId: string, hex: string) => {
  if (PEARL_ENHANCERS.has(beadId)) {
    return `radial-gradient(circle at 28% 24%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 34%), radial-gradient(circle at 66% 30%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 12%), radial-gradient(circle at 44% 62%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 8%), radial-gradient(circle at 73% 58%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 10%), radial-gradient(circle at 30% 74%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 12%), ${hex}`
  }

  return `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 42%), ${hex}`
}

const enhancerShadow = (beadId: string) => {
  if (PEARL_ENHANCERS.has(beadId)) {
    return 'inset -10px -10px 14px rgba(0,0,0,0.24), inset 10px 10px 16px rgba(255,255,255,0.52), 0 0 0 1px rgba(255,255,255,0.25)'
  }

  return 'inset -8px -8px 12px rgba(0,0,0,0.2), inset 8px 8px 14px rgba(255,255,255,0.36)'
}

function BeadRow({ title, beadIds, selectedCounts, onAddBead, onRemoveBead }: BeadRowProps) {
  return (
    <section className="mt-6 first:mt-0">
      <h2 className="m-0 text-[clamp(1.4rem,3vw,2rem)] font-medium text-[#707178]">{title}</h2>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-3 md:grid-cols-[repeat(7,minmax(96px,112px))] md:justify-start">
        {beadIds.map((bead) => {
          const count = selectedCounts[bead.id] ?? 0

          return (
            <div className="flex flex-col items-center gap-2" key={bead.id}>
              <button
                type="button"
                className="h-14 w-14 rounded-full border-0 transition hover:-translate-y-0.5 md:h-16 md:w-16"
                onClick={() => onAddBead(bead.id)}
                style={{
                  background: bead.enhancer ? enhancerBackground(bead.id, bead.hex) : bead.hex,
                  boxShadow: bead.enhancer
                    ? enhancerShadow(bead.id)
                    : 'inset -8px -8px 12px rgba(0,0,0,0.2), inset 8px 8px 14px rgba(255,255,255,0.28)',
                }}
                aria-label={`Add ${bead.label}`}
              />
              <div className="flex items-center gap-1.5 text-[#595a5f]">
                <button
                  type="button"
                  className="h-[1.65rem] w-[1.65rem] cursor-pointer rounded-[0.3rem] border border-[#c4c4c8] bg-white disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => onRemoveBead(bead.id)}
                  disabled={count === 0}
                  aria-label={`Remove ${bead.label}`}
                >
                  -
                </button>
                <span className="min-w-5 text-center font-semibold">{count}</span>
                <button
                  type="button"
                  className="h-[1.65rem] w-[1.65rem] cursor-pointer rounded-[0.3rem] border border-[#c4c4c8] bg-white"
                  onClick={() => onAddBead(bead.id)}
                  aria-label={`Add ${bead.label}`}
                >
                  +
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function PalettePanel({
  selectedCounts,
  totalCore,
  totalEnhancer,
  totalSelected,
  onAddBead,
  onRemoveBead,
}: PalettePanelProps) {
  return (
    <section className="px-4 py-5 md:px-8 md:py-6">
      <BeadRow
        title="Core Colors (3 Recommended)"
        beadIds={CORE_BEADS.map((bead) => ({ id: bead.id, label: bead.label, hex: bead.hex }))}
        selectedCounts={selectedCounts}
        onAddBead={onAddBead}
        onRemoveBead={onRemoveBead}
      />
      <BeadRow
        title="Enhancers"
        beadIds={ENHANCER_BEADS.map((bead) => ({
          id: bead.id,
          label: bead.label,
          hex: bead.hex,
          enhancer: true,
        }))}
        selectedCounts={selectedCounts}
        onAddBead={onAddBead}
        onRemoveBead={onRemoveBead}
      />

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full border border-[#d2d2d6] px-2.5 py-1.5 text-sm text-[#65666c]">
          Core {totalCore}
        </span>
        <span className="rounded-full border border-[#d2d2d6] px-2.5 py-1.5 text-sm text-[#65666c]">
          Enhancer {totalEnhancer}
        </span>
        <span className="rounded-full border border-[#d2d2d6] px-2.5 py-1.5 text-sm text-[#65666c]">
          Total {totalSelected}
        </span>
      </div>
    </section>
  )
}
