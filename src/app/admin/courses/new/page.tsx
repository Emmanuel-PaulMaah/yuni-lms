import { createCourse } from "@/server/services/create-course";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NewCoursePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-8">
          <Link
            href="/admin/courses"
            className="text-sm text-zinc-400 transition hover:text-white"
          >
            ← Back to courses
          </Link>
        </div>

        <Card className="border-zinc-800 bg-zinc-950">
          <CardHeader>
            <CardTitle className="text-2xl text-white">
              Create a new course
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form action={createCourse} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="title"
                  className="text-sm font-medium text-zinc-200"
                >
                  Course title
                </label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. Build and Ship with Yuni"
                  className="border-zinc-800 bg-black text-white"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="slug"
                  className="text-sm font-medium text-zinc-200"
                >
                  Slug
                </label>
                <Input
                  id="slug"
                  name="slug"
                  placeholder="e.g. build-and-ship-with-yuni"
                  className="border-zinc-800 bg-black text-white"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="description"
                  className="text-sm font-medium text-zinc-200"
                >
                  Description
                </label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Write a short description for the course."
                  className="min-h-[140px] border-zinc-800 bg-black text-white"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="priceInCents"
                  className="text-sm font-medium text-zinc-200"
                >
                  Price in cents
                </label>
                <Input
                  id="priceInCents"
                  name="priceInCents"
                  type="number"
                  placeholder="e.g. 4900"
                  className="border-zinc-800 bg-black text-white"
                />
              </div>

              <div className="flex items-center gap-3">
                <Button type="submit">Create course</Button>
                <Button type="button" variant="outline" asChild>
                  <Link href="/admin/courses">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
