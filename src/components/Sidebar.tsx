import {
  Activity,
  BookOpen,
  Database,
  FlaskConical,
  Layers,
  Menu,
  Users,
  X,
} from 'lucide-react';
import type { ActiveView } from '../types/skills';

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  pendingReviewsCount: number;
  mobileOpen: boolean;
  onToggleMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: ActiveView;
  label: string;
  subtitle: string;
  icon: typeof Users;
}> = [
  {
    id: 'workforce',
    label: 'Workforce Explorer',
    subtitle: 'Evidence & hidden talent',
    icon: Users,
  },
  {
    id: 'gap-matrix',
    label: 'Capability Gap Matrix',
    subtitle: 'Supply vs. initiatives',
    icon: Layers,
  },
  {
    id: 'sandbox',
    label: 'Live Inference Sandbox',
    subtitle: 'Test & append logs',
    icon: FlaskConical,
  },
  {
    id: 'about',
    label: 'About & Learning Hub',
    subtitle: 'Domain, architecture & prompts',
    icon: BookOpen,
  },
];

export function Sidebar({
  activeView,
  onSelectView,
  pendingReviewsCount,
  mobileOpen,
  onToggleMobile,
}: SidebarProps) {
  const navContent = (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Product Mark */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-strong/20 flex items-center justify-center shadow-glow-primary">
              <Activity className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink-primary leading-snug">
                Dynamic Enterprise Skills-Inference Engine
              </div>
              <div className="text-micro text-ink-muted font-mono mt-0.5">
                HR TALENT INTELLIGENCE
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleMobile}
            className="lg:hidden p-2 rounded-xl bg-white/5 text-ink-secondary hover:text-ink-primary"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="text-micro-upper text-ink-muted px-3 mb-3">Workforce Views</div>
        <nav className="space-y-2" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  if (mobileOpen) onToggleMobile();
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-white/[0.09] text-ink-primary shadow-glow-primary'
                    : 'bg-transparent text-ink-secondary hover:bg-white/[0.05] hover:text-ink-primary'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    isActive ? 'text-brand-primary' : 'text-ink-muted'
                  }`}
                  strokeWidth={1.5}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{item.label}</div>
                  <div className="text-micro text-ink-muted truncate">{item.subtitle}</div>
                </div>
                {item.id === 'workforce' && pendingReviewsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono tabular-nums-strict bg-signal-ramp/15 text-signal-ramp">
                    {pendingReviewsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Environment / Taxonomy Status */}
      <div className="glass-inset rounded-2xl p-4 mt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
          <span className="text-micro-upper text-brand-secondary">Local Taxonomy Mode</span>
        </div>
        <div className="flex items-center gap-2 text-micro text-ink-muted">
          <Database className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          <span className="font-mono">20 Lightcast / O*NET</span>
        </div>
        <p className="text-[11px] text-ink-muted mt-2 leading-relaxed">
          Zero-config Tier 1 MVP. Deterministic recency decay &amp; evidence-backed scoring active.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile trigger button */}
      <button
        type="button"
        onClick={onToggleMobile}
        className="lg:hidden fixed top-5 left-5 z-40 p-2.5 rounded-xl glass-panel text-ink-primary"
        aria-label="Open navigation"
      >
        <Menu className="w-5 h-5" strokeWidth={1.5} />
      </button>

      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:block w-72 shrink-0 p-6 pr-0">
        <div className="glass-panel rounded-3xl p-6 h-[calc(100vh-3rem)] sticky top-6">
          {navContent}
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#050507]/80 backdrop-blur-sm"
            onClick={onToggleMobile}
          />
          <div className="relative w-72 max-w-[85vw] glass-panel-raised p-6 h-full z-10">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}

