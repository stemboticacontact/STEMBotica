// Public topics are limited to the published overview videos and project descriptions.
// Only add approved metadata here. Never include lesson bodies, answers or asset URLs.
type LessonHeader = { title: string; type: string; duration?: string };
export type Outline = {
  outcomes: string[];
  projects: { title: string; description: string; image?: string }[];
  modules: { title: string; lessons: LessonHeader[] }[];
  software?: string;
  simulation?: string;
  faq: [string, string][];
  related: string[];
};

const topic = (title: string, lesson: string, type = "Video") => ({
  title,
  lessons: [{ title: lesson, type }],
});
export const outlines: Record<string, Outline> = {
  "course-arduino-ldr": {
    outcomes: [
      "Read a light sensor and identify when the surroundings get dark.",
      "Use an Arduino output to switch an LED on and off.",
      "Choose a threshold for a light that responds to dusk.",
    ],
    projects: [
      {
        title: "Automatic street light",
        description: "Connect a light sensor to an Arduino and use the reading to control a street lamp.",
      },
    ],
    modules: [
      topic("Safety, Circuits & Tinkercad Setup", "How electricity flows safely in low-voltage 5V kits"),
      topic("First Arduino Programs", "Meet the Arduino Uno pins and USB upload"),
      topic("Sensors & Smart Street Light", "How an LDR senses brightness using voltage dividers"),
    ],
    simulation: "Tinkercad Circuits",
    faq: [
      [
        "Can I test the light without wiring a circuit?",
        "Yes. You can experiment with the switching rule virtually before trying it with an Arduino, an LDR and an LED.",
      ],
    ],
    related: ["course-rgb-pwm", "course-intro-robotics", "course-iot-beginners"],
  },
  "course-intro-robotics": {
    outcomes: [
      "Identify how the chassis, wheels and motors work together.",
      "Use an ultrasonic sensor to measure distance.",
      "Decide when a rover should stop to avoid an obstacle.",
    ],
    projects: [
      {
        title: "Obstacle-avoiding rover",
        description: "Give a two-wheel rover a stopping rule based on the distance to the object ahead.",
      },
    ],
    modules: [
      topic("Chassis & Motor Control", "Anatomy of a wheeled robot"),
      topic("Ultrasonic Eyes & Autonomy", "How HC-SR04 measures distance with echo timing", "Simulation"),
    ],
    simulation: "Virtual rover and distance sensor",
    faq: [
      [
        "Do I need a physical rover to start?",
        "No. You can test the stopping rule virtually. You’ll need motors, a chassis and a distance sensor for the physical build.",
      ],
    ],
    related: ["course-arduino-ldr", "course-iot-beginners", "course-coding-python"],
  },
  "course-coding-python": {
    outcomes: [
      "Read input and display a response in Python.",
      "Track changes to a game score using variables.",
      "Use loops to repeat a set of instructions.",
    ],
    projects: [
      {
        title: "Interactive quiz game",
        description: "Take an answer from a player, update the score and show the result.",
      },
    ],
    modules: [
      topic("Python Foundations", "Your first Python print and input story"),
      topic("Loops, Functions & Turtle Art", "Repeating cleanly with for and while loops"),
    ],
    software: "Python and a code editor",
    faq: [
      [
        "What will I use Python for?",
        "You’ll use input, variables and loops to make a game respond to the player’s choices.",
      ],
    ],
    related: ["course-ai-basics", "course-intro-robotics", "course-arduino-ldr"],
  },
  "course-rgb-pwm": {
    outcomes: [
      "Mix red, green and blue light to produce different colours.",
      "Change brightness using pulse width modulation.",
      "Connect a dial reading to the lamp’s behaviour.",
    ],
    projects: [
      {
        title: "Colour-changing mood lamp",
        description: "Combine an RGB LED and a control dial to change the lighting on your desk.",
      },
    ],
    modules: [
      topic("Colours & Safe Dimming", "How RGB LEDs mix light inside one bulb"),
      topic("Knobs, Modes & Lamp Assembly", "Reading a potentiometer dial from 0 to 1023"),
    ],
    faq: [
      [
        "What type of LED do I need?",
        "The physical lamp uses a common-cathode RGB LED with current-limiting resistors. You can use compatible parts you already have.",
      ],
    ],
    related: ["course-arduino-ldr", "course-iot-beginners", "course-intro-robotics"],
  },
  "course-iot-beginners": {
    outcomes: [
      "Trace a reading from a physical sensor to an online dashboard.",
      "Identify how Wi-Fi connects a device to the internet.",
      "Recognise when a dashboard reading may be out of date.",
    ],
    projects: [
      {
        title: "Connected room monitor",
        description: "Send temperature and humidity readings from a Wi-Fi board to a dashboard.",
      },
    ],
    modules: [
      topic("From Circuits to Wi-Fi", "What makes a device smart? IoT architecture explained"),
      topic("Cloud Sensors & Alerts", "Reading DHT11 temperature and humidity"),
    ],
    software: "A web browser for the online dashboard",
    faq: [
      [
        "Can I use an ESP32 instead of an ESP8266?",
        "Both boards are listed for this project. You’ll also need a compatible DHT11 sensor and a Wi-Fi connection.",
      ],
    ],
    related: ["course-arduino-ldr", "course-intro-robotics", "course-coding-python"],
  },
  "course-ai-basics": {
    outcomes: [
      "Distinguish learning from examples from following fixed rules.",
      "Separate training images from test images.",
      "Check how lighting and unusual examples affect predictions.",
    ],
    projects: [
      {
        title: "Rock-paper-scissors classifier",
        description: "Train an image classifier to recognise hand gestures and test it with new pictures.",
      },
    ],
    modules: [
      topic("How Machines Learn from Data", "AI and traditional coding compared"),
      topic("Responsible AI & Smart Sorter", "Testing bias, lighting and edge cases"),
    ],
    faq: [
      [
        "How can I tell if the classifier has learned?",
        "Test it with images it has never seen. Compare predictions under different lighting conditions to spot mistakes.",
      ],
    ],
    related: ["course-coding-python", "course-intro-robotics", "course-iot-beginners"],
  },
};
