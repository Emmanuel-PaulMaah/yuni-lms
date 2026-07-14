import { createLessonAction, createSectionAction } from "./actions";

import Link from "next/link";
import { notFound } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCourseById } from "@/server/dal/courses";

function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceInCents / 100);
}

type AdminCourseDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminCourseDetailPage({
  params,
}: AdminCourseDetailPageProps) {
  const { id } = await params;
  const course = await getCourseById(id);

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
          href="/admin/courses"
          className="text-sm text-zinc-400 transition hover:text-white"
        >
          ← Back to courses
        </Link>

        <div className="mt-8">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
            Admin / Course
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            {course.title}
          </h1>

          <p className="mt-4 text-sm text-zinc-500">{course.slug}</p>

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
            <span>{formatPrice(course.priceInCents)}</span>
            <span>•</span>
            <span className="font-medium text-white">{course.status}</span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <CardTitle className="text-white">Course metadata</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-sm text-zinc-300">
              <div>
                <span className="text-zinc-500">Title:</span> {course.title}
              </div>
              <div>
                <span className="text-zinc-500">Slug:</span> {course.slug}
              </div>
              <div>
                <span className="text-zinc-500">Price:</span>{" "}
                {formatPrice(course.priceInCents)}
              </div>
              <div>
                <span className="text-zinc-500">Status:</span> {course.status}
              </div>
              <div>
                <span className="text-zinc-500">Creator:</span>{" "}
                {course.creator.name || course.creator.email}
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <CardTitle className="text-white">Curriculum summary</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-sm text-zinc-300">
              <div>
                <span className="text-zinc-500">Sections:</span>{" "}
                {course.sections.length}
              </div>
              <div>
                <span className="text-zinc-500">Lessons:</span> {lessonCount}
              </div>
              <div className="text-zinc-500">
                Section and lesson editing comes next.
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Sections</h2>
              <p className="text-sm text-zinc-400">
                Add and organize course sections.
              </p>
            </div>

            <form
              action={createSectionAction.bind(null, id)}
              className="flex w-full max-w-md gap-2"
            >
              <input
                type="text"
                name="title"
                placeholder="New section title"
                required
                className="flex-1 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500"
              />
              <button
                type="submit"
                className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200"
              >
                Add Section
              </button>
            </form>
          </div>

          {course.sections.length === 0 ? (
            <Card className="border-zinc-800 bg-zinc-950">
              <CardContent className="p-6">
                <p className="text-sm text-zinc-400">No sections yet.</p>
              </CardContent>
            </Card>
          ) : (
            course.sections.map((section) => (
              <Card
                key={section.id}
                className="border-zinc-800 bg-zinc-950 shadow-sm"
              >
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-white">
                      {section.position + 1}. {section.title}
                    </CardTitle>

                    <p className="mt-1 text-xs text-zinc-500">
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
                    <div className="rounded-xl border border-dashed border-zinc-800 px-4 py-6 text-center text-sm text-zinc-500">
                      No lessons yet — add your first lesson above.
                    </div>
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

                            <p className="mt-1 text-xs text-zinc-500">
                              id: {lesson.id} • pos: {lesson.position}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 text-xs text-zinc-400">
                            <span>{lesson.isPreview ? "Preview" : "Locked"}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
