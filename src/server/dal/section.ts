import { db } from "@/lib/db";

export async function createSection(data: {
  title: string;
  courseId: string;
  position: number;
}) {
  return db.section.create({
    data: {
      title: data.title,
      position: data.position,
      course: {
        connect: {
          id: data.courseId,
        },
      },
    },
  });
}

export async function getSectionsByCourse(courseId: string) {
  return db.section.findMany({
    where: { courseId },
    orderBy: { position: "asc" },
  });
}
