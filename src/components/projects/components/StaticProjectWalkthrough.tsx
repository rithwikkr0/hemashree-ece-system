import { Project } from '../../../types';
import { ProjectSummaryPanel } from './ProjectSummaryPanel';

interface StaticProjectWalkthroughProps {
  project: Project;
  description?: string;
}

export const StaticProjectWalkthrough = ({
  project,
  description = 'The 3D scene could not load. The system flow and technical details are available below.',
}: StaticProjectWalkthroughProps) => (
  <div className="px-4 pb-8 pt-6 sm:px-6">
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-ece-cyan">Static walkthrough</p>
        <h2 className="font-tech text-2xl font-extrabold uppercase text-white sm:text-4xl">{project.title}</h2>
        <p className="font-sans text-sm text-slate-300">{project.subtitle}</p>
        <p className="font-sans text-sm text-slate-400">{description}</p>
      </header>

      {project.pipeline.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-tech text-lg font-bold uppercase text-white">Engineering pipeline</h3>
          <ol className="space-y-2 border-l-2 border-ece-cyan/30 pl-4">
            {project.pipeline.map((step) => (
              <li key={step.stepNumber} className="rounded-lg border border-white/10 bg-white/5 p-3">
                <p className="font-mono text-xs font-bold text-ece-cyan">
                  {step.stepNumber}. {step.label}
                </p>
                <p className="mt-1 font-sans text-sm text-slate-300">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      <ProjectSummaryPanel project={project} inline />
    </div>
  </div>
);
