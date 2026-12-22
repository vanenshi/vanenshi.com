import { Heading } from '@/ds/primitives/heading';

type Lesson = { title: string; text: string };

/** Three short lessons side by side, from tablet up. */
export function LessonColumns({ lessons }: { lessons: Lesson[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6.5 sm:grid-cols-3 sm:gap-10">
      {lessons.map((lesson) => (
        <li key={lesson.title} className="min-w-0">
          <Heading level={3} size="lesson" color="accent">
            {lesson.title}
          </Heading>
          <p className="mt-2.5 text-muted">{lesson.text}</p>
        </li>
      ))}
    </ul>
  );
}
