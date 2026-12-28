// CloudFront edge distributions (production and staging) and their shared
// viewer certificate in us-east-1 (CloudFront accepts ACM certificates only
// from us-east-1, so all live in this stack and need no cross-stack or
// cross-region reference). ACM writes its DNS validation CNAMEs directly into
// Route 53 via DomainValidationOptions (no custom-resource Lambda). Static
// assets are cached at the edge under CloudFront's Always-Free Tier (1 TB and
// 10M HTTPS requests a month across the account, $0 EC2-to-CloudFront origin
// transfer); pages, the API, /mcp and the service worker pass straight through
// with caching off so per-reply CSP nonces, cookies, unbuffered streams and
// worker updates behave identically on staging and production.
import { Duration, Stack, Tags, Validations, type StackProps } from 'aws-cdk-lib';
import { Certificate, CertificateValidation } from 'aws-cdk-lib/aws-certificatemanager';
import {
  AllowedMethods,
  type BehaviorOptions,
  CacheCookieBehavior,
  CacheHeaderBehavior,
  CachePolicy,
  CacheQueryStringBehavior,
  CachedMethods,
  Distribution,
  HttpVersion,
  type ICachePolicy,
  type IOrigin,
  type IOriginRequestPolicy,
  OriginProtocolPolicy,
  OriginRequestCookieBehavior,
  OriginRequestHeaderBehavior,
  OriginRequestPolicy,
  OriginRequestQueryStringBehavior,
  OriginSslPolicy,
  PriceClass,
  SecurityPolicyProtocol,
  ViewerProtocolPolicy
} from 'aws-cdk-lib/aws-cloudfront';
import { HttpOrigin } from 'aws-cdk-lib/aws-cloudfront-origins';
import { HostedZone } from 'aws-cdk-lib/aws-route53';
import type { Construct } from 'constructs';
import { APP_TAG, type Settings } from './settings.ts';

export interface EdgeStackProps extends StackProps {
  readonly settings: Settings;
}

/**
 * Static paths whose origin Cache-Control already carries their lifetime:
 * content-hashed bundles, fonts and link-preview images (1 year, immutable),
 * plus /i18n/* translations and guide Markdown (5 minutes).
 */
export const ORIGIN_TTL_STATIC_PATHS = [
  '/main-*.js',
  '/polyfills-*.js',
  '/chunk-*.js',
  '/styles-*.css',
  '/media/*',
  '/og/*',
  '/i18n/*'
] as const;

/**
 * Unhashed public static files where express.static sends max-age=0 with an
 * ETag: cached 5 minutes at the edge so scraper bursts do not wake the origin,
 * while browsers keep revalidating. Service worker files (/ngsw-worker.js,
 * /ngsw.json, /safety-worker.js, /worker-basic.min.js, /app-shell.html) are
 * deliberately excluded so releases and the kill switch take effect at once.
 */
export const SHORT_TTL_STATIC_PATHS = [
  '/images/*',
  '/standard/*',
  '/downloads/*',
  '/favicon.*',
  '/icon-*.png',
  '/apple-touch-icon.png',
  '/og-image.png',
  '/manifest.webmanifest'
] as const;

export class EdgeStack extends Stack {
  readonly certificate: Certificate;
  readonly staticShortCachePolicy: CachePolicy;
  readonly stagingHostPolicy: OriginRequestPolicy;
  readonly distribution: Distribution;
  readonly stagingDistribution: Distribution;

