// glazecalc-edge: the automatically DNS-validated viewer certificate in
// us-east-1, the short-TTL static cache policy, the staging Host-only origin
// request policy, and the matching production and staging CloudFront
// distributions (without AWS WAF) that cache static assets at the edge and
// pass pages, API, /mcp and service-worker files straight through to
// origin.glazecalcapp.com.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Match, type Template } from 'aws-cdk-lib/assertions';
import { CachePolicy, OriginRequestPolicy } from 'aws-cdk-lib/aws-cloudfront';
import { ORIGIN_TTL_STATIC_PATHS, SHORT_TTL_STATIC_PATHS } from '../lib/edge-stack.ts';
import { build, builtWithDefaults, type Json, type Resource } from './helpers.ts';

/** Converts a CloudFront path pattern (* and ? wildcards) into the equivalent regular expression. */
function cloudFrontPatternToRegExp(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  return new RegExp('^' + escaped.replaceAll('*', '.*').replaceAll('?', '.') + '$');
}

function distributionForAlias(template: Template, alias: string): Record<string, Json> {
  const distributions = Object.values(
    template.findResources('AWS::CloudFront::Distribution') as Record<string, Resource>
  );
  const found = distributions
    .map((r) => r.Properties?.DistributionConfig as Record<string, Json>)
    .filter((cfg) => Array.isArray(cfg?.Aliases) && (cfg.Aliases as string[]).includes(alias));
  assert.equal(found.length, 1, `expected one distribution for ${alias}, found ${found.length}`);
  return found[0];
}

