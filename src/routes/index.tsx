import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Evolution } from "@/components/delegation/evolution";
import { HousePlan } from "@/components/delegation/house-plan";
import { InstallSteps, KitTable } from "@/components/delegation/kit-and-docs";
import { LoopDemo } from "@/components/delegation/loop-demo";
import { ReadmePanel } from "@/components/delegation/readme-panel";
import { TaskBoard } from "@/components/delegation/task-board";
import { control, Field } from "@/components/delegation/field";
import { useHouse } from "@/lib/delegation/store";

export const Route = createFileRoute("/")({ component: Home });

const NAV = [
  ["idea", "Idea"],
  ["loop", "Loop"],
  ["house", "House"],
  ["tasks", "Tasks"],
  ["kit", "Kit"],
  ["evolve", "Evolve"],
  ["voice", "Voice"],
  ["install", "Install"],
  ["readme", "README"],
] as const;

function Home() {
  const settings = useHouse((s) => s.settings);
  const people = useHouse((s) => s.people);
  const setHousehold = useHouse((s) => s.setHousehold);
  const setQuiet = useHouse((s) => s.setQuiet);
  const renamePerson = useHouse((s) => s.renamePerson);

  useEffect(() => {
    void useHouse.persist.rehydrate();
  }, []);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-10 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="font-display text-lg text-fg">
            Parental Delegation
          </a>
          <nav className="flex gap-1 overflow-x-auto" aria-label="Sections">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="inline-flex min-h-11 shrink-0 items-center rounded-md px-2 text-sm text-muted"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto flex max-w-5xl flex-col gap-16 px-4 py-10">
        <section className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">Local · Offline · No cameras</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-fg sm:text-5xl">
              Delegate the reminding.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              A box in the closet keeps the list for both of you. It speaks in your voice when the clock hits or a
              sensor trips, and it stops when someone presses Done.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#loop"
                className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-semibold text-ink"
              >
                Run a loop
              </a>
              <a
                href="#readme"
                className="inline-flex min-h-11 items-center rounded-md border border-line px-4 font-semibold text-fg"
              >
                Take the README
              </a>
            </div>
          </div>
          <aside className="rounded-lg border border-line bg-surface p-5 lg:col-span-5">
            <p className="text-sm text-accent">Tonight, 21:30 · your room</p>
            <p className="mt-3 font-display text-2xl leading-snug">
              Clear the bed. Only what belongs there stays. Press done.
            </p>
            <p className="mt-4 text-sm text-muted">Said calmly. Again, if needed. Never with a lens.</p>
          </aside>
        </section>

        <section id="idea" className="scroll-mt-24">
          <SectionTitle kicker="The job" title="The parent stops being the notification." />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Card
              title="Both names"
              body="The adult is on the list. Clearing the bed is a task. Taking the trash is a task. The teen is not the only one the speaker knows."
            />
            <Card
              title="Repeat without the fight"
              body="A short line can play twelve times. You should not have to. Cap it. Quiet hours hold the night."
            />
            <Card
              title="Confirm, don't watch"
              body="A button is proof. A camera is a guess, and it does not belong in a bedroom or a bathroom."
            />
          </div>
          <div className="mt-4 grid gap-3 rounded-lg border border-line bg-surface p-4 sm:grid-cols-3">
            <Field label="Household">
              <input className={control} value={settings.household} onChange={(e) => setHousehold(e.target.value)} />
            </Field>
            {people.map((person) => (
              <Field key={person.id} label={person.note}>
                <input
                  className={control}
                  value={person.name}
                  onChange={(e) => renamePerson(person.id, e.target.value)}
                />
              </Field>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <Field label="Quiet from">
              <input
                type="time"
                className={control + " w-auto"}
                value={settings.quietStart}
                onChange={(e) => setQuiet("quietStart", e.target.value)}
              />
            </Field>
            <Field label="Until">
              <input
                type="time"
                className={control + " w-auto"}
                value={settings.quietEnd}
                onChange={(e) => setQuiet("quietEnd", e.target.value)}
              />
            </Field>
          </div>
        </section>

        <section id="loop" className="scroll-mt-24">
          <SectionTitle
            kicker="Try it"
            title="Speak. Wait. Done."
            body="Pick a task. The demo repeats every few seconds so you can feel the stop. At home the gap is minutes, and quiet hours shut the speaker."
          />
          <div className="mt-6">
            <LoopDemo />
          </div>
        </section>

        <section id="house" className="scroll-mt-24">
          <SectionTitle
            kicker="Placement"
            title="Hide the parts. Leave private rooms alone."
            body="Tap a part to keep it or drop it. Private rooms stay on the clock plus a button by the switch. Vibration can feel a thrown bag. It cannot see a shirt on the floor — so that job is scheduled, not filmed."
          />
          <div className="mt-6">
            <HousePlan />
          </div>
        </section>

        <section id="tasks" className="scroll-mt-24">
          <SectionTitle
            kicker="The list"
            title="Write lines you can stand to hear."
            body="Noun, place, then press done. The cap is yours — eight is enough for a school night, more is a household decision. One hundred is allowed. All night is not."
          />
          <div className="mt-6">
            <TaskBoard />
          </div>
        </section>

        <section id="kit" className="scroll-mt-24">
          <SectionTitle
            kicker="Parts"
            title="The kit, without prices."
            body="Prices move. The jobs don't. Buy one button and one contact, prove a loop, then multiply."
          />
          <div className="mt-6">
            <KitTable />
          </div>
        </section>

        <section id="evolve" className="scroll-mt-24">
          <SectionTitle
            kicker="Later"
            title="Three phases. The Pi is only the first."
            body="A Jetson Orin Nano Super is a vision computer with 8 GB shared between the processor and the graphics. A mini PC with room for 16 GB is the cheaper brain for a voice that can change its sentence. Neither replaces the button."
          />
          <div className="mt-6">
            <Evolution />
          </div>
        </section>

        <section id="voice" className="scroll-mt-24">
          <SectionTitle kicker="Mouth" title="Your voice. Not a guest model." />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Card
              title="Why yours"
              body="A synthesized voice is a visitor. Visitors don't parent. Record the person this house already listens to. Calm, specific, under six seconds."
            />
            <Card
              title="How"
              body="One take per task on a phone. Name the file after the task. Home Assistant plays that file. Piper fills in only what you have not recorded."
            />
            <Card
              title="Any language"
              body="Hebrew, Russian, English, whatever you actually speak. A rough recording of you beats a fluent stranger. Listen to Piper samples before you trust a stock voice."
            />
            <Card
              title="Cloning can wait"
              body="The Piper add-on has an experimental cloner. It wants a desktop CPU, not the Pi, and it still won't know your rules. Ship the button loop first."
            />
          </div>
        </section>

        <section id="install" className="scroll-mt-24">
          <SectionTitle
            kicker="From zero"
            title="If you have never held a Raspberry Pi."
            body="The software is a website that lives in the cupboard. The videos show the board. The docs stay current when the videos don't."
          />
          <div className="mt-6">
            <InstallSteps />
          </div>
        </section>

        <section id="readme" className="scroll-mt-24 pb-16">
          <SectionTitle
            kicker="For GitHub"
            title="The README is this house."
            body="Names, tasks, the phase, and a Home Assistant sketch update as you edit. Copy it or download README.md."
          />
          <div className="mt-6">
            <ReadmePanel />
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionTitle({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl text-fg">{title}</h2>
      {body ? <p className="mt-3 text-muted">{body}</p> : null}
    </div>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-4">
      <h3 className="font-display text-xl text-fg">{title}</h3>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </article>
  );
}
