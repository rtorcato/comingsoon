# Services

Outside services this repo uses. **Nothing here is paid**, and no account, API key or
payment detail is needed to build or run the page.

| Service | Used for | Limits and terms |
| --- | --- | --- |
| GitHub Actions | CI (`.github/workflows/ci.yml`) | Free for public repositories on standard runners. [Billing docs](https://docs.github.com/en/billing/concepts/product-billing/github-actions) |
| GitHub CodeQL | Code scanning (`.github/workflows/codeql.yml`) | Free for public repositories. [About code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning) |
| Dependabot | Dependency update PRs (`.github/dependabot.yml`) | Free. [Dependabot docs](https://docs.github.com/en/code-security/dependabot) |
| npm registry | Installing dependencies | Free for public packages. [Terms](https://docs.npmjs.com/policies/terms) |

There is no hosting or deploy setup yet.
