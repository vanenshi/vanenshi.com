// The tags the posts use today. A new tag goes here too.
const tags = [
  '1password',
  'ai',
  'automation',
  'aws',
  'builds',
  'cli',
  'cng',
  'database',
  'dotnet',
  'expo',
  'mobile',
  'nodejs',
  'productivity',
  'react',
  'react-native',
  'spec-driven-development',
  'sst',
  'step-functions',
  'typescript',
  'vscode',
];

/**
 * @param {import("plop").NodePlopAPI} plop
 */
function run(plop) {
  // A JSON value is also a YAML value, so a title with `:` or a quote stays one string.
  plop.setHelper('json', (value) => JSON.stringify(value));

  plop.setGenerator('blog:create', {
    description: 'Create a new blog',
    prompts: [
      {
        type: 'input',
        name: 'title',
        message: 'What is the title of the blog?',
      },
      {
        type: 'checkbox',
        name: 'tags',
        message: 'What are the tags for the blog?',
        choices: tags,
      },
      {
        type: 'input',
        name: 'description',
        message: 'What is the description of the blog? (140 to 160 characters)',
        // The build rejects any other length (content-collections.ts).
        validate: (value) =>
          (value.length >= 140 && value.length <= 160) ||
          `It has ${value.length} characters; it needs 140 to 160.`,
      },
    ],
    actions: (data) => {
      return [
        {
          type: 'add',
          path: 'data/blog/{{kebabCase title}}.mdx',
          templateFile: 'templates/blog.mdx.hbs',
          data: {
            title: data.title,
            tags: data.tags,
            description: data.description,
            publishedAt: new Date().toISOString().split('T')[0],
          },
        },
      ];
    },
  });
}

export default run;
