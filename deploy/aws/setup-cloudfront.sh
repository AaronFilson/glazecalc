#!/usr/bin/env bash
# Sets up (or updates) CloudFront in front of staging and production with zero
# downtime. Safe to run twice (or after a partial run): every step checks what
# is already in place, skips completed work, and probes CloudFront end-to-end
# before changing Route 53 DNS.
#
# Run as the admin, after deploying this release to production (GitHub Actions
# -> Deploy, so nginx and enable-https.sh on the instance know origin.<domain>):
#
#   bash deploy/aws/setup-cloudfront.sh                 # staging first, then production
#   bash deploy/aws/setup-cloudfront.sh --staging-only  # cut over staging only; run again without the flag for production
#   bash deploy/aws/setup-cloudfront.sh rollback        # point Route 53 DNS directly back at the EC2 Elastic IP
set -euo pipefail

mode=all
case "${1:-}" in
  '') mode=all ;;
  --staging-only) mode=staging-only ;;
  rollback) mode=rollback ;;
  *)
    echo "Usage: bash $0 [--staging-only | rollback]" >&2
    exit 2
    ;;
esac
[ $# -le 1 ] || {
  echo "Usage: bash $0 [--staging-only | rollback]" >&2
  exit 2
}

account=${GLAZECALC_ACCOUNT:-724654236968}
region=${GLAZECALC_REGION:-us-west-2}
zone=${GLAZECALC_ZONE_ID:-Z383KEIS9CPHD5}
domain=${GLAZECALC_DOMAIN:-glazecalcapp.com}
origin_host=origin.$domain
staging_host=staging.$domain
www_host=www.$domain
cf_alias_zone=Z2FDTNDATAQYW2
export AWS_PAGER=""

repo_root=$(cd "$(dirname "$0")/../.." && pwd)
cd "$repo_root"

say() { printf '\n== %s\n' "$*"; }
fail() {
  echo "$*" >&2
  exit 1
}

who=$(aws sts get-caller-identity --query Account --output text)
[ "$who" = "$account" ] || fail "Signed in to AWS account $who, expected $account."

instance=$(aws ec2 describe-instances --region "$region" \
  --filters Name=tag:app,Values=glazecalc Name=instance-state-name,Values=running \
  --query 'Reservations[].Instances[0].InstanceId | [0]' --output text)
[ -n "$instance" ] && [ "$instance" != None ] \
  || fail "No running EC2 instance tagged app=glazecalc found in $region."

public_ip=$(aws ec2 describe-addresses --region "$region" \
  --filters Name=tag:app,Values=glazecalc \
  --query 'Addresses[0].PublicIp' --output text)
[[ "$public_ip" =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ ]] \
  || fail "Could not find the Elastic IP tagged app=glazecalc in $region (got '$public_ip')."

echo "Account:    $account ($region)"
echo "Instance:   $instance ($public_ip)"
echo "Domain:     $domain (Route 53 zone $zone)"

# Resolves an IPv4 address portably across macOS and Linux (CloudShell).
resolve_ipv4() {
  python3 -c 'import socket, sys; print(socket.gethostbyname(sys.argv[1]))' "$1"
}

# Runs a shell snippet on $instance via SSM Run Command and waits up to 3 minutes.
run_on_instance() {
  local comment=$1 script=$2 params cmd_id out status
  params=$(SCRIPT="$script" python3 -c 'import json, os; print(json.dumps({"commands": [os.environ["SCRIPT"]]}))')
  cmd_id=$(aws ssm send-command --region "$region" \
    --instance-ids "$instance" \
    --document-name AWS-RunShellScript \
    --comment "$comment" \
    --parameters "$params" \
    --query Command.CommandId --output text)
  for _ in $(seq 1 90); do
    if out=$(aws ssm get-command-invocation --region "$region" \
      --command-id "$cmd_id" --instance-id "$instance" --output json 2>/dev/null); then
      status=$(printf '%s' "$out" | python3 -c 'import json, sys; print(json.load(sys.stdin)["Status"])')
      case "$status" in
        Pending | InProgress | Delayed) ;;
        Success)
          printf '%s' "$out" | python3 -c 'import json, sys; s = json.load(sys.stdin).get("StandardOutputContent", ""); sys.stdout.write(s)'
          return 0
          ;;
        *)
          printf '%s' "$out" | python3 -c '
