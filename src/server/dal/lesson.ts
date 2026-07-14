import { db } from "@/lib/db";

export async function createLesson(data: {
  title: string;
  sectionId: string;
  position: number;
  isPreview?: boolean;
}) {
  return db.lesson.create({
    data: {
      title: data.title,
      section: {
        connect: {
          id: data.sectionId,
        },
      },
      position: data.position,
      isPreview: data.isPreview ?? false,
    },
  });
}

export async function getLessonsBySection(sectionId: string) {
  return db.lesson.findMany({
    where: { sectionId },
    orderBy: { position: "asc" },
  });
}
