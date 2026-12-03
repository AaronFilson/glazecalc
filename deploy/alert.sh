#!/usr/bin/env bash
# Publishes an operational failure notice to the glazecalc-alerts SNS topic
# (invoked by glazecalc-alert@.service on systemd unit failures, or directly).
set -euo pipefail

unit="${1:-unknown}"
subject="${2:-Glazecalc alert: $unit failed}"

token=$(curl -fsS --max-time 5 -X PUT http://169.254.169.254/latest/api/token \
  -H 'X-aws-ec2-metadata-token-ttl-seconds: 60')
doc=$(curl -fsS --max-time 5 -H "X-aws-ec2-metadata-token: $token" \
  http://169.254.169.254/latest/dynamic/instance-identity/document)
region=$(printf '%s\n' "$doc" | sed -n 's/.*"region"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')
account=$(printf '%s\n' "$doc" | sed -n 's/.*"accountId"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')
instance=$(printf '%s\n' "$doc" | sed -n 's/.*"instanceId"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')

body=$(
  printf 'Instance: %s (%s)\nTime: %s\nUnit: %s\n\n' "$instance" "$region" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$unit"
  if [ $# -ge 3 ]; then
    printf '%s\n\n' "$3"
  fi
  echo '=== Disk ==='
  df -h / /var/tmp 2>&1 || true
  if [[ "$unit" == *.service ]]; then
    echo
    echo "=== Last journal lines ($unit) ==="
    journalctl -u "$unit" -n 25 --no-pager 2>&1 || true
  fi
)

aws sns publish \
  --region "$region" \
  --topic-arn "arn:aws:sns:$region:$account:glazecalc-alerts" \
  --subject "${subject:0:100}" \
  --message "$body" >/dev/null
