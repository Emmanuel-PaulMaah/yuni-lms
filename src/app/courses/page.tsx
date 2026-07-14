import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPublishedCourses } from "@/server/dal/courses";

function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceInCents / 100);
}

export default async function CoursesPage() {
  const courses = await getPublishedCourses();

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
            Course Catalog
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Learn with Yuni
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-400">
            Browse published courses and start building real skills.
          </p>
        </div>

        {courses.length === 0 ? (
          <Card className="border-zinc-800 bg-zinc-950">
            <CardContent className="p-6">
              <p className="text-zinc-300">No published courses yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <Link key={course.id} href={`/courses/${course.slug}`} className="block">
                <Card className="border-zinc-800 bg-zinc-950 transition hover:border-zinc-700 hover:bg-zinc-900/70">
                  <CardHeader>
                    <CardTitle className="text-xl text-white">{course.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="line-clamp-3 text-sm text-zinc-400">
                      {course.description || "No description yet."}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-zinc-500">
                        By {course.creator.name || course.creator.email}
                      </span>
                      <span className="font-medium text-white">
                        {formatPrice(course.priceInCents)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span>{course.sections.length} section(s)</span>
                      <span>{course.slug}</span>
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
