import SEO from 'components/seo';
import type { GetStaticProps } from 'next';

// Placeholder page: noindex until the newsletter has real content, so Google
// doesn't index a thin page. Remove `noindex` (and the sitemap exclusion in
// scripts/sitemap.mjs) when it launches.
export default function NewsletterPage() {
  return (
    <>
      <SEO title="Newsletter" path="/newsletter" noindex />
      <div>Newsletter page</div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return { props: {} };
};
