#!/usr/bin/env bash
# Staging: a test build of glazecalc beside production on this instance, at
# https://staging.glazecalcapp.com (docs/mfa-plan.md, "Phase 2"; deploy/README.md,
# "Staging"). Run as root: by the Deploy staging workflow through SSM Run
# Command (deploy/aws/staging-deploy-document.json), or by hand in Session Manager.
#
#   /opt/glazecalc/staging.sh staging-<sha>   an image from Deploy staging or scripts/build-staging.sh, in GHCR
#   /opt/glazecalc/staging.sh sha-<sha>       a master build from CI, as production uses
#   /opt/glazecalc/staging.sh status          what runs, its health, the instance's memory
#   /opt/glazecalc/staging.sh stop            stops staging (it can also stay running between rounds)
#   /opt/glazecalc/staging.sh reset-db        empties the staging database, after a typed confirmation
#
# <sha> is the full 40-character commit, pushed to GitHub: staging.sh,
# compose.staging.yaml and mongo-users.sh are first updated from it (re-running
# this script if it changed), and staging's nginx site after the start
# (install-nginx.sh), as deploy.sh does for production. A failed start puts
# back the staging version that was running (or leaves staging stopped) and says so.
#
# Production is never touched, on any path:
#   - every Compose command goes through staging(), which names the project
#     glazecalc-staging and compose.staging.yaml, and checks that file first;
#     never compose.prod.yaml, app.env, mongo.env or .env (production's tag);
#   - the app signs in to MongoDB as glazecalc_staging, a user who can read and
#     write the database glazecalc_staging and nothing else, so even a mistake
#     here cannot read or change production's data;
#   - the staging secrets must differ from production's, and mail goes only to
#     the addresses in /glazecalc/staging/mail-allowlist, without which staging
#     does not start;
#   - production's MongoDB container is only used to run mongosh for reset-db,
#     signed in as glazecalc_staging;
#   - staging is never backed up (backup.sh dumps the glazecalc database only).
set -euo pipefail

dir=/opt/glazecalc
# The guards below depend on these three names; never point them at production.
project=glazecalc-staging
db=glazecalc_staging
file=$dir/compose.staging.yaml
env_file=$dir/staging.env
tag_file=$dir/staging.tag
image=ghcr.io/aaronfilson/glazecalc
health=http://127.0.0.1:3001/api/health

usage() {
  echo "Usage: $0 staging-<sha> | sha-<sha> | status | stop | reset-db" >&2
  exit 2
}
fail() {
  echo "$*" >&2
  exit 1
}

