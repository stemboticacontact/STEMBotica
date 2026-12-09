// Five concepts per module, in curriculum order.
const topics: Record<string, string[]> = {
  "arduino-basics-smart-street-light": [
    "Resistor|Limits current in the LED branch", "Cathode|Identifies the negative terminal of an LED", "Breadboard|Connects components without solder", "Closed circuit|Provides a complete path for current", "Simulation|Tests a virtual circuit before assembly",
    "setup()|Runs once after the board starts", "loop()|Repeats instructions while the board runs", "pinMode|Configures a pin as input or output", "digitalWrite|Sets a digital output HIGH or LOW", "delay|Pauses the sketch for a specified time",
    "LDR|Changes resistance with light level", "Voltage divider|Converts a resistance change into a voltage change", "analogRead|Samples voltage at an analog input", "Threshold|Separates a dark reading from a bright one", "Calibration|Adjusts the light trigger using measured readings"],
  "rgb-led-and-pwm-mood-lamp": [
    "Red channel|Adds the red component of the lamp colour", "Additive mixing|Combines light from different colour channels", "Common cathode|Shares a negative connection across the LED channels", "Series resistor|Limits the current through one LED channel", "Duty cycle|Describes the fraction of time a PWM output is on",
    "Potentiometer|Produces an adjustable voltage using a rotating contact", "Analog input|Measures the dial voltage", "Mapping|Scales the dial reading to a brightness range", "Diffuser|Spreads the light to soften bright spots", "Mode switch|Lets the user select a lighting pattern"],
  "iot-for-beginners": [
    "Microcontroller|Runs the device programme", "Wi-Fi|Links the device to a local wireless network", "SSID|Names the wireless network", "USB cable|Connects the development board to the programming computer", "Serial monitor|Displays diagnostic messages from the board",
    "DHT11|Measures air temperature and relative humidity", "Sampling interval|Sets the time between readings", "Timestamp|Records when a measurement was taken", "Dashboard|Displays readings for the user", "Alert threshold|Defines the sensor value that triggers a notification"],
  "intro-to-robotics": [
    "Chassis|Supports the wheels and electronics", "Motor driver|Controls power delivered to the motors", "Axle|Provides a shaft for wheel rotation", "Differential steering|Turns by varying left and right wheel speeds", "Battery pack|Supplies electrical energy to the rover",
    "Ultrasonic pulse|Sends sound towards an obstacle", "Echo|Returns sound from the obstacle", "Round-trip time|Measures the journey of sound out and back", "Stopping distance|Describes the space needed to halt the moving robot", "Avoidance routine|Chooses a new direction when the route is blocked"],
  "coding-for-kids-with-python": [
    "print|Displays a message in the console", "input|Reads a line of text from the user", "Variable|Names a value for later use", "String|Represents text", "Integer|Represents a whole number",
    "for loop|Iterates over items in a sequence", "while loop|Repeats while a condition stays true", "Function|Groups reusable instructions under a name", "Parameter|Names an input in a function definition", "Turtle heading|Sets the direction the drawing cursor faces"],
  "ai-basics-for-students": [
    "Label|Names the correct class for a training example", "Feature|Represents a measurable input characteristic", "Training set|Provides examples used to fit the model", "Classification|Assigns an example to a category", "Inference|Uses a trained model to make a prediction",
    "Test set|Holds separate examples for evaluating performance", "Bias|Produces systematic differences in model behaviour", "Edge case|Describes an unusual situation needing extra testing", "Consent|Provides permission to use a person's material", "Misclassification|Occurs when the predicted class is incorrect"],
};
const projectSkills = [
  "Hypothesis|States a testable prediction", "Control variable|Stays fixed during a comparison", "Independent variable|Is deliberately changed during an experiment", "Dependent variable|Is measured as the outcome", "Repeat trial|Checks whether a result occurs consistently", "Debugging|Locates and corrects the cause of an error", "Pseudocode|Outlines an algorithm in plain language", "Test case|Pairs an input with an expected outcome",
];
export function questionsForModuleCount(slug: string) {
  return topics[slug].length / 5;
}

export function questionsFor(slug: string, moduleIndex?: number) {
  const course = topics[slug];
  const pool = [...course, ...projectSkills].map(entry => entry.split("|"));
  const indices = moduleIndex === undefined
    ? Array.from({ length: 35 }, (_, i) => i % pool.length)
    : Array.from({ length: 5 }, (_, i) => moduleIndex * 5 + i);
  return indices.map((index, i) => {
    const reverse = moduleIndex === undefined && i >= pool.length;
    const [term, meaning] = pool[index];
    const column = reverse ? 1 : 0;
    const options = [0, 1, 3, 5].map(offset => pool[(index + offset) % pool.length][column]);
    const shift = (index * 3 + i + Math.floor(i / 3)) % 4;
    return { prompt: reverse ? `What does “${term}” mean in this project?` : `Which term fits this description? ${meaning}.`, explanation: term + ": " + meaning + ".", answer: options[0], options: [...options.slice(shift), ...options.slice(0, shift)] };
  });
}
