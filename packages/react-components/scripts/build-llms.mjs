// Writes llms.txt, the guide for AI tools, from the types, their comments and the examples in
// `llms/`. With `--check`, it only reports whether the file is up to date.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import ts from 'typescript';

const root = join(import.meta.dirname, '..');
const sources = join(root, 'src') + sep;
const target = join(root, 'llms.txt');
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const { config } = ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
const program = ts.createProgram(
  [join(root, 'src/index.ts'), join(root, 'llms/examples.tsx')],
  options,
);
const checker = program.getTypeChecker();

const oneLine = (text) => text.replace(/\s+/g, ' ').trim();
const documentation = (symbol) =>
  oneLine(ts.displayPartsToString(symbol.getDocumentationComment(checker)));
/** Writes out short names, so that nobody has to look them up: `CellAlign`, `data: InputOnChangeData`. */
const inlined = new Map();
const readableType = (node) => {
  let text = oneLine(node.getText()).replace(/ \| undefined$/, '');
  const visit = (child) => {
    if (ts.isTypeReferenceNode(child) && !child.typeArguments) {
      const name = child.typeName.getText();
      const type = checker.getTypeFromTypeNode(child);
      const symbol = checker.getSymbolAtLocation(child.typeName);
      const original =
        symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      if (original?.declarations?.some(isOwn)) {
        if (type.isUnion() && type.types.every((part) => part.isStringLiteral())) {
          inlined.set(name, type.types.map((part) => `'${part.value}'`).join(' | '));
        } else if (/Data$/.test(name)) {
          const members = checker.getPropertiesOfType(type).map((member) => {
            const memberType = checker.getTypeOfSymbolAtLocation(member, child);
            return `${member.name}: ${checker.typeToString(memberType, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias)}`;
          });
          inlined.set(name, `{ ${members.join('; ')} }`);
        }
      }
    }
    ts.forEachChild(child, visit);
  };
  visit(node);
  for (const [name, full] of inlined) text = text.replace(new RegExp(`\\b${name}\\b`), () => full);
  return text.replaceAll('"', "'").replace('( event', '(event').replace(') =>', ') =>');
};

const isOwn = (declaration) => declaration.getSourceFile().fileName.startsWith(sources);

/** Reads the props that the library adds to those of the native element. */
function readProps(component, location) {
  const [signature] = checker.getTypeOfSymbolAtLocation(component, location).getCallSignatures();
  if (!signature) return undefined;
  const [parameter] = signature.getParameters();
  if (!parameter) return { props: [] };
  const type = checker.getTypeOfSymbolAtLocation(parameter, location);
  const props = new Map();
  let element;
  for (const part of type.isUnion() ? type.types : [type]) {
    for (const prop of checker.getPropertiesOfType(part)) {
      if (prop.name === 'ref') {
        const text = checker.typeToString(checker.getTypeOfSymbolAtLocation(prop, location));
        element ??= /HTML(\w*)Element/.exec(text)?.[0];
        continue;
      }
      const declaration = prop.declarations?.find(isOwn);
      if (!declaration?.type) continue;
      const typeText = readableType(declaration.type);
      if (typeText === 'never') continue;
      const known = props.get(prop.name);
      if (known) {
        if (!known.types.includes(typeText)) known.types.push(typeText);
        continue;
      }
      const defaultTag = prop.getJsDocTags(checker).find((tag) => tag.name === 'default');
      props.set(prop.name, {
        name: prop.name,
        types: [typeText],
        required: !(prop.flags & ts.SymbolFlags.Optional) && !type.isUnion(),
        text: documentation(prop),
        default: defaultTag && oneLine(ts.displayPartsToString(defaultTag.text)),
      });
    }
  }
  return { props: [...props.values()], element };
}

/** Reads what a hook returns. */
function readResult(hook, location) {
  const [signature] = checker.getTypeOfSymbolAtLocation(hook, location).getCallSignatures();
  const props = checker.getPropertiesOfType(signature.getReturnType()).map((prop) => ({
    name: prop.name,
    types: [readableType(prop.valueDeclaration.type)],
    text: documentation(prop),
  }));
  return { props };
}

