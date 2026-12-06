import React, { useEffect } from 'react';
import { SystemProvider, useSystem } from '../context/SystemContext';
import { HeroCanvas } from './canvas/HeroCanvas';
import { DspInlineSection } from './dsp/DspInlineSection';
import { ProjectExperience } from './projects/ProjectExperience';
import { EngineeringCompanionBot } from './common/EngineeringCompanionBot';
import { LAB_STATIONS_DATA } from '../data/labStations';

function InteractiveLab() {
  const { selectStation, setSelectedProjectId, selectedProjectId } = useSystem();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedProjectId) setSelectedProjectId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProjectId, setSelectedProjectId]);

  return <div className="workbench-inner">
    <div className="relative h-[540px] overflow-hidden rounded-xl"><HeroCanvas /></div>
    <div className="workbench-controls" aria-label="Lab stations">{LAB_STATIONS_DATA.map(station =>
      <button type="button" key={station.id} className="secondary-action" onClick={() => selectStation(station.id)}>{station.name}</button>)}</div>
    <div className="workbench-dsp"><DspInlineSection /></div>
    {selectedProjectId && <ProjectExperience />}
    <EngineeringCompanionBot />
  </div>;
}

export default function PortfolioWorkbench() {
  return <SystemProvider><InteractiveLab /></SystemProvider>;
}
