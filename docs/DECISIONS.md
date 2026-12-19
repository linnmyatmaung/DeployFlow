# Engineering decisions

## Next.js App Router and TypeScript

One application provides the dashboard and HTTP endpoint. Server components keep the teaching page small. TypeScript checks shared data and response shapes.

## Tailwind CSS

Tailwind provides responsive utilities. Small component styles live in the global stylesheet. No UI framework is needed.

## Node.js 24 and npm

Node 24 is the shared LTS baseline. The lockfile records resolved dependencies. Use `npm ci` for repeatable installation.

ESLint 9 is retained for compatibility with the current Next.js lint plugin dependencies. npm reports that this major is no longer supported. Revisit the version when those plugins support a newer major.

## Vitest

Unit tests exercise metadata and the health response without starting a browser. Container smoke checks verify the actual HTTP runtime separately.

## Standalone Docker image

Next.js standalone output supplies the server files needed at runtime. Separate dependency, build and runtime stages keep development tools out of the final image.

## GitHub Actions and GHCR

Actions runs the validation and packaging steps. GHCR stores tagged images. Publishing does not start a production instance. Commit tags identify source revisions. The latest tag follows the most recent successful publication.

## No production infrastructure

Codespaces and local Docker provide temporary demonstration runtimes. A production deployment would need a separately managed runtime and operational procedures.
