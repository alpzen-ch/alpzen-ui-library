/** The prefix avoids collisions with other libraries, for example Fluent UI. */
export const cssVariableName = (token: string) => `--alp-${token}`;

/** For tokens that are made of other tokens. Overriding one of them changes the result. */
export const cssVariable = (token: string) => `var(${cssVariableName(token)})`;
