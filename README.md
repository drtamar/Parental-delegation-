# Parental Delegation

> Hand the reminding to a box in the closet.

**This house** runs a local household agent. A small computer at home keeps the shared chore list for every person who lives there. When a clock hits or a sensor trips, a speaker says one short line — in a voice this household recorded — and it says it again until someone presses **Done**, or until the repeat cap, or until quiet hours.

It does not watch people. Version one has **no cameras**.

Quiet hours: 22:30–07:30.

## What it solves

Remembering is not a character trait. In a house with executive dysfunction, the parent becomes the notification system: flush, pick up, fold, the bag, the plates, the bed. Saying it a hundred times ruins the evening. Forgetting it leaves a mess that guests can see and nobody owns.

Parental Delegation moves that job to an agent.

- The list covers **everyone**, including the adult. The parent is not the inspector.
- The speaker can repeat without a fight. A calm line, many times, beats one shouted line.
- **Done** is a button or a tap. The system stops because someone confirmed, not because it guessed from a picture.
- It runs at home. The nagging loop does not need an account in someone else's cloud.

## What it refuses to be

- Not a camera in v1. Clothes on a floor and clutter on a bed are not visible to a contact sensor. Those tasks are on the clock. Phase 3 may add one camera later, pointed at a surface, nothing saved. Bedrooms and the bathroom never get a lens.
- Not a view into private rooms. Bedrooms and the bathroom get a **Done** button. They do not get a lens.
- Not a punishment script. This repository does not ship lines that shame a child. Each household writes its own lines. Keep them short, specific, and record them calm. The machine is allowed to repeat. The words should still be words you can stand to hear at dinner.
- Not a spy for either person. The same rules fire for the adult and the teen.

## How a loop works

1. **Clock or sensor.** A schedule (Tuesday 18:00, fold clothes) or a real event (front door opens, bin lid).
2. **Speak.** Home Assistant plays your recorded line, or Piper speaks a line you wrote, on a speaker in that zone or in the hall.
3. **Wait.** An `input_boolean` for that task stays off.
4. **Done.** A Zigbee button, or the Home Assistant app on the phone, turns the helper on. The loop stops.
5. **Otherwise** it speaks again after a few minutes, up to a cap you set. Quiet hours suppress speech. Morning can carry one summary instead of a 2 a.m. concert.

You cannot detect "clothes on the floor" honestly without looking. This project does not look in phase 1. It asks, on a schedule you both agreed to, and it believes the button.

## People

| Who | Agreement |
| --- | --- |
| You | Same list. Same button. |
| Teen | Same list. Same button. |

## Tasks

| Task | Who | When | Repeat | Line |
| --- | --- | --- | --- | --- |
| Bag and shoes at the entry | Teen | Mon Tue Wed Thu Fri Sat Sun 16:30, and a sensor in Entry | 3 min × 12 | Bag on the hook. Shoes on the mat. Then press done. |
| Fold the clothes | Teen | Tue at 18:00 | 10 min × 8 | Tuesday. Fold the clothes. Press done when the pile is gone. |
| Plates back to the kitchen | Teen | Mon Wed Fri Sun at 19:00 | 5 min × 10 | Plates live in the kitchen. Bring them. Press done. |
| Bathroom reset | Teen | Mon Tue Wed Thu Fri Sat Sun at 21:00 | 5 min × 6 | Bathroom reset. Flush, lid down, press done. |
| Clear the bed | You | Mon Tue Wed Thu Fri Sat Sun at 21:30 | 10 min × 6 | Clear the bed. Only what belongs there stays. Press done. |
| Take the trash | You | Wed Sun 20:00, and a sensor in Kitchen | 15 min × 4 | Trash. Tie the bag. Out the door. Press done. |

## Zones and where things hide

Small sensors. Nothing protruding like a gadget showroom. Zigbee contacts are battery powered and about the size of a matchbox half. Paint the door sensor to the frame. Put vibration sensors under a tray. Put the Pi in a closet with a real power supply, not a tired phone charger.

