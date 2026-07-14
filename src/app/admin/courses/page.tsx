import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAdminCourses } from "@/server/dal/courses";

function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceInCents / 100);
}

function getStatusClasses(status: string) {
  switch (status) {
    case "PUBLISHED":
      return "border-emerald-800 bg-emerald-950/40 text-emerald-300";
    case "DRAFT":
      return "border-amber-800 bg-amber-950/40 text-amber-300";
    case "ARCHIVED":
      return "border-zinc-700 bg-zinc-900 text-zinc-400";
    default:
      return "border-zinc-700 bg-zinc-900 text-zinc-400";
  }
}

export default async function AdminCoursesPage() {
  const courses = await getAdminCourses();

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-6xl px-6 py-16">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
              Admin / Courses
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Manage Courses
            </h1>
            <p className="mt-4 max-w-2xl text-zinc-400">
              Create, review, and manage course content.
            </p>
          </div>

          <Button asChild>
            <Link href="/admin/courses/new">New course</Link>
          </Button>
        </div>

        {/* Empty state */}
        {courses.length === 0 ? (
          <Card className="mt-10 border-zinc-800 bg-zinc-950">
            <CardContent className="p-6">
              <p className="text-sm text-zinc-400">No courses yet.</p>
            </CardContent>
          </Card>
        ) : (
          /* Course list */
          <div className="mt-10 grid gap-6">
            {courses.map((course) => (
              <Link
                key={course.id}
                href={`/admin/courses/${course.id}`}
                className="block"
              >
                <Card className="border-zinc-800 bg-zinc-950 transition hover:border-zinc-700 hover:bg-zinc-900/70">
                  <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
                    {/* Left */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-lg font-semibold text-white">
                          {course.title}
                        </h2>

                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${getStatusClasses(
                            course.status
                          )}`}
                        >
                          {course.status}
                        </span>
                      </div>

                      <p className="text-sm text-zinc-500">
                        {course.slug}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                        <span>
                          By {course.creator.name || course.creator.email}
                        </span>
                        <span>•</span>
                        <span>{course.sections.length} section(s)</span>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-4 text-sm">
                      <span className="font-medium text-white">
                        {formatPrice(course.priceInCents)}
                      </span>
                      <span className="text-zinc-500">Open →</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
