import { BRAIN_LABEL, type Brain } from "@/lib/delegation/model";
import { useHouse } from "@/lib/delegation/store";

const PHASES: { id: 1 | 2 | 3; title: string; body: string }[] = [
  {
    id: 1,
    title: "Sensors",
    body: "Pi, Zigbee, a recorded line, a Done button. Buy nothing else until this is boring.",
  },
  {
    id: 2,
    title: "A new sentence",
    body: "Same sensors. A small local model writes one short line from the task, the hour, and the repeat count. Piper says it.",
  },
  {
    id: 3,
    title: "Eyes on the chore",
    body: "One camera, one surface, yes or no. Nothing saved. Bedrooms and the bath stay dark. The button still wins.",
  },
];

const BRAINS: { id: Brain; fit: string; body: string }[] = [
  {
    id: "pi",
    fit: "Phase 1",
    body: "Zigbee, buttons, Piper, your recordings. It cannot run a local language model or live detection. That is not a failure. It is the first box.",
  },
  {
    id: "mini",
    fit: "Phase 2",
    body: "16 GB or more, and you can add RAM. This is the price-and-function pick for a voice that changes. A 3B to 7B quant fits. A camera is a compromise, not why you bought it.",
  },
  {
    id: "jetson",
    fit: "Phase 3",
    body: "Orin Nano Super, 67 TOPS, 8 GB shared by the CPU and the GPU. This is the vision board. Keep the language model near 3B if a camera is also on. 7–25 W, the kit's 19 V supply, no hardware video encoder — which is fine, because you must not record.",
  },
];

export function Evolution() {
  const phase = useHouse((s) => s.settings.phase ?? 1);
  const brain = useHouse((s) => s.settings.brain ?? "pi");
  const setPhase = useHouse((s) => s.setPhase);
  const setBrain = useHouse((s) => s.setBrain);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 lg:grid-cols-3">
        {PHASES.map((item) => {
          const on = phase === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setPhase(item.id)}
              className={
                "rounded-lg border p-4 text-left " + (on ? "border-accent bg-raised" : "border-line bg-surface")
              }
            >
              <p className="text-sm font-semibold text-accent tabular-nums">0{item.id}</p>
              <h3 className="mt-1 font-display text-xl text-fg">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.body}</p>
            </button>
          );
        })}
      </div>

      <div>
        <h3 className="font-display text-xl text-fg">The brain, when you leave the Pi</h3>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Move the Zigbee dongle with the brain. Selected now: {BRAIN_LABEL[brain]}.
        </p>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {BRAINS.map((item) => {
            const on = brain === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setBrain(item.id)}
                className={
                  "min-h-11 rounded-lg border p-4 text-left " +
                  (on ? "border-accent bg-raised" : "border-line bg-surface")
                }
              >
                <p className="text-sm font-semibold text-accent">{item.fit}</p>
                <h3 className="mt-1 font-display text-xl text-fg">{BRAIN_LABEL[item.id]}</h3>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
              </button>
            );
          })}
        </div>
      </div>

      <article className="rounded-lg border border-line bg-surface p-4">
        <h3 className="font-display text-xl text-fg">Air gap</h3>
        <p className="mt-2 text-sm text-muted">
          After the models are on a USB stick, Wi-Fi stays off and Ethernet comes out. The Jetson's onboard wireless is
          something you disable. Zigbee stays: it only reaches the dongle in the cupboard. A second router is still a
          network. Unplugged is the design.
        </p>
      </article>
    </div>
  );
}
