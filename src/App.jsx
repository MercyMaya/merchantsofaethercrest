import React, { useState } from 'react'

// Merchants of Aethercrest — Play Screen Wireframe (Mobile‑First)
// ---------------------------------------------------------------
// intent: mobile is king; desktop still looks luxe. zero deps.
// tailwind classes only. my future self can swap in MUI/shadcn later.
// narrator voice (me): keep it tactile, big tap targets, no tiny pain buttons.

// mock data — scaffolding so I can see the shape of the thing
const MOCK_RESOURCES = [
  { id: 'coal', name: 'Coal & Steam Fuel', price: 82, held: 12 },
  { id: 'aether', name: 'Aether Crystals', price: 2460, held: 0 },
  { id: 'clockwork', name: 'Clockwork Components', price: 310, held: 22 },
  { id: 'potions', name: 'Alchemical Tinctures', price: 540, held: 4 },
  { id: 'weapons', name: 'Deck Weapons', price: 1200, held: 1 },
  { id: 'luxury', name: 'Faerie Silk', price: 980, held: 0 },
  { id: 'food', name: 'Skygrain Rations', price: 44, held: 60 },
]

const MOCK_CITIES = [
  'Gearford Haven',
  'Aetherwind Bazaar',
  'Brasshaven',
  'Cloudspire',
  'Skydock Omega',
  'New Dawn',
]