| Zone | Privacy | Why it exists | Placement |
| --- | --- | --- | --- |
| Entry | Shared | Where the bag and the shoes land. The day starts here. | Door contact — Hinge side, inside the frame; Vibration — Under the shoe tray or on the hook rail; Done button — Beside the hooks, thumb height; Speaker — In a basket on the shelf, not blinking in the open |
| Kitchen | Shared | Dishes and trash. The bin can report a lid. A plate cannot report itself. | Contact — Inside the bin rim, under the lid; Done button — By the sink; Speaker — Top of the cabinet, aimed down |
| Bath | Private | Nothing watches this room. A button outside the door is the whole interface. | Done button — Hall side of the door, not inside |
| Hall | Shared | The spine. One speaker here reaches most of a small flat. | Speaker — High shelf or behind a plant |
| Your room | Private | Clearing the bed is a clock task. No camera, no motion aimed at the bed. | Done button — By the light switch |
| Teen room | Private | Private. Folding clothes is Tuesday on the clock, confirmed with a button. | Done button — By the light switch |
| Closet | Shared | The brain lives here. Door closed. Cables along the wall, not across the floor. | Pi + radio — High shelf: Pi, power supply, Zigbee dongle |

### Placement rules

- **Entry.** Door contact on the hinge side, inside the frame. Vibration sensor under the shoe tray — a thrown bag shakes it. Done button at thumb height. Speaker in a basket.
- **Kitchen.** Contact inside the bin rim tells you the lid moved. It does not know whether the bag went outside. The button does.
- **Bath.** Button on the **hall side** of the door. No sensor inside. The line is a bathroom reset, not a description of anyone.
- **Bedrooms.** Schedule plus a button by the switch. Optional door contact means "door", never "what is in the room".
- **Closet.** Raspberry Pi, official USB-C supply, Zigbee coordinator on a short USB extension so the radio is not crushed behind the board. Ethernet for first boot. Unplug it after setup. See Evolution.

## Evolution

Build in this order. Do not buy the expensive brain until phase 1 has bored you with how reliably it works.

This house is marked **phase 1**, brain **Raspberry Pi**.

### Phase 1 — Sensors, a clock, a button

Raspberry Pi, Zigbee dongle, hidden contacts, recorded lines, Done buttons. The logic is a state machine: door or schedule, then speak, then stop when the helper turns on. A Pi does this well. It does not think, and it does not need to yet.

### Phase 2 — A line that is not the same file every time

Same sensors. Same button. The sentence is written on the spot from three facts: which task, what time, how many times it has already spoken. A small local model writes one short line. Piper says it. The rules stay yours: noun, place, press done. No shaming. No new personality.

The Pi hits a wall here. A quantized 3B model wants memory the Pi does not have, and the pause between the sensor and the voice becomes the bug.

### Phase 3 — Eyes on the chore, not the person

One camera, one surface, one yes or no: plates on the counter, fabric in the hamper mouth, a bag in the bin. The frame is not saved and not sent anywhere. Bedrooms and the bath stay dark. If the model is wrong, the button still wins. A Pi will not run this at a useful speed.

### Which brain, once you leave the Pi

Price and the actual job, not the spec sheet headline.

| | Raspberry Pi | Mini PC (16 GB or more) | Jetson Orin Nano Super (8 GB) |
| --- | --- | --- | --- |
| Phase | 1 | 2 | 3, and 2 if you already own it |
| Why | Zigbee, buttons, Piper, recorded lines | RAM you can add. A 3B–7B quant fits. Usually cheaper than a Jetson for voice alone | 67 TOPS INT8. This is the vision board |
| Limit | No local LLM, no live detection | One camera is a compromise, not the point | 8 GB is shared by CPU and GPU. A language model and a camera fight for it. Keep the model near 3B if a camera is on |
| Power | Official USB-C supply | Its own brick | About 7–25 W. Use the kit's 19 V supply. A random brick panics the board under load |
| Video | Don't encode | Don't encode | No hardware H.264/H.265 encoder. Fine: this project must not record or stream |

Move the Zigbee dongle to whichever box is the brain. Retire the Pi, or leave it as a sensor box on a cable that has no route off the property.

