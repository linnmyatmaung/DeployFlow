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
    GHCR --> Codespace[Actions deploys to configured Codespace]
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

The deployment job runs after a successful main-branch publication. It runs `.devcontainer/workflow-b.sh` in the configured Codespace with the commit SHA. The script pulls that image, starts the container on port 3000 and checks its health endpoint.

The repository Actions variable `CODESPACE_NAME` must contain the target Codespace name. The Actions secret `CODESPACES_TOKEN` must contain a GitHub credential with access to that Codespace. The Codespace must be reachable and able to pull the GHCR image. Missing configuration or a failed connection fails the deployment job.

The script replaces only its own `deployflow-workflow-b` container. Stop other servers using port 3000 first. Rebuild an existing dev container once after receiving these changes to stop the old polling monitor. New Codespaces run the latest published image once at startup.

Open **Ports → 3000** to view DeployFlow. Inspect the deployment job in Actions for deployment output. If the Codespace is unavailable, start it and rerun the failed job.

## Image tags

`latest` points to the most recent successful main publication. The `sha-COMMIT` tag identifies a specific source revision. Copy the full commit SHA from a successful run to select that revision.

## Publication boundary

GitHub Actions builds, publishes and deploys the image to the configured Codespace. DeployFlow has no dedicated production server.

## Troubleshooting

- Inspect the first failed step in the Actions run.
- A missing tag can mean publication has not completed.
- If Docker cannot connect, start the local Docker engine.
- Check GitHub usage limits if a job cannot start.
