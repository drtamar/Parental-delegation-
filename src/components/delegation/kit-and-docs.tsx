const KIT: { job: string; device: string; why: string; href: string; label: string }[] = [
  {
    job: "Brain",
    device: "Raspberry Pi 5, or a Pi 4 with 4 GB",
    why: "Runs the whole house. You have not used one; it is a small board plus a memory card.",
    href: "https://www.raspberrypi.com/documentation/computers/getting-started.html",
    label: "What a Pi is",
  },
  {
    job: "System",
    device: "Home Assistant OS",
    why: "Joins buttons, sensors, and speakers. Browser setup. No terminal required to begin.",
    href: "https://www.home-assistant.io/installation/raspberrypi/",
    label: "Install guide",
  },
  {
    job: "Write the card",
    device: "Raspberry Pi Imager",
    why: "Other specific-purpose OS → Home Assistant. Ethernet on first boot.",
    href: "https://www.raspberrypi.com/software/",
    label: "Imager",
  },
  {
    job: "Radio",
    device: "Zigbee USB dongle",
    why: "Sonoff ZBDongle-E or Home Assistant Connect ZBT-1. Sensors never phone a vendor.",
    href: "https://www.home-assistant.io/integrations/zha/",
    label: "ZHA",
  },
  {
    job: "See a door",
    device: "Tiny contact sensor",
    why: "Frame, bin lid, cupboard. Matchbox-sized. Hidden on the hinge side.",
    href: "https://www.zigbee2mqtt.io/",
    label: "Zigbee2MQTT",
  },
  {
    job: "Feel a drop",
    device: "Vibration sensor",
    why: "Under the shoe tray. A thrown bag shakes it. It cannot see clothes on a floor.",
    href: "https://www.home-assistant.io/integrations/zha/",
    label: "Pair it",
  },
  {
    job: "Done",
    device: "Zigbee button",
    why: "The only honest confirmation. One by the entry, the sink, each bedroom switch.",
    href: "https://www.home-assistant.io/integrations/zha/",
    label: "Events",
  },
  {
    job: "Speech",
    device: "Piper, local",
    why: "Fast on a Pi. Use it for drafts. The lines that matter should be your recording.",
    href: "https://www.home-assistant.io/integrations/piper/",
    label: "Piper",
  },
  {
    job: "Hear voices",
    device: "Piper samples",
    why: "Listen before you pick a fallback voice.",
    href: "https://rhasspy.github.io/piper-samples/",
    label: "Samples",
  },
  {
    job: "Speaker",
    device: "One hidden speaker",
    why: "Pi audio, a USB speaker, or an ESP32 amp. Start with the hall.",
    href: "https://esphome.io/guides/getting_started_hassio",
    label: "ESPHome",
  },
];

const STEPS: { title: string; body: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Watch the shape of the install",
    body: "Eight minutes to see the board, the card, the cable, and the first browser page. You do not solder anything.",
    links: [
      {
        href: "https://www.youtube.com/watch?v=SBFZuwIhQ8o",
        label: "Install Home Assistant on a Pi",
      },
      {
        href: "https://www.youtube.com/watch?v=zr48wGUjle8",
        label: "Beginner’s guide",
      },
      { href: "https://www.youtube.com/@home_assistant", label: "Official channel" },
    ],
  },
  {
    title: "Put Home Assistant on the card",
    body: "Imager → Home Assistant OS for your board → 32 GB card or larger → Ethernet into the router → power. Open homeassistant.local:8123 and create the owner on that box.",
    links: [
      {
        href: "https://www.home-assistant.io/installation/raspberrypi/",
        label: "Official Pi install",
      },
      { href: "https://www.raspberrypi.com/software/", label: "Raspberry Pi Imager" },
    ],
  },
  {
    title: "Pair one button before you buy a drawer of sensors",
    body: "Dongle on a short USB extension. Add Zigbee Home Automation. Pair a button. Press it. You should see an event. That event will become Done.",
    links: [
      { href: "https://www.home-assistant.io/integrations/zha/", label: "ZHA" },
      { href: "https://www.zigbee2mqtt.io/", label: "Zigbee2MQTT" },
    ],
  },
  {
    title: "Give it a mouth",
    body: "Install the Piper add-on, start it, accept Wyoming when Home Assistant discovers it. The microphone can wait. This agent speaks. Record your own lines for anything you would be embarrassed to outsource.",
    links: [
      {
        href: "https://www.home-assistant.io/voice_control/voice_remote_local_assistant/",
        label: "Fully local voice",
      },
      { href: "https://www.home-assistant.io/integrations/piper/", label: "Piper integration" },
      {
        href: "https://github.com/home-assistant/addons/blob/master/piper/DOCS.md",
        label: "Piper add-on options",
      },
    ],
  },
];

export function KitTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full min-w-xl text-left text-sm">
        <thead className="bg-raised text-muted">
          <tr>
            <th className="px-3 py-3 font-semibold">Job</th>
            <th className="px-3 py-3 font-semibold">Bring this</th>
            <th className="px-3 py-3 font-semibold">Why</th>
            <th className="px-3 py-3 font-semibold">Read</th>
          </tr>
        </thead>
        <tbody>
          {KIT.map((row) => (
            <tr key={row.job} className="border-t border-line align-top">
              <td className="px-3 py-3 font-semibold text-fg">{row.job}</td>
              <td className="px-3 py-3 text-fg">{row.device}</td>
              <td className="px-3 py-3 text-muted">{row.why}</td>
              <td className="px-3 py-3">
                <a className="text-accent underline decoration-line underline-offset-4" href={row.href}>
                  {row.label}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InstallSteps() {
  return (
    <ol className="flex flex-col gap-3">
      {STEPS.map((step, i) => (
        <li key={step.title} className="rounded-lg border border-line bg-surface p-4">
          <h3 className="font-display text-xl text-fg">
            <span className="mr-2 text-accent tabular-nums">0{i + 1}</span>
            {step.title}
          </h3>
          <p className="mt-2 text-muted">{step.body}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {step.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-accent underline decoration-line underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