describe('glazecalc-edge', () => {
  it('lives in us-east-1 with a Route 53 auto-validated ACM certificate for apex, www and staging (no Lambda)', () => {
    const built = builtWithDefaults();
    assert.equal(built.edge.region, 'us-east-1');
    built.templates.edge.resourceCountIs('AWS::CertificateManager::Certificate', 1);
    built.templates.edge.resourceCountIs('AWS::Lambda::Function', 0);
    built.templates.edge.hasResourceProperties('AWS::CertificateManager::Certificate', {
      DomainName: 'glazecalcapp.com',
      SubjectAlternativeNames: ['www.glazecalcapp.com', 'staging.glazecalcapp.com'],
      ValidationMethod: 'DNS',
      DomainValidationOptions: [
        { DomainName: 'glazecalcapp.com', HostedZoneId: 'Z383KEIS9CPHD5' },
        { DomainName: 'www.glazecalcapp.com', HostedZoneId: 'Z383KEIS9CPHD5' },
        { DomainName: 'staging.glazecalcapp.com', HostedZoneId: 'Z383KEIS9CPHD5' }
      ],
      Tags: Match.arrayWith([{ Key: 'app', Value: 'glazecalc' }])
    });
  });

  it('declares separate production and staging distributions to origin.<domain> over HTTPS TLSv1.2, with no AWS WAF', () => {
    const edge = builtWithDefaults().templates.edge;
    edge.resourceCountIs('AWS::CloudFront::Distribution', 2);
    edge.resourceCountIs('AWS::WAFv2::WebACL', 0);

    const prod = distributionForAlias(edge, 'glazecalcapp.com');
    const staging = distributionForAlias(edge, 'staging.glazecalcapp.com');
    assert.deepEqual(prod.Aliases, ['glazecalcapp.com', 'www.glazecalcapp.com']);
    assert.deepEqual(staging.Aliases, ['staging.glazecalcapp.com']);

    for (const config of [prod, staging]) {
      assert.equal(config.Enabled, true);
      assert.equal(config.IPV6Enabled, true);
      assert.equal(config.HttpVersion, 'http2and3');
      assert.equal(config.PriceClass, 'PriceClass_All');
      assert.equal(config.WebACLId, undefined);

      const cert = config.ViewerCertificate as Record<string, Json>;
      assert.equal(cert.MinimumProtocolVersion, 'TLSv1.2_2021');
      assert.equal(cert.SslSupportMethod, 'sni-only');

      const origins = config.Origins as Record<string, Json>[];
      assert.equal(origins.length, 1);
      assert.equal(origins[0].DomainName, 'origin.glazecalcapp.com');
      assert.deepEqual(origins[0].CustomOriginConfig, {
        OriginProtocolPolicy: 'https-only',
        OriginSSLProtocols: ['TLSv1.2'],
        OriginReadTimeout: 60
      });
    }
  });

  it('passes the default (*) behavior straight through without caching and with Compress: false on both production and staging', () => {
    const edge = builtWithDefaults().templates.edge;
    for (const alias of ['glazecalcapp.com', 'staging.glazecalcapp.com']) {
      const defaultBehavior = distributionForAlias(edge, alias).DefaultCacheBehavior as Record<string, Json>;
      assert.equal(defaultBehavior.ViewerProtocolPolicy, 'redirect-to-https', alias);
      assert.equal(defaultBehavior.CachePolicyId, CachePolicy.CACHING_DISABLED.cachePolicyId, alias);
      assert.equal(defaultBehavior.OriginRequestPolicyId, OriginRequestPolicy.ALL_VIEWER.originRequestPolicyId, alias);
      // CloudFormation rejects Compress: true when caching is disabled.
      assert.equal(defaultBehavior.Compress, false, alias);
      assert.deepEqual(
        defaultBehavior.AllowedMethods,
        ['GET', 'HEAD', 'OPTIONS', 'PUT', 'PATCH', 'POST', 'DELETE'],
        alias
      );
      assert.deepEqual(defaultBehavior.CachedMethods, ['GET', 'HEAD'], alias);
    }
  });

  it('gives production and staging identical static behaviors, forwarding only Host on staging static misses', () => {
    const edge = builtWithDefaults().templates.edge;
    edge.resourceCountIs('AWS::CloudFront::CachePolicy', 1);
    edge.resourceCountIs('AWS::CloudFront::OriginRequestPolicy', 1);
    const [shortPolicyLogicalId] = Object.keys(edge.findResources('AWS::CloudFront::CachePolicy'));
    const [stagingHostLogicalId] = Object.keys(edge.findResources('AWS::CloudFront::OriginRequestPolicy'));

    edge.hasResourceProperties('AWS::CloudFront::CachePolicy', {
      CachePolicyConfig: {
        Name: 'glazecalc-static-short',
        MinTTL: 300,
        DefaultTTL: 300,
        MaxTTL: 86400,
        ParametersInCacheKeyAndForwardedToOrigin: {
          CookiesConfig: { CookieBehavior: 'none' },
          HeadersConfig: { HeaderBehavior: 'none' },
          QueryStringsConfig: { QueryStringBehavior: 'none' },
          EnableAcceptEncodingBrotli: true,
          EnableAcceptEncodingGzip: true
        }
      }
    });

    edge.hasResourceProperties('AWS::CloudFront::OriginRequestPolicy', {
      OriginRequestPolicyConfig: {
        Name: 'glazecalc-staging-host',
        CookiesConfig: { CookieBehavior: 'none' },
        HeadersConfig: { HeaderBehavior: 'whitelist', Headers: ['Host'] },
        QueryStringsConfig: { QueryStringBehavior: 'none' }
      }
    });

    for (const [alias, expectedOriginReqPolicy] of [
      ['glazecalcapp.com', undefined],
      ['staging.glazecalcapp.com', { Ref: stagingHostLogicalId }]
    ] as const) {
      const behaviors = distributionForAlias(edge, alias).CacheBehaviors as Record<string, Json>[];
      assert.equal(behaviors.length, ORIGIN_TTL_STATIC_PATHS.length + SHORT_TTL_STATIC_PATHS.length, alias);
      const byPattern = new Map(behaviors.map((b) => [String(b.PathPattern), b]));

      for (const pattern of ORIGIN_TTL_STATIC_PATHS) {
        const b = byPattern.get(pattern);
        assert.ok(b, `${alias}: missing behavior ${pattern}`);
        assert.equal(b.CachePolicyId, CachePolicy.CACHING_OPTIMIZED.cachePolicyId, `${alias} ${pattern}`);
        assert.deepEqual(b.OriginRequestPolicyId, expectedOriginReqPolicy, `${alias} ${pattern}`);
        assert.equal(b.Compress, true, `${alias} ${pattern}`);
        assert.equal(b.ViewerProtocolPolicy, 'redirect-to-https', `${alias} ${pattern}`);
        assert.deepEqual(b.AllowedMethods, ['GET', 'HEAD', 'OPTIONS'], `${alias} ${pattern}`);
      }
      for (const pattern of SHORT_TTL_STATIC_PATHS) {
        const b = byPattern.get(pattern);
        assert.ok(b, `${alias}: missing behavior ${pattern}`);
        assert.deepEqual(b.CachePolicyId, { Ref: shortPolicyLogicalId }, `${alias} ${pattern}`);
        assert.deepEqual(b.OriginRequestPolicyId, expectedOriginReqPolicy, `${alias} ${pattern}`);
        assert.equal(b.Compress, true, `${alias} ${pattern}`);
        assert.equal(b.ViewerProtocolPolicy, 'redirect-to-https', `${alias} ${pattern}`);
        assert.deepEqual(b.AllowedMethods, ['GET', 'HEAD', 'OPTIONS'], `${alias} ${pattern}`);
      }
    }
  });

  it('keeps pages, API, /mcp, ACME checks, sitemaps, robots.txt and service-worker files on the uncached default behavior', () => {
    const matchers = [...ORIGIN_TTL_STATIC_PATHS, ...SHORT_TTL_STATIC_PATHS].map(cloudFrontPatternToRegExp);
    const matchesStatic = (path: string) => matchers.some((re) => re.test(path));

    for (const cachedPath of [
      '/main-MOLKIZ3V.js',
      '/polyfills-FFHMD2TL.js',
      '/chunk-B0D47EH6.js',
      '/styles-CJ27SRCV.css',
      '/media/lora-latin-wght-normal-6YFDQXH3.woff2',
      '/og/de.c10d78d3.jpg',
      '/i18n/de.json',
      '/i18n/guides/firing/en.md',
      '/images/logo.png',
      '/standard/materials.json',
      '/downloads/sample.json',
      '/favicon.svg',
      '/favicon.ico',
      '/icon-192.png',
      '/icon-maskable-512.png',
      '/apple-touch-icon.png',
      '/og-image.png',
      '/manifest.webmanifest'
    ]) {
      assert.equal(matchesStatic(cachedPath), true, `${cachedPath} should match a static behavior`);
    }

    for (const passThroughPath of [
      '/',
      '/index.html',
      '/de/',
      '/de/materials/compare',
      '/recipe',
      '/signin',
      '/app-shell.html',
      '/ngsw-worker.js',
      '/ngsw.json',
      '/safety-worker.js',
      '/worker-basic.min.js',
      '/api/health',
      '/api/guest',
      '/api/import',
      '/mcp',
      '/oauth/authorize',
      '/.well-known/acme-challenge/token',
      '/.well-known/oauth-authorization-server',
      '/.well-known/microsoft-identity-association.json',
      '/.well-known/security.txt',
      '/robots.txt',
      '/llms.txt',
      '/sitemap.xml',
      '/sitemaps/en.xml',
      '/7f3c9a2e5b8d41f6a0c2e9b74d1f8a63.txt'
    ]) {
      assert.equal(matchesStatic(passThroughPath), false, `${passThroughPath} must stay uncached on Default (*)`);
    }
  });

  it('follows the domain and hostedZoneId settings for aliases, certificate validation and origin', () => {
    const custom = build({ domain: 'example.org', hostedZoneId: 'Z1234567890ABC' }).templates.edge;
    custom.hasResourceProperties('AWS::CertificateManager::Certificate', {
      DomainName: 'example.org',
      SubjectAlternativeNames: ['www.example.org', 'staging.example.org'],
      DomainValidationOptions: [
        { DomainName: 'example.org', HostedZoneId: 'Z1234567890ABC' },
        { DomainName: 'www.example.org', HostedZoneId: 'Z1234567890ABC' },
        { DomainName: 'staging.example.org', HostedZoneId: 'Z1234567890ABC' }
      ]
    });
    const prod = distributionForAlias(custom, 'example.org');
    const staging = distributionForAlias(custom, 'staging.example.org');
    assert.deepEqual(prod.Aliases, ['example.org', 'www.example.org']);
    assert.deepEqual(staging.Aliases, ['staging.example.org']);
    assert.equal((prod.Origins as Record<string, Json>[])[0].DomainName, 'origin.example.org');
    assert.equal((staging.Origins as Record<string, Json>[])[0].DomainName, 'origin.example.org');
  });
});
