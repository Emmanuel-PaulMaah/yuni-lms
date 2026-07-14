import "server-only";

import { CourseStatus } from "@prisma/client";
import { db } from "@/lib/db";

export async function getPublishedCourses() {
  return db.course.findMany({
    where: {
      status: {
        in: [CourseStatus.DRAFT, CourseStatus.PUBLISHED],
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      description: true,
      thumbnailUrl: true,
      priceInCents: true,
      createdAt: true,
      creator: {
        select: {
          name: true,
          email: true,
        },
      },
      sections: {
        select: {
          id: true,
        },
      },
    },
  });
}

export async function getPublishedCourseBySlug(slug: string) {
  return db.course.findFirst({
    where: {
      slug,
      status: CourseStatus.PUBLISHED,
    },
    select: {
      id: true,
      title: true,
      slug: true,
      description: true,
      thumbnailUrl: true,
      priceInCents: true,
      createdAt: true,
      creator: {
        select: {
          name: true,
          email: true,
        },
      },
      sections: {
        orderBy: {
          position: "asc",
        },
        select: {
          id: true,
          title: true,
          position: true,
          lessons: {
            orderBy: {
              position: "asc",
            },
            select: {
              id: true,
              title: true,
              slug: true,
              position: true,
              isPreview: true,
              durationSec: true,
            },
          },
        },
      },
    },
  });
}

export async function getAdminCourses() {
  return db.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      priceInCents: true,
      createdAt: true,
      creator: {
        select: {
          name: true,
          email: true,
        },
      },
      sections: {
        select: {
          id: true,
        },
      },
    },
  });
}

export async function getCourseById(id: string) {
  return db.course.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      slug: true,
      description: true,
      priceInCents: true,
      status: true,
      creator: {
        select: {
          name: true,
          email: true,
        },
      },
      sections: {
        orderBy: {
          position: "asc",
        },
        select: {
          id: true,
          title: true,
          position: true,
          lessons: {
            orderBy: {
              position: "asc",
            },
            select: {
              id: true,
              title: true,
              position: true,
              isPreview: true,
            },
          },
        },
      },
    },
  });
}
