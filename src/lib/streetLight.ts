export const storageKey = "stembotica:street-light:v1";
export function initial(step = 1) {
  return {
    step,
    daylight: step === 2 ? 50 : 80,
    threshold: 40,
    below: step !== 3,
    bright: false,
    dark: false,
    started: false,
  };
}
export type State = ReturnType<typeof initial>;
export function lampOn(s: State) {
  return s.below ? s.daylight < s.threshold : s.daylight > s.threshold;
}
export function success(s: State) {
  return s.step === 3 ? s.below && s.bright && s.dark : lampOn(s);
}
export function adjust(s: State, value: number): State {
  if (s.step === 2) return { ...s, started: true, threshold: value };
  const test = s.step === 3 && s.below;
  return {
    ...s,
    started: true,
    daylight: value,
    bright: s.bright || (test && value > s.threshold),
    dark: s.dark || (test && value < s.threshold),
  };
}
export function correct(s: State, below: boolean) {
  return s.below === below ? s : { ...s, below, started: true, bright: false, dark: false };
}
export function restore(raw: string | null): State {
  if (raw) {
    try {
      const s = JSON.parse(raw);
      const percent = (v: number) => Number.isInteger(v) && v >= 0 && v <= 100;
      if (
        [1, 2, 3, 4, 5].includes(s.step) &&
        percent(s.daylight) &&
        percent(s.threshold) &&
        [s.below, s.bright, s.dark, s.started].every((x) => typeof x === "boolean") &&
        (s.step !== 2 || s.daylight === 50) &&
        (s.step === 2 || s.step === 5 || s.threshold === 40) &&
        (s.step === 3 || s.below)
      )
        return s;
    } catch {
      /* Ignore malformed or obsolete attempts. */
    }
  }
  return initial();
}
export const steps = [
  {
    title: "Bring on the Night",
    goal: "Connect a sensor input to a lamp output.",
    instruction:
      "This street light turns on when daylight drops below 40%. Move the daylight slider until the lamp lights up.",
  },
  {
    title: "Light Up a Little Earlier",
    goal: "Change the point at which the lamp responds.",
    instruction:
      "The street is getting dark earlier today. Change the switch-on point so the street light turns on at 50% daylight.",
  },
  {
    title: "Fix the Programming Mistake",
    goal: "Debug a comparison and test both outcomes.",
    instruction:
      "The lamp is on in bright sunlight. Change the rule, then move the slider above and below 40% to check your fix.",
  },
];
export function feedback(s: State) {
  if (s.step === 3 && !s.below)
    return "This rule turns the lamp on above 40%. Which comparison would turn it on when it gets dark instead?";
  if (s.step === 3 && success(s))
    return "Both tests passed! The sensor supplies the input, the rule compares it with 40%, and the lamp is the output.";
  if (s.daylight === s.threshold)
    return "Equal values keep the lamp OFF. Daylight must be strictly below the switch-on point.";
  if (s.step === 2)
    return lampOn(s)
      ? "A higher switch-on point makes the street light respond earlier as daylight decreases."
      : "The switch-on point must be higher than 50% for the lamp to turn on.";
  if (s.step === 3)
    return s.bright
      ? "Bright test passed. Now try less than 40%."
      : s.dark
        ? "Dark test passed. Now try more than 40%."
        : "Good correction. Move the slider to test your new rule.";
  return lampOn(s)
    ? "It’s on! Daylight is below the switch-on point, so the controller lights the lamp."
    : "Daylight is above the switch-on point. The lamp stays off.";
}
