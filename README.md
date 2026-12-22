# DeployFlow

DeployFlow teaches manual delivery and automated CI/CD using one Next.js application, test suite and Dockerfile. The dashboard shows both workflows. The health endpoint is at `/api/health`.

Repository — [linnmyatmaung/DeployFlow](https://github.com/linnmyatmaung/DeployFlow)

## Local development

Use Node.js 24 and npm. Start in the repository folder. If you have not cloned it, run:

```powershell
git clone https://github.com/linnmyatmaung/DeployFlow.git
cd DeployFlow
```

Install dependencies and start the development server:

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). In Codespaces, open port 3000 from the Ports tab. Press Ctrl+C to stop the server.

## Validate the source

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

These commands check code conventions, types, unit tests and the Next.js production build.

## Run the production build locally

Start Docker Desktop or the Docker engine in Codespaces. Stop the development server first so port 3000 is free.

```powershell
docker build -t deployflow:local .
docker run -d --rm --name deployflow-demo -p 3000:3000 deployflow:local
docker logs deployflow-demo
```

Open [http://localhost:3000](http://localhost:3000). Check [the health endpoint](http://localhost:3000/api/health). Stop the container when finished:

```powershell
docker stop deployflow-demo
```

This runs the production-mode application in Docker on your computer or Codespace. DeployFlow has no dedicated production hosting.

## Workflow A — Manual delivery

Build and publish the image yourself, then pull and run it. Follow the [manual delivery guide](docs/TRADITIONAL-DEPLOYMENT.md) for copy-ready commands using `manual-demo`.

## Workflow B — Automated delivery

Push changes to `main` or open a pull request. [GitHub Actions](https://github.com/linnmyatmaung/DeployFlow/actions) installs dependencies, checks the source, runs tests and builds the Docker image. Successful pushes to `main` publish SHA and `latest` tags to GHCR. Pull requests validate without publishing.

After publication, the workflow pulls and runs the commit image in the configured Codespace and verifies its health endpoint. Open **Ports → 3000** to view it. Configure `CODESPACE_NAME` and `CODESPACES_TOKEN` as described in the [CI/CD guide](docs/CI-CD.md).

Rebuild an existing Codespace's dev container once after receiving the updated configuration. Keep port 3000 free for the automated container. On startup, the dev container runs the latest published image once.

See the [CI/CD guide](docs/CI-CD.md) for deployment details and logs. GHCR stores the image. DeployFlow has no dedicated production server.

## Guides

- [Manual delivery](docs/TRADITIONAL-DEPLOYMENT.md)
- [CI/CD workflow](docs/CI-CD.md)
- [Project scope and milestones](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Engineering decisions](docs/DECISIONS.md)

![Visitors](https://api.visitorbadge.io/api/visitors?path=https%3A%2F%2Fgithub.com%2Flinnmyatmaung%2FDeployFlow&label=VISITORS&countColor=%23263759)

Codespaces, Actions and GHCR usage depends on your account plan and GitHub policies. Check usage before a session.
