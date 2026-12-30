import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Play,
  RotateCcw
} from 'lucide-react';
import {
  FIRST_ANGLE_RULES,
  LINE_CONVENTIONS,
  SYLLABUS_UNITS,
  type SyllabusUnit
} from '../data/syllabus';
import { UnitDiagram } from './UnitDiagrams';

type FilterMode = 'all' | 'orthographic' | 'pictorial' | 'remaining';

interface SyllabusOverviewProps {
  completedIds: string[];
  checklistState: Record<string, number[]>;
  onSelectUnit: (unitIndex: number) => void;
  onToggleComplete: (unitId: string) => void;
  onResetProgress: () => void;
}

export function SyllabusOverview({
  completedIds,
  checklistState,
  onSelectUnit,
  onToggleComplete,
  onResetProgress
}: SyllabusOverviewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const completedCount = completedIds.length;
  const totalCount = SYLLABUS_UNITS.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const nextUnitIndex = SYLLABUS_UNITS.findIndex(
    (u) => !completedIds.includes(u.id)
  );
  const resumeIndex = nextUnitIndex === -1 ? 0 : nextUnitIndex;
  const resumeUnit = SYLLABUS_UNITS[resumeIndex];

  const filteredUnits = SYLLABUS_UNITS.filter((unit) => {
    if (filter === 'orthographic') return unit.family === 'orthographic';
    if (filter === 'pictorial') return unit.family === 'pictorial';
    if (filter === 'remaining') return !completedIds.includes(unit.id);
    return true;
  });

  const renderLineSample = (style: string, color: string) => {
    if (style === 'dashed') {
      return (
        <svg viewBox="0 0 88 12" className="w-22 h-3 shrink-0" aria-hidden="true">
          <line
            x1="0"
            y1="6"
            x2="88"
            y2="6"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        </svg>
      );
    }
    if (style === 'chain') {
      return (
        <svg viewBox="0 0 88 12" className="w-22 h-3 shrink-0" aria-hidden="true">
          <line
            x1="0"
            y1="6"
            x2="88"
            y2="6"
            stroke={color}
            strokeWidth="1.6"
            strokeDasharray="12 4 2.5 4"
          />
        </svg>
      );
    }
    if (style === 'vt') {
      return (
        <svg viewBox="0 0 88 12" className="w-22 h-3 shrink-0" aria-hidden="true">
          <line
            x1="0"
            y1="6"
            x2="88"
            y2="6"
            stroke={color}
            strokeWidth="1.6"
            strokeDasharray="10 3.5 2 3.5"
          />
          <line x1="0" y1="6" x2="14" y2="6" stroke={color} strokeWidth="3.8" />
          <line x1="74" y1="6" x2="88" y2="6" stroke={color} strokeWidth="3.8" />
        </svg>
      );
    }
    if (style === 'thin') {
      return (
        <svg viewBox="0 0 88 12" className="w-22 h-3 shrink-0" aria-hidden="true">
          <line x1="0" y1="6" x2="88" y2="6" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 88 12" className="w-22 h-3 shrink-0" aria-hidden="true">
        <line x1="0" y1="6" x2="88" y2="6" stroke={color} strokeWidth="3" />
      </svg>
    );
  };

  return (
    <div id="top" className="blueprint-surface min-h-[calc(100dvh-4rem)] animate-view-in">
      {/* Subtle multi-color top spectrum rule matching the 5 syllabus units */}
      <div className="h-1 w-full flex" aria-hidden="true">
        {SYLLABUS_UNITS.map((unit) => (
          <div
            key={unit.id}
            className="flex-1 transition-opacity duration-300"
            style={{ backgroundColor: unit.theme.accentHex }}
          />
        ))}
      </div>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-medium text-slate-500">
              First-Angle Projection · 5 Interactive Units · Synchronized 2D &amp; 3D Drafting
            </p>
            <h1
              className="font-display font-bold tracking-tight text-slate-900 leading-[1.08]"
              style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.25rem)', textWrap: 'balance' }}
            >
              Engineering Graphics, learned in sequence.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-[60ch]">
              Move step by step from straight lines in the first quadrant to 3-stage solids,
              inclined cutting planes, Four-Center isometrics, and two-point perspective.
              Every unit includes its own color identity, live formula guide, and interactive
              2D/3D simulation.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onSelectUnit(resumeIndex)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg shadow-sm transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
                style={{
                  background: `linear-gradient(135deg, ${resumeUnit.theme.gradientFrom}, ${resumeUnit.theme.gradientTo})`
                }}
              >
                <Play className="w-4 h-4 fill-current" />
                {completedCount === 0
                  ? 'Start Unit 1: Straight Lines'
                  : completedCount === totalCount
                    ? 'Review Unit 1: Straight Lines'
                    : `Continue Unit ${resumeUnit.number}: ${resumeUnit.shortTitle}`}
              </button>
              <a
                href="#units"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                Browse syllabus
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Overall Syllabus Progress Panel */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Syllabus progress
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Saved locally on this device
                  </p>
                </div>
                <span className="font-mono-num text-2xl font-bold text-slate-900">
                  {progressPct}%
                </span>
              </div>

              {/* Multi-color segmented progress bar */}
              <div
                className="flex gap-1.5 h-3"
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Syllabus completion progress"
              >
                {SYLLABUS_UNITS.map((unit) => {
                  const isDone = completedIds.includes(unit.id);
                  const checkedCount = (checklistState[unit.id] || []).length;
                  const partialPct = Math.round((checkedCount / unit.checklist.length) * 100);
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => onSelectUnit(unit.number - 1)}
                      title={`Unit ${unit.number}: ${unit.title} (${isDone ? 'Completed' : `${partialPct}% checklist`})`}
                      className="flex-1 bg-slate-100 rounded-full overflow-hidden cursor-pointer transition-transform hover:scale-y-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: isDone ? '100%' : `${partialPct}%`,
                          backgroundColor: unit.theme.accentHex
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="divide-y divide-slate-100 text-sm">
                {SYLLABUS_UNITS.map((unit, idx) => {
                  const isDone = completedIds.includes(unit.id);
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => onSelectUnit(idx)}
                      className="w-full py-2 flex items-center justify-between gap-3 text-left group cursor-pointer hover:bg-slate-50/80 rounded-md px-1.5 -mx-1.5 transition-colors"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="font-mono-num text-xs font-bold shrink-0 w-5 text-center"
                          style={{ color: unit.theme.accentHex }}
                        >
                          0{unit.number}
                        </span>
                        <span className="font-medium text-slate-700 group-hover:text-slate-900 truncate">
                          {unit.title}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-medium text-slate-500 flex items-center gap-1.5">
                        {isDone ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Done
                          </span>
                        ) : (
                          <span className="group-hover:text-slate-900 transition-colors">
                            Open
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {completedCount > 0 && (
                <div className="pt-1 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono-num">
                    {completedCount} of {totalCount} units completed
                  </span>
                  <button
                    type="button"
                    onClick={onResetProgress}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset progress
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SEQUENTIAL ROADMAP RIBBON */}
        <section id="roadmap" className="space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Sequential learning path
            </h2>
            <p className="text-xs text-slate-500">
              Click any unit below to launch its 2D &amp; 3D simulation
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 overflow-x-auto">
            <div className="min-w-[680px] flex items-center justify-between relative">
              {/* Connecting track line */}
              <div
                className="absolute left-10 right-10 top-5 h-0.5 bg-slate-200"
                aria-hidden="true"
              />
              {SYLLABUS_UNITS.map((unit, idx) => {
                const isDone = completedIds.includes(unit.id);
                const isNext = idx === resumeIndex && completedCount < totalCount;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => onSelectUnit(idx)}
                    className="relative z-10 flex flex-col items-center gap-2 group cursor-pointer px-2 focus-visible:outline-none"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-mono-num text-sm font-bold transition-transform duration-200 group-hover:scale-110 ${
                        isDone
                          ? 'text-white shadow-sm'
                          : isNext
                            ? 'text-white shadow-md ring-4 ring-slate-100'
                            : 'bg-white border-2 text-slate-700 group-hover:text-white'
                      }`}
                      style={
                        isDone || isNext
                          ? { backgroundColor: unit.theme.accentHex }
                          : { borderColor: unit.theme.accentHex, color: unit.theme.accentHex }
                      }
                    >
                      {isDone ? <Check className="w-5 h-5 stroke-[2.5]" /> : unit.number}
                    </div>
                    <div className="text-center">
                      <div className="font-display text-sm font-semibold text-slate-900 whitespace-nowrap">
                        {unit.shortTitle}
                      </div>
                      <div className="text-xs text-slate-500 whitespace-nowrap">
                        {unit.dimensionLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5-UNIT SYLLABUS CARDS GRID */}
        <section id="units" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Syllabus modules
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Ordered from fundamental orthographic projection through pictorial drawing.
              </p>
            </div>

            {/* Interactive filter controls (segmented buttons) */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: 'All Units' },
                  { id: 'orthographic', label: 'Orthographic' },
                  { id: 'pictorial', label: 'Pictorial' },
                  { id: 'remaining', label: 'Remaining' }
                ] as { id: FilterMode; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    filter === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {filteredUnits.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900">
                All 5 syllabus units are complete.
              </p>
              <p className="text-sm text-slate-600">
                Switch back to All Units to review any simulation or reset your progress.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors"
              >
                Show all units
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUnits.map((unit: SyllabusUnit, index: number) => {
                const isDone = completedIds.includes(unit.id);
                const checkedCount = (checklistState[unit.id] || []).length;
                const checkPct = Math.round((checkedCount / unit.checklist.length) * 100);
                return (
                  <article
                    key={unit.id}
                    className="animate-card-reveal group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                    style={{ animationDelay: `${index * 45}ms` }}
                  >
                    {/* Crisp colored top edge bar */}
                    <div
                      className="h-1.5 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${unit.theme.gradientFrom}, ${unit.theme.gradientTo})`
                      }}
                    />

                    {/* Custom Engineering SVG Preview */}
                    <button
                      type="button"
                      onClick={() => onSelectUnit(unit.number - 1)}
                      className="w-full h-36 border-b border-slate-100 overflow-hidden cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400"
                      aria-label={`Launch Unit ${unit.number}: ${unit.title}`}
                    >
                      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                        <UnitDiagram unitId={unit.id} />
                      </div>
                    </button>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          <strong
                            className="font-mono-num font-bold"
                            style={{ color: unit.theme.accentHex }}
                          >
                            Unit 0{unit.number}
                          </strong>
                          <span aria-hidden="true"> · </span>
                          <span>{unit.familyLabel}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleComplete(unit.id)}
                          aria-label={
                            isDone
                              ? `Mark Unit ${unit.number} incomplete`
                              : `Mark Unit ${unit.number} complete`
                          }
                          className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                            isDone
                              ? 'text-emerald-700 hover:text-emerald-800'
                              : 'text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              Completed
                            </>
                          ) : (
                            <>
                              <Circle className="w-4 h-4" />
                              Mark done
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                        {unit.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed flex-1">
                        {unit.summary}
                      </p>

                      {/* Unboxed inline metadata */}
                      <div className="text-xs text-slate-500 pt-1">
                        <span>{unit.stepsLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>2D &amp; 3D</span>
                        <span aria-hidden="true"> · </span>
                        <span>{unit.presetsLabel}</span>
                      </div>

                      {/* Subtle checklist progress line if started */}
                      {checkedCount > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-slate-500 font-mono-num">
                            <span>Drafting steps</span>
                            <span>
                              {checkedCount}/{unit.checklist.length}
                            </span>
                          </div>
                          <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${checkPct}%`,
                                backgroundColor: unit.theme.accentHex
                              }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                        <span className="text-xs text-slate-500 truncate max-w-[55%]">
                          Req: {unit.prerequisite}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectUnit(unit.number - 1)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer transition-transform active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                          style={{ backgroundColor: unit.theme.accentHex }}
                        >
                          Open lab
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* FIRST-ANGLE & LINE CONVENTIONS QUICK REFERENCE */}
        <section id="conventions" className="border-t border-slate-200 pt-10 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                First-angle projection rules
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All five simulations follow standard BIS / ISO First-Angle orthographic
                conventions so coordinates transfer cleanly across every chapter.
              </p>
              <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                {FIRST_ANGLE_RULES.map((rule) => (
                  <div key={rule.label} className="py-3 grid grid-cols-12 gap-2">
                    <dt className="col-span-5 font-semibold text-slate-800">
                      {rule.label}
                    </dt>
                    <dd className="col-span-7 text-slate-600">{rule.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Standard drafting line types
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Read the 2D drawing sheets accurately using these consistent stroke weights
                and color cues shared across the studio.
              </p>
              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                {LINE_CONVENTIONS.map((line) => (
                  <div
                    key={line.name}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
                  >
                    <div className="flex items-center gap-4 sm:w-52 shrink-0">
                      {renderLineSample(line.style, line.color)}
                      <span className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                        {line.name}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{line.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Footer */}
        <footer className="border-t border-slate-200 pt-6 pb-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>EngGraph Studio · Interactive Engineering Graphics Syllabus</span>
          <span>
            Units 01–05 · Progress stored locally in your browser
          </span>
        </footer>
      </main>
    </div>
  );
}
