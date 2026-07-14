import dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { PrismaClient, CourseStatus, UserRole } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set.");
}

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const admin = await db.user.upsert({
    where: {
      email: "admin@yuni.local",
    },
    update: {},
    create: {
      email: "admin@yuni.local",
      name: "Yuni Admin",
      role: UserRole.ADMIN,
    },
  });

  const course = await db.course.upsert({
    where: {
      slug: "build-and-ship-with-yuni",
    },
    update: {},
    create: {
      title: "Build and Ship with Yuni",
      slug: "build-and-ship-with-yuni",
      description:
        "A sample course used to verify the Yuni LMS domain model and UI.",
      priceInCents: 4900,
      status: CourseStatus.PUBLISHED,
      creatorId: admin.id,
    },
  });

  const section = await db.section.upsert({
    where: {
      courseId_position: {
        courseId: course.id,
        position: 1,
      },
    },
    update: {},
    create: {
      title: "Getting Started",
      position: 1,
      courseId: course.id,
    },
  });

  await db.lesson.upsert({
    where: {
      sectionId_position: {
        sectionId: section.id,
        position: 1,
      },
    },
    update: {},
    create: {
      title: "Welcome to Yuni",
      slug: "welcome-to-yuni",
      position: 1,
      sectionId: section.id,
      isPreview: true,
      contentJson: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "This is the first seeded lesson in Yuni.",
              },
            ],
          },
        ],
      },
    },
  });

  console.log("Seed complete.");
  console.log({
    adminEmail: admin.email,
    courseSlug: course.slug,
  });
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
