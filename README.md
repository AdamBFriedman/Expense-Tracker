# Expense Tracker

A small React app for tracking income and expenses during the current session.

## Development

Use Node.js 24 LTS (Node 22.12+ is also supported).
The included `.nvmrc` selects Node 24 for local development and Netlify builds.

```sh
npm ci
npm start
npm test
npm run build
```

The production files are written to `build/`. Deploy its contents at the root of
your web server. Transactions are not persisted between page loads.

## Dependabot auto-merge

Dependabot checks npm packages and GitHub Actions weekly. The auto-merge
workflow only handles patch and minor updates authored entirely by Dependabot;
major updates and updates without a recognized version change need review.
Security alerts are not themselves pull requests, so alerts without a
Dependabot fix still need attention.

After merging these workflows into `master`:

1. In GitHub repository **Settings → General → Pull Requests**, enable
   **Allow auto-merge**.
2. In **Settings → Branches**, protect `master` and require the
   `build-and-test` status check before merging. Select the check produced by
   GitHub Actions. This requirement applies to all pull requests.
3. Under **Settings → Actions → Policies**, allow the
   `pull_request_target` event for `.github/workflows/dependabot-auto-merge.yml`.
   Scope the policy to that workflow and allow only Dependabot and the
   repository owner to trigger it. GitHub blocks this event by default for
   public repositories.
4. If an existing Dependabot PR was opened before the workflows were merged,
   ask Dependabot to rebase it by commenting `@dependabot rebase`, so CI and
   the auto-merge workflow run on the updated PR.

The auto-merge workflow refuses to enable merging if the `master` branch
protection does not require `build-and-test`. It does not check out or execute
pull request code with its write token. Additional branch rules or required
reviews can still prevent a merge. Review GitHub Actions failures and any
remaining alerts periodically.
