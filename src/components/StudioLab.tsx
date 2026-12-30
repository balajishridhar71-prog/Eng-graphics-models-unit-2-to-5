import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  X
} from 'lucide-react';
import { SYLLABUS_UNITS } from '../data/syllabus';

interface StudioLabProps {
  unitIndex: number;
  direction: 'left' | 'right';
  completedIds: string[];
  checklistState: Record<string, number[]>;
  onBackToSyllabus: () => void;
  onSelectUnit: (index: number) => void;
  onToggleComplete: (unitId: string) => void;
  onToggleChecklistItem: (unitId: string, stepIndex: number) => void;
}

export function StudioLab({
  unitIndex,
  direction,
  completedIds,
  checklistState,
  onBackToSyllabus,
  onSelectUnit,
  onToggleComplete,
  onToggleChecklistItem
}: StudioLabProps) {
  const unit = SYLLABUS_UNITS[unitIndex];
  const isCompleted = completedIds.includes(unit.id);
  const checkedItems = checklistState[unit.id] || [];

  const [guideOpen, setGuideOpen] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset iframe loading shimmer cleanly on unit switch
  useEffect(() => {
    setIframeLoaded(false);
  }, [unit.id]);

  // Listen for browser fullscreen exit
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Close guide drawer on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && guideOpen) {
        setGuideOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [guideOpen]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframe previews
    }
  };

  const hasPrev = unitIndex > 0;
  const hasNext = unitIndex < SYLLABUS_UNITS.length - 1;
  const nextUnit = hasNext ? SYLLABUS_UNITS[unitIndex + 1] : null;
  const prevUnit = hasPrev ? SYLLABUS_UNITS[unitIndex - 1] : null;

  return (
    <div className="h-dvh w-screen flex flex-col overflow-hidden bg-slate-100">
      {/* Compact Sequential Navigation Ribbon */}
      <header className="relative z-30 bg-slate-900 text-white shrink-0 shadow-sm">
        {/* Active unit color strip along top edge */}
        <div
          className="h-0.5 w-full transition-colors duration-300"
          style={{
            background: `linear-gradient(90deg, ${unit.theme.gradientFrom}, ${unit.theme.gradientTo})`
          }}
        />

        <div className="px-2 sm:px-3 h-12 flex items-center justify-between gap-2">
          {/* Left: Back to Syllabus */}
          <button
            type="button"
            onClick={onBackToSyllabus}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Syllabus</span>
          </button>

          {/* Center: Numbered Sequential Unit Switcher (1 -> 5) */}
          <nav
            aria-label="Syllabus units"
            className="flex items-center gap-1 overflow-x-auto max-w-full py-0.5"
          >
            {SYLLABUS_UNITS.map((item, idx) => {
              const active = idx === unitIndex;
              const done = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectUnit(idx)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    active
                      ? 'text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                  style={
                    active
                      ? { backgroundColor: item.theme.accentHex }
                      : undefined
                  }
                >
                  <span className="font-mono-num">
                    {done && !active ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      item.number
                    )}
                  </span>
                  <span className={active ? 'inline' : 'hidden lg:inline'}>
                    {item.shortTitle}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Complete, Guide, Prev/Next, Fullscreen */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleComplete(unit.id)}
              title={isCompleted ? 'Marked complete' : 'Mark unit complete'}
              className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">
                {isCompleted ? 'Completed' : 'Mark done'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setGuideOpen((prev) => !prev)}
              aria-expanded={guideOpen}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                guideOpen
                  ? 'bg-white text-slate-900'
                  : 'text-slate-200 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Guide</span>
            </button>

            <div className="flex items-center bg-slate-800 rounded-lg p-0.5 ml-0.5">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => hasPrev && onSelectUnit(unitIndex - 1)}
                title={prevUnit ? `Previous: Unit ${prevUnit.number} ${prevUnit.shortTitle}` : 'First unit'}
                className="p-1 rounded text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Previous unit"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={!hasNext}
                onClick={() => hasNext && onSelectUnit(unitIndex + 1)}
                title={nextUnit ? `Next: Unit ${nextUnit.number} ${nextUnit.shortTitle}` : 'Final unit'}
                className="p-1 rounded text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Next unit"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen mode'}
              className="hidden sm:inline-flex p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Canvas + Collapsible Syllabus Guide Drawer */}
      <div className="relative flex-1 min-h-0 flex overflow-hidden">
        {/* Simulation Viewport with Directional Slide Transition */}
        <main
          key={unit.id}
          className={`relative flex-1 min-w-0 min-h-0 bg-slate-100 ${
            direction === 'right' ? 'animate-slide-right' : 'animate-slide-left'
          }`}
        >
          {/* Smooth Loading Shimmer while iframe boots */}
          <div
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50 transition-opacity duration-300 pointer-events-none ${
              iframeLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white px-7 py-5 text-center shadow-sm loading-shimmer">
              <div
                className="font-mono-num text-xs font-bold mb-1"
                style={{ color: unit.theme.accentHex }}
              >
                Unit 0{unit.number} · {unit.familyLabel}
              </div>
              <div className="font-display text-base font-bold text-slate-900">
                Loading {unit.title}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Preparing interactive 2D and 3D workspace...
              </p>
            </div>
          </div>

          <iframe
            src={unit.filePath}
            title={`Unit ${unit.number}: ${unit.title}`}
            onLoad={() => setIframeLoaded(true)}
            className="w-full h-full border-0 block bg-white"
            allow="fullscreen"
          />
        </main>

        {/* Backdrop on mobile when Guide is open */}
        {guideOpen && (
          <div
            onClick={() => setGuideOpen(false)}
            className="lg:hidden fixed inset-0 top-12 bg-slate-900/35 z-30"
            aria-hidden="true"
          />
        )}

        {/* Slide-Over Syllabus Guide Drawer */}
        {guideOpen && (
          <aside
            aria-label={`Syllabus guide for Unit ${unit.number}`}
            className="animate-drawer-in fixed lg:relative right-0 top-12 lg:top-0 bottom-0 z-40 w-[min(370px,92vw)] bg-white border-l border-slate-200 flex flex-col min-h-0 shadow-xl lg:shadow-none"
          >
            {/* Guide Header */}
            <div
              className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0"
              style={{ backgroundColor: `${unit.theme.accentHex}0d` }}
            >
              <div>
                <div className="text-xs text-slate-500">
                  <strong
                    className="font-mono-num font-bold"
                    style={{ color: unit.theme.accentHex }}
                  >
                    Unit 0{unit.number}
                  </strong>
                  <span aria-hidden="true"> · </span>
                  <span>{unit.familyLabel}</span>
                </div>
                <h2 className="font-display text-base font-bold text-slate-900 mt-0.5 leading-snug">
                  {unit.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                aria-label="Close guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Syllabus Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 text-sm">
              {/* Objectives */}
              <section className="space-y-2.5">
                <h3 className="font-display text-xs font-bold text-slate-900 tracking-wide">
                  Learning objectives
                </h3>
                <ul className="space-y-2 text-slate-600 leading-relaxed">
                  {unit.objectives.map((obj, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span
                        className="font-mono-num text-xs font-bold mt-0.5 shrink-0"
                        style={{ color: unit.theme.accentHex }}
                      >
                        {i + 1}.
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key Formulas */}
              <section className="space-y-2.5">
                <h3 className="font-display text-xs font-bold text-slate-900 tracking-wide">
                  Key formulas &amp; rules
                </h3>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 overflow-hidden">
                  {unit.formulas.map((f) => (
                    <div key={f.label} className="p-3 bg-slate-50/70 space-y-0.5">
                      <div className="text-xs font-medium text-slate-500">
                        {f.label}
                      </div>
                      <div
                        className="font-mono-num text-xs font-bold"
                        style={{ color: unit.theme.accentHex }}
                      >
                        {f.expression}
                      </div>
                      <div className="text-xs text-slate-600">{f.note}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Interactive Drafting Checklist */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xs font-bold text-slate-900 tracking-wide">
                    Drafting checklist
                  </h3>
                  <span className="font-mono-num text-xs text-slate-500">
                    {checkedItems.length}/{unit.checklist.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {unit.checklist.map((stepText, idx) => {
                    const checked = checkedItems.includes(idx);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-emerald-50/60 border-emerald-200 text-slate-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleChecklistItem(unit.id, idx)}
                          className="mt-0.5 rounded accent-emerald-600 cursor-pointer shrink-0"
                        />
                        <span className={`text-xs leading-relaxed ${checked ? 'line-through' : ''}`}>
                          {stepText}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>

              {/* Exam Tips */}
              <section className="space-y-2">
                <h3 className="font-display text-xs font-bold text-slate-900 tracking-wide">
                  Exam tips
                </h3>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5 space-y-2 text-xs text-slate-700 leading-relaxed">
                  {unit.examTips.map((tip, i) => (
                    <p key={i}>{tip}</p>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer Controls inside Drawer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleComplete(unit.id)}
                className={`w-full py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Unit marked complete' : 'Mark unit complete'}
              </button>

              <div className="flex items-center gap-2">
                {prevUnit && (
                  <button
                    type="button"
                    onClick={() => onSelectUnit(unitIndex - 1)}
                    className="flex-1 py-2 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Unit {prevUnit.number}
                  </button>
                )}
                {nextUnit ? (
                  <button
                    type="button"
                    onClick={() => onSelectUnit(unitIndex + 1)}
                    className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-white inline-flex items-center justify-center gap-1 cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: nextUnit.theme.accentHex }}
                  >
                    Unit {nextUnit.number}: {nextUnit.shortTitle}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBackToSyllabus}
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    Finish &amp; overview
                  </button>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
