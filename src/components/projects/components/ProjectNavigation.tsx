import React, { useEffect } from 'react';
import { INTERACTIVE_PROJECTS } from '../../../data/projects';
import { useSystem } from '../../../context/SystemContext';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

interface ProjectNavigationProps {
  currentProjectIndex: number;
  onNavigate: (index: number) => void;
  onExit: () => void;
  suspendShortcuts: boolean;
}

export const ProjectNavigation: React.FC<ProjectNavigationProps> = ({
  currentProjectIndex,
  onNavigate,
  onExit,
  suspendShortcuts,
}) => {
  const { triggerAudio } = useSystem();
  const total = INTERACTIVE_PROJECTS.length;
  const currentProject = INTERACTIVE_PROJECTS[currentProjectIndex];

  // Leave the arrow keys to range and text inputs when they have focus.
  useEffect(() => {
    if (suspendShortcuts) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || (e.target instanceof HTMLElement && e.target.closest('input, select, textarea, [contenteditable]'))) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerAudio('click');
        onNavigate((currentProjectIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        triggerAudio('click');
        onNavigate((currentProjectIndex + 1) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [suspendShortcuts, currentProjectIndex, onNavigate, total, triggerAudio]);

  const handlePrev = () => {
    triggerAudio('click');
    onNavigate((currentProjectIndex - 1 + total) % total);
  };

  const handleNext = () => {
    triggerAudio('click');
    onNavigate((currentProjectIndex + 1) % total);
  };

  return (
    <>
      {/* Top Header Navigation Bar */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-1.5 border-b border-white/10 px-3 py-3 select-none sm:gap-3 sm:px-6">
        {/* Return to Lab */}
        <button
          onClick={onExit}
          className="flex min-h-10 shrink-0 items-center gap-1.5 px-2 sm:px-3 bg-black/80 hover:bg-ece-cyan/20 border border-ece-cyan/40 hover:border-ece-cyan text-ece-cyan rounded font-mono text-xs transition-all shadow-[0_0_15px_rgba(0,0,0,0.8)]"
          title="Close project (Esc)"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>CLOSE</span>
          <kbd className="hidden sm:inline px-1 py-0.2 bg-white/10 rounded text-[9px] text-slate-400">ESC</kbd>
        </button>

        {/* Project Step Counter */}
        <div className="flex min-w-0 items-center gap-1 px-1.5 py-1 bg-black/80 border border-white/10 rounded font-mono text-[10px] text-white whitespace-nowrap sm:gap-2 sm:px-3 sm:text-xs">
          <span className="text-ece-cyan font-bold">PROJECT {String(currentProjectIndex + 1).padStart(2, '0')}</span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-400">{String(total).padStart(2, '0')}</span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-slate-300 hidden sm:inline uppercase text-[11px] truncate max-w-[180px]">
            {currentProject.title}
          </span>
        </div>

        {/* Next / Prev Controls */}
        <div className="flex shrink-0 items-center gap-1 font-mono text-xs">
          <button
            onClick={handlePrev}
            className="flex min-h-10 items-center gap-1 px-2 sm:px-2.5 bg-black/80 hover:bg-white/10 border border-white/10 hover:border-white/30 text-slate-300 hover:text-white rounded transition-colors"
            title="Previous Project (Arrow Left)"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">PREV</span>
          </button>
          <button
            onClick={handleNext}
            className="flex min-h-10 items-center gap-1 px-2 sm:px-2.5 bg-black/80 hover:bg-ece-cyan/20 border border-ece-cyan/40 hover:border-ece-cyan text-ece-cyan rounded transition-colors"
            title="Next Project (Arrow Right)"
          >
            <span className="hidden sm:inline">NEXT</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};
