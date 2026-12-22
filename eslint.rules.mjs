/*
 * The checks of eslint.config.mjs that a selector cannot express.
 */

/** Packages whose exports may be used as JSX elements outside ds/. */
const componentSources = /^(@\/ds\/|react$|@vercel\/(analytics|speed-insights)(\/|$))/;

function lookup(scope, name) {
  for (let current = scope; current; current = current.upper) {
    const variable = current.set.get(name);
    if (variable) return variable;
  }
  return undefined;
}

/** A component of the design system, of React, or a function declared in this file. */
function isComponent(scope, name) {
  const variable = lookup(scope, name);
  const definition = variable?.defs[0];
  if (!definition) return false;
  if (definition.type === 'ImportBinding') {
    const source = definition.parent.source?.value ?? '';
    return componentSources.test(source) && !source.includes('..');
  }
  // A name that is assigned again could hold a tag name by the time it renders.
  if (variable.references.some((ref) => ref.isWrite() && ref.identifier !== definition.name)) {
    return false;
  }
  if (definition.type === 'FunctionName') return true;
  return (
    definition.type === 'Variable' &&
    definition.node.id === definition.name &&
    /FunctionExpression$/.test(definition.node.init?.type ?? '')
  );
}

/**
 * `const Tag = 'div'; <Tag />` is an HTML element that no selector sees. So the name of
 * every element must resolve to something that is certainly a component.
 */
const knownComponents = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      unknown:
        '`<{{name}}>` is not certainly a component. Use one of ds/, or a function declared here.',
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        let root = node.name;
        while (root.type === 'JSXMemberExpression') root = root.object;
        // Lowercase elements have their own message, from `no-restricted-syntax`.
        if (root === node.name && root.type === 'JSXIdentifier' && /^[a-z]/.test(root.name)) return;
        const known =
          root.type === 'JSXIdentifier' &&
          isComponent(context.sourceCode.getScope(node), root.name);
        if (!known) {
          context.report({
            node,
            messageId: 'unknown',
            data: { name: context.sourceCode.getText(node.name) },
          });
        }
      },
    };
  },
};

/*
 * Tailwind's arbitrary syntax: `p-[13px]`, `[color:red]`, `[&_p]:m-0`, `p-(--gap)`.
 * `aria-[…]` and `data-[…]` only select, so they stay.
 */
const arbitraryClass = /(?:(?:^|[\s:!/])\[|[a-z0-9]-\[(?<!(?:aria|data)-\[)|-\(--)/;

/**
 * `shadcn/no-arbitrary-values` reads class names only where they are written as
 * `className`. Tailwind compiles them from any string, so every string is checked.
 */
const noArbitraryStrings = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      arbitrary:
        'Tailwind compiles arbitrary values from any string. Add a token to ds/tokens.css.',
    },
  },
  create(context) {
    const check = (node, text) => {
      if (typeof text === 'string' && arbitraryClass.test(text)) {
        context.report({ node, messageId: 'arbitrary' });
      }
    };
    return {
      Literal: (node) => check(node, node.value),
      TemplateElement: (node) => check(node, node.value.raw),
    };
  },
};

/*
 * The scales that ds/tokens.css cannot close: Tailwind v4 takes any bare number for these
 * utilities. A value that is not listed here is a new design decision: add it here, or give
 * the size a named token.
 */
const small = (value, ...allowed) => allowed.includes(Number(value));
/** `1/2` to `4/5`. Other fractions are one-off sizes and get a name in ds/tokens.css. */
const simpleFraction = (value) => {
  const [part, whole] = value.split('/').map(Number);
  return whole >= 2 && whole <= 5 && part < whole;
};
const sizes = 'w|h|min-w|min-h|max-w|max-h|size|basis|top|bottom|start|end|inset|inset-x|inset-y';
const scales = [
  // Whole and half steps of the spacing scale are checked by Tailwind itself.
  [new RegExp(`^(${sizes}|translate-x|translate-y)-(\\d+/\\d+)$`), simpleFraction],
  [/^(z)-(\d+)$/, (value) => small(value, 0, 1, 2, 3, 4, 10, 20, 30)],
  [
    /^(border(?:-[xytbse])?|ring|ring-offset|outline|outline-offset|divide-[xy]|stroke|decoration|underline-offset)-(\d+)$/,
    (value) => small(value, 0, 1, 2, 3, 4, 7),
  ],
  [/^(opacity)-(\d+)$/, (value) => small(value, 0, 80, 85, 100)],
  [
    /^(grid-cols|grid-rows|col-span|row-span|columns)-(\d+)$/,
    (value) => value <= 7 || value === '12',
  ],
  [/^(aspect)-([\d./]+)$/, (value) => ['4/3', '3/2', '2/1'].includes(value)],
  [/^(rotate)-(\d+)$/, (value) => small(value, 0, 45, 90, 180)],
  [/^(scale|scale-x|scale-y|skew-x|skew-y|duration|delay)-(\d+)$/, (value) => small(value, 100)],
  // The opacity of a colour: `border-current/30`.
  [
    /^((?:bg|text|border|fill|stroke|ring|divide|from|via|to|outline|shadow|decoration)(?:-[a-z]+)+)\/(\d+)$/,
    (value) => small(value, 20, 30),
  ],
];

/** `sm:hover:-translate-x-1` without its variants, its `!` and its minus. */
const utility = (token) =>
  token.replace(/^(?:[^\s:[\]]*(?:\[[^\]]*\])?:)+/, '').replace(/^[-!]+/, '');

