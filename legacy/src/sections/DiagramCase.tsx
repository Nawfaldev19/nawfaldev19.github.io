import { SectionHead } from '../components/SectionHead';
import { WorkflowDiagram } from '../components/WorkflowDiagram';

const DID = [
  'Took the editor from under 10 FPS to 40–56 FPS on large diagrams (the story in S.01).',
  'Built 10+ custom React Flow node types with attachable content.',
  'Worked deep in Apollo Client\'s cache: cache policies and direct cache reads and writes, with typed GraphQL operations from codegen.',
  'Broke the editor into small parts and memoised the pieces that did not need to re-render on every movement.',
  'Extended version history and PDF export.',
];

export function DiagramCase() {
  return (
    <section id="diagram-editor" className="section page" aria-labelledby="diagram-title">
      <SectionHead code="S.04" label="Case study · NDA" id="diagram-title">
        A large diagram editor
      </SectionHead>

      <div className="case case--split">
        <div className="prose">
          <p className="case__meta mono-label">A multi-tenant healthcare data platform · DeltaLabs, since 2023</p>
          <p>
            On this platform, non-technical users build complex workflows by drawing them as diagrams. I led its
            node-based workflow editor and reviewed both frontend and backend work.
          </p>
          <ul className="ticks">
            {DID.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="disclosure mono-label">
            Client details are confidential. Diagrams here are redrawn and synthetic. Happy to walk through the work
            in an interview.
          </p>
        </div>

        <figure className="plate" data-reveal>
          <WorkflowDiagram />
          <figcaption className="mono-label fig__caption">
            <span className="fig__no">FIG. 4</span>
            <span aria-hidden="true"> · </span>
            <span className="fig__text">Redrawn, synthetic. Not the client’s interface or data.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
