import type { WorkflowStep } from "@/data/workflows";
import { CopyButton } from "./copy-button";

export function WorkflowSteps({ steps }: { steps: WorkflowStep[] }) {
  return (
    <ol className="steps">
      {steps.map((step, index) => (
        <li key={step.title} className="step">
          <span className="number">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {step.command && (
              <div className="command-block">
                <pre><code>{step.command}</code></pre>
                <CopyButton text={step.command} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
