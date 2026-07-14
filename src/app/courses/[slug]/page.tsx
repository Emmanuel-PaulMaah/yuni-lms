import Link from "next/link";
import { notFound } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPublishedCourseBySlug } from "@/server/dal/courses";

function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceInCents / 100);
}

type CourseDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const course = await getPublishedCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const lessonCount = course.sections.reduce(
    (total, section) => total + section.lessons.length,
    0
  );

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <Link
          href="/courses"
          className="text-sm text-zinc-400 transition hover:text-white"
        >
          ← Back to courses
        </Link>

        <div className="mt-8">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
            Course
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            {course.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-300">
            {course.description || "No description yet."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
            <span>By {course.creator.name || course.creator.email}</span>
            <span>•</span>
            <span>{course.sections.length} section(s)</span>
            <span>•</span>
            <span>{lessonCount} lesson(s)</span>
            <span>•</span>
            <span className="font-medium text-white">
              {formatPrice(course.priceInCents)}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6">
          {course.sections.map((section) => (
            <Card key={section.id} className="border-zinc-800 bg-zinc-950">
              <CardHeader className="flex flex-row items-center justify-between">
  <div>
    <CardTitle className="text-white">
      {section.position + 1}. {section.title}
    </CardTitle>

    <p className="text-xs text-zinc-500 mt-1">
      id: {section.id} • pos: {section.position}
    </p>
  </div>

  <div className="text-xs text-zinc-500">
    {section.lessons.length} lesson(s)
  </div>
</CardHeader>

                              <CardContent className="space-y-4">
                  <form
                    action={createLessonAction.bind(null, id, section.id)}
                    className="flex w-full gap-2"
                  >
                    <input
                      type="text"
                      name="title"
                      placeholder="New lesson title"
                      required
                      className="flex-1 rounded-md border border-zinc-800 bg-black px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200"
                    >
                      Add Lesson
                    </button>
                  </form>

                  {section.lessons.length === 0 ? (
                    <p className="text-sm text-zinc-500">
                      No lessons in this section yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {section.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between rounded-xl border border-zinc-800 bg-black/40 px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-white">
                              {section.position + 1}.{lesson.position + 1}{" "}
                              {lesson.title}
                            </p>
                          </div>

                          <div className="text-xs text-zinc-400">
                            {lesson.isPreview ? "Preview" : "Locked"}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
