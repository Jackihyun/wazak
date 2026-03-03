import { TABS } from '../data/beads'
import type { Tab } from '../types/wazak'

type ModeTabsProps = {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export function ModeTabs({ activeTab, onTabChange }: ModeTabsProps) {
  return (
    <nav className="grid grid-cols-3 border-y border-[#ceced2] bg-[#f8f8f9]" aria-label="Simulator tabs">
      {TABS.map((tab) => (
        <button
          type="button"
          key={tab.id}
          className={`min-h-16 border-0 bg-transparent text-[1.05rem] font-medium text-[#7f8087] ${
            activeTab === tab.id ? 'font-bold text-[#d2499e]' : ''
          }`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
