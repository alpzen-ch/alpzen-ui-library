# Contributing

1. Install Node.js 24.15 or newer and run `npm install`.
2. Create a branch and make your change. For new components, follow
   [Creating a component](docs/creating-a-component.md).
3. Run the checks below and open a pull request.

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm start`            | Storybook with live reload                         |
| `npm test`             | Unit and accessibility tests                       |
| `npm run lint`         | ESLint                                             |
| `npm run typecheck`    | TypeScript                                         |
| `npm run format`       | Format with Prettier                               |
| `npm run build`        | Build the package                                  |
| `npm run test:package` | Try the built package in apps with React 18 and 19 |
