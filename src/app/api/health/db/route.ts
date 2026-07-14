import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const userCount = await db.user.count();
  const courseCount = await db.course.count();
  const courses = await db.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      title: true,
      slug: true,
      status: true,
      priceInCents: true,
    },
  });

  return NextResponse.json({
    ok: true,
    database: "connected",
    userCount,
    courseCount,
    courses,
  });
}
