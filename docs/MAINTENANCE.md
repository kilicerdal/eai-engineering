# Compatibility, verification and dependency policy

## Supported setup

Node.js 24.x from .nvmrc and npm ci. Browser suites use the locked Playwright package and Chromium. Local deterministic checks need no Supabase, Cloudflare, email, production database or model credentials.

From a fresh checkout at the repository root, after installing those prerequisites:

```sh
npm ci && npx playwright install chromium
```



## Quick check and complete validation

Quick, bounded check:

```sh
npm run test:monitor
```

Complete deterministic checks:

```sh
npm run check
npm run test:browser:ci
```

[Architecture](../README.md#architecture-and-boundaries) · [Evidence and reproduction](../docs/BROWSER_MONITORING.md). npm run test:monitor tests the monitor contract offline; it is not a production uptime check. Production monitoring uses separate read-only HTTP/browser commands. Authenticated integrations, live model quality and mail delivery require separate verification.

Commands resolve pinned requirements/lockfiles where supplied. A runtime major or supported Python floor is a deliberate compatibility decision, not an automatic dependency update. Container major/patch tags can receive upstream updates unless an exact version is stated; this is not a bit-for-bit image reproducibility claim.

## Update decisions

Review recorded: **2026-11-17**. This is a policy review date, not a claim that every optional live integration was rerun that day. Current hosted execution appears in Actions; historical counts retain their dates and source identifiers.

No runtime migration is authorized automatically. Keep Node 24, the exact Next/React versions and the lockfile coordinated; candidate updates must pass Node/build checks and desktop/mobile browser validation.

Dependabot checks application/tool dependencies weekly and GitHub Actions monthly. Updates are reviewed in PRs and are not auto-merged. Monthly, review deferred PRs, runtime support, security advisories and the oldest open genuine defects. Record the tested version and run link before changing a compatibility boundary. Remove an ignore rule when its migration is approved; do not keep it silently forever. Security fixes may require raising a runtime floor rather than bypassing tests.

A green CI badge describes that workflow's current result, not a security, accessibility or production-readiness certification. Framework and license badges identify tools/terms, not test results. Do not publish a static passing test-count badge without a dated run.

## Known development-tool advisory

The 2026-11-17 audit found the upstream picomatch advisory [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) in development tooling, with no compatible patched release listed at that review. The offline CI badge is not a vulnerability-scan badge. Recheck npm audit during dependency review; do not force unrelated framework downgrades merely to remove an advisory count.

## November 29, 2026 compatibility review

- React and React DOM are tested as a matched 19.3.1 pair; a standalone React bump leaves the runtime pair inconsistent.
- Playwright test/core are tested together at 1.65.1, including the matching browser binaries.
- GitHub-hosted Actions checkout/setup-node/upload-artifact candidates use v7 with existing permissions and credential handling preserved.
- TypeScript 7 is deferred: the locked typescript-eslint 8.73.0 declares TypeScript >=4.8.4 <6.1.0. Do not force peer resolution.
- ESLint 10 is deferred: the locked eslint-plugin-react 7.37.5 declares ESLint ^3 || ^4 || ^5 || ^6 || ^7 || ^8 || ^9.7. Revisit after a compatible lint stack is available.
- Ignore rules encode these two reviewed major-version boundaries; React and Playwright updates are grouped so their coupled packages stay coordinated. Current passing validation is recorded in the maintenance PR and Actions, not assumed from this policy text.

Browser contracts now cover the four actual featured destinations, current Studio menu, story timeline wording and explicit companion hrefs. The AI Agent card's previously empty evidence disclosure now has a scoped problem/decision/evidence/limitation entry. Tests retain saved-work, touch-target, image-proportion and accessibility assertions.


## November 29 verification follow-through

The saved-practice return test now waits for the correct responsive navigation control instead of treating a transient missing navigation element as a mobile viewport. Its saved-state and return-navigation assertions are unchanged.

On macOS, recruiter Firefox projects get a separate temporary app-data home through `CFFIXED_USER_HOME`. This avoids reading the installed Firefox app-data directory protected by macOS privacy controls; browser sandboxing and normal temporary test profiles remain enabled. Linux CI is unchanged. Upstream context: [Playwright issue 42768](https://github.com/microsoft/playwright/issues/42768).

The new patch candidates are Upstash rate limiting 2.2.2, Tailwind Turbopack 4.3.5 and React types 19.3.3. They are verified together with the navigation fix and Firefox configuration before merge.