Official Jetson starting point: [Jetson Orin Nano developer kit](https://docs.nvidia.com/jetson/orin-nano-devkit/user-guide/latest/quick_start.html).

### Air gap

No path off the property. After the models are copied from a USB stick, Wi-Fi stays off and Ethernet stays unplugged. The Jetson's onboard wireless is a feature to disable, not to use.

Zigbee stays. It is a short radio between a battery sensor and the dongle in the cupboard. It is not the internet. "No wireless at all" would also throw away the buttons. The thing that must not exist is a route from this box to a network that touches the outside. A second router is still a network. Unplugged is the design.

## Kit

No prices — they move, and a local shop will not match a blog from last spring. Buy the job, not the brand logo.

| Job | Device | Why this shape | Start here |
| --- | --- | --- | --- |
| Brain | Raspberry Pi 5 (Pi 4, 4 GB, still works) | Runs Home Assistant OS. This is phase 1 | [Pi getting started](https://www.raspberrypi.com/documentation/computers/getting-started.html) |
| Later brain | Mini PC, 16 GB RAM, or Jetson Orin Nano Super 8 GB | Voice that changes, then vision. Not the first purchase | [Jetson Orin Nano](https://docs.nvidia.com/jetson/orin-nano-devkit/user-guide/latest/quick_start.html) |
| System | Home Assistant OS on a 32 GB+ microSD, Ethernet for first boot | One box joins sensors, buttons, and speech | [Install on a Pi](https://www.home-assistant.io/installation/raspberrypi/) |
| Imager | Raspberry Pi Imager on a laptop | Write the HAOS image: Other specific-purpose OS → Home Assistant | [Imager](https://www.raspberrypi.com/software/) |
| Radio | Sonoff ZBDongle-E, Home Assistant Connect ZBT-1, or similar Zigbee 3.0 USB stick | Sensors talk to the house, not to a vendor cloud | [ZHA](https://www.home-assistant.io/integrations/zha/) · [Zigbee2MQTT](https://www.zigbee2mqtt.io/) |
| Door / lid | Small Zigbee contact (Aqara door sensor class) | Door, cupboard, bin lid | Same Zigbee docs |
| Drop | Zigbee vibration sensor | Shoe tray, hook rail | Same |
| Done | Zigbee mini switch (Aqara, IKEA SOMRIG / RODRET class) | Confirmation without unlocking a phone | Same |
| Speech engine | Piper add-on (Wyoming) | Fast local TTS on the Pi | [Piper](https://www.home-assistant.io/integrations/piper/) · [Add-on notes](https://github.com/home-assistant/addons/blob/master/piper/DOCS.md) |
| Voice samples | Any Piper voice, then replace | Hear them before you commit | [piper-samples](https://rhasspy.github.io/piper-samples/) |
| Your voice | Phone voice memos, one line per file | The voice that is allowed to parent | See below |
| Speaker | Pi analog or USB speaker, or an ESP32 + I2S amp on ESPHome | Hide it. One hall speaker is enough to start | [ESPHome](https://esphome.io/guides/getting_started_hassio) |
| Optional clone | Omnivoice in the Piper add-on | Experimental, wants a desktop CPU, not the plan for v1 | Piper add-on docs |

Power is part of the kit. A brownout on a cheap charger corrupts the SD card and the agent "forgets" in a way that looks like sabotage. Use the official Pi supply. On a Jetson, use the kit's 19 V supply.

## Why your voice, not the agent's

A model voice is a guest. Guests do not get to run the house. The people here already know which voice is allowed to say "do it again."

Record that voice.

1. Quiet room. Phone a hand's width from the mouth. One line per take. Under six seconds.
2. Name the file after the task: `fold_clothes.m4a`.
3. Say it the way you can hear it twelve times. Specific noun, specific place, then "press done."
4. In Home Assistant, play the file with `media_player.play_media` when you want those exact words. Use Piper only for lines you have not recorded, or while you are drafting.
5. Record in the language you actually speak at home. Piper ships many languages — listen on the sample page — but a rough recording of you beats a fluent stranger. Hebrew, Russian, Italian, English: the file does not care.
6. Skip voice cloning until the button loop has worked for two weeks. The experimental cloner in the Piper add-on needs a faster computer than a Pi and still will not know your house rules.
7. Phase 2 may let a small local model vary the line. It still has to obey the sentence you would have recorded. Unpredictable is not the same as unkind.

## Install

You do not need to have touched a Raspberry Pi before. The computer is a small board. Home Assistant is an operating system you write onto a memory card. After that, you use a browser.

### 1. See the shape of it

- [How to install Home Assistant on a Raspberry Pi (2025)](https://www.youtube.com/watch?v=SBFZuwIhQ8o) — image, cable, first boot, about eight minutes.
- [Home Assistant beginner's guide](https://www.youtube.com/watch?v=zr48wGUjle8) — Green, Pi, or mini PC, and why local matters.
- [Official channel](https://www.youtube.com/@home_assistant) — when the 2025 video drifts, start here.

### 2. Write the card

1. Download [Raspberry Pi Imager](https://www.raspberrypi.com/software/).
2. Choose OS → Other specific-purpose OS → Home Assistant and home automation → Home Assistant OS for your board.
3. Choose a microSD of at least 32 GB. This erases the card.
4. Seat the card, plug **Ethernet** into the router, then power. First boot wants a cable, not hope.
5. Wait, then open [http://homeassistant.local:8123](http://homeassistant.local:8123). Onboarding takes a few minutes. Create the owner account **on this box**. That account is your house, not a cloud login.
6. When the loop works, unplug Ethernet and leave Wi-Fi off. Updates come in later on a USB stick, on purpose.

Official steps, kept current: [home-assistant.io/installation/raspberrypi](https://www.home-assistant.io/installation/raspberrypi/).

### 3. Add the radio

Plug the Zigbee dongle into USB, preferably through a short extension cable. Settings → Devices & services → Add integration → **Zigbee Home Automation**, or install Zigbee2MQTT if you want the larger device database. Pair a contact and a button before you buy eight more. Confirm the battery devices show up and the button fires an event.

### 4. Add a voice

- [Fully local voice pipeline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Piper for speech out. You can skip the microphone at first. This project speaks. It does not have to listen.
- Install the **Piper** app from the add-on store, start it, accept the discovered Wyoming integration.
- Pick a voice, listen, then record your own lines over the tasks that matter.

### 5. Add one loop

Create an `input_boolean` named after the task. Automate the matching button to turn it on. Automate the schedule to turn it off and speak until it is on, with a delay and a cap. The sketch below is a starting point, not a drop-in file — rename every entity to match what your instance actually created.

```yaml
# Generated sketch for This house.
# Paste helpers into configuration.yaml and automations into automations.yaml.
# Entity ids (tts.piper, media_player.hall_speaker, binary_sensor.front_door,
# binary_sensor.quiet_hours) are placeholders — rename them to match your instance.
# A Zigbee button automation should call input_boolean.turn_on on the matching helper.

input_boolean:
  bag_and_shoes_at_the_entry_done:
    name: Teen did Bag and shoes at the entry
  fold_the_clothes_done:
    name: Teen did Fold the clothes
  plates_back_to_the_kitchen_done:
    name: Teen did Plates back to the kitchen
  bathroom_reset_done:
    name: Teen did Bathroom reset
  clear_the_bed_done:
    name: You did Clear the bed
  take_the_trash_done:
    name: You did Take the trash

# automations.yaml
# Bag and shoes at the entry — Teen — Entry
- alias: "Bag and shoes at the entry"
  mode: single
  triggers:
  - trigger: time
    at: "16:30"
  - trigger: state
    entity_id: binary_sensor.front_door
    to: "on"
  conditions:
    - condition: state
        entity_id: binary_sensor.quiet_hours
        state: "off"

  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.bag_and_shoes_at_the_entry_done
    - repeat:
          sequence:
            - action: tts.speak
              target:
                entity_id: tts.piper
              data:
                cache: false
                media_player_entity_id: media_player.hall_speaker
                message: "Bag on the hook. Shoes on the mat. Then press done."
            - delay:
                minutes: 3
          until:
            - condition: state
              entity_id: input_boolean.bag_and_shoes_at_the_entry_done
              state: "on"
            - condition: template
              value_template: "{{ repeat.index >= 12 }}"
    - action: notify.persistent_notification
      data:
        title: "Bag and shoes at the entry"
        message: "Stopped after done, the cap, or quiet hours."

# Fold the clothes — Teen — Teen room
- alias: "Fold the clothes"
  mode: single
  triggers:
  - trigger: time
    at: "18:00"
  conditions:
    - condition: state
        entity_id: binary_sensor.quiet_hours
        state: "off"
  - condition: time
    weekday: ["tue"]
  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.fold_the_clothes_done
    - repeat:
          sequence:
            - action: tts.speak
              target:
                entity_id: tts.piper
              data:
                cache: false
                media_player_entity_id: media_player.hall_speaker
                message: "Tuesday. Fold the clothes. Press done when the pile is gone."
            - delay:
                minutes: 10
          until:
            - condition: state
              entity_id: input_boolean.fold_the_clothes_done
              state: "on"
            - condition: template
              value_template: "{{ repeat.index >= 8 }}"
    - action: notify.persistent_notification
      data:
        title: "Fold the clothes"
        message: "Stopped after done, the cap, or quiet hours."

# Plates back to the kitchen — Teen — Kitchen
- alias: "Plates back to the kitchen"
  mode: single
  triggers:
  - trigger: time
    at: "19:00"
  conditions:
    - condition: state
        entity_id: binary_sensor.quiet_hours
        state: "off"
  - condition: time
    weekday: ["mon", "wed", "fri", "sun"]
  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.plates_back_to_the_kitchen_done
    - repeat:
          sequence:
            - action: tts.speak
              target:
                entity_id: tts.piper
              data:
                cache: false
                media_player_entity_id: media_player.hall_speaker
                message: "Plates live in the kitchen. Bring them. Press done."
            - delay:
                minutes: 5
          until:
            - condition: state
              entity_id: input_boolean.plates_back_to_the_kitchen_done
              state: "on"
            - condition: template
              value_template: "{{ repeat.index >= 10 }}"
    - action: notify.persistent_notification
      data:
        title: "Plates back to the kitchen"
        message: "Stopped after done, the cap, or quiet hours."

# Bathroom reset — Teen — Bath
- alias: "Bathroom reset"
  mode: single
  triggers:
  - trigger: time
    at: "21:00"
  conditions:
    - condition: state
        entity_id: binary_sensor.quiet_hours
        state: "off"

  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.bathroom_reset_done
    - repeat:
          sequence:
            - action: tts.speak
              target:
                entity_id: tts.piper
              data:
                cache: false
                media_player_entity_id: media_player.hall_speaker
                message: "Bathroom reset. Flush, lid down, press done."
            - delay:
                minutes: 5
          until:
            - condition: state
              entity_id: input_boolean.bathroom_reset_done
              state: "on"
            - condition: template
              value_template: "{{ repeat.index >= 6 }}"
    - action: notify.persistent_notification
      data:
        title: "Bathroom reset"
        message: "Stopped after done, the cap, or quiet hours."

# Clear the bed — You — Your room
- alias: "Clear the bed"
  mode: single
  triggers:
  - trigger: time
    at: "21:30"
  conditions:
    - condition: state
        entity_id: binary_sensor.quiet_hours
        state: "off"

  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.clear_the_bed_done
    - repeat:
          sequence:
            - action: tts.speak
              target:
                entity_id: tts.piper
              data:
                cache: false
                media_player_entity_id: media_player.hall_speaker
                message: "Clear the bed. Only what belongs there stays. Press done."
            - delay:
                minutes: 10
          until:
            - condition: state
              entity_id: input_boolean.clear_the_bed_done
              state: "on"
            - condition: template
              value_template: "{{ repeat.index >= 6 }}"
    - action: notify.persistent_notification
      data:
        title: "Clear the bed"
        message: "Stopped after done, the cap, or quiet hours."

# Take the trash — You — Kitchen
- alias: "Take the trash"
  mode: single
  triggers:
  - trigger: time
    at: "20:00"
  conditions:
    - condition: state
        entity_id: binary_sensor.quiet_hours
        state: "off"
  - condition: time
    weekday: ["wed", "sun"]
  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.take_the_trash_done
    - repeat:
          sequence:
            - action: tts.speak
              target:
                entity_id: tts.piper
              data:
                cache: false
                media_player_entity_id: media_player.hall_speaker
                message: "Trash. Tie the bag. Out the door. Press done."
            - delay:
                minutes: 15
          until:
            - condition: state
              entity_id: input_boolean.take_the_trash_done
              state: "on"
            - condition: template
              value_template: "{{ repeat.index >= 4 }}"
    - action: notify.persistent_notification
      data:
        title: "Take the trash"
        message: "Stopped after done, the cap, or quiet hours."

```

### 6. Only then, the rest of the house

One working loop teaches more than a shopping bag of sensors. Add the entry door second, the bin third, the bedroom buttons last. A camera is phase 3: one surface, nothing saved, and not before this loop has been boring for two weeks.

## A week that means it works

- The speaker fired on a real Tuesday and stopped when the button was pressed.
- Quiet hours held.
- A missed task hit the cap and did not run all night.
- Both names on the list got a reminder. Not only the child.
- Nobody had to explain a lens.
- The cable to the router is unplugged.

## License

Do this in your own house, change every line, and share the design. Don't ship audio of someone else's kid, and don't point a sensor at a private room just because the part was cheap.
