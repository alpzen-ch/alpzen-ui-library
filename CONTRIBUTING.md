# Contributing

Thank you for helping. For small fixes, open a pull request right away. For new components or a changed
API, [open an issue](https://github.com/alpzen-ch/alpzen-ui-library/issues/new/choose) first, so that
nobody works in vain. By taking part, you agree to the [code of conduct](CODE_OF_CONDUCT.md), and your
contribution gets the [MIT license](LICENSE) of the project.

1. Install Node.js 24.15 or newer and run `npm install`.
2. Create a branch and make your change. For new components, follow
   [Creating a component](docs/creating-a-component.md).
3. Describe changes that users notice under "Unreleased" in the [changelog](CHANGELOG.md).
4. If you changed props, their comments or the examples in `packages/react-components/llms`, run
   `npm run build:llms` and commit the new `llms.txt`.
5. Run the checks below and open a pull request.

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm start`            | Storybook with live reload                         |
| `npm test`             | Unit and accessibility tests                       |
| `npm run lint`         | ESLint                                             |
| `npm run typecheck`    | TypeScript                                         |
| `npm run format`       | Format with Prettier                               |
| `npm run build`        | Build the package                                  |
| `npm run test:package` | Try the built package in apps with React 18 and 19 |

AI tools find the rules in [AGENTS.md](AGENTS.md). You are responsible for what they write, so read it
before you open a pull request.

Maintainers publish new versions as described in [Releasing](docs/releasing.md).
