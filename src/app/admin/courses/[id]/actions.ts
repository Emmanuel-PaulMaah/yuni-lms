"use server";

import { redirect } from "next/navigation";
import { createSectionService } from "@/server/services/section";
import { createLessonService } from "@/server/services/lesson";

export async function createSectionAction(
  courseId: string,
  formData: FormData
) {
  const title = formData.get("title") as string;

  await createSectionService(courseId, title);

  redirect(`/admin/courses/${courseId}`);
}

export async function createLessonAction(
  courseId: string,
  sectionId: string,
  formData: FormData
) {
  const title = String(formData.get("title") || "");

  await createLessonService(sectionId, title);

  redirect(`/admin/courses/${courseId}`);
}
