import { StoryLink } from '@/ds/patterns/story-link';
import { Heading } from '@/ds/primitives/heading';
import type { Href } from '@/lib/i18n';

type Lesson = { title: string; text: string; link?: { href: Href; label: string } };

/** Three short lessons or tools side by side, from tablet up. */
export function LessonColumns({ lessons }: { lessons: Lesson[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6.5 sm:grid-cols-3 sm:gap-10">
      {lessons.map((lesson) => (
        <li key={lesson.title} className="flex min-w-0 flex-col">
          <Heading level={3} size="lesson" color="accent">
            {lesson.title}
          </Heading>
          <p className="mt-2.5 text-muted">{lesson.text}</p>
          {lesson.link && (
            <div className="mt-auto pt-2 sm:pt-3">
              <StoryLink href={lesson.link.href} label={lesson.link.label} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
