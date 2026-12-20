# Workflow B — Automated delivery

The workflow in `.github/workflows/ci-cd.yml` runs on pushes to `main` and pull requests.

```mermaid
flowchart TD
    Event[Main push or pull request] --> Install[npm ci]
    Install --> Checks[Lint and typecheck]
    Checks --> Tests[Unit tests]
    Tests --> Build[Next.js build]
    Build --> Docker[Docker build]
    Docker --> Publish{Main push?}
    Publish -->|Yes| GHCR[Publish SHA and latest]
    Publish -->|No| Done[Validation complete]
    GHCR --> Codespace[Awake Codespace checks GHCR]
    Codespace --> Run[Pull, run and check health]
```

Each step must succeed before the next starts. Failed checks stop publication. Pull requests validate the build and never publish images.

## 1. Start a run

Commit a change and push it to `main`, or open a pull request for validation. For example, after editing `src/data/workflows.ts` on your local `main` branch:

```powershell
git status
git add src/data/workflows.ts
git commit -m "Update workflow descriptions"
git push origin main
```

Open [DeployFlow Actions](https://github.com/linnmyatmaung/DeployFlow/actions). Select the run and inspect the steps. A successful main push publishes the image to GHCR.

## 2. Automatic Codespaces deployment

The dev container starts `.devcontainer/workflow-b.sh` when the Codespace starts. The monitor checks GHCR every two minutes while the Codespace is awake.

When the published image changes, the monitor replaces its own `deployflow-workflow-b` container, exposes port 3000, and checks `/api/health`. It retries failed checks. It leaves unrelated containers alone.

After these dev container changes reach GitHub, rebuild the dev container once for an existing Codespace. New Codespaces use the updated configuration. Stop other servers using port 3000 before the monitor starts.

Open **Ports → 3000** to view DeployFlow. To inspect the monitor output, run:

```bash
tail -f /tmp/deployflow-workflow-b.log
```

The Codespace must be running and able to pull the GHCR image. A sleeping Codespace resumes deployment checks after it starts. GitHub Actions cannot wake it through this workflow.

## Image tags

`latest` points to the most recent successful main publication. The `sha-COMMIT` tag identifies a specific source revision. Copy the full commit SHA from a successful run to select that revision.

## Publication boundary

GitHub Actions builds and publishes the image. The Codespace monitor runs it automatically while the Codespace is awake. DeployFlow has no dedicated production server.

## Troubleshooting

- Inspect the first failed step in the Actions run.
- A missing tag can mean publication has not completed.
- If Docker cannot connect, start the local Docker engine.
- Check GitHub usage limits if a job cannot start.
