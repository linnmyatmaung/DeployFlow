#!/usr/bin/env bash
set -uo pipefail

IMAGE="ghcr.io/linnmyatmaung/deployflow:latest"
CONTAINER="deployflow-workflow-b"
OWNER_LABEL="deployflow.workflow-b"
PID_FILE="/tmp/deployflow-workflow-b.pid"
LOG_FILE="/tmp/deployflow-workflow-b.log"
INTERVAL=120

if [[ "${1:-}" == "--start" ]]; then
  if [[ -f "$PID_FILE" ]]; then
    read -r pid < "$PID_FILE"
    if [[ "$pid" =~ ^[0-9]+$ ]] && kill -0 "$pid" 2>/dev/null; then
      exit 0
    fi
  fi
  nohup bash "$0" > "$LOG_FILE" 2>&1 < /dev/null &
  echo "$!" > "$PID_FILE"
  exit 0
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

if [[ "${1:-}" == "--once" ]]; then
  deploy
  exit $?
fi

while true; do
  if ! deploy; then
    echo "Deployment check failed; retrying in $INTERVAL seconds."
  fi
  sleep "$INTERVAL"
done
