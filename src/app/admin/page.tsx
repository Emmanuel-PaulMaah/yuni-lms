import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
            Admin
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Yuni Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-400">
            Manage courses, lessons, pricing, and publishing workflows.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <CardTitle className="text-white">Courses</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-zinc-400">
                Create and manage course content, sections, lessons, and pricing.
              </p>

              <Button asChild>
                <Link href="/admin/courses">Manage courses</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <CardTitle className="text-white">Publishing</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-zinc-400">
                Control course visibility and prepare your catalog for launch.
              </p>

              <Button asChild variant="outline">
                <Link href="/courses">View live catalog</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
