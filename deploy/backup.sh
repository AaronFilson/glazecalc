#!/usr/bin/env bash
# Nightly MongoDB dump to S3 (run by glazecalc-backup.timer, as root).
# The bucket's lifecycle rule expires old dumps; EBS snapshots are the second copy.
#
# Restore a dump with restore.sh, never with mongorestore alone: it also
# deletes again the accounts deleted since the dump was made.
# mongodump runs as the app's MongoDB user; its password is in the mongo container's environment.
set -euo pipefail

# Runs a MongoDB tool in the mongo container as the app's user. The password,
# from the container's environment, reaches the tool in a config file read
# from a here-document (--config /dev/fd/3), never on a command line, which
# any process on the instance could read (ps). It is letters and digits only
# (deploy.sh checks), so it needs no escaping in the file's YAML.
as_app() {
  docker compose -f compose.prod.yaml exec -T mongo sh -c '"$@" --config /dev/fd/3 --username glazecalc \
    --authenticationDatabase glazecalc 3<<EOF
password: "$MONGO_APP_PASSWORD"
EOF
' sh "$@"
}

cd /opt/glazecalc

# Serialize backups with deploy/restore/maintenance so two mongodumps or Docker
# prunes never collide when glazecalc-backup.timer overlaps a deploy.
exec 7> /run/glazecalc-backup.lock
flock -w 300 7 || {
  echo "Timed out waiting for /run/glazecalc-backup.lock." >&2
  exit 1
}

# Nightly housekeeping across the shared host: clear exited containers and unused
# images older than 24 hours (and unattached staging images older than 72 hours
# when staging is stopped), then check that /var/tmp has room for the dump.
docker container prune -f --filter 'until=24h' >/dev/null 2>&1 || true
docker builder prune -af --filter 'until=24h' >/dev/null 2>&1 || true
docker image prune -af --filter 'until=24h' --filter 'label!=com.glazecalcapp.staging' >/dev/null 2>&1 || true
if [ -z "$(docker ps -q --filter label=com.docker.compose.project=glazecalc-staging 2>/dev/null || true)" ]; then
  docker image prune -af --filter 'until=72h' >/dev/null 2>&1 || true
fi
avail_mb=$(df -Pm /var/tmp | awk 'NR==2 {print $4}')
if [ "$avail_mb" -lt 512 ]; then
  echo "Only ${avail_mb} MB free on /var/tmp; refusing to dump MongoDB." >&2
  df -h /var/tmp >&2 || true
  exit 1
fi
token=$(curl -fsS -X PUT http://169.254.169.254/latest/api/token -H 'X-aws-ec2-metadata-token-ttl-seconds: 60')
region=$(curl -fsS -H "X-aws-ec2-metadata-token: $token" http://169.254.169.254/latest/meta-data/placement/region)
bucket=$(aws ssm get-parameter --region "$region" --name /glazecalc/backup-bucket --query Parameter.Value --output text)

key="mongodump/glazecalc-$(date -u +%Y-%m-%dT%H%M%SZ).archive.gz"
# The dump goes to a local file first and is uploaded only once mongodump has
# finished: streamed straight to S3, a dump that failed part way would still
# be stored, cut short, under a normal name.
dump=$(mktemp /var/tmp/glazecalc-dump.XXXXXX)
log=$(mktemp /var/tmp/glazecalc-deletions.XXXXXX)
trap 'rm -f "$dump" "$log"' EXIT
# The deletion log stays out of the dump, so restoring one, even with --drop,
# leaves the live log as it is; restore.sh then deletes again every account in
# it. The log goes up beside the dump, for when the live database is lost too.
as_app mongodump --db glazecalc --excludeCollection deletions --archive --gzip --quiet > "$dump"
as_app mongodump --db glazecalc --collection deletions --archive --gzip --quiet > "$log"
gzip -t "$dump" && gzip -t "$log"
# Upload the deletion log first so a dump in S3 always has its deletion log beside it.
aws s3 cp "$log" "s3://$bucket/${key%.archive.gz}.deletions.archive.gz" --region "$region" --only-show-errors
aws s3 cp "$dump" "s3://$bucket/$key" --region "$region" --only-show-errors
mkdir -p /var/lib/glazecalc
touch /var/lib/glazecalc/last-backup
echo "Backup written to s3://$bucket/$key ($(stat -c %s "$dump") bytes), with its deletion log"
