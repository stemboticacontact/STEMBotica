// Browser-local preview orders only. Never use in the public course catalogue.
export const samplePrices: Record<string, number> =
  process.env.NEXT_PUBLIC_RELEASE_MODE === "production"
    ? {}
    : {
        "course-arduino-ldr": 999,
        "course-rgb-pwm": 799,
        "course-iot-beginners": 1499,
        "course-intro-robotics": 1499,
        "course-coding-python": 999,
        "course-ai-basics": 1299,
      };
