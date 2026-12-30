interface TopBarProps {
  onOpenLab: () => void;
  nextUnitNumber: number;
  allComplete: boolean;
}

export function TopBar({ onOpenLab, nextUnitNumber, allComplete }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          EngGraph Studio
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a
            href="#roadmap"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Roadmap
          </a>
          <a
            href="#units"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Syllabus Units
          </a>
          <a
            href="#conventions"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Conventions
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenLab}
            className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
          >
            {allComplete ? 'Open Lab' : `Continue Unit ${nextUnitNumber}`}
          </button>
        </div>
      </div>
    </header>
  );
}