  constructor(scope: Construct, id: string, props: EdgeStackProps) {
    super(scope, id, props);
    const { domain, hostedZoneId } = props.settings;

    // Passing the existing zone emits native CloudFormation DomainValidationOptions
    // (no Lambda custom resource and no imported A/MX/TXT records), so ACM creates
    // its validation CNAMEs in Route 53 and validates unattended during cdk deploy.
    const zone = HostedZone.fromHostedZoneAttributes(this, 'Zone', {
      hostedZoneId,
      zoneName: domain
    });
    this.certificate = new Certificate(this, 'Certificate', {
      domainName: domain,
      subjectAlternativeNames: [`www.${domain}`, `staging.${domain}`],
      validation: CertificateValidation.fromDns(zone)
    });
    Tags.of(this.certificate).add(APP_TAG.key, APP_TAG.value);

    this.staticShortCachePolicy = new CachePolicy(this, 'StaticShortCachePolicy', {
      cachePolicyName: 'glazecalc-static-short',
      comment: 'glazecalc: five-minute edge cache for unhashed public icons, images, downloads and manifest',
      minTtl: Duration.minutes(5),
      defaultTtl: Duration.minutes(5),
      maxTtl: Duration.days(1),
      cookieBehavior: CacheCookieBehavior.none(),
      headerBehavior: CacheHeaderBehavior.none(),
      queryStringBehavior: CacheQueryStringBehavior.none(),
      enableAcceptEncodingBrotli: true,
      enableAcceptEncodingGzip: true
    });

    // Staging shares origin.<domain> over TLS, so its static behaviors forward
    // only Host (never User-Agent, cookies or query strings): nginx routes
    // Host: staging.<domain> to glazecalc-staging.conf (127.0.0.1:3001) without
    // modifying server_name or letting scraper User-Agents poison the cache.
    this.stagingHostPolicy = new OriginRequestPolicy(this, 'StagingHostPolicy', {
      originRequestPolicyName: 'glazecalc-staging-host',
      comment: 'glazecalc: forwards only Host so nginx routes staging static misses to port 3001',
      headerBehavior: OriginRequestHeaderBehavior.allowList('Host'),
      cookieBehavior: OriginRequestCookieBehavior.none(),
      queryStringBehavior: OriginRequestQueryStringBehavior.none()
    });

    // Dedicated origin hostname pointing at the instance's Elastic IP; nginx
    // answers 403 on https://origin.<domain> unless the TCP peer is CloudFront.
    const makeOrigin = () =>
      new HttpOrigin(`origin.${domain}`, {
        originId: 'glazecalc-origin',
        protocolPolicy: OriginProtocolPolicy.HTTPS_ONLY,
        originSslProtocols: [OriginSslPolicy.TLS_V1_2],
        readTimeout: Duration.seconds(60)
      });

    const makeBehaviors = (origin: IOrigin, staticOriginRequestPolicy?: IOriginRequestPolicy) => {
      const staticBehavior = (cachePolicy: ICachePolicy): BehaviorOptions => ({
        origin,
        viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: AllowedMethods.ALLOW_GET_HEAD_OPTIONS,
        cachedMethods: CachedMethods.CACHE_GET_HEAD,
        cachePolicy,
        ...(staticOriginRequestPolicy ? { originRequestPolicy: staticOriginRequestPolicy } : {}),
        compress: true
      });
      const additionalBehaviors: Record<string, BehaviorOptions> = {};
      for (const pathPattern of ORIGIN_TTL_STATIC_PATHS) {
        additionalBehaviors[pathPattern] = staticBehavior(CachePolicy.CACHING_OPTIMIZED);
      }
      for (const pathPattern of SHORT_TTL_STATIC_PATHS) {
        additionalBehaviors[pathPattern] = staticBehavior(this.staticShortCachePolicy);
      }
      const defaultBehavior: BehaviorOptions = {
        origin,
        viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: AllowedMethods.ALLOW_ALL,
        cachedMethods: CachedMethods.CACHE_GET_HEAD,
        cachePolicy: CachePolicy.CACHING_DISABLED,
        originRequestPolicy: OriginRequestPolicy.ALL_VIEWER,
        // CloudFront rejects Compress: true when caching is disabled; ALL_VIEWER
        // forwards Accept-Encoding so Express and nginx still reply in brotli or gzip.
        compress: false
      };
      return { defaultBehavior, additionalBehaviors };
    };

    const makeDistribution = (
      constructId: string,
      comment: string,
      domainNames: string[],
      staticOriginRequestPolicy?: IOriginRequestPolicy
    ): Distribution => {
      const origin = makeOrigin();
      const { defaultBehavior, additionalBehaviors } = makeBehaviors(origin, staticOriginRequestPolicy);
      const dist = new Distribution(this, constructId, {
        comment,
        domainNames,
        certificate: this.certificate,
        minimumProtocolVersion: SecurityPolicyProtocol.TLS_V1_2_2021,
        httpVersion: HttpVersion.HTTP2_AND_3,
        priceClass: PriceClass.PRICE_CLASS_ALL,
        enableIpv6: true,
        defaultBehavior,
        additionalBehaviors
      });
      Tags.of(dist).add(APP_TAG.key, APP_TAG.value);
      Validations.of(dist).acknowledge(
        {
          id: 'AwsSolutions-CFR1',
          reason:
            'glazecalc is a public ceramic chemistry reference and calculator offered worldwide in over a hundred languages, with no geographic restriction.'
        },
        {
          id: 'AwsSolutions-CFR2',
          reason:
            'AWS WAF carries a fixed monthly WebACL and rule fee that exceeds the data-transfer cost this distribution prevents; AWS Shield Standard covers L3/L4 floods at the edge, while nginx and the Express app refuse bulk scrapers, bound request bodies and rate-limit per viewer address.'
        },
        {
          id: 'AwsSolutions-CFR3',
          reason:
            'nginx already keeps 14 days of access logs with real viewer addresses on the origin instance, matching the privacy notice without a separate S3 log bucket to retain and expire.'
        }
      );
      return dist;
    };

    this.distribution = makeDistribution(
      'Distribution',
      'glazecalc: static assets cached at the edge, pages and API passed through to origin',
      [domain, `www.${domain}`]
    );
    this.stagingDistribution = makeDistribution(
      'StagingDistribution',
      'glazecalc staging: mirrors production edge caching and pass-through behaviors',
      [`staging.${domain}`],
      this.stagingHostPolicy
    );
  }
}
