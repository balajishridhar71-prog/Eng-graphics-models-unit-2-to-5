import { useEffect, useState } from 'react';
import { StudioLab } from './components/StudioLab';
import { SyllabusOverview } from './components/SyllabusOverview';
import { TopBar } from './components/TopBar';
import { SYLLABUS_UNITS } from './data/syllabus';

const STORAGE_COMPLETED_KEY = 'enggraph_completed_units_v1';
const STORAGE_CHECKLIST_KEY = 'enggraph_checklist_v1';

function readStoredCompleted(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function readStoredChecklists(): Record<string, number[]> {
  try {
    const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [view, setView] = useState<'overview' | 'lab'>('overview');
  const [activeUnitIndex, setActiveUnitIndex] = useState<number>(0);
  const [transitionDir, setTransitionDir] = useState<'left' | 'right'>('right');
  const [completedIds, setCompletedIds] = useState<string[]>(() => readStoredCompleted());
  const [checklistState, setChecklistState] = useState<Record<string, number[]>>(() =>
    readStoredChecklists()
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(checklistState));
    } catch {
      // Ignore storage quota errors
    }
  }, [checklistState]);

  const handleSelectUnit = (index: number) => {
    const clamped = Math.max(0, Math.min(SYLLABUS_UNITS.length - 1, index));
    setTransitionDir(clamped >= activeUnitIndex ? 'right' : 'left');
    setActiveUnitIndex(clamped);
    setView('lab');
  };

  const handleBackToSyllabus = () => {
    setView('overview');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleComplete = (unitId: string) => {
    setCompletedIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const handleToggleChecklistItem = (unitId: string, stepIndex: number) => {
    setChecklistState((prev) => {
      const current = prev[unitId] || [];
      const next = current.includes(stepIndex)
        ? current.filter((i) => i !== stepIndex)
        : [...current, stepIndex];
      return { ...prev, [unitId]: next };
    });
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
    setChecklistState({});
  };

  const nextIncompleteIdx = SYLLABUS_UNITS.findIndex(
    (u) => !completedIds.includes(u.id)
  );
  const allComplete = nextIncompleteIdx === -1;
  const resumeIndex = allComplete ? 0 : nextIncompleteIdx;

  if (view === 'lab') {
    return (
      <StudioLab
        unitIndex={activeUnitIndex}
        direction={transitionDir}
        completedIds={completedIds}
        checklistState={checklistState}
        onBackToSyllabus={handleBackToSyllabus}
        onSelectUnit={handleSelectUnit}
        onToggleComplete={handleToggleComplete}
        onToggleChecklistItem={handleToggleChecklistItem}
      />
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <TopBar
        onOpenLab={() => handleSelectUnit(resumeIndex)}
        nextUnitNumber={SYLLABUS_UNITS[resumeIndex].number}
        allComplete={allComplete}
      />
      <SyllabusOverview
        completedIds={completedIds}
        checklistState={checklistState}
        onSelectUnit={handleSelectUnit}
        onToggleComplete={handleToggleComplete}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
