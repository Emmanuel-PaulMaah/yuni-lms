import { createLesson, getLessonsBySection } from "../dal/lesson";

export async function createLessonService(sectionId: string, title: string) {
  const cleanTitle = title.trim();

  if (cleanTitle.length < 3) {
    throw new Error("Lesson title must be at least 3 characters");
  }

  const existing = await getLessonsBySection(sectionId);

  const maxPosition =
    existing.length > 0
      ? Math.max(...existing.map((lesson) => lesson.position))
      : -1;

  const nextPosition = maxPosition + 1;

  return createLesson({
    title: cleanTitle,
    sectionId,
    position: nextPosition,
    isPreview: false,
  });
}
