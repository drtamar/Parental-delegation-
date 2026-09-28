import { Lock, Unlock } from "lucide-react";
import { SENSOR_LABEL } from "@/lib/delegation/model";
import { useHouse } from "@/lib/delegation/store";

export function HousePlan() {
  const zones = useHouse((s) => s.zones);
  const toggleSensor = useHouse((s) => s.toggleSensor);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {zones.map((zone) => (
        <article key={zone.id} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
          <header className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl text-fg">{zone.name}</h3>
              <p className="mt-1 text-sm text-muted">{zone.blurb}</p>
            </div>
            <span
              className={
                "inline-flex shrink-0 items-center gap-1 rounded-sm border px-2 py-1 text-xs " +
                (zone.priv ? "border-accent text-accent" : "border-line text-muted")
              }
            >
              {zone.priv ? <Lock className="size-3" aria-hidden="true" /> : <Unlock className="size-3" aria-hidden="true" />}
              {zone.priv ? "Private" : "Shared"}
            </span>
          </header>
          <ul className="flex flex-col gap-2">
            {zone.sensors.map((sensor) => (
              <li key={sensor.id}>
                <button
                  type="button"
                  onClick={() => toggleSensor(zone.id, sensor.id)}
                  aria-pressed={sensor.enabled}
                  className={
                    "flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left " +
                    (sensor.enabled ? "border-accent bg-raised text-fg" : "border-line text-muted")
                  }
                >
                  <span>
                    <span className="block text-sm font-semibold">{SENSOR_LABEL[sensor.kind]}</span>
                    <span className="block text-sm">{sensor.place}</span>
                  </span>
                  <span className="text-xs tracking-wide uppercase">{sensor.enabled ? "In" : "Out"}</span>
                </button>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
