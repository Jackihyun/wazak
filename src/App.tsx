import { useMemo, useState } from 'react'
import { BottomActions } from './components/BottomActions'
import { ModeTabs } from './components/ModeTabs'
import { PalettePanel } from './components/PalettePanel'
import { TopBar } from './components/TopBar'
import { TryOnCameraModal } from './components/TryOnCameraModal'
import { VisualStage } from './components/VisualStage'
import { CORE_BEADS, ENHANCER_BEADS } from './data/beads'
import type { Tab } from './types/wazak'
import { applyEnhancers, clamp, mixCoreColor, rgbToHex, toRgba } from './utils/colorMix'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('beads')
  const [selectedCounts, setSelectedCounts] = useState<Record<string, number>>({})
  const [selectionOrder, setSelectionOrder] = useState<string[]>([])
  const [cameraOpen, setCameraOpen] = useState(false)

  const coreEntries = useMemo(
    () =>
      CORE_BEADS.map((bead) => ({ bead, count: selectedCounts[bead.id] ?? 0 })).filter(
        (entry) => entry.count > 0,
      ),
    [selectedCounts],
  )

  const enhancerEntries = useMemo(
    () =>
      ENHANCER_BEADS.map((bead) => ({ bead, count: selectedCounts[bead.id] ?? 0 })).filter(
        (entry) => entry.count > 0,
      ),
    [selectedCounts],
  )

  const coreMixed = useMemo(() => mixCoreColor(coreEntries), [coreEntries])
  const enhanced = useMemo(() => applyEnhancers(coreMixed, enhancerEntries), [coreMixed, enhancerEntries])

  const totalCore = coreEntries.reduce((acc, entry) => acc + entry.count, 0)
  const totalEnhancer = enhancerEntries.reduce((acc, entry) => acc + entry.count, 0)
  const totalSelected = selectionOrder.length
  const finalHex = rgbToHex(enhanced.color)

  const previewSwatchStyle = useMemo(() => {
    const brightAlpha = clamp(0.16 + enhanced.finish.shine * 0.22, 0.15, 0.42)
    const sparkleAlpha = clamp(0.08 + enhanced.finish.sparkle * 0.16, 0.08, 0.32)
    const shadeAlpha = clamp(0.12 + enhanced.finish.matte * 0.2, 0.12, 0.4)
    const pearlDust = clamp((enhanced.finish.sparkle - 0.35) * 0.5, 0, 0.28)
    const pearlLayer =
      pearlDust > 0
        ? `radial-gradient(circle at 26% 40%, rgba(255,255,255,${pearlDust}) 0%, rgba(255,255,255,0) 4%), radial-gradient(circle at 38% 70%, rgba(255,255,255,${pearlDust * 0.9}) 0%, rgba(255,255,255,0) 3%), radial-gradient(circle at 58% 30%, rgba(255,255,255,${pearlDust * 0.85}) 0%, rgba(255,255,255,0) 4%), radial-gradient(circle at 72% 52%, rgba(255,255,255,${pearlDust * 0.75}) 0%, rgba(255,255,255,0) 3%), `
        : ''

    return {
      background: `${pearlLayer}radial-gradient(circle at 28% 22%, rgba(255,255,255,${brightAlpha}) 0%, rgba(255,255,255,0) 32%), radial-gradient(circle at 72% 72%, rgba(0,0,0,${shadeAlpha}) 0%, rgba(0,0,0,0) 44%), radial-gradient(circle at 58% 44%, rgba(255,255,255,${sparkleAlpha}) 0%, rgba(255,255,255,0) 62%), ${toRgba(
        enhanced.color,
        1,
      )}`,
      boxShadow: `inset 0 8px 22px rgba(255,255,255,${clamp(
        enhanced.finish.shine * 0.26,
        0.05,
        0.26,
      )}), inset 0 -18px 26px rgba(0,0,0,${shadeAlpha}), 0 18px 30px rgba(0,0,0,0.15)`,
    }
  }, [enhanced.color, enhanced.finish])

  const handleAddBead = (beadId: string) => {
    setSelectedCounts((prev) => ({ ...prev, [beadId]: (prev[beadId] ?? 0) + 1 }))
    setSelectionOrder((prev) => [...prev, beadId])
  }

  const handleRemoveBead = (beadId: string) => {
    setSelectedCounts((prev) => {
      const next = { ...prev }
      next[beadId] = Math.max(0, (next[beadId] ?? 0) - 1)
      if (next[beadId] === 0) {
        delete next[beadId]
      }
      return next
    })

    setSelectionOrder((prev) => {
      const index = prev.lastIndexOf(beadId)
      if (index === -1) {
        return prev
      }
      return [...prev.slice(0, index), ...prev.slice(index + 1)]
    })
  }

  const resetSelection = () => {
    setSelectedCounts({})
    setSelectionOrder([])
  }

  const downloadRecipe = () => {
    const recipe = {
      createdAt: new Date().toISOString(),
      finalColor: finalHex,
      totals: {
        core: totalCore,
        enhancer: totalEnhancer,
        beads: totalSelected,
      },
      core: coreEntries.map((entry) => ({
        id: entry.bead.id,
        name: entry.bead.label,
        hex: entry.bead.hex,
        count: entry.count,
        ratio: totalCore ? Number(((entry.count / totalCore) * 100).toFixed(1)) : 0,
      })),
      enhancer: enhancerEntries.map((entry) => ({
        id: entry.bead.id,
        name: entry.bead.label,
        hex: entry.bead.hex,
        count: entry.count,
      })),
    }

    const blob = new Blob([JSON.stringify(recipe, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `wazak-recipe-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1160px] px-4 pb-6 pt-5 text-[#14151b]">
      <TopBar onReset={resetSelection} />

      <main className="overflow-hidden rounded-[1.2rem] border border-[#d8d8dc] bg-[linear-gradient(160deg,#f7f7f7_0%,#eae9ee_100%)] shadow-[0_20px_35px_rgba(0,0,0,0.08)]">
        <VisualStage
          selectionOrder={selectionOrder}
          finalHex={finalHex}
          previewSwatchStyle={previewSwatchStyle}
        />

        <ModeTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab !== 'beads' ? (
          <section className="px-4 py-10 text-[#6f7076]">
            <p>{activeTab === 'keyring' ? 'Keyring options coming soon.' : 'Hot picks coming soon.'}</p>
          </section>
        ) : (
          <PalettePanel
            selectedCounts={selectedCounts}
            totalCore={totalCore}
            totalEnhancer={totalEnhancer}
            totalSelected={totalSelected}
            onAddBead={handleAddBead}
            onRemoveBead={handleRemoveBead}
          />
        )}
      </main>

      <BottomActions onTryOn={() => setCameraOpen(true)} onExportRecipe={downloadRecipe} />

      <TryOnCameraModal
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        tint={enhanced.color}
        finish={enhanced.finish}
        finalHex={finalHex}
        onDownloadRecipe={downloadRecipe}
      />
    </div>
  )
}

export default App
