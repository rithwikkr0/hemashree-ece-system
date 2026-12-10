import type { ReactNode } from 'react';
import { Html } from '@react-three/drei';

interface ProjectSceneControlsProps {
  container: HTMLDivElement;
  children: ReactNode;
}

export const ProjectSceneControls = ({ container, children }: ProjectSceneControlsProps) => (
  // Keep the scene state in Three.js and lay out the controls in the page.
  <Html
    portal={{ current: container }}
    wrapperClass="!static !transform-none w-full"
    style={{ position: 'static' }}
  >
    {children}
  </Html>
);