export default function App() {
  // core state
  const [day, setDay] = useState(12) // hush: day 12 looks spicy in a badge
  const [daysTotal] = useState(30)
  const [city, setCity] = useState('Aetherwind Bazaar')
  const [gold, setGold] = useState(12540)
  const [debt, setDebt] = useState(5500)
  const [cargoUsed, setCargoUsed] = useState(96)
  const [cargoMax, setCargoMax] = useState(120)
  const [resources, setResources] = useState(MOCK_RESOURCES)

  // overlays + nav
  const [showEvent, setShowEvent] = useState(false)
  const [showMap, setShowMap] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState('market') // market | ship | services

  // helpers — fake econ for wireframe motion
  const buy = (id, qty) => {
    setGold((g) => Math.max(0, g - 1 * qty)) // money go bye-bye
    setCargoUsed((c) => Math.min(c + qty, cargoMax)) // cargo go up
    setResources((rs) => rs.map((r) => (r.id === id ? { ...r, held: r.held + qty } : r)))
  }
  const sell = (id, qty) => {
    setGold((g) => g + 1 * qty) // money go up (for now)
    setCargoUsed((c) => Math.max(c - qty, 0)) // cargo go down
    setResources((rs) => rs.map((r) => (r.id === id ? { ...r, held: Math.max(0, r.held - qty) } : r)))
  }

  return (
    <div className="min-h-screen bg-[#0E1A1C] text-slate-100 flex flex-col">
      {/* ────────────────────────── HUD ────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-teal-900/40 bg-black/30 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-12 gap-3 items-center">
          {/* emblem + title */}
          <div className="col-span-8 sm:col-span-3 flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 ring-2 ring-teal-300/40 flex items-center justify-center">
              <div className="h-2.5 w-7 bg-white/90 rounded-full" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-teal-300/80">Merchants of</div>
              <div className="text-base sm:text-lg font-semibold text-emerald-200 leading-tight">Aethercrest</div>
            </div>
          </div>

          {/* center status */}
          <div className="col-span-4 sm:col-span-6 text-right sm:text-center">
            <div className="inline-flex items-center gap-2 sm:gap-3">
              <span className="px-2.5 sm:px-3 py-1 rounded-full bg-teal-500/15 text-teal-200 text-[10px] sm:text-xs border border-teal-400/30">Day {day} / {daysTotal}</span>
              <span className="hidden sm:inline text-slate-400">•</span>
              <span className="hidden sm:inline text-lg font-medium text-emerald-200">{city}</span>
            </div>
          </div>

          {/* gold/debt + cargo */}
          <div className="col-span-12 sm:col-span-3 flex justify-between sm:justify-end gap-2 sm:gap-4">
            <HUDStat label="Gold" value={`$${gold.toLocaleString()}`} />
            <HUDStat label="Debt" value={`$${debt.toLocaleString()}`} subtle />
            <CapacityBar used={cargoUsed} max={cargoMax} />
          </div>
        </div>
      </header>

      {/* ─────────────── main content (mobile: tabs) ─────────────── */}
      <main className="max-w-7xl mx-auto w-full flex-1 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* mobile: show only the active tab's panel; desktop: full grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* market */}
          <section className={`col-span-12 ${mobileTab === 'market' ? '' : 'hidden sm:block'} sm:col-span-8`}>
            <Panel title="Market Board" subtitle="Buy low, sell high, don't get pirated">
              <div className="divide-y divide-teal-900/40">
                {resources.map((r) => (
                  <MarketRow key={r.id} resource={r} onBuy={(qty) => buy(r.id, qty)} onSell={(qty) => sell(r.id, qty)} />
                ))}
              </div>
            </Panel>
          </section>

          {/* ship */}
          <aside className={`col-span-12 ${mobileTab === 'ship' ? '' : 'hidden sm:block'} sm:col-span-4 flex flex-col gap-6`}>
            <Panel title="Your Zeppelin" subtitle="Cargo, upgrades, vibes">
              <ShipCard used={cargoUsed} max={cargoMax} />
              <div className="grid grid-cols-2 gap-3 mt-4">
                <PrimaryButton onClick={() => setShowMap(true)} className="py-3">Travel</PrimaryButton>
                <SecondaryButton onClick={() => setShowEvent(true)} className="py-3">Story</SecondaryButton>
                <GhostButton onClick={() => setLogOpen(true)} className="py-3">Log</GhostButton>
                <GhostButton onClick={() => setDebt(Math.max(0, debt - 500))} className="py-3">Pay 500</GhostButton>
              </div>
            </Panel>
          </aside>

          {/* services */}
          <aside className={`col-span-12 ${mobileTab === 'services' ? '' : 'hidden sm:block'} sm:col-span-4`}>
            <Panel title="City Services" subtitle="Banks, outfitters, whispers">
              <div className="flex flex-wrap gap-2">
                {MOCK_CITIES.map((c) => (
                  <button key={c} onClick={() => { setCity(c); setMobileTab('market'); }}
                    className={`px-4 py-3 rounded-xl border text-base transition w-full sm:w-auto ${c === city ? 'bg-emerald-500/10 border-emerald-400/40 text-emerald-200' : 'bg-black/20 border-teal-900/50 text-slate-300 hover:border-teal-600/50'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </Panel>
          </aside>
        </div>
      </main>

      {/* desktop action footer; mobile uses bottom dock */}
      <footer className="hidden sm:block sticky bottom-0 z-30 border-t border-teal-900/40 bg-black/40 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <span>Tip:</span>
            <span>Buy Max / Sell All exist for a reason. Use them.</span>
          </div>
          <div className="flex items-center gap-3">
            <PrimaryButton onClick={() => { setDay((d) => Math.min(daysTotal, d + 1)); setShowEvent(true); }}>
              Travel to Next Port
            </PrimaryButton>
            <SecondaryButton onClick={() => { /* gremlin: slot for quicksave later */ }}>Save</SecondaryButton>
          </div>
        </div>
      </footer>

      {/* ─────────────── mobile bottom dock nav ─────────────── */}
      <MobileDock active={mobileTab} onChange={setMobileTab} onTravel={() => { setDay((d) => Math.min(daysTotal, d + 1)); setShowMap(true); }} />

      {/* overlays */}
      {showEvent && (
        <Modal onClose={() => setShowEvent(false)} title="Encounter: Sky Pirates!">
          <p className="text-slate-300">A ragged banner cuts across the bow. They want tribute or trouble.</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <PrimaryButton onClick={() => setShowEvent(false)} className="py-3">Fight</PrimaryButton>
            <SecondaryButton onClick={() => setShowEvent(false)} className="py-3">Bribe 200</SecondaryButton>
            <GhostButton onClick={() => setShowEvent(false)} className="py-3">Flee</GhostButton>
          </div>
        </Modal>
      )}

      {showMap && (
        <Modal onClose={() => setShowMap(false)} title="Sky Map">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MOCK_CITIES.map((c) => (
              <button key={c} onClick={() => { setCity(c); setShowMap(false); setMobileTab('market'); }}
                className="px-4 py-3 rounded-xl border border-teal-700/40 bg-black/20 text-slate-200 hover:bg-emerald-500/10 hover:border-emerald-400/40">{c}</button>
            ))}
          </div>
        </Modal>
      )}

      {logOpen && (
        <SideDrawer onClose={() => setLogOpen(false)} title="Captain's Log">
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Day 11: Sold 22 Clockwork Components in Brasshaven (+$2,420)</li>
            <li>Day 11: Bought 12 Coal in Aetherwind Bazaar (-$984)</li>
            <li>Day 10: Weather tailwind — arrived early at Cloudspire</li>
            <li>Day 9: Paid 500 toward debt (remaining $5,500)</li>
          </ul>
        </SideDrawer>
      )}
    </div>
  )
}

// ───────────────────────────────────────────────────────────────────────────────
// components

function HUDStat({ label, value, subtle }) {
  return (
    <div className={`px-3 py-2 rounded-xl border ${subtle ? 'border-teal-900/50 text-slate-300' : 'border-emerald-400/30 text-emerald-200'} bg-black/20 min-w-[92px] text-right`}>
      <div className="text-[10px] uppercase tracking-widest text-slate-400">{label}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  )
}

function CapacityBar({ used, max }) {
  const pct = Math.min(100, Math.round((used / max) * 100))
  return (
    <div className="w-36 sm:w-40">
      <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-400 mb-1">
        <span>Cargo</span><span>{used}/{max}</span>
      </div>
      <div className="h-3 sm:h-2.5 w-full bg-slate-800/60 rounded-full overflow-hidden ring-1 ring-teal-900/40">
        <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function Panel({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-teal-900/50 bg-black/30 backdrop-blur p-4 shadow-inner-emerald">
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-emerald-200">{title}</h2>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  )
}

function MarketRow({ resource, onBuy, onSell }) {
  return (
    <div className="grid grid-cols-12 items-center py-3 gap-2">
      <div className="col-span-8 sm:col-span-4 flex items-center gap-3">
        {/* icon placeholder */}
        <div className="h-10 w-10 rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30" />
        <div>
          <div className="font-medium text-slate-200 text-sm sm:text-base">{resource.name}</div>
          <div className="text-xs text-slate-400">Have: {resource.held}</div>
        </div>
      </div>

      <div className="col-span-4 sm:col-span-2 text-emerald-200 font-semibold text-right sm:text-left">
        ${"{resource.price.toLocaleString()}"}
      </div>

      <div className="col-span-12 sm:col-span-6 flex flex-wrap gap-2 justify-end sm:justify-end pt-2 sm:pt-0">
        {/* buy controls — big tap targets */}
        <GhostButton onClick={() => onBuy(1)} className="px-4 py-2">+1</GhostButton>
        <GhostButton onClick={() => onBuy(10)} className="px-4 py-2">+10</GhostButton>
        <GhostButton onClick={() => onBuy(50)} className="px-4 py-2">+50</GhostButton>
        <PrimaryButton onClick={() => onBuy(9999)} className="px-4 py-2">Buy Max</PrimaryButton>
        {/* sell controls */}
        <GhostButton onClick={() => onSell(1)} className="px-4 py-2">-1</GhostButton>
        <GhostButton onClick={() => onSell(10)} className="px-4 py-2">-10</GhostButton>
        <GhostButton onClick={() => onSell(50)} className="px-4 py-2">-50</GhostButton>
        <SecondaryButton onClick={() => onSell(resource.held)} className="px-4 py-2">Sell All</SecondaryButton>
      </div>
    </div>
  )
}

function ShipCard({ used, max }) {
  const pct = Math.min(100, Math.round((used / max) * 100))
  return (
    <div className="rounded-xl bg-gradient-to-b from-teal-900/20 to-black/20 border border-emerald-400/20 p-4">
      <div className="flex items-center gap-4">
        <div className="h-14 w-24 bg-emerald-400/20 rounded-full relative">
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-3 w-6 bg-emerald-300/40 rounded-sm" />
          <div className="absolute left-1/2 -bottom-3 -translate-x-1/2 h-3 w-10 bg-amber-400/60 rounded" />
        </div>
        <div className="flex-1">
          <div className="text-sm text-slate-300">Cargo Hold</div>
          <div className="h-3 w-full bg-slate-800/60 rounded-full overflow-hidden ring-1 ring-teal-900/40">
            <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-xs text-slate-400 mt-1">{used} / {max} units occupied</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-300">
        <div className="rounded-lg border border-teal-900/40 p-3">Weapons: 1</div>
        <div className="rounded-lg border border-teal-900/40 p-3">Engine: Mk II</div>
        <div className="rounded-lg border border-teal-900/40 p-3">Crew: 6</div>
      </div>
    </div>
  )
}

function PrimaryButton({ children, className = '', ...props }) {
  return <button {...props} className={'px-3 py-2 rounded-xl bg-gradient-to-b from-emerald-400 to-teal-600 text-black font-semibold shadow hover:brightness-110 active:translate-y-px ' + className}>{children}</button>
}
function SecondaryButton({ children, className = '', ...props }) {
  return <button {...props} className={'px-3 py-2 rounded-xl border border-emerald-400/40 text-emerald-200 bg-black/20 hover:bg-emerald-500/10 ' + className}>{children}</button>
}
function GhostButton({ children, className = '', ...props }) {
  return <button {...props} className={'px-3 py-2 rounded-xl border border-teal-900/50 text-slate-200 bg-black/10 hover:bg-black/20 ' + className}>{children}</button>
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-2xl border border-teal-900/50 bg-[#0B1618] p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-emerald-200">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

function SideDrawer({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-[#0B1618] border-l border-teal-900/50 p-5 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-emerald-200">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

function MobileDock({ active, onChange, onTravel }) {
  return (
    <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-black/70 backdrop-blur border-t border-teal-900/50">
      <div className="px-3 py-2 grid grid-cols-4 gap-2">
        <DockButton label="Market" active={active === 'market'} onClick={() => onChange('market')} />
        <DockButton label="Ship" active={active === 'ship'} onClick={() => onChange('ship')} />
        <DockButton label="Services" active={active === 'services'} onClick={() => onChange('services')} />
        <button onClick={onTravel} className="rounded-xl bg-gradient-to-b from-emerald-400 to-teal-600 text-black font-semibold py-3">Travel</button>
      </div>
    </nav>
  )
}

function DockButton({ label, active, onClick }) {
  return <button onClick={onClick} className={(active ? 'border-emerald-400/40 text-emerald-200 bg-emerald-500/10' : 'border-teal-900/50 text-slate-200 bg-black/20') + ' py-3 rounded-xl border text-sm'}>{label}</button>
}
