import { WorkflowSteps } from "@/components/workflow-steps";
import { ManualWorkflow } from "@/components/manual-workflow";
import { automatedSteps } from "@/data/workflows";
import { getHealth } from "@/lib/application-info";

export const dynamic = "force-dynamic";

export default function Home() {
  const health = getHealth();
  return (
    <main>
      <header>
        <div className="eyebrow">Software delivery lab</div>
        <h1>DeployFlow</h1>
        <p className="intro">From manual delivery to automated CI/CD. Explore the same application through two delivery workflows.</p>
        <nav aria-label="Page sections">
          <a href="#manual">Manual</a><a href="#cicd">CI/CD</a>
        </nav>
      </header>
      <section aria-label="Application status" className="stats">
        <div><span>Health</span><strong className="healthy">{health.status}</strong></div>
        <div><span>Version</span><strong>{health.version}</strong></div>
        <div><span>Environment</span><strong>{health.environment}</strong></div>
      </section>
      <section id="manual">
        <div className="eyebrow">Workflow A</div>
        <h2>Traditional deployment</h2>
        <p>Run each step yourself in the repository terminal.</p>
        <ManualWorkflow />
      </section>
      <section id="cicd">
        <div className="eyebrow">Workflow B</div>
        <h2>Automated CI/CD</h2>
        <p>GitHub Actions publishes the image. An awake Codespace automatically pulls and runs updates. Open port 3000 to view the application.</p>
        <WorkflowSteps steps={automatedSteps} />
      </section>
    </main>
  );
}
