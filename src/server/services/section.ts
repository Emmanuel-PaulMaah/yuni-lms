import { createSection, getSectionsByCourse } from "../dal/section";

export async function createSectionService(courseId: string, title: string) {
  const cleanTitle = title.trim();

  if (cleanTitle.length < 3) {
    throw new Error("Section title must be at least 3 characters");
  }

  const existing = await getSectionsByCourse(courseId);

  const maxPosition =
    existing.length > 0
      ? Math.max(...existing.map((section) => section.position))
      : -1;

  const nextPosition = maxPosition + 1;

  return createSection({
    title: cleanTitle,
    courseId,
    position: nextPosition,
  });
}
