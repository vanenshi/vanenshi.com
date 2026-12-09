import { Box, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import { BlogCard } from 'components/blog-card';
import Container from 'components/container';
import FeaturedBlogCard from 'components/featured-blog-card';
import SearchInput from 'components/search-input';
import SEO from 'components/seo';
import TagCheckboxGroup from 'components/tag-checkbox-group';
import { allFeaturedBlogs } from 'lib/contentlayer-utils';
import useBlogSearch from 'lib/use-blog-search';
import { useRouter } from 'next/router';

export default function Page() {
  const search = useBlogSearch();

  // TODO: why this code was written?
  // const { isReady } = useRouter();
  // if (!isReady) return null;

  return (
    <Container>
      <SEO
        title="Blog"
        path="/blog"
        description="Articles by Amir Shekari on TypeScript, React, Expo, AWS and developer tooling. Practical write-ups of real problems I solved at work, with code you can reuse."
      />
      <Box py="vGutter">
        <Box>
          <Heading size="3xl" marginBottom="6" as="h1" color="white">
            Blog
          </Heading>
          <Text fontSize="lg" maxW="560px">
            Write-ups of problems I solved at work, mostly TypeScript, React, Expo and AWS.
          </Text>
        </Box>

        <Box maxWidth="xl" mt="8">
          <SearchInput
            placeholder="Search blog"
            defaultValue={search.defaultValue}
            onChange={(value) => {
              search.setParams(value);
            }}
          />
        </Box>

        <TagCheckboxGroup
          marginTop="5"
          data={search.tags}
          isChecked={(item) => search.filters.includes(item)}
          onChange={({ checked, value }) => {
            if (checked) search.addTag(value);
            else search.removeTag(value);
          }}
        />

        <Box marginTop="6rem">
          {search.hasFilter || search.hasQuery ? null : (
            <FeaturedBlogCard data={allFeaturedBlogs[0]} />
          )}
          <SimpleGrid columns={{ base: 1, md: 2 }} mt="4rem" spacing="10">
            {search.results.map((blog, index) => (
              <BlogCard key={blog.title} data={blog} priority={index === 0} />
            ))}
          </SimpleGrid>
        </Box>
      </Box>
    </Container>
  );
}