import json, sys
d = json.load(sys.stdin)
sys.stdout.write(d.get("StandardOutputContent", ""))
sys.stderr.write(d.get("StandardErrorContent", ""))
'
          fail "SSM command $cmd_id ($comment) ended with status $status."
          ;;
      esac
    fi
    sleep 2
  done
  fail "Timed out waiting for SSM command $cmd_id ($comment)."
}

# Applies a Route 53 change batch JSON (if non-empty) and waits for propagation.
apply_dns_changes() {
  local batch=$1 change_id
  change_id=$(aws route53 change-resource-record-sets --hosted-zone-id "$zone" \
    --change-batch "$batch" --query ChangeInfo.Id --output text)
  echo "Waiting for Route 53 change $change_id to propagate..."
  aws route53 wait resource-record-sets-changed --id "$change_id"
}

# ---------------------------------------------------------------------------
# Rollback mode: point production (and staging, if aliased) directly back at EC2.
# ---------------------------------------------------------------------------
if [ "$mode" = rollback ]; then
  say "Rolling DNS back directly to EC2 ($public_ip)"
  records_json=$(aws route53 list-resource-record-sets --hosted-zone-id "$zone" --output json)
  batch=$(RECORDS="$records_json" DOMAIN="$domain" STAGING="$staging_host" WWW="$www_host" IP="$public_ip" python3 - <<'EOF'
import json, os

records = json.loads(os.environ["RECORDS"])["ResourceRecordSets"]
ip = os.environ["IP"]
by_key = {(r["Name"].rstrip(".").lower(), r["Type"]): r for r in records}

targets = [os.environ["DOMAIN"], os.environ["WWW"]]
staging = os.environ["STAGING"].lower()
if (staging, "A") in by_key or (staging, "AAAA") in by_key:
    targets.append(os.environ["STAGING"])

changes = []
for host in targets:
    key_a = (host.lower(), "A")
    cur_a = by_key.get(key_a)
    already_direct = (
        cur_a is not None
        and "AliasTarget" not in cur_a
        and [x["Value"] for x in cur_a.get("ResourceRecords", [])] == [ip]
    )
    if not already_direct:
        changes.append({
            "Action": "UPSERT",
            "ResourceRecordSet": {
                "Name": host,
                "Type": "A",
                "TTL": 300,
                "ResourceRecords": [{"Value": ip}],
            },
        })
    cur_aaaa = by_key.get((host.lower(), "AAAA"))
    if cur_aaaa is not None and "AliasTarget" in cur_aaaa:
        changes.append({"Action": "DELETE", "ResourceRecordSet": cur_aaaa})

print(json.dumps({"Changes": changes}) if changes else "")
EOF
  )
  if [ -z "$batch" ]; then
    echo "DNS already points directly to $public_ip (no CloudFront Alias records to remove)."
  else
    apply_dns_changes "$batch"
    echo "Rolled DNS back to $public_ip."
  fi
  exit 0
fi

# ---------------------------------------------------------------------------
# Pre-flight: confirm the instance already runs the release with --with-origin.
# ---------------------------------------------------------------------------
say "Checking nginx and enable-https.sh on $instance"
run_on_instance "glazecalc CloudFront preflight" "
set -euo pipefail
if ! grep -q -- '--with-origin' /opt/glazecalc/enable-https.sh 2>/dev/null \
  || ! grep -q '$origin_host' /etc/nginx/sites-available/glazecalc 2>/dev/null \
  || [ ! -f /etc/nginx/snippets/glazecalc-cloudfront.conf ]; then
  echo 'Deploy this release to production first (GitHub Actions -> Deploy) so nginx and enable-https.sh have the CloudFront origin configuration.' >&2
  exit 1
fi
echo 'Instance files: ready.'
"

# ---------------------------------------------------------------------------
# Step 1: Route 53 A record for origin.<domain> -> Elastic IP.
# ---------------------------------------------------------------------------
say "Step 1/5: Route 53 record $origin_host -> $public_ip"
records_json=$(aws route53 list-resource-record-sets --hosted-zone-id "$zone" \
  --start-record-name "$origin_host." --start-record-type A --max-items 5 --output json)
