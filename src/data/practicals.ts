import type { Plan } from "@/lib/progress";
export type Tutorial = {
  steps: string[];
  test: string;
  troubleshooting: string;
  safety?: string;
  video?: string;
  resources?: { label: string; path: string }[];
  simulator?: "light" | "rover";
  external?: { verified: true; url: string; requirements: string; name: string };
};
export type Practical = {
  concept: string;
  challenge: string;
  virtual?: Tutorial;
  hardware?: Tutorial;
  plan: Plan;
};
const digital: Plan = { required: ["concept", "project"], alternatives: [] };
const equivalent: Plan = { ...digital, alternatives: [["virtual", "hardware"]] };
const physical: Plan = { ...digital, physicalRequired: true };
const safety =
  "Use an adult-supervised low-voltage setup. Disconnect power before changing connections and check the board’s voltage limits.";
// These are introductory practice outcomes. Full curriculum equivalence requires academic approval.
export const practicals: Record<string, Practical> = {
  "arduino-basics-smart-street-light": {
    plan: equivalent,
    concept:
      "A controller compares a sensor input to a threshold. Below the threshold it switches on the lamp.",
    virtual: {
      simulator: "light",
      steps: [
        "Set daylight to 60%. Predict the output at 40%.",
        "Try 40% and 39%. Record when the simulated lamp turns on.",
      ],
      test: "Compare your prediction with both readings.",
      troubleshooting: "Equality keeps the lamp off. Try one step below 40%.",
    },
    hardware: {
      safety,
      steps: [
        "Use a working light-sensitive lamp circuit with a controller and a light sensor.",
        "Keep the room lighting steady. Shade the sensor slowly and note the first change in the LED.",
        "Uncover the sensor and repeat at a different distance.",
      ],
      test: "Compare the lamp in bright light and shade. Real readings depend on the circuit and calibration.",
      troubleshooting:
        "Check power and sensor orientation. Adjust the calibrated threshold if both readings are on the same side.",
    },
    challenge: "Record two light levels, their outputs and the rule that explains the change.",
  },
  "intro-to-robotics": {
    plan: equivalent,
    concept: "A rover compares the measured distance with a stopping distance before driving its motors.",
    virtual: {
      simulator: "rover",
      steps: [
        "Move the obstacle to 25 cm.",
        "Reduce the distance to 20 cm, then 19 cm. Observe the motor state.",
      ],
      test: "Find the smallest whole distance at which the motors run.",
      troubleshooting: "The stop rule includes exactly 20 cm. Compare 21 cm with 20 cm.",
    },
    hardware: {
      safety,
      steps: [
        "Use a working two-wheel rover programmed to stop at 20 cm or closer. Support the chassis so the wheels can turn freely off the table.",
        "Place a flat card facing the ultrasonic sensor at 30 cm. Move it slowly towards the sensor.",
        "Record where the wheels stop, then move the card away.",
      ],
      test: "Repeat from two starting distances. Allow for sensor variation and stopping delay.",
      troubleshooting:
        "Use a flat target at sensor height. Check the motor supply and sensor connections with power off.",
    },
    challenge:
      "Record the motor response on each side of the stopping distance. Explain why a moving rover needs a safety margin.",
  },
  "rgb-led-and-pwm-mood-lamp": {
    plan: physical,
    concept: "An RGB LED mixes light by varying the brightness of three channels.",
    hardware: {
      safety,
      steps: [
        "Use a tested RGB controller with a resistor on each LED channel.",
        "Fit the diffuser over the lamp without pressing on the leads.",
        "Switch blue off. Increase red and green from zero, one at a time.",
      ],
      test: "Observe the combined colour through the diffuser.",
      troubleshooting:
        "With power off, check the channel order and common connection against the LED pinout.",
    },
    challenge:
      "Assemble the diffuser and record two different channel settings and the colours they produce.",
  },
  "iot-for-beginners": {
    plan: physical,
    concept: "A connected sensor measures locally and sends readings to a separate display.",
    hardware: {
      safety,
      steps: [
        "Use a configured low-voltage temperature sensor and Wi-Fi board. Keep the sensor dry.",
        "Note a local reading and its timestamp.",
        "Compare the reading with the latest update on your configured dashboard.",
      ],
      test: "Record a second measurement after the next update.",
      troubleshooting:
        "If the local value changes but the dashboard does not, check network status and update intervals.",
    },
    challenge: "Compare two timestamped measurements and explain what happens during a network interruption.",
  },
  "coding-for-kids-with-python": {
    plan: digital,
    concept: "Each assignment updates the stored score.",
    challenge: "Trace three different score updates. Write down the starting and final values.",
  },
  "ai-basics-for-students": {
    plan: digital,
    concept: "Unseen examples help test a classifier.",
    challenge:
      "Design a test with two familiar objects. Keep your test examples separate from the training set.",
  },
};
export function planFor(slug: string) {
  return practicals[slug]?.plan ?? digital;
}