[ $# -eq 1 ] || usage
arg=$1
[ "$(id -u)" = 0 ] || fail "Run as root (sudo -i in Session Manager)."
[ "$project" = glazecalc-staging ] && [ "$db" = glazecalc_staging ] || fail "This script only runs staging."
cd "$dir"

# One run at a time (inherited across GLAZECALC_STAGING_SELF re-exec).
if [ -z "${GLAZECALC_STAGING_LOCKED:-}" ]; then
  exec 9> /run/glazecalc-staging.lock
  flock -n 9 || fail "staging.sh is already running."
  export GLAZECALC_STAGING_LOCKED=1
fi
docker_lock=${GLAZECALC_DOCKER_LOCK:-/run/glazecalc-docker.lock}

# Deploying an image: its tag names its commit, and the image's revision label
# must name the same one (checked once it is pulled).
tag=
sha=
previous=
err=
installer=
ssm_tmp=
pulled_staging=no
if [[ "$arg" =~ ^(staging|sha)-([0-9a-f]{40})$ ]]; then
  tag=$arg
  sha=${BASH_REMATCH[2]}
fi
raw=https://raw.githubusercontent.com/AaronFilson/glazecalc/$sha/deploy

# The Compose file the running version uses, back in place (a failure before
# the new version started, including after self-re-exec), unless the start
# succeeded and removed the copy.
put_back_compose() { if [ -f "$file.prev" ]; then mv "$file.prev" "$file"; fi; }
cleanup_on_exit() {
  if [ -n "$err" ]; then rm -f "$err"; fi
  if [ -n "$installer" ]; then rm -f "$installer"; fi
  if [ -n "$ssm_tmp" ]; then rm -rf "$ssm_tmp"; fi
  rm -f "$env_file.new"
  put_back_compose
  # Only a staging-<sha> image: a sha-<sha> one is production's build, which
  # production may be running; the next prune clears it once nothing uses it.
  if [ "$pulled_staging" = yes ] && [[ "${tag:-}" == staging-* ]] && [ "$tag" != "${previous:-}" ]; then
    docker image rm -f "$image:$tag" > /dev/null 2>&1 || true
  fi
}
trap cleanup_on_exit EXIT

# That commit's staging files, checked below as any others. If staging.sh
# changed, the new one runs instead, once: it sees GLAZECALC_STAGING_SELF.
if [ -n "$sha" ] && [ "${GLAZECALC_STAGING_SELF:-}" != "$sha" ]; then
  staging_files=(staging.sh mongo-users.sh compose.staging.yaml)
  staging_pids=()
  for f in "${staging_files[@]}"; do
    curl -fsSL "$raw/$f" -o "$dir/$f.new" &
    staging_pids+=("$!")
  done
  failed_file=
  for i in "${!staging_files[@]}"; do
    if ! wait "${staging_pids[$i]}" && [ -z "$failed_file" ]; then
      failed_file=${staging_files[$i]}
    fi
  done
  if [ -n "$failed_file" ]; then
    rm -f "$dir/staging.sh.new" "$dir/mongo-users.sh.new" "$dir/compose.staging.yaml.new"
    fail "Could not download deploy/$failed_file at ${sha:0:12}: is the commit pushed to GitHub? Staging is unchanged."
  fi
  bash -n "$dir/staging.sh.new" && bash -n "$dir/mongo-users.sh.new" \
    || fail "The staging scripts at ${sha:0:12} do not parse; staging is unchanged."
  chmod 750 "$dir/staging.sh.new" "$dir/mongo-users.sh.new"
  mv "$dir/mongo-users.sh.new" "$dir/mongo-users.sh"
  # The Compose file the running version uses, for restore_previous.
  if [ -f "$dir/compose.staging.yaml" ] && [ ! -f "$dir/compose.staging.yaml.prev" ]; then
    cp -a "$dir/compose.staging.yaml" "$dir/compose.staging.yaml.prev"
  fi
  mv "$dir/compose.staging.yaml.new" "$dir/compose.staging.yaml"
  if ! cmp -s "$dir/staging.sh.new" "$dir/staging.sh"; then
    mv "$dir/staging.sh.new" "$dir/staging.sh"
    echo "staging.sh changed in ${sha:0:7}; running the new version."
    GLAZECALC_STAGING_SELF=$sha exec "$dir/staging.sh" "$arg"
  fi
  rm -f "$dir/staging.sh.new"
fi

# Every Compose command for staging. --project-name keeps it in its own project
# whatever the file says; --env-file /dev/null keeps production's .env (its
# GLAZECALC_TAG) out of it. The image tag comes from $use_tag.
use_tag=
staging() {
  GLAZECALC_STAGING_TAG="${use_tag:-none}" docker compose --progress quiet --project-name "$project" \
    --project-directory "$dir" --env-file /dev/null -f "$file" "$@"
}

# compose.staging.yaml comes from the deployed commit (above), or was installed by hand. Check
# that it is the staging file: its own project, only an app service.
[ -f "$file" ] || fail "$file is missing (deploy/README.md, Staging: install the files)."
grep -qx 'name: glazecalc-staging' "$file" || fail "$file is not the staging Compose file."
grep -qx '    env_file: /opt/glazecalc/staging.env' "$file" || fail "$file does not read staging.env."
if [ ! -f "$env_file" ]; then install -m 600 /dev/null "$env_file"; fi
services=$(staging config --services) || fail "$file is not valid Compose."
[ "$services" = app ] || fail "$file must have only the app service, not: $services"

# Production's MongoDB container, running; staging uses its server, never its database.
mongo_container() {
  docker ps -q --filter label=com.docker.compose.project=glazecalc \
    --filter label=com.docker.compose.service=mongo --filter status=running
}
running_tag() { sed -n 's/^GLAZECALC_STAGING_TAG=//p' "$tag_file" 2> /dev/null || true; }
healthy() { curl -fsS --max-time 5 "$health" 2> /dev/null; }

region() {
  if [ -n "${AWS_REGION:-}" ]; then
    echo "$AWS_REGION"
    return
  fi
  local token
  token=$(curl -fsS -X PUT http://169.254.169.254/latest/api/token -H 'X-aws-ec2-metadata-token-ttl-seconds: 60')
  curl -fsS -H "X-aws-ec2-metadata-token: $token" http://169.254.169.254/latest/meta-data/placement/region
}

free_mb() { df -Pm / | awk 'NR==2 {print $4}'; }

err=$(mktemp)

# One SSM parameter, decrypted. Any error stops here with staging unchanged, as
# deploy.sh does, naming the parameter.
param() {
  if ! aws ssm get-parameter --region "$region" --name "$1" --with-decryption \
    --query Parameter.Value --output text 2> "$err"; then
    cat "$err" >&2
    echo "Could not read $1 (deploy/README.md, Staging); staging is unchanged." >&2
    return 1
  fi
}

# Whether a line is in production's app.env. The value goes to grep on a pipe,
# never on a command line, where other users could see it.
in_production_env() { [ -f "$dir/app.env" ] && grep -qxF -f <(printf '%s\n' "$1") "$dir/app.env"; }

status() {
  local tag
  tag=$(running_tag)
  echo "Staging image: ${tag:-none yet}"
  staging ps -a --format '{{.Service}}: {{.Status}}'
  if healthy > /dev/null; then echo "Health: $(healthy)"; else echo "Health: not answering on $health"; fi
  echo
  free -m
  swapon --show
  docker stats --no-stream --format '{{.Name}}: {{.MemUsage}}'
}

case "$arg" in
  status)
    status
    exit 0
    ;;
  stop)
    use_tag=$(running_tag) staging down
    docker container prune -f > /dev/null 2>&1 || true
    docker image ls --format '{{.Repository}}:{{.Tag}}' "$image" \
      | grep -E ":staging-[0-9a-f]{40}$" \
      | xargs -r docker image rm > /dev/null 2>&1 || true
    echo "Staging stopped and its local images removed. Start it again with: $0 $(running_tag)"
    exit 0
    ;;
  reset-db)
    # Drops every collection of glazecalc_staging, signed in as glazecalc_staging:
    # that user can drop nothing else. Typed confirmation, so never from Run Command.
    [ -t 0 ] || fail "reset-db asks for a typed confirmation; run it in a Session Manager shell."
    read -r -p "This deletes every account and record in the staging database $db. Type $db to go on: " answer
    [ "$answer" = "$db" ] || fail "Nothing was deleted."
    mongo=$(mongo_container)
    [ -n "$mongo" ] || fail "Production's MongoDB is not running; nothing was deleted."
    region=$(region)
    pw=$(param /glazecalc/staging/mongo-password)
    tag=$(running_tag)
    was_running=$(staging ps -q --status running app)
    if [ -n "$was_running" ]; then use_tag=$tag staging stop app; fi
    # mongosh connects without credentials and signs in from the environment, so
    # the password is on no command line. It refuses any other database.
    PW=$pw docker exec -i -e PW "$mongo" mongosh --quiet --norc "mongodb://localhost:27017/$db" --eval "
      const name = 'glazecalc_staging';
      if (db.getName() !== name) quit(2);
      db.auth(name, process.env.PW);
      const names = db.getCollectionNames();
      names.forEach((c) => db.getCollection(c).drop());
      print('Dropped ' + names.length + ' collections from ' + db.getName() + '.');
    " || fail "Emptying $db failed."
    unset pw
    if [ -n "$was_running" ]; then
      use_tag=$tag staging up -d --wait --wait-timeout 180
      use_tag=$tag staging run --rm --no-deps app node scripts/seed-standard.js
      echo "Staging is running $tag again, with the standard data only."
    fi
    exit 0
    ;;
