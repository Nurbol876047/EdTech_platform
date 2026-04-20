#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STATE_DIR="$ROOT_DIR/.edtech-runtime"
SERVER_PID_FILE="$STATE_DIR/server.pid"
TUNNEL_PID_FILE="$STATE_DIR/tunnel.pid"
SERVER_LOG="$STATE_DIR/server.log"
TUNNEL_LOG="$STATE_DIR/tunnel.log"
PORT="${PORT:-9236}"
COMMAND="${1:-start}"

mkdir -p "$STATE_DIR"

is_running() {
  local pid_file="$1"
  if [[ -f "$pid_file" ]]; then
    local pid
    pid="$(cat "$pid_file")"
    if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
      return 0
    fi
  fi
  return 1
}

stop_process() {
  local pid_file="$1"
  if is_running "$pid_file"; then
    local pid
    pid="$(cat "$pid_file")"
    kill "$pid" 2>/dev/null || true
    wait "$pid" 2>/dev/null || true
  fi
  rm -f "$pid_file"
}

wait_for_http() {
  local attempt
  for attempt in $(seq 1 20); do
    if curl -fsS "http://127.0.0.1:${PORT}" >/dev/null 2>&1; then
      return 0
    fi
    sleep 1
  done
  return 1
}

extract_url() {
  if [[ -f "$TUNNEL_LOG" ]]; then
    grep -Eo 'https://[[:alnum:]]+\.lhr\.life' "$TUNNEL_LOG" | tail -n 1 || true
  fi
}

start_demo() {
  stop_process "$TUNNEL_PID_FILE"
  stop_process "$SERVER_PID_FILE"

  : > "$SERVER_LOG"
  : > "$TUNNEL_LOG"

  nohup python3 -m http.server "$PORT" --directory "$ROOT_DIR" >"$SERVER_LOG" 2>&1 &
  echo "$!" > "$SERVER_PID_FILE"

  if ! wait_for_http; then
    echo "Local server did not start on port $PORT." >&2
    exit 1
  fi

  nohup ssh -n -T -o StrictHostKeyChecking=no -o ServerAliveInterval=30 -R 80:127.0.0.1:"$PORT" nokey@localhost.run >"$TUNNEL_LOG" 2>&1 &
  echo "$!" > "$TUNNEL_PID_FILE"

  local url=""
  local attempt
  for attempt in $(seq 1 30); do
    url="$(extract_url)"
    if [[ -n "$url" ]]; then
      echo "Public URL: $url"
      echo "Local URL: http://127.0.0.1:${PORT}"
      return 0
    fi
    if ! is_running "$TUNNEL_PID_FILE"; then
      echo "Tunnel process stopped unexpectedly. Check $TUNNEL_LOG" >&2
      exit 1
    fi
    sleep 1
  done

  echo "Tunnel URL was not detected in time. Check $TUNNEL_LOG" >&2
  exit 1
}

show_status() {
  local server_status="stopped"
  local tunnel_status="stopped"
  local url=""

  if is_running "$SERVER_PID_FILE"; then
    server_status="running"
  fi

  if is_running "$TUNNEL_PID_FILE"; then
    tunnel_status="running"
    url="$(extract_url)"
  fi

  echo "Server: $server_status"
  echo "Tunnel: $tunnel_status"
  if [[ -n "$url" ]]; then
    echo "Public URL: $url"
  fi
}

case "$COMMAND" in
  start)
    start_demo
    ;;
  stop)
    stop_process "$TUNNEL_PID_FILE"
    stop_process "$SERVER_PID_FILE"
    echo "Public demo stopped."
    ;;
  status)
    show_status
    ;;
  *)
    echo "Usage: bash start_public_demo.sh [start|stop|status]" >&2
    exit 1
    ;;
esac
