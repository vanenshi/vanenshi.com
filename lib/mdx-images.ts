/**
 * Gives every picture of a post its size at build time, so that nothing moves when it
 * loads, and takes a picture that stands alone out of its paragraph (a `<figure>` is not
 * allowed inside a `<p>`). Pictures are files under `public/`.
 */
import { join } from 'node:path';
import sharp from 'sharp';

type Node = {
  type: string;
  name?: string;
  url?: string;
  value?: string;
  children?: Node[];
  attributes?: { type: string; name: string; value: unknown }[];
  data?: { hProperties?: Record<string, number> };
};

/** The components that show a file, and the attributes that name it. */
const pictureAttributes: Record<string, string[]> = {
  Figure: ['src'],
  ImagePair: ['first', 'second'],
  Video: ['poster'],
};

async function sizeOf(src: string) {
  if (!src.startsWith('/static/')) {
    throw new Error(`MDX: a picture must be a file under public/static, not "${src}".`);
  }
  const { width, height } = await sharp(join(process.cwd(), 'public', src)).metadata();
  return { width, height };
}

const isBlank = (node: Node) =>
  node.type === 'break' || (node.type === 'text' && !node.value?.trim());

/** Paragraphs that hold only pictures give them to their parent. */
function unwrap(node: Node) {
  if (!node.children) return;
  node.children = node.children.flatMap((child) => {
    unwrap(child);
    const onlyPictures =
      child.type === 'paragraph' &&
      child.children?.some((item) => item.type === 'image') &&
      child.children.every((item) => item.type === 'image' || isBlank(item));
    return onlyPictures ? child.children!.filter((item) => item.type === 'image') : [child];
  });
}

async function measure(node: Node): Promise<void> {
  if (node.type === 'image') {
    node.data = { ...node.data, hProperties: await sizeOf(node.url!) };
  }
  for (const key of pictureAttributes[node.name ?? ''] ?? []) {
    const src = node.attributes?.find((attribute) => attribute.name === key)?.value;
    if (typeof src !== 'string') throw new Error(`MDX: <${node.name}> needs ${key}="/static/…".`);
    const { width, height } = await sizeOf(src);
    const prefix = key === 'src' || key === 'poster' ? '' : key;
    for (const [name, value] of [
      [prefix ? `${prefix}Width` : 'width', width],
      [prefix ? `${prefix}Height` : 'height', height],
    ]) {
      node.attributes!.push({ type: 'mdxJsxAttribute', name: String(name), value: String(value) });
    }
  }
  await Promise.all((node.children ?? []).map(measure));
}

export function remarkImages() {
  return async (tree: unknown) => {
    unwrap(tree as Node);
    await measure(tree as Node);
  };
}