esac

# Deploying an image (its tag and commit were read above).
[ -n "$sha" ] || usage
previous=$(running_tag)
# Put back after a failure only if it was running: one stopped between rounds stays stopped.
was_running=$(use_tag=$previous staging ps -q --status running app)

# A second Node process on a 1 GB instance: only with swap to absorb peaks, so
# staging can never push production's MongoDB out of memory.
swapon --noheadings --show | grep -q . \
  || fail "No swap is on. Add the swap file first (deploy/README.md, Staging, step 1); nothing was changed."
docker network inspect glazecalc_data > /dev/null 2>&1 \
  || fail "Production's network glazecalc_data does not exist: make it (deploy/README.md, Staging, step 4)."
[ -n "$(mongo_container)" ] || fail "Production's MongoDB is not running: start production first."

region=$(region)

# Serialize Docker prune and pull across deploy.sh and staging.sh so a
# concurrent prune cannot race with an in-flight pull.
# Reclaim stopped containers and any older staging images (keeping $previous
# only when it is actually running for restore_previous) before pulling, and
# refuse to pull unless / has headroom for both staging and production's MongoDB.
exec 6> "$docker_lock"
flock -w 300 6 || fail "Could not acquire Docker lock $docker_lock within 300s; staging is unchanged."
docker container prune -f > /dev/null 2>&1 || true
docker builder prune -af > /dev/null 2>&1 || true
docker image prune -af --filter 'label!=com.glazecalcapp.staging' > /dev/null 2>&1 || true
keep_before_pull=none
if [ -n "$was_running" ] && [ -n "$previous" ]; then keep_before_pull=$previous; fi
docker image ls --format '{{.Repository}}:{{.Tag}}' "$image" \
  | grep -E ":staging-[0-9a-f]{40}$" \
  | grep -vxF -e "$image:$tag" -e "$image:$keep_before_pull" \
  | xargs -r docker image rm > /dev/null 2>&1 || true

