# Project

## Purpose

Teach the journey from working source code to a tested, packaged and published artifact. Students compare manual steps with an automated workflow using the same application and Dockerfile.

## Scope

The dashboard explains both workflows and displays application metadata. The health response is available at `/api/health`. Vitest checks the response contract. Docker packages the standalone server. GitHub Actions validates changes and publishes successful main-branch images to GHCR.

Production hosting, databases, application accounts, infrastructure provisioning and monitoring are outside scope.

## Prerequisites

- Node.js 24, npm and Git
- Docker with a running engine for container checks
- GitHub repository with Actions and GHCR available for remote checks
- Codespaces access or a local development environment

## Milestones

| Milestone | Objective | Verification |
| --- | --- | --- |
| M1 | Initialize repository and Next.js foundation | npm ci, lint, typecheck, build |
| M2 | Dashboard and health API | Open page and request /api/health |
| M3 | Unit tests | npm test |
| M4 | Standalone Docker image | Build, run and request health |
| M5 | Manual delivery guide | Follow guide through GHCR pull |
| M6 | Automated delivery | Validate a pull request and publish a main push |
| M7 | Failure and recovery | Observe failed test and successful recovery |
| M8 | Presentation preparation | Rehearse and review all guides |

## Completion tracking

### Completed locally

- M1–M3: Repository initialized. Clean npm installation, lint, type checks, six unit tests and the production build passed.
- M4: Docker image built and ran. Dashboard and health endpoint returned HTTP 200. The temporary container was removed.
- M5: Manual GHCR push, pull and container startup succeeded in the supplied terminal output.
- M6: Workflow written. The project owner reports automated publication now works.
- M7: An intentionally incorrect assertion failed locally. Restoring it returned the suite to passing.
- M8: Guides and presentation script written.

### Rehearsal checklist

- Record links to successful manual and automated demonstration results.
- Rehearse pull request validation and main-branch publication on GitHub.
- Observe failure and recovery in Actions.
- Rehearse in Codespaces and record actual run links.

These checks require a GitHub repository and available services.

## Definition of Done

- Fresh installation, lint, type checking, tests and production build pass.
- The dashboard and health endpoint work in the container.
- Manual and automated delivery use the same source and Dockerfile.
- A successful main push publishes commit and latest tags.
- Pull requests and failed checks do not publish images.
- A recovery image can be pulled and run.
- Guides explain the difference between publication and deployment.
