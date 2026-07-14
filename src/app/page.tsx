import { DebugPanel } from "@/components/shared/debug-panel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-zinc-400">
          Yuni
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Build, sell, and track online courses with a clean modern LMS.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
          Yuni is a course platform for creators and students, with course
          authoring, video lessons, payments, and progress tracking.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg">
            <a href="/courses">Browse courses</a>
          </Button>

          <Button asChild variant="outline" size="lg">
            <a href="/admin">Admin dashboard</a>
          </Button>
        </div>

        <Card className="mt-10 max-w-xl border-zinc-800 bg-zinc-900/60">
          <CardContent className="p-6 text-left">
            <p className="text-sm text-zinc-400">Status</p>
            <p className="mt-2 text-lg font-medium">
              Core UI system initialized.
            </p>
          </CardContent>
        </Card>

        <DebugPanel
          title="Yuni Build Notes"
          logs={[
            "Step 2 complete: base app shell created",
            "Next up: install shadcn/ui and set up shared design primitives",
          ]}
        />
      </section>
    </main>
  );
}