min_free_mb=${GLAZECALC_STAGING_MIN_FREE_MB:-6144}
avail_mb=$(free_mb)
if [ "$avail_mb" -lt "$min_free_mb" ]; then
  df -h / >&2 || true
  docker system df >&2 || true
  fail "Only ${avail_mb} MB free on / (staging needs at least ${min_free_mb} MB so production keeps headroom); staging is unchanged."
fi

if ! docker pull --quiet "$image:$tag" > /dev/null; then
  fail "There is no image $image:$tag (Deploy staging or scripts/build-staging.sh pushes one); staging is unchanged."
fi
pulled_staging=yes
ref=$(docker image inspect -f '{{ index .Config.Labels "org.opencontainers.image.revision" }}' "$image:$tag" 2> /dev/null || true)
[ "$ref" = "$sha" ] || fail "$image:$tag is labelled with commit '${ref:-none}', not $sha; staging is unchanged."
[ "$(docker image inspect -f '{{.Architecture}}' "$image:$tag")" = "$(docker version -f '{{.Server.Arch}}')" ] \
  || fail "$image:$tag is not built for this instance's architecture; staging is unchanged."

# staging.env, from /glazecalc/staging/* and the shared SMTP setting. Written
# whole and moved into place, root-only. All parameters are read concurrently
# with singular ssm:GetParameter into a root-only temp directory (cleaned up
# below and in cleanup_on_exit).
umask 077
ssm_tmp=$(mktemp -d)
ssm_pids=()
fetch_ssm() {
  local key=$1 name=$2
  (
    if aws ssm get-parameter --region "$region" --name "$name" --with-decryption \
        --query Parameter.Value --output text > "$ssm_tmp/$key.val" 2> "$ssm_tmp/$key.err"; then
      printf '0\n' > "$ssm_tmp/$key.rc"
    else
      printf '1\n' > "$ssm_tmp/$key.rc"
    fi
  ) &
  ssm_pids+=("$!")
}
fetch_ssm app-secret /glazecalc/staging/app-secret
fetch_ssm mfa-key /glazecalc/staging/mfa-key
fetch_ssm mongo-password /glazecalc/staging/mongo-password
fetch_ssm mail-allowlist /glazecalc/staging/mail-allowlist
fetch_ssm smtp-url /glazecalc/smtp-url
for provider in google github microsoft; do
  fetch_ssm "$provider-id" "/glazecalc/staging/$provider-client-id"
  fetch_ssm "$provider-secret" "/glazecalc/staging/$provider-client-secret"
done
wait "${ssm_pids[@]}"

require_ssm() {
  local key=$1 name=$2
  if [ "$(< "$ssm_tmp/$key.rc")" != 0 ]; then
    cat "$ssm_tmp/$key.err" >&2
    echo "Could not read $name (deploy/README.md, Staging); staging is unchanged." >&2
    return 1
  fi
  cat "$ssm_tmp/$key.val"
}

app_secret=$(require_ssm app-secret /glazecalc/staging/app-secret)
mfa_key=$(require_ssm mfa-key /glazecalc/staging/mfa-key)
mongo_password=$(require_ssm mongo-password /glazecalc/staging/mongo-password)
# Required: without it a staging database could email real people.
if ! allowlist=$(require_ssm mail-allowlist /glazecalc/staging/mail-allowlist); then
  grep -q ParameterNotFound "$ssm_tmp/mail-allowlist.err" \
    && echo "Staging never starts without a mail allowlist (deploy/README.md, Staging)." >&2
  exit 1
