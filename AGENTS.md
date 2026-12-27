# Instructions for AI tools

This repository contains `@alpzen/react-components`, a React component library, and its Storybook. If you only want to
use the library in an app, read [llms.txt](packages/react-components/llms.txt) instead.

## Where things are

- `packages/react-components/src/components/<Name>`: one folder per component
- `packages/react-components/src/theme`: tokens, colors, densities and text roles
- `packages/react-components/llms`: introduction and examples for `llms.txt`
- `apps/storybook/stories`: stories, which are also browser tests
- `docs/creating-a-component.md`: structure, visual style and rules. **Read it before you add or change a component.**

## Rules

- Keep the split into types, behavior (`useX`), styles (`useXStyles`) and markup (`renderX`). `Button` is the template.
- Use only `tokens` in styles. ESLint reports fixed colors, sizes and shadows.
- Reuse the names and values that exist: `appearance`, `size`, `shape`, `onChange(event, data)`.
- Use native elements before ARIA. Everything works with the keyboard, in both themes and from right to left.
- Write a comment for every public prop. It appears in editors and in `llms.txt`.
- Do not add dependencies, and do not edit `llms.txt` by hand.
- Do not weaken a test or update reference screenshots to make a check pass. Say what fails instead.
- Mention what users notice in `CHANGELOG.md` under "Unreleased".
- Commit each new component separately.

## Checks

Run these before you say that something is done:

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
```

After changes to props, comments or examples, run `npm run build:llms`. After changes to the package, run
`npm run build` and `npm run test:package`. Browser tests: `npm run test:browser`.
