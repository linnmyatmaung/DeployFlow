# Architecture

## Delivery

```mermaid
flowchart LR
    Source[Git repository] --> Actions[GitHub Actions]
    Actions --> Checks[Install, test and build]
    Checks --> Image[Docker image]
    Image --> Registry[GHCR]
    Registry --> Runtime[Codespaces or local Docker]
    Runtime --> Browser[Dashboard and health API]
```

Manual delivery runs the same build steps from a developer terminal. GHCR stores the resulting image. An awake Codespace checks GHCR and runs updates through the dev container monitor.

## Application

```mermaid
flowchart TD
    Browser --> Server[Next.js server]
    Server --> Page[Dashboard]
    Server --> Route[Health route]
    Page --> Content[Workflow data]
    Page --> Metadata[Application metadata]
    Route --> Metadata
```

The page uses server rendering. Workflow descriptions live in `src/data/workflows.ts`. Application metadata and health response construction live in `src/lib/application-info.ts`. The route returns a JSON response without exposing environment variables.

## Container

The Dockerfile installs dependencies, builds Next.js, and copies the standalone server and static assets into the runtime stage. The server listens on port 3000. Both delivery workflows use this Dockerfile.

## Health contract

```json
{
  "status": "ok",
  "name": "DeployFlow",
  "version": "1.0.0",
  "environment": "production"
}
```

The version comes from package metadata. The environment is one of development, test or production. Health indicates that the application can respond. It does not check external services.
