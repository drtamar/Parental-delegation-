import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL, type Brain, type Day, type HouseState, type Task, type Trigger } from "@/lib/delegation/model";

type Store = HouseState & {
  renamePerson: (id: string, name: string) => void;
  setHousehold: (household: string) => void;
  setQuiet: (which: "quietStart" | "quietEnd", value: string) => void;
  setPhase: (phase: 1 | 2 | 3) => void;
  setBrain: (brain: Brain) => void;
  toggleSensor: (zoneId: string, sensorId: string) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  toggleDay: (id: string, day: Day) => void;
  addTask: () => void;
  removeTask: (id: string) => void;
  reset: () => void;
};

export const useHouse = create<Store>()(
  persist(
    (set) => ({
      ...INITIAL,
      renamePerson: (id, name) =>
        set((s) => ({
          people: s.people.map((p) => (p.id === id ? { ...p, name: name.slice(0, 24) } : p)),
        })),
      setHousehold: (household) =>
        set((s) => ({ settings: { ...s.settings, household: household.slice(0, 48) } })),
      setQuiet: (which, value) => set((s) => ({ settings: { ...s.settings, [which]: value } })),
      setPhase: (phase) => set((s) => ({ settings: { ...s.settings, phase } })),
      setBrain: (brain) => set((s) => ({ settings: { ...s.settings, brain } })),
      toggleSensor: (zoneId, sensorId) =>
        set((s) => ({
          zones: s.zones.map((z) =>
            z.id !== zoneId
              ? z
              : {
                  ...z,
                  sensors: z.sensors.map((sensor) =>
                    sensor.id === sensorId ? { ...sensor, enabled: !sensor.enabled } : sensor,
                  ),
                },
          ),
        })),
      updateTask: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch, id: t.id } : t)),
        })),
      toggleDay: (id, day) =>
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== id) return t;
            const has = t.days.includes(day);
            const days = has ? t.days.filter((d) => d !== day) : [...t.days, day];
            return { ...t, days };
          }),
        })),
      addTask: () =>
        set((s) => {
          const task: Task = {
            id: crypto.randomUUID(),
            title: "New task",
            ownerId: s.people[0]?.id ?? "adult",
            trigger: "schedule" satisfies Trigger,
            days: ["mon"],
            time: "18:00",
            zoneId: s.zones[0]?.id ?? "hall",
            line: "Do the thing. Then press done.",
            everyMin: 5,
            cap: 6,
          };
          return { tasks: [...s.tasks, task] };
        }),
      removeTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
      reset: () => set({ ...INITIAL }),
    }),
    {
      name: "parental-delegation",
      skipHydration: true,
      partialize: (s) => ({
        settings: s.settings,
        people: s.people,
        zones: s.zones,
        tasks: s.tasks,
      }),
    },
  ),
);
