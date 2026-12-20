#!/usr/bin/env bash
set -uo pipefail

IMAGE="ghcr.io/linnmyatmaung/deployflow:latest"
CONTAINER="deployflow-workflow-b"
OWNER_LABEL="deployflow.workflow-b"

if [[ -n "${1:-}" ]]; then
  if [[ ! "$1" =~ ^[a-f0-9]{40}$ ]]; then
    echo "Expected a full commit SHA."
    exit 1
  fi
  IMAGE="ghcr.io/linnmyatmaung/deployflow:sha-$1"
fi

deploy() {
  docker pull "$IMAGE" > /dev/null || return 1
  local image_id current_id owner
  image_id=$(docker image inspect --format '{{.Id}}' "$IMAGE") || return 1

  if docker container inspect "$CONTAINER" > /dev/null 2>&1; then
    owner=$(docker container inspect --format '{{ index .Config.Labels "deployflow.workflow-b" }}' "$CONTAINER") || return 1
    if [[ "$owner" != "$OWNER_LABEL" ]]; then
      echo "Container $CONTAINER already exists and is not managed by Workflow B."
      return 1
    fi
    current_id=$(docker container inspect --format '{{if .State.Running}}{{.Image}}{{end}}' "$CONTAINER") || return 1
    if [[ "$current_id" == "$image_id" ]]; then
      return 0
    fi
    docker rm -f "$CONTAINER" > /dev/null || return 1
  fi

  echo "Starting $IMAGE ($image_id)"
  docker run -d --rm --name "$CONTAINER" --label "deployflow.workflow-b=$OWNER_LABEL" \
    -p 3000:3000 "$image_id" > /dev/null || return 1

  local attempt
  for attempt in {1..30}; do
    if docker exec "$CONTAINER" node -e 'fetch("http://127.0.0.1:3000/api/health").then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))' > /dev/null 2>&1; then
      echo "DeployFlow health check passed on port 3000."
      return 0
    fi
    sleep 2
  done
  docker logs "$CONTAINER" || true
  docker rm -f "$CONTAINER" > /dev/null 2>&1 || true
  return 1
}

deploy
