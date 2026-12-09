export const lesson = {
  title: "How a rover detects obstacles",
  sections: [
    { title: "Send a pulse", text: "An ultrasonic sensor sends a short sound pulse. Sound reflects when it hits an obstacle, and the sensor detects the echo." },
    { title: "Estimate the distance", text: "The measured time includes both the outward journey and the return. Multiply the time by the speed of sound and divide by two to estimate the distance to the obstacle." },
    { title: "Test a stopping rule", text: "In this simulation the rover stops at 20 cm or closer. At 30 cm the motors keep running. At 15 cm they stop. A physical rover needs extra stopping room because the wheels cannot stop instantly." },
  ],
};

export const questions = [
  { prompt: "What does an ultrasonic sensor send?", options: ["A flash of light", "A short sound pulse", "A burst of heat"], answer: 1 },
  { prompt: "What is the echo?", options: ["Sound reflected by an obstacle", "The speed of the wheels", "The power stored in the battery"], answer: 0 },
  { prompt: "Why do we divide the distance from pulse time by two?", options: ["The sensor uses two batteries", "The rover has two wheels", "The pulse travels out and back"], answer: 2 },
  { prompt: "What does the simulation do when the obstacle is 15 cm away?", options: ["Stops the motors", "Doubles the motor speed", "Continues forward"], answer: 0 },
  { prompt: "Why does a physical rover need extra space to stop?", options: ["The battery gets heavier", "The wheels cannot stop instantly", "The sensor can measure only at night"], answer: 1 },
];