origin_batch=$(RECORDS="$records_json" ORIGIN="$origin_host" IP="$public_ip" python3 - <<'EOF'
import json, os

records = json.loads(os.environ["RECORDS"])["ResourceRecordSets"]
origin = os.environ["ORIGIN"].lower()
ip = os.environ["IP"]
cur = next((r for r in records if r["Name"].rstrip(".").lower() == origin and r["Type"] == "A"), None)
if cur and "AliasTarget" not in cur and [x["Value"] for x in cur.get("ResourceRecords", [])] == [ip]:
    print("")
else:
    print(json.dumps({
        "Changes": [{
            "Action": "UPSERT",
            "ResourceRecordSet": {
                "Name": os.environ["ORIGIN"],
                "Type": "A",
                "TTL": 300,
                "ResourceRecords": [{"Value": ip}],
            },
        }]
    }))
EOF
)
if [ -z "$origin_batch" ]; then
  echo "DNS $origin_host: already points to $public_ip."
else
  apply_dns_changes "$origin_batch"
  echo "DNS $origin_host: set to $public_ip."
fi

# ---------------------------------------------------------------------------
# Step 2: Expand Let's Encrypt certificate on EC2 with origin.<domain>.
# ---------------------------------------------------------------------------
say "Step 2/5: Let's Encrypt certificate for $origin_host on $instance"
run_on_instance "glazecalc enable-https --with-origin" "
set -euo pipefail
for _ in \$(seq 1 60); do
  resolved=\$(getent ahostsv4 '$origin_host' | awk 'NR == 1 { print \$1 }' || true)
  if [ \"\$resolved\" = '$public_ip' ]; then break; fi
  sleep 2
done
cert=/etc/letsencrypt/live/glazecalcapp.com/cert.pem
if [ -f \"\$cert\" ] && openssl x509 -in \"\$cert\" -noout -ext subjectAltName 2>/dev/null | grep -Eq 'DNS:${origin_host}(,|\$)'; then
  nginx -t
  echo 'Certificate: already includes $origin_host.'
else
  /opt/glazecalc/enable-https.sh --with-origin --dry-run
  /opt/glazecalc/enable-https.sh --with-origin
fi
code=\$(curl -ks -o /dev/null -w '%{http_code}' --resolve '$origin_host:443:127.0.0.1' 'https://$origin_host/api/health')
if [ \"\$code\" != 403 ]; then
  echo \"Expected 403 for direct non-CloudFront request to $origin_host, got \$code.\" >&2
  exit 1
fi
echo 'Origin check: direct non-CloudFront request to https://$origin_host answered 403 as expected.'
"

# ---------------------------------------------------------------------------
# Step 3: CDK bootstrap us-east-1 (if needed) and deploy glazecalc-edge.
# ---------------------------------------------------------------------------
say "Step 3/5: CDK stack glazecalc-edge in us-east-1 (ACM + staging & production CloudFront)"
if [ ! -d deploy/cdk/node_modules ]; then
  (cd deploy/cdk && npm ci --ignore-scripts --no-audit --no-fund)
fi
toolkit_status=$(aws cloudformation describe-stacks --region us-east-1 --stack-name CDKToolkit \
  --query 'Stacks[0].StackStatus' --output text 2>/dev/null || true)
if [ "$toolkit_status" = CREATE_COMPLETE ] || [ "$toolkit_status" = UPDATE_COMPLETE ]; then
  echo "CDK bootstrap (us-east-1): already in place ($toolkit_status)."
else
  (cd deploy/cdk && npx --no-install cdk bootstrap "aws://$account/us-east-1")
fi
(
  cd deploy/cdk
  npx --no-install cdk deploy glazecalc-edge --require-approval never \
    -c "account=$account" -c "region=$region" -c "domain=$domain" -c "hostedZoneId=$zone"
)

# Look up both distributions in glazecalc-edge by their configured aliases.
dist_ids=$(aws cloudformation list-stack-resources --region us-east-1 --stack-name glazecalc-edge \
  --query "StackResourceSummaries[?ResourceType=='AWS::CloudFront::Distribution'].PhysicalResourceId" \
  --output text)
prod_dist_id=
prod_cf_domain=
staging_dist_id=
staging_cf_domain=
for id in $dist_ids; do
  info=$(aws cloudfront get-distribution --id "$id" \
    --query 'Distribution.{Domain:DomainName,Aliases:DistributionConfig.Aliases.Items}' --output json)
  cf_dom=$(printf '%s' "$info" | python3 -c 'import json, sys; print(json.load(sys.stdin)["Domain"])')
  aliases=$(printf '%s' "$info" | python3 -c 'import json, sys; print(" ".join(json.load(sys.stdin).get("Aliases") or []))')
  for alias in $aliases; do
    if [ "$alias" = "$domain" ]; then
      prod_dist_id=$id
      prod_cf_domain=$cf_dom
    elif [ "$alias" = "$staging_host" ]; then
      staging_dist_id=$id
      staging_cf_domain=$cf_dom
    fi
  done
done
[ -n "$prod_dist_id" ] && [ -n "$staging_dist_id" ] \
  || fail "Could not resolve both production and staging CloudFront distributions from glazecalc-edge."

echo "Staging CloudFront:    $staging_dist_id ($staging_cf_domain)"
echo "Production CloudFront: $prod_dist_id ($prod_cf_domain)"

# Builds an idempotent Route 53 Alias UPSERT batch for one or more hostnames.
alias_batch_for() {
  local cf_target=$1
  shift
  local all_records
  all_records=$(aws route53 list-resource-record-sets --hosted-zone-id "$zone" --output json)
  RECORDS="$all_records" TARGET="${cf_target%.}." ALIAS_ZONE="$cf_alias_zone" HOSTS="$*" python3 - <<'EOF'
import json, os

records = json.loads(os.environ["RECORDS"])["ResourceRecordSets"]
target = os.environ["TARGET"].lower()
alias_zone = os.environ["ALIAS_ZONE"]
by_key = {(r["Name"].rstrip(".").lower(), r["Type"]): r for r in records}

changes = []
for host in os.environ["HOSTS"].split():
    for rtype in ("A", "AAAA"):
        cur = by_key.get((host.lower(), rtype))
        alias = (cur or {}).get("AliasTarget") or {}
        if alias.get("DNSName", "").lower() == target and alias.get("HostedZoneId") == alias_zone:
            continue
        changes.append({
            "Action": "UPSERT",
            "ResourceRecordSet": {
                "Name": host,
                "Type": rtype,
                "AliasTarget": {
                    "HostedZoneId": alias_zone,
                    "DNSName": os.environ["TARGET"],
                    "EvaluateTargetHealth": False,
                },
            },
        })

print(json.dumps({"Changes": changes}) if changes else "")
EOF
}

# ---------------------------------------------------------------------------
# Step 4: Probe and cut over staging.<domain> first.
# ---------------------------------------------------------------------------
say "Step 4/5: Verify and switch $staging_host -> $staging_cf_domain"
aws cloudfront wait distribution-deployed --id "$staging_dist_id"
staging_cf_ip=$(resolve_ipv4 "$staging_cf_domain")

staging_headers=$(mktemp)
staging_probe=$(mktemp)
trap 'rm -f "$staging_headers" "$staging_probe"' EXIT

staging_code=$(curl -sS -D "$staging_headers" -o /dev/null -w '%{http_code}' \
  --resolve "$staging_host:443:$staging_cf_ip" "https://$staging_host/api/health")
# 200 when staging is running, 503 when stopped via staging.sh stop.
if [ "$staging_code" != 200 ] && [ "$staging_code" != 503 ]; then
  cat "$staging_headers" >&2
  fail "Staging CloudFront probe answered HTTP $staging_code (expected 200 or 503); DNS was not changed."
fi
grep -iq '^x-robots-tag:.*noindex' "$staging_headers" \
  || fail "Staging CloudFront probe lacked X-Robots-Tag: noindex; DNS was not changed."
echo "Staging CloudFront probe: HTTP $staging_code with X-Robots-Tag: noindex."

# Switch staging DNS if staging already exists in Route 53.
all_records=$(aws route53 list-resource-record-sets --hosted-zone-id "$zone" --output json)
has_staging_dns=$(RECORDS="$all_records" STAGING="$staging_host" python3 -c '
import json, os
s = os.environ["STAGING"].lower()
rs = json.loads(os.environ["RECORDS"])["ResourceRecordSets"]
print("yes" if any(r["Name"].rstrip(".").lower() == s for r in rs) else "no")
')
if [ "$has_staging_dns" = yes ]; then
  staging_batch=$(alias_batch_for "$staging_cf_domain" "$staging_host")
  if [ -z "$staging_batch" ]; then
    echo "DNS $staging_host: already aliases $staging_cf_domain."
  else
    apply_dns_changes "$staging_batch"
    echo "DNS $staging_host: now aliases $staging_cf_domain (A and AAAA)."
  fi
else
  echo "DNS $staging_host: not configured in Route 53; skipping staging DNS record."
fi

if [ "$mode" = staging-only ]; then
  echo
  echo "Staging is live behind CloudFront ($staging_cf_domain)."
  echo "Test https://$staging_host (or run Actions -> Live checks -> https://$staging_host),"
  echo "then run 'bash deploy/aws/setup-cloudfront.sh' again to cut over production."
  exit 0
fi

# ---------------------------------------------------------------------------
# Step 5: Probe and cut over production (<domain> and www.<domain>).
# ---------------------------------------------------------------------------
say "Step 5/5: Verify and switch $domain and $www_host -> $prod_cf_domain"
aws cloudfront wait distribution-deployed --id "$prod_dist_id"
prod_cf_ip=$(resolve_ipv4 "$prod_cf_domain")

# 1. Health check through CloudFront before touching DNS.
health_body=$(curl -fsS --resolve "$domain:443:$prod_cf_ip" "https://$domain/api/health")
printf '%s' "$health_body" | grep -q '"ok"' \
  || fail "Production CloudFront /api/health returned '$health_body'; DNS was not changed."

# 2. www -> apex 301 redirect through CloudFront.
www_code=$(curl -sS -o /dev/null -w '%{http_code}' --resolve "$www_host:443:$prod_cf_ip" "https://$www_host/")
[ "$www_code" = 301 ] || fail "Expected 301 from https://$www_host/, got $www_code; DNS was not changed."

# 3. Static asset edge caching (/favicon.svg warms then hits CloudFront cache).
curl -fsS -o /dev/null --resolve "$domain:443:$prod_cf_ip" "https://$domain/favicon.svg"
curl -fsS -D "$staging_probe" -o /dev/null --resolve "$domain:443:$prod_cf_ip" "https://$domain/favicon.svg"
grep -iq '^x-cache:.*hit from cloudfront' "$staging_probe" \
  || echo "Note: second /favicon.svg request hit another edge POP socket ($(grep -i '^x-cache:' "$staging_probe" | tr -d '\r' || true))."

# 4. Bulk scraper blocked on / (403) and allowed on /robots.txt (200) through Default (*).
scraper_home=$(curl -sS -o /dev/null -w '%{http_code}' \
  -A 'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)' \
  --resolve "$domain:443:$prod_cf_ip" "https://$domain/")
[ "$scraper_home" = 403 ] \
  || fail "Expected 403 for AhrefsBot on https://$domain/, got $scraper_home; DNS was not changed."
scraper_robots=$(curl -sS -o /dev/null -w '%{http_code}' \
  -A 'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)' \
  --resolve "$domain:443:$prod_cf_ip" "https://$domain/robots.txt")
[ "$scraper_robots" = 200 ] \
  || fail "Expected 200 for AhrefsBot on https://$domain/robots.txt, got $scraper_robots; DNS was not changed."

echo "Production CloudFront pre-cutover checks passed (health=200, www=301, scraper=/->403 & /robots.txt->200)."

prod_batch=$(alias_batch_for "$prod_cf_domain" "$domain" "$www_host")
if [ -z "$prod_batch" ]; then
  echo "DNS $domain and $www_host: already alias $prod_cf_domain."
else
  apply_dns_changes "$prod_batch"
  echo "DNS $domain and $www_host: now alias $prod_cf_domain (A and AAAA)."
fi

echo
echo "Done. CloudFront is active for staging and production."
echo "Run live checks at any time with: LIVE_URL=https://$domain npm run test:live"
echo "To roll DNS back directly to EC2 ($public_ip): bash deploy/aws/setup-cloudfront.sh rollback"
