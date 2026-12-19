# Automated delivery

The workflow lives in `.github/workflows/ci-cd.yml`. It runs on pull requests and pushes to `main`.

```mermaid
flowchart TD
    Event[Push or pull request] --> Install[npm ci]
    Install --> Checks[Lint and typecheck]
    Checks --> Tests[Unit tests]
    Tests --> Build[Next.js build]
    Build --> Docker[Docker build]
    Docker --> Publish{Main push?}
    Publish -->|Yes| GHCR[Publish SHA and latest]
    Publish -->|No| Done[Validation complete]
```

Each step must succeed before the next starts. A failed test stops the job before image publication. Pull requests build the image for validation and never publish it.

## Images

Successful main pushes publish `ghcr.io/OWNER/REPOSITORY:sha-COMMIT` and `latest`. The workflow uses the lowercase repository name. The commit tag identifies the source revision. Latest points to the last successful publication.

```bash
export IMAGE="ghcr.io/your-owner/your-repository"
export COMMIT="full-commit-sha"
docker pull "$IMAGE:sha-$COMMIT"
docker run -d --name deployflow-cicd -p 3000:3000 "$IMAGE:sha-$COMMIT"
curl http://localhost:3000/api/health
docker logs deployflow-cicd
docker stop deployflow-cicd
docker rm deployflow-cicd
```

Replace placeholders with the repository and successful commit. Stop any previous container using port 3000 first.

## Publication boundary

Actions publishes an image. A separate Docker runtime starts it. This project does not deploy to a production server.

## Troubleshooting

Inspect the failed step in the Actions run. Confirm Actions and package publication are available for the repository. Check the package name and access if publication fails. Check GitHub usage limits if jobs cannot start.
