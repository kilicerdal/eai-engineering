import { readFile } from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const guidePath = 'src/components/engineering/EngineeringLearningGuide.tsx';
const sourceText = await readFile(path.join(root, guidePath), 'utf8');
const reviewText = await readFile(path.join(root, 'src/app/engineering/review-guide/page.tsx'), 'utf8');
const source = ts.createSourceFile(guidePath, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const issues = [];

function variableArray(name) {
  let value;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name) value = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (!value || !ts.isArrayLiteralExpression(value)) {
    issues.push(`Could not find ${name} as an array in ${guidePath}.`);
    return [];
  }
  return value.elements.filter(ts.isObjectLiteralExpression);
}

function properties(object) {
  return new Map(object.properties.filter(ts.isPropertyAssignment).map(property => [
    property.name && (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) ? property.name.text : '',
    property.initializer,
  ]));
}

function readString(expression) {
  if (expression && (ts.isStringLiteral(expression) || ts.isNoSubstitutionTemplateLiteral(expression))) return expression.text;
  return null;
}

function readStringArray(expression) {
  if (!expression || !ts.isArrayLiteralExpression(expression)) return [];
  return expression.elements.map(readString);
}

const routes = variableArray('routes');
if (routes.length !== 6) issues.push(`Expected 6 project reading routes, found ${routes.length}.`);
for (const [index, route] of routes.entries()) {
  const fields = properties(route);
  const label = readString(fields.get('title')) ?? `route ${index + 1}`;
  for (const field of ['title', 'group', 'href', 'level', 'prerequisites', 'outcome', 'exercise']) {
    const value = readString(fields.get(field));
    if (!value?.trim()) issues.push(`${label}: missing ${field}.`);
  }
  const minutes = fields.get('minutes');
  if (!minutes || !ts.isNumericLiteral(minutes) || Number(minutes.text) < 1) issues.push(`${label}: missing a positive time estimate.`);
  const skills = readStringArray(fields.get('skills'));
  const codeMap = readStringArray(fields.get('codeMap'));
  if (skills.length < 2 || skills.some(skill => !skill?.trim())) issues.push(`${label}: add at least two named skills.`);
  if (codeMap.length < 3 || codeMap.some(step => !step?.trim())) issues.push(`${label}: add a complete code-reading route.`);
  const href = readString(fields.get('href'));
  if (href?.startsWith('/')) {
    const file = path.join(root, 'src/app', href.slice(1), 'page.tsx');
    try { await readFile(file); } catch { issues.push(`${label}: local route does not resolve to ${href}.`); }
  }
  const sourceLinks = fields.get('sourceLinks');
  if (sourceLinks && ts.isArrayLiteralExpression(sourceLinks)) for (const link of sourceLinks.elements.filter(ts.isObjectLiteralExpression)) {
    const linkFields = properties(link);
    const linkHref = readString(linkFields.get('href'));
    const description = readString(linkFields.get('description'));
    if (!linkHref || !/^https:\/\//.test(linkHref)) issues.push(`${label}: source-map links must use HTTPS.`);
    if (!description?.trim()) issues.push(`${label}: source-map link needs a description of what to inspect.`);
  }
}

const concepts = variableArray('concepts');
if (concepts.length < 8) issues.push(`Expected at least 8 plain-language concepts, found ${concepts.length}.`);
for (const [index, concept] of concepts.entries()) {
  const fields = properties(concept);
  for (const field of ['term', 'text', 'href', 'tags']) if (!readString(fields.get(field))?.trim()) issues.push(`Concept ${index + 1}: missing ${field}.`);
}

const roles = variableArray('roles');
if (roles.length < 3) issues.push(`Expected at least 3 visitor routes, found ${roles.length}.`);
for (const [index, role] of roles.entries()) {
  const fields = properties(role);
  for (const field of ['id', 'title', 'description', 'href']) if (!readString(fields.get(field))?.trim()) issues.push(`Visitor route ${index + 1}: missing ${field}.`);
  if (readStringArray(fields.get('routes')).length < 2) issues.push(`Visitor route ${index + 1}: include at least two project stops.`);
}

for (const phrase of ['captured or synthetic', 'saved in your browser profile']) if (!sourceText.includes(phrase)) issues.push(`Missing evidence/privacy wording: ${phrase}.`);
for (const phrase of ['not saved or transmitted', 'Prepared for an independent reader']) if (!reviewText.includes(phrase)) issues.push(`Missing reader-review privacy/status wording: ${phrase}.`);

if (issues.length) {
  console.error(`Engineering learning-content audit found ${issues.length} issue(s):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exitCode = 1;
} else {
  console.log(`Engineering learning-content audit passed: ${routes.length} complete routes, ${concepts.length} concepts, ${roles.length} visitor paths, and evidence/privacy copy present.`);
}
