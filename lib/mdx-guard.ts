/**
 * Posts are written in Markdown and in components of the design system only, with literal
 * props. This remark plugin fails the build on anything else. MDX is not linted, so this is
 * the only thing that keeps a post from restyling the page.
 *
 * It allows, it does not forbid: any `{…}` is JavaScript, and JavaScript can build an
 * element in more ways than a list of forbidden names can follow.
 */
const forbiddenAttributes = new Set(['className', 'class', 'style', 'dangerouslySetInnerHTML']);

/** A component is one capitalised word. `div`, `motion.div` and `_c.div` are not. */
const componentName = /^[A-Z][A-Za-z0-9]*$/;

type Node = Record<string, unknown>;

/** The statements of a `{…}`, as parsed by MDX. Missing means unknown, so not empty. */
function statements(node: Node): Node[] | undefined {
  return (node.data as { estree?: { body: Node[] } } | undefined)?.estree?.body;
}

/** `{2}`, `{-2}`, `{true}`, `{"a"}` or a template without `${…}`. */
function isLiteral(value: Node) {
  const body = statements(value);
  if (body?.length !== 1) return false;
  let expression = body[0].expression as Node | undefined;
  if (expression?.type === 'UnaryExpression' && expression.operator === '-') {
    expression = expression.argument as Node;
  }
  if (expression?.type === 'TemplateLiteral') {
    return (expression.expressions as unknown[]).length === 0;
  }
  return expression?.type === 'Literal' && !expression.regex;
}

function problemOf(node: Node): string | null {
  if (node.type === 'html') return 'raw HTML';
  if (node.type === 'mdxjsEsm') return 'import or export';
  if (node.type === 'mdxFlowExpression' || node.type === 'mdxTextExpression') {
    // `{/* a comment */}` has no statements.
    return statements(node)?.length === 0 ? null : 'a {…} expression';
  }
  if (node.type !== 'mdxJsxFlowElement' && node.type !== 'mdxJsxTextElement') return null;

  // A fragment `<>` has no name.
  if (typeof node.name === 'string' && !componentName.test(node.name)) {
    return `raw HTML element <${node.name}>`;
  }

  for (const attribute of (node.attributes as Node[] | undefined) ?? []) {
    // A spread can carry any attribute.
    if (attribute.type === 'mdxJsxExpressionAttribute') return 'spread attribute';
    const name = String(attribute.name);
    if (forbiddenAttributes.has(name)) return `attribute "${name}"`;
    const value = attribute.value;
    if (value && typeof value === 'object' && !isLiteral(value as Node)) {
      return `an expression in attribute "${name}"`;
    }
  }
  return null;
}

function walk(node: Node, visit: (node: Node) => void) {
  visit(node);
  for (const child of (node.children as Node[] | undefined) ?? []) walk(child, visit);
}

export function remarkNoRawHtml() {
  return (tree: unknown) => {
    walk(tree as Node, (node) => {
      const problem = problemOf(node);
      if (!problem) return;
      const start = (node.position as { start?: { line?: number } } | undefined)?.start;
      const line = start?.line ? ` on line ${start.line}` : '';
      throw new Error(`MDX: ${problem} is not allowed in content${line}.`);
    });
  };
}
