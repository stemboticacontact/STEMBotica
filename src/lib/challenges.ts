export const directions = ["East", "South", "West", "North"];
export const start = 20,
  station = 4,
  obstacles = [1, 6, 10, 14, 16, 18, 23];
export const commands = ["Move Forward", "Turn Left", "Turn Right"] as const;
export type Command = { action: (typeof commands)[number]; count: number };
export const maxCommands = 16;
export function validProgram(program: Command[]) {
  return (
    Array.isArray(program) &&
    program.length <= maxCommands &&
    program.every(
      (c) => c && commands.includes(c.action) && Number.isInteger(c.count) && c.count >= 1 && c.count <= 4,
    )
  );
}
export function execute(program: Command[]) {
  if (!validProgram(program)) throw new Error("Use at most 16 commands with 1–4 repetitions each.");
  let cell = start,
    direction = 0;
  const frames = [{ cell, direction, index: -1 }];
  for (const [index, command] of program.entries()) {
    for (let n = 0; n < command.count; n++) {
      if (command.action === "Move Forward") {
        const x = (cell % 5) + [1, 0, -1, 0][direction];
        const y = Math.floor(cell / 5) + [0, 1, 0, -1][direction];
        if (x < 0 || x > 4 || y < 0 || y > 4) return { frames, result: "edge", index } as const;
        if (obstacles.includes(5 * y + x)) return { frames, result: "obstacle", index } as const;
        cell = 5 * y + x;
      } else direction = (direction + (command.action === "Turn Left" ? 3 : 1)) % 4;
      frames.push({ cell, direction, index });
      if (cell === station) return { frames, result: "success", index } as const;
    }
  }
  return { frames, result: "short", index: -1 } as const;
}

export type Label = "Apple" | "Banana";
export type Features = { hue: number; length: number; bend: number };
export type Fruit = Features & { angle: number; scale: number };
export const samples: Fruit[] = [
  { hue: 2, length: 1, bend: 0, angle: -12, scale: 1 },
  { hue: 51, length: 2.4, bend: 1, angle: 18, scale: 1 },
  { hue: 93, length: 2.3, bend: 0.9, angle: -13, scale: 0.93 },
  { hue: 355, length: 1.05, bend: 0, angle: 10, scale: 0.83 },
  { hue: 102, length: 0.95, bend: 0, angle: 5, scale: 0.96 },
  { hue: 46, length: 2.1, bend: 0.88, angle: -24, scale: 0.88 },
];
// Held out even after retraining. Only measurable attributes enter the distance.
export const testFruit: Fruit = { hue: 96, length: 1.02, bend: 0, angle: -7, scale: 0.89 };
export type Labels = (Label | null)[];
export function train(labels: Labels) {
  if (!labels.includes("Apple") || !labels.includes("Banana")) return [];
  return samples.flatMap((fruit, i) => (labels[i] ? [{ features: fruit, label: labels[i]!, index: i }] : []));
}
export function classify(model: ReturnType<typeof train>, query: Features) {
  const distance = ({ hue, length, bend }: Features) => {
    const delta = Math.abs(query.hue - hue);
    return Math.hypot(
      Math.min(delta, 360 - delta) / 60,
      (query.length - length) / 2,
      (query.bend - bend) * 0.65,
    );
  };
  return model.slice().sort((a, b) => distance(a.features) - distance(b.features))[0];
}
export const blankLabels = (): Labels => samples.map(() => null);
export function validLabels(labels: Labels) {
  return (
    Array.isArray(labels) &&
    labels.length === samples.length &&
    labels.every((l) => l === null || l === "Apple" || l === "Banana")
  );
}
export function legacySolved(s: { step: number; daylight: number }) {
  return s.step > 1 || (s.step === 1 && s.daylight < 40);
}