fi
allowlist=$(printf '%s' "$allowlist" | tr -d ' ')
[ -n "$allowlist" ] \
  || fail "/glazecalc/staging/mail-allowlist must be addresses or @domains, separated by commas; staging is unchanged."
IFS=, read -r -a entries <<< "$allowlist,"
for entry in "${entries[@]}"; do
  [[ "$entry" =~ ^([^@]+@|@)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$ ]] \
    || fail "/glazecalc/staging/mail-allowlist: '$entry' is not an address or an @domain; staging is unchanged."
done

[[ "$app_secret" =~ ^[A-Za-z0-9+/=_-]{32,}$ ]] \
  || fail "/glazecalc/staging/app-secret must be 32 or more characters (openssl rand -base64 48); staging is unchanged."
[[ "$mfa_key" =~ ^[A-Za-z0-9+/]{43}=$ ]] \
  || fail "/glazecalc/staging/mfa-key must be 32 bytes in base64 (openssl rand -base64 32); staging is unchanged."
[[ "$mongo_password" =~ ^[A-Za-z0-9]{20,}$ ]] \
  || fail "/glazecalc/staging/mongo-password must be 20 or more letters and digits (openssl rand -hex 32); staging is unchanged."
# Never production's: a shared key would let staging decrypt production's secrets.
if in_production_env "APP_SECRET=$app_secret" || in_production_env "MFA_KEY=$mfa_key" \
  || in_production_env "MONGODB_URI=mongodb://glazecalc:$mongo_password@mongo:27017/glazecalc?authSource=glazecalc"; then
  fail "A /glazecalc/staging/* secret is the same as production's; make a new one (openssl rand). Staging is unchanged."
fi

{
  printf 'APP_SECRET=%s\n' "$app_secret"
  printf 'MONGODB_URI=mongodb://%s:%s@mongo:27017/%s?authSource=%s\n' "$db" "$mongo_password" "$db" "$db"
  printf 'MFA_KEY=%s\n' "$mfa_key"
  printf 'MAIL_ALLOWLIST=%s\n' "$allowlist"
} > "$env_file.new"
unset app_secret mfa_key mongo_password
# The shared SES setting, as deploy.sh reads it: MAIL_ALLOWLIST keeps it to the owner.
if [ "$(< "$ssm_tmp/smtp-url.rc")" = 0 ]; then
  smtp=$(< "$ssm_tmp/smtp-url.val")
  printf 'MAIL_TRANSPORT=smtp\nSMTP_URL=%s\n' "$smtp" >> "$env_file.new"
  echo "Email: on, to $allowlist only."
elif grep -q ParameterNotFound "$ssm_tmp/smtp-url.err"; then
  echo "Email: off (no /glazecalc/smtp-url)."
else
  cat "$ssm_tmp/smtp-url.err" >&2
  fail "Could not read /glazecalc/smtp-url; staging is unchanged."
fi
unset smtp
# Sign in with Google, GitHub and Microsoft, from staging's own provider apps
# (/glazecalc/staging/<provider>-client-id and -client-secret): a GitHub OAuth
# app has one callback URL, so production's cannot serve staging, and staging
# has its own Google client and Microsoft app registration too. Each is off
# until both of its parameters exist.
for provider in google github microsoft; do
  upper=$(printf '%s' "$provider" | tr '[:lower:]' '[:upper:]')
  id_rc=$(< "$ssm_tmp/$provider-id.rc")
  sec_rc=$(< "$ssm_tmp/$provider-secret.rc")
  if [ "$id_rc" = 0 ] && [ "$sec_rc" = 0 ]; then
    client_id=$(< "$ssm_tmp/$provider-id.val")
    client_secret=$(< "$ssm_tmp/$provider-secret.val")
    if in_production_env "${upper}_CLIENT_SECRET=$client_secret"; then
      fail "/glazecalc/staging/$provider-client-secret is production's; staging needs its own app. Staging is unchanged."
    fi
    printf '%s_CLIENT_ID=%s\n%s_CLIENT_SECRET=%s\n' "$upper" "$client_id" "$upper" "$client_secret" >> "$env_file.new"
    echo "Sign in with $provider: on."
  elif [ "$id_rc" != 0 ] && grep -q ParameterNotFound "$ssm_tmp/$provider-id.err"; then
    echo "Sign in with $provider: off (no /glazecalc/staging/$provider-client-id or -client-secret)."
  elif [ "$id_rc" = 0 ] && grep -q ParameterNotFound "$ssm_tmp/$provider-secret.err"; then
    echo "Sign in with $provider: off (no /glazecalc/staging/$provider-client-id or -client-secret)."
  else
    if [ "$id_rc" != 0 ]; then
      cat "$ssm_tmp/$provider-id.err" >&2
    else
      cat "$ssm_tmp/$provider-secret.err" >&2
    fi
    fail "Could not read /glazecalc/staging/$provider-client-id or -client-secret; staging is unchanged."
  fi
  unset client_id client_secret
