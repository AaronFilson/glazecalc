#!/usr/bin/env bash
# Periodic host watchdog (run every 15 minutes by glazecalc-watchdog.timer):
# emails glazecalc-alerts via alert.sh once when root disk passes 80%, when
# nightly backups fall more than 26 hours behind, or when /api/health stops
# answering outside a deploy — and once again when the condition clears.
set -euo pipefail

state_dir=/var/lib/glazecalc/alerts
mkdir -p "$state_dir"

notify() {
  local key=$1 ok=$2 problem_subject=$3 resolved_subject=$4 details=$5
  local flag="$state_dir/$key"
  if [ "$ok" = yes ]; then
    if [ -f "$flag" ]; then
      rm -f "$flag"
      /opt/glazecalc/alert.sh "watchdog:$key" "$resolved_subject" "$details" || true
    fi
  elif [ ! -f "$flag" ]; then
    printf '%s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > "$flag"
    /opt/glazecalc/alert.sh "watchdog:$key" "$problem_subject" "$details"
  fi
}

# 1. Root disk usage under 80%.
used_pct=$(df -Pm / | awk 'NR==2 {gsub(/%/, "", $5); print $5}')
disk_ok=yes
if [ "${used_pct:-0}" -ge 80 ]; then disk_ok=no; fi
notify disk "$disk_ok" \
  "Glazecalc alert: root disk at ${used_pct}%" \
  "Glazecalc resolved: root disk back to ${used_pct}%" \
  "Root filesystem / is ${used_pct}% full."

# 2. Nightly S3 backup freshness (within 26 hours, once backup.sh has recorded one).
stamp=/var/lib/glazecalc/last-backup
if [ -f "$stamp" ]; then
  now=$(date +%s)
  last=$(stat -c %Y "$stamp")
  age_hours=$(( (now - last) / 3600 ))
  backup_ok=yes
  if [ $(( now - last )) -gt 93600 ]; then backup_ok=no; fi
  notify backup "$backup_ok" \
    "Glazecalc alert: no S3 backup in ${age_hours}h" \
    "Glazecalc resolved: S3 backup succeeded" \
    "Last recorded S3 dump (/var/lib/glazecalc/last-backup) is ${age_hours} hours old."
fi

# 3. Local production /api/health outside of an active deploy/restore/user run.
deploy_busy=no
if [ -f /run/glazecalc-prod.lock ] && ! (exec 9>/run/glazecalc-prod.lock; flock -n 9); then
  deploy_busy=yes
fi
if [ "$deploy_busy" = no ]; then
  health_ok=yes
  if ! curl -fsS --max-time 5 http://127.0.0.1:3000/api/health >/dev/null 2>&1; then
    sleep 5
    if ! curl -fsS --max-time 5 http://127.0.0.1:3000/api/health >/dev/null 2>&1; then
      health_ok=no
    fi
  fi
  notify health "$health_ok" \
    "Glazecalc alert: production /api/health failing" \
    "Glazecalc resolved: production /api/health healthy" \
    "$(docker ps -a --format '{{.Names}}: {{.Status}}' 2>&1 || true)"
fi
