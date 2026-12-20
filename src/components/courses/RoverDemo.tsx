"use client";

import { siteStyles } from "@/lib/siteStyles";
import { useEffect, useState } from "react";

const introduction = "In Introduction to Robotics, you will build a two-wheel rover, control its motors, and use an ultrasonic sensor to detect obstacles. Try moving the obstacle closer. When the distance reaches twenty centimetres, the controller stops the motors. This example uses a simplified threshold. A real rover also needs room to brake.";

export function RoverDemo() {
  const [distance, setDistance] = useState(40);
  const [voiceAvailable, setVoiceAvailable] = useState(false);
  useEffect(() => {
    setVoiceAvailable("speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);
  return <section className={`${siteStyles.card} ${siteStyles.cardPadding} mt-5 space-y-4`}>
    <h2 className={`${siteStyles.cardHeading} text-brand-primary`}>Test the rover’s obstacle sensor</h2>
    <p className="text-sm">{introduction}</p>
    {voiceAvailable && <button className="rounded-lg border px-4 py-2" onClick={() => {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(introduction);
      speech.lang = "en-IN";
      window.speechSynthesis.speak(speech);
    }}>Listen to the introduction</button>}
    <label className="block font-semibold">Obstacle distance · {distance} cm
      <input type="range" min="5" max="80" value={distance} onChange={e => setDistance(Number(e.target.value))} className="mt-3 block w-full accent-brand-primary"/>
    </label>
    <p className="rounded-lg bg-brand-primary-light p-3" role="status">{distance <= 20 ? "Motors stopped" : "Motors running"} · Sensor reads {distance} cm</p>
  </section>;
}
