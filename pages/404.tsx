import { Box, Heading, Link } from '@chakra-ui/react';
import Container from 'components/container';
import SEO from 'components/seo';
import NextLink from 'next/link';

export default function Page() {
  return (
    <Container>
      <SEO title="Page not found" noindex />
      <Box minHeight="60vh">
        <Box maxWidth="4xl" marginX="auto" paddingTop="12" paddingBottom="8rem" textAlign="center">
          <Box pt="10">
            <Heading as="h1" fontSize="10em" color="cyan.500">
              404
            </Heading>
            <p>This page doesn&apos;t exist.</p>
            <Link as={NextLink} href="/blog" color="cyan.500">
              Read the blog
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
