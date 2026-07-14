"use server";

import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { CourseStatus } from "@prisma/client";

function normalizeSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export async function createCourse(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  let slug = String(formData.get("slug") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const priceRaw = String(formData.get("priceInCents") || "0");

  const priceInCents = Number(priceRaw);

  if (!title) {
    throw new Error("Title is required");
  }

  if (!slug) {
    slug = normalizeSlug(title);
  } else {
    slug = normalizeSlug(slug);
  }

  if (Number.isNaN(priceInCents) || priceInCents < 0) {
    throw new Error("Invalid price");
  }

  // TEMP: hardcoded admin (we replace with auth later)
  const admin = await db.user.findFirst({
    where: { role: "ADMIN" },
  });

  if (!admin) {
    throw new Error("No admin user found");
  }

  await db.course.create({
    data: {
      title,
      slug,
      description,
      priceInCents,
      status: CourseStatus.DRAFT,
      creatorId: admin.id,
    },
  });

  redirect("/courses");
}
