import { allProjects } from 'content-collections';
import { Box, Heading, Stack, Text } from '@chakra-ui/react';
import Container from 'components/container';
import Emoji from 'components/emoji';
import MDXComponents from 'components/mdx-components';
import ProjectCard from 'components/project-card';
import SEO from 'components/seo';

export default function ProjectPage() {
  return (
    <Container>
      <SEO
        title="Projects"
        path="/projects"
        description="Products Amir Shekari built, from an enterprise AI hiring platform to a roommate matcher, an auction marketplace and an AI tool that cleans up your Gmail inbox."
      />
      <Box py="vGutter">
        <Box>
          <Heading as="h1" size="3xl" marginBottom="6" color="white">
            Projects
          </Heading>
          <Stack fontSize="lg" maxW="60ch" spacing="4">
            <Text>Here are some projects I've worked on that I think are worth mentioning.</Text>
          </Stack>
        </Box>

        <Box marginTop="vGutter">
          <Stack spacing="20">
            {allProjects.map((project, index) => (
              <ProjectCard key={project.title} data={project} priority={index === 0} />
            ))}
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}
