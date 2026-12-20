# Presentation guide

Allow 20–25 minutes. Rehearse with a GitHub repository and a running Docker engine before presenting.

## Before the session

1. Open a Codespace and verify port 3000.
2. Run the manual guide through a successful publication and pull.
3. Rebuild the dev container once after receiving the updated configuration. Confirm port 3000 loads automatically.
4. Confirm a successful main-branch Actions run and record its commit tag.
5. Prepare screenshots of successful and failed runs for network interruptions.
6. Use a designated demo repository for intentional failing main commits.

## Presentation

### 0–3 minutes

Explain why working code still needs testing, packaging and delivery.

### 3–6 minutes

Open the dashboard and health endpoint. Show version and environment. Explain that the dashboard describes example stages.

### 6–11 minutes

Follow the manual guide. Run tests, build, tag, publish, pull and run. Show the health response. Stop the container.

### 11–15 minutes

Push a normal change to main. Open Actions and explain each stage. Show the published commit tag.

### 15–19 minutes

In the demo repository, change the application-name assertion in `tests/application-info.test.ts` to an incorrect name. Run `npm test` and observe the failure. Commit and push the change to the demo main branch. Show the failed Actions run and skipped publication.

### 19–22 minutes

Restore the correct assertion. Run tests, commit and push. Show the successful run. Actions deploys the new image to the configured Codespace.

### 22–25 minutes

Open port 3000 after the deployment updates the container. Request its health endpoint. Compare manual steps with automated stages. Explain that GHCR stores the image and Codespaces runs it.

## Recovery

If the network fails, use the prepared screenshots and a previously pulled image. Avoid waiting for a live build during the session. Remove demo containers after the presentation.
