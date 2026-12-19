"use client";

import { useState } from "react";
import { manualSteps, type WorkflowStep } from "@/data/workflows";
import { CopyButton } from "./copy-button";
import { WorkflowSteps } from "./workflow-steps";

const powerShellCommands: Record<string, string> = {
  "Tag image": '$env:GHCR_OWNER = "linnmyatmaung"\n$env:IMAGE = "ghcr.io/$env:GHCR_OWNER/deployflow"\ndocker tag deployflow:local "${env:IMAGE}:manual-demo"',
  "Authenticate": 'docker login ghcr.io -u "$env:GHCR_OWNER"',
  "Publish image": 'docker push "${env:IMAGE}:manual-demo"',
  "Pull and run": 'docker pull "${env:IMAGE}:manual-demo"\ndocker run -d --name deployflow-demo -p 3000:3000 "${env:IMAGE}:manual-demo"'
};

export function ManualWorkflow() {
  const [shell, setShell] = useState<"bash" | "powershell">("bash");
  const steps: WorkflowStep[] = manualSteps.map((step) => ({
    ...step,
    command: shell === "powershell" ? powerShellCommands[step.title] ?? step.command : step.command
  }));
  const commands = steps.flatMap((step) => step.command ? [step.command] : []).join("\n\n");

  return (
    <>
      <div className="shell-controls">
        <label htmlFor="terminal-shell">Terminal</label>
        <select id="terminal-shell" value={shell} onChange={(event) => setShell(event.target.value as "bash" | "powershell")}>
          <option value="bash">Bash / Codespaces</option>
          <option value="powershell">PowerShell / Windows</option>
        </select>
        <CopyButton text={commands} label="Copy all commands" />
      </div>
      <p className="copy-note">Run commands one step at a time. Check each result before continuing.</p>
      <WorkflowSteps steps={steps} />
    </>
  );
}
