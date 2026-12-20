# Workflow A — Manual delivery

Run these commands from the DeployFlow repository folder. They work in PowerShell and Bash. Start Docker before building. Stop any server or container using port 3000 before starting the demo.

## 1. Install and validate

```powershell
npm ci
npm test
npm run lint
npm run typecheck
npm run build
```

Install the locked dependencies, run the tests and checks, then compile the production application. Continue after the commands succeed.

## 2. Build and tag

```powershell
docker build -t deployflow:local .
docker tag deployflow:local ghcr.io/linnmyatmaung/deployflow:manual-demo
```

Docker builds the image using the shared Dockerfile. The tag gives the same local image a GHCR destination name.

## 3. Publish

```powershell
docker login ghcr.io -u linnmyatmaung
docker push ghcr.io/linnmyatmaung/deployflow:manual-demo
```

Login prompts for your GitHub credential. Push uploads the tagged image. Wait for the successful digest output before pulling.

## 4. Pull and run

```powershell
docker pull ghcr.io/linnmyatmaung/deployflow:manual-demo
docker run -d --rm --name deployflow-manual -p 3000:3000 ghcr.io/linnmyatmaung/deployflow:manual-demo
docker logs deployflow-manual
```

Pull retrieves the published tag. Docker may reuse layers already present locally. Run starts the container in the background and maps host port 3000 to container port 3000.

Open [http://localhost:3000](http://localhost:3000) or forward port 3000 in Codespaces. Check [http://localhost:3000/api/health](http://localhost:3000/api/health).

## 5. Stop

```powershell
docker stop deployflow-manual
```

The `--rm` option removes the stopped container. The image remains in GHCR and locally.

## Troubleshooting

- If Docker cannot connect, start Docker Desktop or the Codespaces Docker engine.
- If port 3000 is busy, stop the existing demo server or container.
- If the tag is not found, check whether the push completed successfully.
- If the page fails to load, inspect the container logs and health response.

Publishing stores an image. Running it on a machine starts the application. This guide does not deploy a hosted production service.
