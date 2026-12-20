export type WorkflowStep = {
  title: string;
  description: string;
  command?: string;
};

export const manualSteps: WorkflowStep[] = [
  { title: "Install dependencies", description: "Install the versions recorded in the lockfile.", command: "npm ci" },
  { title: "Run tests", description: "Check application behavior before building.", command: "npm test" },
  { title: "Build application", description: "Compile the production Next.js application.", command: "npm run build" },
  { title: "Build image", description: "Package the application using the shared Dockerfile.", command: "docker build -t deployflow:local ." },
  { title: "Tag image", description: "Set the registry destination and tag the image. Select your terminal above.", command: 'export GHCR_OWNER="linnmyatmaung"\nexport IMAGE="ghcr.io/$GHCR_OWNER/deployflow"\ndocker tag deployflow:local "$IMAGE:manual-demo"' },
  { title: "Authenticate", description: "Sign in to GHCR. See the manual guide for prerequisites.", command: 'docker login ghcr.io -u "$GHCR_OWNER"' },
  { title: "Publish image", description: "Upload the image to the registry.", command: 'docker push "$IMAGE:manual-demo"' },
  { title: "Pull and run", description: "Download the published image and start a container.", command: 'docker pull "$IMAGE:manual-demo"\ndocker run -d --name deployflow-demo -p 3000:3000 "$IMAGE:manual-demo"' }
];

export const automatedSteps: WorkflowStep[] = [
  { title: "Git push", description: "A push to main or a pull request starts validation." },
  { title: "Install dependencies", description: "The runner installs locked dependencies with npm ci." },
  { title: "Run tests", description: "Lint, type checks and tests must pass." },
  { title: "Build application", description: "Next.js compiles the production application." },
  { title: "Build Docker image", description: "Docker packages the same application and Dockerfile." },
  { title: "Publish to GHCR", description: "Successful main pushes publish commit and latest tags. Pull requests do not publish." },
  { title: "Update Codespaces", description: "The Codespace monitor pulls the latest published image and runs it on port 3000. It checks for updates every two minutes while the Codespace is awake." },
  { title: "Check application health", description: "The monitor checks the container health endpoint after starting each update. Open port 3000 in Codespaces to view DeployFlow." }
];

