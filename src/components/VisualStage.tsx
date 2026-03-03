import type { CSSProperties } from 'react'
import { ALL_BEADS, TUBE_SLOTS } from '../data/beads'

type VisualStageProps = {
  selectionOrder: string[]
  finalHex: string
  previewSwatchStyle: CSSProperties
}

export function VisualStage({ selectionOrder, finalHex, previewSwatchStyle }: VisualStageProps) {
  const tubeVisible = selectionOrder.slice(-TUBE_SLOTS)

  return (
    <section className="grid min-h-[330px] grid-cols-2 items-center px-4 py-5 md:min-h-[430px] md:px-8 md:py-8">
      <div className="mx-auto flex w-[138px] flex-col items-center" aria-label="Selected beads in tube">
        <div className="h-4 w-[106px] rounded-t-[10px] border border-[#b9bbc1] bg-[linear-gradient(180deg,#e8e9eb,#cbccd0)]" />
        <div className="flex h-[248px] w-[104px] flex-col-reverse items-center justify-start gap-0.5 rounded-[20px] border-x-2 border-[#b8b9be] bg-[linear-gradient(95deg,rgba(255,255,255,0.66),rgba(198,199,203,0.4))] px-0 py-2.5">
          {Array.from({ length: TUBE_SLOTS }).map((_, index) => {
            const beadId = tubeVisible[index]
            const bead = beadId ? ALL_BEADS.find((item) => item.id === beadId) : null

            return (
              <div className="grid h-[34px] w-[34px] place-items-center" key={index}>
                {bead ? (
                  <span
                    className="h-[31px] w-[31px] rounded-full"
                    style={{
                      background: bead.hex,
                      boxShadow:
                        'inset -6px -6px 12px rgba(0,0,0,0.18), inset 6px 6px 10px rgba(255,255,255,0.32)',
                    }}
                  />
                ) : (
                  <span className="grid h-[31px] w-[31px] place-items-center rounded-full bg-[linear-gradient(160deg,#e1e2e6,#c8c9cd)] text-[1.1rem] font-bold text-[#8a8c92]">
                    +
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="h-[66px] w-[82px] rounded-b-[18px] border border-[#b9bbc1] bg-[linear-gradient(180deg,#dbdce0,#bdc0c8)]" />
      </div>

      <div className="justify-self-center text-center">
        <div
          className="h-[min(44vw,250px)] w-[min(44vw,250px)] rounded-full md:h-[300px] md:w-[300px]"
          style={previewSwatchStyle}
        />
        <p className="mb-0 mt-3.5 tracking-[0.01em] text-[#595a5f]">Final blend {finalHex}</p>
      </div>
    </section>
  )
}
