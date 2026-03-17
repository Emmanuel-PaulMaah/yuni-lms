type DebugPanelProps = {
  title?: string;
  logs?: string[];
};

export function DebugPanel({
  title = "Debug Logs",
  logs = [],
}: DebugPanelProps) {
  return (
    <details className="mx-auto mt-8 w-full max-w-4xl rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
      <summary className="cursor-pointer text-sm font-medium text-zinc-200">
        {title}
      </summary>

      <textarea
        id="logs"
        readOnly
        value={logs.join("\n")}
        className="mt-4 min-h-[180px] w-full rounded-lg border border-zinc-700 bg-black p-3 font-medium text-zinc-200"
        />
    </details>
  );
}