const index = program.getSourceFile(join(root, 'src/index.ts'));
const groups = new Map();
for (const exported of checker.getExportsOfModule(checker.getSymbolAtLocation(index))) {
  const symbol =
    exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  const declaration = symbol.valueDeclaration;
  if (!declaration || !isOwn(declaration)) continue;
  const [area, folder] = relative(sources, declaration.getSourceFile().fileName).split(sep);
  const isComponent = /^[A-Z]/.test(exported.name);
  const isHook = /^use\w+Controller$/.test(exported.name);
  if (area !== 'components' && exported.name !== 'AlpzenProvider') continue;
  if (!isComponent && !isHook) continue;
  if (exported.name.endsWith('Context') || exported.name.endsWith('ContextProvider')) continue;
  const details = isHook ? readResult(symbol, declaration) : readProps(symbol, declaration);
  if (!details) continue;
  const group = area === 'components' ? folder : 'AlpzenProvider';
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push({ name: exported.name, text: documentation(symbol), isHook, ...details });
}

/** Examples are real code: `export const Button = () => { … }` in llms/examples.tsx. */
const examplesFile = program.getSourceFile(join(root, 'llms/examples.tsx'));
const examples = new Map();
for (const statement of examplesFile.statements) {
  if (!ts.isVariableStatement(statement)) continue;
  const [{ name, initializer }] = statement.declarationList.declarations;
  if (!initializer || !ts.isArrowFunction(initializer)) continue;
  if (!name.getText().endsWith('Example')) continue;
  const lines = examplesFile.text.split('\n');
  const { line: start } = examplesFile.getLineAndCharacterOfPosition(initializer.body.getStart());
  const { line: end } = examplesFile.getLineAndCharacterOfPosition(initializer.body.getEnd());
  // The body without the lines that open and close it.
  const body = lines.slice(start + 1, end);
  const indent = Math.min(...body.filter(Boolean).map((line) => /^ */.exec(line)[0].length));
  examples.set(
    name.getText().replace(/Example$/, ''),
    body.map((line) => line.slice(indent)).join('\n'),
  );
}

const formatProp = (prop) => {
  const facts = [prop.required && 'required', prop.default && `default ${prop.default}`].filter(
    Boolean,
  );
  const name = `- \`${prop.name}: ${prop.types.join(' | ')}\``;
  return `${name}${facts.length ? ` (${facts.join(', ')})` : ''}${prop.text ? ` ${prop.text}` : ''}`;
};

const problems = [];
const sections = [...groups].map(([group, parts]) => {
  const example = examples.get(group);
  if (!example) problems.push(`llms/examples.tsx has no example for ${group}`);
  examples.delete(group);
  const lines = [`## ${group}`, '', '```tsx', example ?? '', '```'];
  for (const { name, text, isHook, props, element } of parts) {
    for (const prop of props)
      if (!prop.text && !prop.default && prop.name !== 'as')
        problems.push(`${name}.${prop.name} has no comment`);
    if (isHook) {
      lines.push('', `**${name}()** ${text}`.trimEnd(), '', ...props.map(formatProp));
      continue;
    }
    const native = element ? ` Also takes the native props of \`${element}\`.` : '';
    lines.push('', `**<${name}>**${text ? ` ${text}` : ''}${native}`);
    if (props.length) lines.push('', ...props.map(formatProp));
  }
  return lines.join('\n');
});
for (const name of examples.keys()) problems.push(`The example ${name} belongs to no component`);

/** Names of all tokens, grouped by the first word. */
function tokenNames() {
  const tokens = checker
    .getExportsOfModule(checker.getSymbolAtLocation(index))
    .find((s) => s.name === 'tokens');
  const original = checker.getAliasedSymbol(tokens);
  const names = checker
    .getPropertiesOfType(checker.getTypeOfSymbolAtLocation(original, original.valueDeclaration))
    .map((property) => property.name)
    .filter((name) => !/^(shadow|light|colorScheme$)/.test(name));
  const kinds = Map.groupBy(names, (name) => /^[a-z]+/.exec(name)[0]);
  return [...kinds.values()]
    .map((group) => `- ${group.map((name) => `\`${name}\``).join(', ')}`)
    .join('\n');
}

const intro = readFileSync(join(root, 'llms/intro.md'), 'utf8')
  .replaceAll('{{version}}', version)
  .replace('{{tokens}}', () => tokenNames())
  .trim();
const output = `${intro}\n\n${sections.join('\n\n')}\n`;

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
}
if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(target, 'utf8');
  } catch {
    // Handled like an outdated file.
  }
  if (current !== output) {
    console.error('llms.txt is outdated. Run `npm run build:llms` and commit the result.');
    process.exitCode = 1;
  }
} else {
  writeFileSync(target, output);
  console.log(`llms.txt: ${sections.length} components, ${Math.round(output.length / 1024)} kB`);
}