done
grep -q '^MAIL_ALLOWLIST=.' "$env_file.new" || fail "No MAIL_ALLOWLIST; staging is unchanged."
rm -rf "$ssm_tmp"
ssm_tmp=
mv "$env_file.new" "$env_file"
umask 022

restore_previous() {
  echo "Staging $tag failed." >&2
  use_tag=$tag staging ps -a --format '{{.Service}}: {{.Status}}' >&2 || true
  use_tag=$tag staging logs --no-color --tail 30 app >&2 || true
  # With the Compose file it ran with, if this run replaced it.
  if [ -f "$file.prev" ]; then
    use_tag=$tag staging down || true
    mv "$file.prev" "$file"
  fi
  if [ -n "$was_running" ] && [ -n "$previous" ] && [ "$previous" != "$tag" ]; then
    echo "Starting the previous staging version again: $previous" >&2
    if use_tag=$previous staging up -d --wait --wait-timeout 180; then
      exit 1
    fi
    echo "The previous version is not healthy either." >&2
  fi
  # A failing container would only restart again and again, using memory.
  use_tag=$tag staging down || true
  echo "Staging is stopped." >&2
  exit 1
}

echo "Starting staging $tag (previous: ${previous:-none})"
started=$(date -u +%Y-%m-%dT%H:%M:%SZ)
use_tag=$tag staging up -d --wait --wait-timeout 180 || restore_previous
healthy > /dev/null || restore_previous
# Indexes it could not build (server/main.ts), as deploy.sh checks.
if use_tag=$tag staging logs --no-color --since "$started" app 2>&1 | grep 'Could not build the indexes' >&2; then
  restore_previous
fi
# The running app must have the allowlist, whatever the Compose file says.
container=$(use_tag=$tag staging ps -q app)
docker inspect -f '{{range .Config.Env}}{{println .}}{{end}}' "$container" | grep -q '^MAIL_ALLOWLIST=.' \
  || restore_previous
printf 'GLAZECALC_STAGING_TAG=%s\n' "$tag" > "$tag_file"
pulled_staging=no
rm -f "$file.prev"

# Standard materials, additives and advice from this image, as deploy.sh loads them.
use_tag=$tag staging run --rm --no-deps app node scripts/seed-standard.js > /dev/null \
  || echo "Staging runs $tag, but loading the standard data failed; run this again." >&2

# Staging's nginx site from the same commit, by that commit's install-nginx.sh,
# which stays out of $dir: production's copy comes only with production's deploys.
nginx_failed=no
installer=$(mktemp)
if ! curl -fsSL "$raw/install-nginx.sh" -o "$installer" 2> /dev/null; then
  echo "${sha:0:7} has no install-nginx.sh; staging's nginx site is unchanged."
elif ! bash "$installer" staging "$sha" 6>&-; then
  nginx_failed=yes
fi
rm -f "$installer"

# Older staging images, never production's (sha-*): only the running one stays.
docker image ls --format '{{.Repository}}:{{.Tag}}' "$image" \
  | grep -E ":staging-[0-9a-f]{40}$" \
  | grep -vxF -e "$image:$tag" \
  | xargs -r docker image rm > /dev/null 2>&1 || true
exec 6>&-

echo "Staged $tag (previous: ${previous:-none}): https://staging.glazecalcapp.com"
echo "Health: $(healthy)"
echo "It can stay running between rounds; to stop it: $0 stop"
[ "$nginx_failed" = no ] || fail "But nginx kept staging's previous site (above): fix it and deploy again."