const offScale = (token) =>
  scales.some(([pattern, allowed]) => {
    const match = utility(token).match(pattern);
    return match !== null && !allowed(match[2]);
  });

const closedScales = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      scale: '`{{token}}` is outside the scales. Use a listed value or a token of ds/tokens.css.',
    },
  },
  create(context) {
    const check = (node, text) => {
      if (typeof text !== 'string') return;
      for (const token of text.split(/\s+/).filter(offScale)) {
        context.report({ node, messageId: 'scale', data: { token } });
      }
    };
    return {
      Literal: (node) => check(node, node.value),
      TemplateElement: (node) => check(node, node.value.raw),
    };
  },
};

/*
 * No component takes classes from its caller: `className` holds only what is written in
 * ds/. A prop, under any name, can reach it only as a variant of a `cva` of the file.
 */
const classKeys = /^(className|class)$/;

function isCva(variable) {
  const init = variable?.defs[0]?.node.init;
  return init?.type === 'CallExpression' && init.callee.name === 'cva';
}

const staticClassName = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      dynamic:
        '`className` takes strings written here or a `cva` of this file, never a value from outside. Add a variant.',
    },
  },
  create(context) {
    function fixed(node, scope) {
      switch (node.type) {
        case 'JSXExpressionContainer':
          return fixed(node.expression, scope);
        case 'Literal':
          return true;
        case 'TemplateLiteral':
          return node.expressions.every((expression) => fixed(expression, scope));
        case 'ConditionalExpression':
          return fixed(node.consequent, scope) && fixed(node.alternate, scope);
        case 'LogicalExpression':
          return fixed(node.right, scope) && (node.operator === '&&' || fixed(node.left, scope));
        case 'CallExpression':
          return node.callee.type === 'Identifier' && isCva(lookup(scope, node.callee.name));
        case 'Identifier': {
          if (node.name === 'undefined') return true;
          const variable = lookup(scope, node.name);
          const definition = variable?.defs[0];
          if (definition?.type === 'ImportBinding') {
            return definition.parent.source.value.startsWith('@/ds/');
          }
          // A constant of the module.
          return (
            definition?.type === 'Variable' &&
            definition.parent.kind === 'const' &&
            ['module', 'global'].includes(variable.scope.type) &&
            definition.node.init !== null &&
            fixed(definition.node.init, variable.scope)
          );
        }
        default:
          return false;
      }
    }
    const check = (node, value) => {
      if (value && !fixed(value, context.sourceCode.getScope(node))) {
        context.report({ node, messageId: 'dynamic' });
      }
    };
    return {
      JSXAttribute: (node) => {
        if (classKeys.test(node.name.name)) check(node, node.value);
      },
      'ObjectExpression > Property': (node) => {
        const key = node.key.name ?? node.key.value;
        if (classKeys.test(key)) check(node, node.value);
      },
    };
  },
};

/** The type check is one of the rules: a JavaScript file would skip it. */
const typescriptOnly = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      javascript: 'app/ and ds/ are TypeScript only, so that all of it is type-checked.',
    },
  },
  create(context) {
    return { Program: (node) => context.report({ node, messageId: 'javascript' }) };
  },
};

export const local = {
  rules: {
    'known-components': knownComponents,
    'no-arbitrary-strings': noArbitraryStrings,
    'closed-scales': closedScales,
    'static-class-name': staticClassName,
    'typescript-only': typescriptOnly,
  },
};
