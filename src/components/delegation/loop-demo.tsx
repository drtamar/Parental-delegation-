import { useEffect, useState } from "react";
import { Check, Volume2 } from "lucide-react";
import { useHouse } from "@/lib/delegation/store";
import { ownerName, zoneName } from "@/lib/delegation/model";

const DEMO_SECONDS = 8;

export function LoopDemo() {
  const tasks = useHouse((s) => s.tasks);
  const people = useHouse((s) => s.people);
  const zones = useHouse((s) => s.zones);
  const [taskId, setTaskId] = useState(tasks[0]?.id ?? "");
  const [live, setLive] = useState(false);
  const [repeats, setRepeats] = useState(0);
  const [left, setLeft] = useState(DEMO_SECONDS);

  const task = tasks.find((t) => t.id === taskId) ?? tasks[0];

  useEffect(() => {
    if (!task) return;
    if (!tasks.some((t) => t.id === taskId)) setTaskId(task.id);
  }, [task, taskId, tasks]);

  useEffect(() => {
    if (!live || !task) return;
    if (repeats >= task.cap) return;
    const id = window.setInterval(() => {
      setLeft((n) => {
        if (n <= 1) {
          setRepeats((r) => r + 1);
          return DEMO_SECONDS;
        }
        return n - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [live, task, repeats]);

  function speak() {
    if (!task) return;
    setRepeats(1);
    setLeft(DEMO_SECONDS);
    setLive(true);
  }

  function done() {
    setLive(false);
  }

  if (!task) {
    return <p className="text-muted">Add a task and the speaker has something to say.</p>;
  }

  const state = useHouse.getState();
  const capped = live && repeats >= task.cap;
  const status = !live ? "Idle" : capped ? "Cap hit. It stops." : "Speaking until done";

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <div className="flex flex-col gap-2 lg:col-span-2">
        {tasks.map((item) => {
          const on = item.id === task.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTaskId(item.id);
                setLive(false);
                setRepeats(0);
              }}
              className={
                "min-h-11 rounded-md border px-3 py-2 text-left " +
                (on ? "border-accent bg-raised text-fg" : "border-line bg-surface text-muted")
              }
            >
              <span className="block font-semibold text-fg">{item.title}</span>
              <span className="text-sm">
                {ownerName({ ...state, people, zones, tasks }, item.ownerId)} ·{" "}
                {zoneName({ ...state, people, zones, tasks }, item.zoneId)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-lg border border-line bg-raised p-5 lg:col-span-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm tracking-wide text-accent uppercase">{status}</p>
            <p className="mt-3 font-display text-2xl leading-snug text-fg" aria-live="polite">
              {live ? task.line : "Press speak. The line waits until Done."}
            </p>
          </div>
          <Volume2
            className={"size-8 shrink-0 text-accent " + (live && !capped ? "motion-safe:animate-pulse" : "")}
            aria-hidden="true"
          />
        </div>
        <dl className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <dt className="text-muted">Said</dt>
            <dd className="font-display text-2xl text-fg tabular-nums">
              {repeats}
              <span className="text-base text-muted">/{task.cap}</span>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Next in</dt>
            <dd className="font-display text-2xl text-fg tabular-nums">{live && !capped ? `${left}s` : "—"}</dd>
          </div>
          <div>
            <dt className="text-muted">Real gap</dt>
            <dd className="font-display text-2xl text-fg tabular-nums">{task.everyMin}m</dd>
          </div>
        </dl>
        <p className="text-sm text-muted">
          Demo clock is {DEMO_SECONDS} seconds so you can feel the loop. The house uses minutes, quiet hours, and a
          cap so it does not talk all night.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={speak}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 font-semibold text-ink"
          >
            <Volume2 className="size-4" aria-hidden="true" />
            Speak
          </button>
          <button
            type="button"
            onClick={done}
            disabled={!live}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 font-semibold text-fg disabled:opacity-40"
          >
            <Check className="size-4" aria-hidden="true" />
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
