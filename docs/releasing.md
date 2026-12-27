# Releasing

## Every release

1. On a branch, set the version. This also updates the lockfile:

   ```sh
   npm version 0.2.0 -w @alpzen/react-components --no-git-tag-version
   ```

2. In `CHANGELOG.md`, move the entries from "Unreleased" to the new version.
3. Merge the pull request, then tag the commit on `main`:

   ```sh
   git switch main && git pull
   git tag v0.2.0 && git push origin v0.2.0
   ```

The [release workflow](../.github/workflows/release.yml) runs all checks and publishes to npm. It
stops when the tag and the version differ. A published version cannot be replaced, only followed by
a new one.

## First release

The trusted publisher is set up in the settings of the package, so the first version is
published by hand. This needs an npm account with two-factor authentication that belongs to the
`alpzen` organization.

1. On an up-to-date `main`, without local changes:

   ```sh
   npm ci
   npm login
   npm publish -w @alpzen/react-components
   ```

   This builds the package and tests it with React 18 and 19 before it is uploaded.

2. Push the tag `v0.1.0`. The workflow sees that the version exists and publishes nothing.
3. Shortly before the second release, open the settings of the package on npmjs.com and add a trusted
   publisher: GitHub Actions, organization `alpzen-ch`, repository `alpzen-ui-library`, workflow
   `release.yml`, with `npm publish` allowed. It expires when nothing is published within 2 days.
