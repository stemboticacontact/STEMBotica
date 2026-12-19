"use client";
import { useEffect, useState } from "react";
import { questionsForModuleCount } from "@/data/assessments";
import { planFor } from "@/data/practicals";
import { progress } from "./progress";

export function useLearning(slug: string) {
  const key = "stembotica:practicals:v1:" + slug;
  const [completed, set] = useState<string[]>([]);
  const [scores, score] = useState<Record<string, number>>({});
  const [notice, warn] = useState("");
  useEffect(() => {
    function sync() {
      try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(data)) set(data);
        score(JSON.parse(localStorage.getItem("stembotica-assessment-v1-" + slug) || "{}") || {});
      } catch {
        warn("Browser progress storage is unavailable.");
      }
    }
    sync();
    window.addEventListener("assessment-updated", sync);
    window.addEventListener("lesson-updated", sync);
    return () => {
      window.removeEventListener("assessment-updated", sync);
      window.removeEventListener("lesson-updated", sync);
    };
  }, [slug, key]);
  function mark(id: string) {
    if (completed.includes(id)) return;
    const next = [...completed, id];
    if ((id === "virtual" || id === "hardware") && !next.includes("attempted-" + id))
      next.push("attempted-" + id);
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("lesson-updated"));
    } catch {
      warn("This activity could not be saved.");
    }
  }
  return {
    completed,
    mark,
    notice,
    ...progress(planFor(slug), completed, scores, questionsForModuleCount(slug)),
  };
}
