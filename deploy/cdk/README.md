# The AWS setup as CDK stacks

glazecalc's AWS resources were made by hand, from the commands in [deploy/aws/README.md](../aws/README.md), the
JSON documents beside it and its scripts. This folder declares the same resources as code, with AWS CDK in
TypeScript ([ADR 29](../../docs/adr/0029-infrastructure-as-code-with-cdk.md)): the same names, the same conditions,
the same permissions. The live resources in `us-west-2` came under it with `cdk import` on 2026-11-14, and
`glazecalc-edge` was deployed in `us-east-1` on 2026-12-27; changes now go through the code, as
[Day-to-day changes](#day-to-day-changes) says.

It runs on Node 24, which runs the TypeScript as it is (`node bin/glazecalc.ts`, no build step and no ts-node), as the
server does ([ADR 8](../../docs/adr/0008-typescript-server-without-a-build.md)). Synthesizing needs no AWS account.

## What it declares

Five CloudFormation stacks, four imported from the manual setup in `us-west-2` and one deployed in `us-east-1`:

| Stack                    | Resources                                                                                                                                                                                                                                                                                                                                                                                                    | Reference                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `glazecalc-access`       | GitHub's OIDC provider; the roles `glazecalc-github-deploy` and `glazecalc-github-staging` with their inline policies `ssm-deploy` and `ssm-staging-deploy`; the SSM documents `glazecalc-deploy` and `glazecalc-staging-deploy`; the managed policy `glazecalc-operator`                                                                                                                                    | `setup-github-deploy.sh` (`github-oidc-trust*.json`, `deploy-policy.json`, `staging-deploy-policy.json`, `deploy-document.json`, `staging-deploy-document.json`); step 0 (`operator-policy.json`) |
| `glazecalc-server`       | The bucket `glazecalc-backups-<account>`, its TLS-only policy and the parameter `/glazecalc/backup-bucket`; the role and instance profile `glazecalc-instance` (inline policy `glazecalc-app`); the security group `glazecalc-web`; the launch template `glazecalc`; the instance; its Elastic IP; the daily snapshot policy; the alarms `glazecalc-recover`, `glazecalc-reboot` and `glazecalc-cpu-credits` | Steps 2 to 4 and 6 to 10 (`instance-trust.json`, `instance-policy.json`, `dlm-policy.json`, `cloud-init.yaml`)                                                                                    |
| `glazecalc-mail`         | The SES identity `glazecalcapp.com` (2048-bit DKIM, MAIL FROM `mail.glazecalcapp.com`); the topic `glazecalc-alerts`; the bounce rate alarm; the user `glazecalc-mailer` with its inline policy `send-as-no-reply`                                                                                                                                                                                           | Section 14 and `create-mailer.sh` (`mailer-policy.json`)                                                                                                                                          |
| `glazecalc-mail-inbound` | The bucket `glazecalc-mail-<account>` and its policy; the role `glazecalc-mail-forwarder` (inline `forward-mail`); the function `glazecalc-mail-forwarder` (from [mail-forwarder/](../aws/mail-forwarder)), its log group and SES's permission to invoke it; the receipt rule set `glazecalc-inbound` and its rule `forward-to-owner`; the user `glazecalc-mail-send` (inline `send-as-the-six`)             | Section 15 and `create-inbound.sh` (`mail-bucket-policy.json`, `mail-forwarder-trust.json`, `mail-forwarder-policy.json`, `mail-receipt-rule.json`, `mail-send-policy.json`)                      |
| `glazecalc-edge`         | In `us-east-1`: the Route 53 auto-validated ACM certificate for `glazecalcapp.com`, `www.glazecalcapp.com` and `staging.glazecalcapp.com`; the cache policy `glazecalc-static-short`; the origin request policy `glazecalc-staging-host`; the production and staging CloudFront distributions to `origin.glazecalcapp.com` (static assets cached at the edge, pages and API passed through, no AWS WAF)      | [CloudFront in front of staging and production](#cloudfront-in-front-of-staging-and-production)                                                                                                   |

The code is in `lib/`, a file a stack, and each resource's comment says where it came from and why it is written the
way it is. A few rules hold throughout:

- **Inline policies stay inside their role or user** (CloudFormation's `Policies` property), under the names the
  scripts gave them. A separate `AWS::IAM::Policy` cannot be imported and would sit beside the live policy.
- **Policies are written out as the JSON says.** `grant…()` and the L2 constructs are used where they give the same
  policy (bucket and role ARNs, the trust principals); where they would give more (`grantRead` on a bucket adds
  `s3:GetObject*`, `s3:GetBucket*` and `s3:List*`; `StringParameter.grantRead` adds three more SSM actions; the
  `aws-ses-actions` actions add wider permissions of their own), the statement is explicit. The tests compare every
  policy and document with its JSON file in `deploy/aws/`.
- **Nothing is deleted by CloudFormation.** Every resource has `DeletionPolicy: RetainExceptOnCreate` and
  `UpdateReplacePolicy: Retain`, and every stack has termination protection. A resource removed from the code stays
  in AWS; delete it by hand afterwards. (Only what a failed deploy has just made is removed by its rollback.)
- **No template parameters and no references between stacks.** The owner's inbox, the one value the forwarder needs
  that is not in this repository, is read from Parameter Store by a dynamic reference.
- **Secrets stay out.** Parameters are named, never given a value; no access key is declared.

### What stays outside, and why

| What                                                                                                                                                                                                                                                 | Why                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The SecureString parameters (`/glazecalc/app-secret`, `mongo-password`, `mfa-key`, `smtp-url`, `mongo-admin-password`, the sign-in providers' secrets, `/glazecalc/staging/*`) and `/glazecalc/acme-email`                                           | Secrets, or the owner's address: their values must never be in a template, and CloudFormation cannot make a SecureString anyway. The instance role reads them by name (`/glazecalc/*`).                                                |
| The access keys of `glazecalc-mailer` and `glazecalc-mail-send`, and the SMTP passwords made from them                                                                                                                                               | Secrets, rotated by `create-mailer.sh` and `create-inbound.sh smtp-key`, which keep working: they make keys and the `smtp-url` parameter, which the stacks do not declare.                                                             |
| DNS in Route 53: the site's records (`glazecalcapp.com`, `www` and `staging` Alias records to CloudFront, `origin` A record to the Elastic IP, ACM's validation CNAMEs), the MX records, DKIM's CNAMEs, SPF, DMARC, and the MCP Registry's TXT value | CloudFormation cannot import record sets; making them anew means deleting the live ones first, which takes the site or the mail down. The apex TXT set also holds values other than SES's.                                             |
| Which receipt rule set is active                                                                                                                                                                                                                     | CloudFormation has no property for it. It is set once by hand and stays set while the rule set keeps its name.                                                                                                                         |
| SES's notification topics for bounces and complaints (`set-identity-notification-topic`)                                                                                                                                                             | An SES (v1) setting with no CloudFormation property. They point at `glazecalc-alerts`, whose ARN the import keeps.                                                                                                                     |
| The email subscription to `glazecalc-alerts`, and the budget `monthly`                                                                                                                                                                               | Both name the owner's address, the subscription needs a click to confirm, and CloudFormation cannot import a budget.                                                                                                                   |
| SES account settings (production access, the suppression list and its monthly clean-up)                                                                                                                                                              | Account settings, not resources.                                                                                                                                                                                                       |
| EBS encryption by default and the instance metadata defaults (step 1)                                                                                                                                                                                | Account settings with no CloudFormation resource.                                                                                                                                                                                      |
| The roles `AWSDataLifecycleManagerDefaultRole` and `AWSServiceRoleForCloudWatchEvents`                                                                                                                                                               | AWS's own, shared by the whole account: the snapshot policy names the first by ARN.                                                                                                                                                    |
| The attachment of `glazecalc-operator` to the CLI user's group                                                                                                                                                                                       | The group's name is not in the repository. The stack declares the policy; the attachment stays as the admin made it.                                                                                                                   |
| `glazecalc-mail` (`mail-setup-policy.json`) and `glazecalc-mail-inbound` (`mail-inbound-setup-policy.json`)                                                                                                                                          | Policies for people running setup scripts once, not part of the app. The first names a personal test address; the README says it can be detached after production access. The second is not needed once the inbound stack is imported. |
| The SES identity of the sandbox test recipient                                                                                                                                                                                                       | A test of the first setup, and a personal address.                                                                                                                                                                                     |
| GitHub's side: the environments, their reviewers and variables, the package's visibility                                                                                                                                                             | Not AWS.                                                                                                                                                                                                                               |

## Settings

Read from the CDK context: `cdk.json`'s `context`, or `-c key=value` on the command line. The defaults are
glazecalc's own values, all already published in `deploy/aws/` and the READMEs; a value that would make a wrong ARN
or name stops the synth (`lib/settings.ts`).

| Key                     | Default                     | What                                                                                                                                            |
| ----------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `account`, `region`     | `724654236968`, `us-west-2` | Where the stacks go; every ARN is built from them.                                                                                              |
| `domain`                | `glazecalcapp.com`          | The site's domain, for SES, CloudFront aliases and the operator's DNS rights.                                                                   |
| `hostedZoneId`          | `Z383KEIS9CPHD5`            | The Route 53 hosted zone id for `domain`, used by `glazecalc-edge`'s ACM `DomainValidationOptions` to validate the viewer certificate in DNS.   |
| `repository`            | `AaronFilson/glazecalc`     | The only repository whose `production` and `staging` environments may assume the deploy roles.                                                  |
| `instanceType`          | `t4g.small`                 | The launch template's instance type.                                                                                                            |
| `launchTemplateVersion` | `1`                         | The launch template version the instance was started from. Changing it replaces the instance: a new one, from that version, with an empty disk. |
| `rootDeviceName`        | `/dev/xvda`                 | The Debian 13 AMI's root device (step 7).                                                                                                       |
| `ownerInboxVersion`     | `1`                         | The version of the String parameter `/glazecalc/owner-inbox` the forwarder is deployed with. See "Changing the inbox" below.                    |
| `bounceAlarmName`       | `glazecalc-ses-bounce-rate` | The SES bounce-rate reputation alarm.                                                                                                           |

`cdk.json` also holds the CDK feature flags, each at the value AWS recommends for a new app except three:
`@aws-cdk/aws-iam:minimizePolicies` is off, so each statement stays as the JSON documents write it rather than merged
with others; `@aws-cdk/aws-lambda:useCdkManagedLogGroup` is off, because the forwarder's log group is declared on its
own, under the name Lambda gave it; and `@aws-cdk/core:enableAdditionalMetadataCollection` is off, as is
`cli-telemetry`: nothing about the app is reported to AWS (the App writes no `CDKMetadata` resource either). Of the
recommended ones, `@aws-cdk/core:validateAgainstDefaultRules` makes a property CloudFormation's schema refuses stop the
synth, and `@aws-cdk/core:enablePartitionLiterals` writes ARNs as `arn:aws:…`, as the README does. The tests read the
flags from `cdk.json`, so they build what `cdk synth` builds.

## Synthesize and test

```bash
cd deploy/cdk
npm ci --ignore-scripts      # installed apart from the app, like scripts/lighthouse/
npm run synth                # cdk synth --quiet: the templates in cdk.out/, and cdk-nag on each
npx cdk synth glazecalc-server          # one stack's template, printed
npm test                     # node --test: the tests and the snapshots
npm run test:update          # after a change you meant: writes the snapshots again; read the diff
npm run typecheck            # tsc -p .: the types (Node does not check them)
```

The tests (`test/*.test.ts`) use `aws-cdk-lib/assertions` under Node's own test runner, so nothing else is
installed. They hold every policy, trust policy, command document, the receipt rule and the snapshot policy to its
JSON document in `deploy/aws/`; check the GitHub trust conditions, the deploy roles' one permission each, the
instance role, the buckets' encryption, public access blocks and lifecycle rules, the alarms and the settings; and
compare each stack's whole template with its copy in `test/snapshots/`, which is what `cdk synth` writes, so any
change to what would be deployed shows in review. Building the stacks runs cdk-nag, so every test run is also a
cdk-nag run. The Infrastructure workflow (`.github/workflows/infrastructure.yml`) runs the audit, the type check, the
synth and the tests on every pull request and push that changes `deploy/`.

### cdk-nag

cdk-nag's AWS Solutions rules run on every template as it is synthesized (`lib/app.ts`). A finding fails the synth
unless it is fixed or acknowledged next to its resource with a reason (`Validations.of(…).acknowledge`); each IAM
wildcard is acknowledged on its own, so a new one fails until someone looks at it. What it found:

| Rule                                                      | Where                                    | Resolved                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S10, requests without TLS                                 | Both buckets                             | **Fixed:** both refuse plain HTTP (`enforceSSL`). The backup bucket gets its first policy; the mail bucket's gains the statement.                                                                                                                                                        |
| EC29, termination protection                              | The instance                             | **Fixed:** turned on. The instance holds the only copy of the database between backups. Stopping, resizing and rebooting are unaffected.                                                                                                                                                 |
| EC26, unencrypted volumes                                 | The instance                             | Acknowledged: a false finding. The volume comes from the launch template, which sets `Encrypted`, and the account encrypts new volumes by default.                                                                                                                                       |
| EC23, open to the world                                   | `glazecalc-web`                          | Acknowledged: ports 80 and 443 for the public site, by design (one instance, nginx, no load balancer: ADR 1 and 3).                                                                                                                                                                      |
| EC28, detailed monitoring                                 | The instance                             | Acknowledged: billed, and the status checks the alarms watch come every minute without it.                                                                                                                                                                                               |
| S1, server access logs                                    | Both buckets                             | Acknowledged: one reader and writer each, a handful of objects a day; a log bucket would be one more to keep private and expire.                                                                                                                                                         |
| SNS2, encryption                                          | `glazecalc-alerts`                       | Acknowledged: the AWS-managed SNS key would stop CloudWatch and SES from publishing, and a key of its own costs more than the topic carries (alarm states and bounce notices, emailed in clear anyway).                                                                                  |
| SNS3, requests without TLS                                | `glazecalc-alerts`                       | Acknowledged: a policy of our own would replace SNS's default one, which is what lets the alarms and SES publish; that path can only be tested live.                                                                                                                                     |
| IAM4, AWS managed policy                                  | `glazecalc-instance`                     | Acknowledged: `AmazonSSMManagedInstanceCore`, for Session Manager and Run Command (ADR 2), kept current by AWS.                                                                                                                                                                          |
| IAM5, wildcards (each acknowledged on its own, 43 in all) | Every role, user and the operator policy | Acknowledged, each with what limits it: the instances by tag, the parameters under `/glazecalc/`, the objects under one prefix, SES's `identity/*` with a `ses:FromAddress` condition, the forwarder's own log group, and the operator policy's 32 as written in `operator-policy.json`. |
| CFR1, geographic restrictions                             | `glazecalc-edge`                         | Acknowledged: public calculator and reference offered worldwide in over a hundred languages.                                                                                                                                                                                             |
| CFR2, AWS WAF                                             | `glazecalc-edge`                         | Acknowledged: AWS WAF's fixed monthly WebACL and rule fee exceeds the egress cost the distribution eliminates; Shield Standard covers L3/L4 floods at the edge, while nginx and Express refuse bulk scrapers, bound request bodies and rate-limit per viewer IP.                         |
| CFR3, CloudFront access logs                              | `glazecalc-edge`                         | Acknowledged: nginx already keeps 14 days of access logs with real viewer IPs on the origin instance, matching the privacy notice without a separate S3 log bucket.                                                                                                                      |

## Day-to-day changes

- **Changes go through the code:** change `lib/`, run `npm test` (and `npm run test:update` if the template is meant
  to change), open a pull request, and after the merge, as the admin, `npx cdk diff <stack>` then
  `npx cdk deploy <stack>`. A change made by hand in the console or the CLI is drift, and the next deploy may undo it.
- **Operator policy versions:** IAM keeps at most five versions of a managed policy, and each change to
  `glazecalc-operator` (`glazecalc-access`) makes one. If
  `aws iam list-policy-versions --policy-arn arn:aws:iam::724654236968:policy/glazecalc-operator` lists five, delete
  the oldest that is not the default (`aws iam delete-policy-version`) before deploying `glazecalc-access`.
- **The scripts:** do not run `setup-github-deploy.sh`, `create-inbound.sh` (setup or `undo`) or the README's
  `create-*` and `put-*` commands for these resources any more: they would change them behind CloudFormation's back.
  `create-mailer.sh` and `create-inbound.sh smtp-key` still rotate the SMTP keys; they also put each user's policy
  again, as it already is.
- **The JSON documents** in `deploy/aws/` stay while those scripts read them, and the tests keep the two in step: a
  policy changed in the code fails the tests until its JSON file says the same.
- **Changing the inbox:** put the new address as a new version of `/glazecalc/owner-inbox`
  (`aws ssm put-parameter --overwrite`), set `ownerInboxVersion` in `cdk.json` to that version, and deploy
  `glazecalc-mail-inbound`. CloudFormation reads the parameter only when the template changes, which the new version
  number does.
- **Rebuilding the instance** is a change of `launchTemplateVersion` to a newer version of the launch template:
  CloudFormation starts a new instance from it, moves the Elastic IP and the alarms to it, and keeps the old one
  running (`UpdateReplacePolicy: Retain`). The new one starts with an empty database: restore a dump onto it
  ([deploy/README.md](../README.md), "Restoring a backup"). The old one still has the `app=glazecalc` tag, so deploys
  and snapshots would reach it too: once the new one serves the site, remove that tag from the old one and stop it,
  and terminate it when nothing more is needed from its disk (turn off its termination protection first).

## CloudFront in front of staging and production

`glazecalc-edge` declares two matching Standard CloudFront distributions — `Distribution` for `glazecalcapp.com` +
`www.glazecalcapp.com` and `StagingDistribution` for `staging.glazecalcapp.com` — together with their shared ACM viewer
certificate in `us-east-1` (the only region CloudFront reads ACM certificates from). ACM writes its DNS validation
CNAMEs directly into Route 53 via native CloudFormation `DomainValidationOptions` (`hostedZoneId`), with no
custom-resource Lambda. EC2-to-CloudFront origin data transfer is $0.00/GB, CloudFront's Always-Free Tier covers
1 TB/month of egress and 10M HTTPS requests/month across the account, extra distributions add $0.00/month fixed cost,
and Route 53 `Alias` queries to CloudFront are $0.00.

Both distributions connect over TLS 1.2+ to `origin.glazecalcapp.com` (an `A` record pointing at the EC2 Elastic IP,
where nginx refuses direct non-CloudFront peers with `403` and unwraps the real viewer IP via
`nginx/glazecalc-cloudfront.conf`) and share the same behavior map:

- **Static assets — origin TTL (`CACHING_OPTIMIZED`, `Compress: true`):** `/main-*.js`, `/polyfills-*.js`,
  `/chunk-*.js`, `/styles-*.css`, `/media/*`, `/og/*` (1 year, `immutable`) and `/i18n/*` (5 minutes).
- **Static assets — 5-minute edge TTL (`glazecalc-static-short`, `Compress: true`):** `/images/*`, `/standard/*`,
  `/downloads/*`, `/favicon.*`, `/icon-*.png`, `/apple-touch-icon.png`, `/og-image.png` and `/manifest.webmanifest`.
  On staging, static misses also attach `glazecalc-staging-host` (forwarding only `Host: staging.glazecalcapp.com`,
  never `User-Agent`, cookies or query strings) so nginx routes them to port 3001 with `X-Robots-Tag: noindex`.
- **Default (`*`) pass-through (`CACHING_DISABLED`, `ALL_VIEWER`, `Compress: false`):** HTML pages (fresh per-reply
  CSP nonces, Express brotli/gzip), `/api/*`, `/oauth/*`, unbuffered `/mcp`, `/.well-known/*` (including Let's Encrypt
  checks redirected to HTTPS), `/robots.txt`, `/llms.txt`, `/sitemap.xml`, `/sitemaps/*.xml`, the IndexNow key file,
  and every service-worker file (`/ngsw-worker.js`, `/ngsw.json`, `/safety-worker.js`, `/worker-basic.min.js`,
  `/app-shell.html`).

Route 53 `Alias` (`A` and `AAAA`, hosted zone `Z2FDTNDATAQYW2`) records point `glazecalcapp.com` and
`www.glazecalcapp.com` at `Distribution`, and `staging.glazecalcapp.com` at `StagingDistribution`. Deploy changes to
`glazecalc-edge` like any other stack:

```bash
cd deploy/cdk && npx cdk diff glazecalc-edge && npx cdk deploy glazecalc-edge
```
