# Traditional delivery

These commands use Bash in Codespaces or a local terminal. Run them from the repository root. Docker must be running. Use a GitHub account with access to the destination package.

## 1. Install and validate

```bash
npm ci
npm test
npm run lint
npm run typecheck
npm run build
```

The lockfile controls installation. Tests check behavior, lint checks code conventions, and TypeScript checks types. The build produces the production application.

## 2. Build and tag

```bash
export GHCR_OWNER="your-lowercase-github-username"
export IMAGE="ghcr.io/${GHCR_OWNER}/deployflow"
docker build -t deployflow:local .
docker tag deployflow:local "$IMAGE:manual-demo"
```

The build packages the application. The tag gives the image a registry destination. Use the actual owner and repository image name.

## 3. Publish

```bash
docker login ghcr.io -u "$GHCR_OWNER"
docker push "$IMAGE:manual-demo"
```

At the password prompt, enter the GitHub token for your package access. Never put the token in a tracked file or command history. The push stores the image in GHCR.

## 4. Pull and run

```bash
docker pull "$IMAGE:manual-demo"
docker run -d --name deployflow-manual -p 3000:3000 "$IMAGE:manual-demo"
curl http://localhost:3000/api/health
```

The pull retrieves the published image. The run starts a container. Open port 3000 in Codespaces or visit http://localhost:3000 locally.

## 5. Inspect and stop

```bash
docker logs deployflow-manual
docker inspect deployflow-manual
docker stop deployflow-manual
docker rm deployflow-manual
```

Logs show application output. Inspect shows container details. Stop and remove the container before reusing its name or port.

## Troubleshooting

- If the port is busy, stop the existing demo container or choose another host port.
- If Docker cannot connect, start the Docker engine.
- If a push or pull fails, check the image name and account access.
- If the page fails, inspect container logs and the health response.
