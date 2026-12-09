import { ArticleJsonLd } from 'next-seo';
import { generateNextSeo } from 'next-seo/pages';
import Head from 'next/head';
import { siteConfig } from 'site.config';

type SEOProps = {
  title?: string;
  description?: string;
  image?: string;
  /** Path of the page, e.g. `/blog/my-post`. Used for canonical + og:url. */
  path?: string;
  /** Keep the page out of search results (404, placeholder pages). */
  noindex?: boolean;
  post?: {
    date?: string;
    modifiedDate?: string;
    tags?: string[];
  };
};

// Crawlers ignore relative og:image URLs, so every image URL is made absolute here.
function absolute(url: string) {
  return url.startsWith('http') ? url : `${siteConfig.siteUrl}${url}`;
}

export default function SEO(props: SEOProps) {
  const { title, description, post, image, path, noindex } = props;
  const url = path !== undefined ? `${siteConfig.siteUrl}${path}` : undefined;
  const imageUrl = image ? absolute(image) : undefined;
  return (
    <>
      <Head>
        {generateNextSeo({
          title,
          description,
          canonical: url,
          noindex,
          openGraph: {
            url,
            images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: title }] : undefined,
            title,
            description,
            type: post ? 'article' : undefined,
            article: post
              ? {
                  publishedTime: post.date,
                  modifiedTime: post.modifiedDate ?? post.date,
                  tags: post.tags,
                }
              : undefined,
          },
          titleTemplate: siteConfig.titleTemplate,
        })}
      </Head>
      {post && url && (
        <ArticleJsonLd
          type="BlogPosting"
          url={url}
          headline={title}
          description={description}
          image={imageUrl ? [imageUrl] : []}
          datePublished={post.date}
          dateModified={post.modifiedDate ?? post.date}
          author={[{ name: siteConfig.name, url: siteConfig.siteUrl }]}
          publisher={{
            name: siteConfig.name,
            logo: `${siteConfig.siteUrl}/static/images/vanenshi-headshot.jpeg`,
          }}
          isAccessibleForFree
        />
      )}
    </>
  );
}
