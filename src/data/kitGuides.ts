// Public orientation for the published components. Keep course tutorials and assessments separate.
export type Guide = {
  identify: string;
  assembly: string;
  software: string;
  demo: string;
  safety: string;
  troubleshoot: string;
};
export const kitGuides: Record<string, Guide> = {
  "kit-arduino-starter": {
    identify:
      "Find the light-dependent resistor (LDR), the LEDs and the Arduino Uno compatible board. The LDR senses changes in light and an LED shows the output.",
    assembly:
      "With USB disconnected, compare the board labels and component positions with your pinout card and the wiring diagram for your board. Check LED polarity and resistor values before applying power.",
    software:
      "Use the programming software for your board. Check the selected board model and USB port before using a light-sensor example.",
    demo: "On a working light-sensitive circuit, shade the LDR and then uncover it. Observe how the LED responds.",
    safety: "Use a current-limiting resistor with the LED. Keep the board away from metal surfaces.",
    troubleshoot:
      "If the lamp does not change, check the sensor connections with power off. Compare readings in light and shade against the configured threshold.",
  },
  "kit-rgb-mood-lamp": {
    identify:
      "The RGB LED has three colour channels. The potentiometer is the rotary control and the frosted dome spreads the light.",
    assembly:
      "Use the pinout for your common-cathode LED. Verify a suitable resistor on each colour channel. Fit the diffuser without pressing on the leads.",
    software:
      "Use the programming environment for your microcontroller and verify the output pins against your RGB controller configuration.",
    demo: "On a tested controller, vary one colour at a time. Observe how red and green combine with blue switched off.",
    safety:
      "Disconnect USB before moving LED leads or changing the diffuser. Avoid looking directly at a bright LED.",
    troubleshoot:
      "If colours are swapped, disconnect power and compare the channel order and common connection with the LED pinout.",
  },
  "kit-iot-builder": {
    identify:
      "Check the Wi-Fi board label for ESP8266 or ESP32. The DHT11 measures temperature and humidity. The soil moisture sensor is a separate component.",
    assembly:
      "Check the exact board and sensor pin labels against their manufacturer diagrams. Confirm voltage compatibility before connecting the DHT11. Leave the relay disconnected for this demonstration.",
    software:
      "Select the matching board in your programming environment. Use a DHT11-compatible example and keep network credentials private.",
    demo: "On a configured monitor, compare a local temperature reading and its timestamp with the most recent dashboard update.",
    safety: "Keep the board and DHT11 dry. Never connect the relay to mains electricity.",
    troubleshoot:
      "If the dashboard is behind the local reading, check Wi-Fi connectivity and the update interval before changing the wiring.",
  },
  "kit-2wd-rover": {
    identify:
      "The motors drive the wheels, the L298N controls the motors and the two round transducers on the HC-SR04 face the obstacle.",
    assembly:
      "With the battery holder disconnected, check the chassis, wheels and caster. Check that the sensor bracket faces forward and that no leads touch the wheels.",
    software:
      "Select the matching Arduino board and USB port. Confirm the sensor and motor connections match the rover program before running it.",
    demo: "Support a working obstacle-avoidance rover with its wheels clear of the table. Move a flat card towards the sensor and watch for the wheels to stop.",
    safety:
      "Keep fingers and loose clothing away from moving parts. Disconnect the motor supply before adjusting the chassis.",
    troubleshoot:
      "Use a flat target at sensor height. With power off, check the sensor leads and motor supply against the board specifications.",
  },
};
