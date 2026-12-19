# DeployFlow

From manual delivery to automated CI/CD. DeployFlow is a small teaching application for the session **Beyond University Projects: From Building Projects to Building Products**.

The same Next.js application and Dockerfile support manual image delivery and automated validation and publishing. GHCR stores images. Docker must still run an image in a runtime environment. This project has no production hosting.

## Run locally on port 3000

Install Git and Node.js 24. Run these commands in PowerShell or a Bash terminal. Skip cloning if you already have the repository.

```bash
git clone https://github.com/linnmyatmaung/DeployFlow.git
cd DeployFlow
npm ci
npm run dev
```

Clone downloads the source. `npm ci` installs the locked dependencies. The development server reloads when files change. Open http://localhost:3000.

Press Ctrl+C to stop the server. In Codespaces, open port 3000 from the Ports tab.

## Run a production-mode container on port 3000

Start Docker first. Run from the repository folder. Stop the development server before starting the container.

```bash
npm test
npm run build
docker build -t deployflow:local .
docker run -d --rm --name deployflow-demo -p 3000:3000 deployflow:local
curl http://localhost:3000/api/health
```

Tests check the application. The Next.js build checks production compilation. Docker builds the image using the Dockerfile. The run command starts the container in the background and maps port 3000.

Open http://localhost:3000 or forward port 3000 in Codespaces. View logs and stop the container when finished.

```bash
docker logs deployflow-demo
docker stop deployflow-demo
```

This runs the production build on your computer or Codespace. DeployFlow has no dedicated production server.

## Run the published image

After a successful GitHub Actions publication, run these commands with Docker:

```bash
docker pull ghcr.io/linnmyatmaung/deployflow:latest
docker run -d --rm --name deployflow-demo -p 3000:3000 ghcr.io/linnmyatmaung/deployflow:latest
curl http://localhost:3000/api/health
docker logs deployflow-demo
docker stop deployflow-demo
```

The pull downloads the published image. The run command starts it. Private packages require registry access. Stop any existing container using port 3000 first.

## Manual GHCR delivery

To demonstrate manual publishing, run these Bash commands from the repository after building `deployflow:local` above. Stop the previous demo container first.

```bash
export GHCR_OWNER="linnmyatmaung"
export IMAGE="ghcr.io/$GHCR_OWNER/deployflow"
docker tag deployflow:local "$IMAGE:manual-demo"
docker login ghcr.io -u "$GHCR_OWNER"
docker push "$IMAGE:manual-demo"
docker pull "$IMAGE:manual-demo"
docker run -d --rm --name deployflow-demo -p 3000:3000 "$IMAGE:manual-demo"
curl http://localhost:3000/api/health
docker logs deployflow-demo
docker stop deployflow-demo
```

The tag names the destination. Login prompts for your GitHub token. Push uploads the image. Pull retrieves it. Run starts the container.

## Delivery guides

- [Project scope and milestones](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Manual delivery](docs/TRADITIONAL-DEPLOYMENT.md)
- [CI/CD workflow](docs/CI-CD.md)
- [Presentation guide](docs/DEMO-GUIDE.md)
- [Engineering decisions](docs/DECISIONS.md)

## Limitations

Codespaces, Actions and GHCR usage depends on your account plan and current GitHub policies. Check usage before the session. No VPS or paid hosting is required by the design. Remote publishing requires an available GitHub repository and package access.
