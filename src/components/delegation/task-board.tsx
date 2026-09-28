import { Plus, Trash2 } from "lucide-react";
import { DAYS, DAY_LABEL, type Day, type Trigger } from "@/lib/delegation/model";
import { useHouse } from "@/lib/delegation/store";
import { control, Field } from "@/components/delegation/field";

const TRIGGERS: { id: Trigger; label: string }[] = [
  { id: "schedule", label: "Clock" },
  { id: "sensor", label: "Sensor" },
  { id: "both", label: "Both" },
];

export function TaskBoard() {
  const tasks = useHouse((s) => s.tasks);
  const people = useHouse((s) => s.people);
  const zones = useHouse((s) => s.zones);
  const updateTask = useHouse((s) => s.updateTask);
  const toggleDay = useHouse((s) => s.toggleDay);
  const addTask = useHouse((s) => s.addTask);
  const removeTask = useHouse((s) => s.removeTask);

  return (
    <div className="flex flex-col gap-4">
      {tasks.map((task) => (
        <article key={task.id} className="rounded-lg border border-line bg-surface p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Task">
              <input
                className={control}
                value={task.title}
                onChange={(e) => updateTask(task.id, { title: e.target.value.slice(0, 80) })}
              />
            </Field>
            <Field label="Spoken line">
              <input
                className={control}
                value={task.line}
                onChange={(e) => updateTask(task.id, { line: e.target.value.slice(0, 160) })}
              />
            </Field>
            <Field label="Who">
              <select
                className={control}
                value={task.ownerId}
                onChange={(e) => updateTask(task.id, { ownerId: e.target.value })}
              >
                {people.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Zone">
              <select
                className={control}
                value={task.zoneId}
                onChange={(e) => updateTask(task.id, { zoneId: e.target.value })}
              >
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                    {z.priv ? " · private" : ""}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {TRIGGERS.map((trigger) => (
              <button
                key={trigger.id}
                type="button"
                aria-pressed={task.trigger === trigger.id}
                onClick={() => updateTask(task.id, { trigger: trigger.id })}
                className={
                  "min-h-11 rounded-md border px-3 text-sm font-semibold " +
                  (task.trigger === trigger.id
                    ? "border-accent bg-accent text-ink"
                    : "border-line text-muted")
                }
              >
                {trigger.label}
              </button>
            ))}
          </div>

          {task.trigger !== "sensor" && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {DAYS.map((day: Day) => {
                const on = task.days.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleDay(task.id, day)}
                    className={
                      "min-h-11 min-w-11 rounded-md border px-2 text-sm font-semibold " +
                      (on ? "border-accent text-accent" : "border-line text-muted")
                    }
                  >
                    {DAY_LABEL[day]}
                  </button>
                );
              })}
              <label className="ml-auto flex items-center gap-2 text-sm text-muted">
                At
                <input
                  type="time"
                  className={control + " w-auto"}
                  value={task.time}
                  onChange={(e) => updateTask(task.id, { time: e.target.value })}
                />
              </label>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-end gap-3">
            <Field label="Minutes between">
              <input
                type="number"
                min={1}
                max={120}
                className={control}
                value={task.everyMin}
                onChange={(e) => updateTask(task.id, { everyMin: clamp(e.target.value, 1, 120) })}
              />
            </Field>
            <Field label="Stop after">
              <input
                type="number"
                min={1}
                max={100}
                className={control}
                value={task.cap}
                onChange={(e) => updateTask(task.id, { cap: clamp(e.target.value, 1, 100) })}
              />
            </Field>
            <button
              type="button"
              onClick={() => removeTask(task.id)}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              Remove
            </button>
          </div>
        </article>
      ))}
      <button
        type="button"
        onClick={addTask}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-dashed border-line text-fg"
      >
        <Plus className="size-4" aria-hidden="true" />
        Add a task
      </button>
    </div>
  );
}

function clamp(value: string, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}
