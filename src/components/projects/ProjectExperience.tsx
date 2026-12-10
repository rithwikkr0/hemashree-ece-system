import React, { Suspense, useLayoutEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { INTERACTIVE_PROJECTS } from '../../data/projects';
import { useSystem } from '../../context/SystemContext';
import { ProjectNavigation } from './components/ProjectNavigation';
import { ProjectHUD } from './components/ProjectHUD';
import { ProjectPipeline } from './components/ProjectPipeline';
import { ProjectSummaryPanel } from './components/ProjectSummaryPanel';
import { StaticProjectWalkthrough } from './components/StaticProjectWalkthrough';
import { CinematicInterstitialModal } from '../common/CinematicInterstitialModal';
import { PortfolioDialog } from '../common/PortfolioDialog';
import { WebGLBoundary } from '../common/WebGLBoundary';

import { LifemateScene } from './scenes/LifemateScene';
import { BhoomiMitraScene } from './scenes/BhoomiMitraScene';
import { SolarDewateringScene } from './scenes/SolarDewateringScene';
import { SmartBlindStickScene } from './scenes/SmartBlindStickScene';
import { BluetoothHomeAutomationScene } from './scenes/BluetoothHomeAutomationScene';
import { RfActivityDetectionScene } from './scenes/RfActivityDetectionScene';
import { SmartAmbientLightScene } from './scenes/SmartAmbientLightScene';
import { DigitalAudioFilterScene } from './scenes/DigitalAudioFilterScene';

const SCENES: Partial<Record<string, React.ComponentType<{ controlsContainer: HTMLDivElement }>>> = {
  'lifemate-ai': LifemateScene,
  'bhoomi-mitra': BhoomiMitraScene,
  'solar-dewatering': SolarDewateringScene,
  'smart-blind-stick': SmartBlindStickScene,
  'bluetooth-home-automation': BluetoothHomeAutomationScene,
  'rf-activity-detection': RfActivityDetectionScene,
  'ambient-light-automation': SmartAmbientLightScene,
  'digital-audio-filter-dsp': DigitalAudioFilterScene,
};

const CINEMATIC_BY_PROJECT: Partial<Record<string, string>> = {
  'rf-activity-detection': 'rfWave',
  'solar-dewatering': 'solarEnergy',
  'lifemate-ai': 'aiTransition',
  'bhoomi-mitra': 'aiTransition',
  'digital-audio-filter-dsp': 'finalSequence',
  'bluetooth-home-automation': 'boot',
};

export const ProjectExperience: React.FC = () => {
  const { selectedProjectId, setSelectedProjectId, performanceMode } = useSystem();
  const [controlsContainer, setControlsContainer] = useState<HTMLDivElement | null>(null);
  const [cinematicModalId, setCinematicModalId] = useState<string | null>(null);
  const scrollArea = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (scrollArea.current) scrollArea.current.scrollTop = 0;
  }, [selectedProjectId]);

  const index = INTERACTIVE_PROJECTS.findIndex(
    (project) => project.id === selectedProjectId || project.slug === selectedProjectId,
  );
  const projectIndex = Math.max(0, index);
  const project = INTERACTIVE_PROJECTS[projectIndex];
  const Scene = SCENES[project.id];
  const close = () => setSelectedProjectId(null);
  const dpr: [number, number] = [1, performanceMode === 'high' ? 1.75 : performanceMode === 'medium' ? 1.25 : 1];

  return (
    <PortfolioDialog
      label={project.title}
      onClose={close}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-ece-bg p-0 text-ece-text open:flex open:flex-col"
    >
      <ProjectNavigation
        suspendShortcuts={cinematicModalId !== null}
        currentProjectIndex={projectIndex}
        onNavigate={(nextIndex) => setSelectedProjectId(INTERACTIVE_PROJECTS[nextIndex].id)}
        onExit={close}
      />

      <div ref={scrollArea} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {Scene ? (
          <WebGLBoundary fallback={<StaticProjectWalkthrough project={project} />}>
            <div className="mx-auto max-w-[96rem] space-y-4 px-4 py-4 sm:px-6">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)_minmax(0,1fr)] lg:items-start">
                <ProjectHUD
                  project={project}
                  onOpenCinematic={() => setCinematicModalId(CINEMATIC_BY_PROJECT[project.id] ?? 'pcbFlight')}
                />
                <div className="relative isolate h-[clamp(13rem,38dvh,27rem)] lg:h-[clamp(16rem,48dvh,31rem)]">
                  {controlsContainer && (
                    <Canvas
                      camera={{ position: [0, 0, 6.8], fov: 45 }}
                      dpr={dpr}
                      frameloop={cinematicModalId ? 'never' : 'always'}
                      gl={{
                        powerPreference: 'high-performance',
                        antialias: performanceMode !== 'low',
                        alpha: true,
                      }}
                      className="w-full h-full"
                    >
                      <ambientLight intensity={0.4} />
                      <directionalLight position={[6, 8, 5]} intensity={1.2} />
                      <pointLight position={[0, 0, 2]} color="#00f0ff" intensity={1.2} distance={8} />
                      <Suspense fallback={null}>
                        <Scene controlsContainer={controlsContainer} />
                      </Suspense>
                    </Canvas>
                  )}
                </div>
                <ProjectPipeline key={project.id} pipeline={project.pipeline} />
              </div>
              <div ref={setControlsContainer} className="mx-auto w-full max-w-md" />
              <ProjectSummaryPanel key={project.id} project={project} />
            </div>
          </WebGLBoundary>
        ) : (
          <StaticProjectWalkthrough
            project={project}
            description="Review the CubeSat power-system flow and component details."
          />
        )}
      </div>

      {cinematicModalId && (
        <CinematicInterstitialModal
          isOpen
          initialVideoId={cinematicModalId}
          onClose={() => setCinematicModalId(null)}
        />
      )}
    </PortfolioDialog>
  );
};
