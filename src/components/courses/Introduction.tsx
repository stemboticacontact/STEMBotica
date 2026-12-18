"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { catalogue, guides, type PublicCourse } from "@/data/catalogue";
import { useSandbox } from "@/lib/useSandbox";
import { Button } from "@/components/ui/Button";
import { siteStyles } from "@/lib/siteStyles";
import { RoverDemo } from "./RoverDemo";
import { CourseCard } from "./CourseCard";
const Sandbox = dynamic(() => import("./CourseDetailClient").then((m) => m.CourseDetailClient));

export function Introduction({ course: c }: { course: PublicCourse }) {
  const [choice, setChoice] = useState<number>();
  const { testing } = useSandbox();
  const [sandbox, setSandbox] = useState(false);
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const kit = guides.find((k) => c.compatibleKitIds.includes(k.id));
  const related = catalogue.filter((other) => other.id !== c.id).slice(0, 3);
  return (
    <div className={siteStyles.container + " py-8"}>
      {testing && (
        <button className="underline mb-5" onClick={() => setSandbox(!sandbox)}>
          {sandbox ? "Return to free lesson" : "Open testing tools · sample curriculum, assessments and cart"}
        </button>
      )}
      {testing && sandbox ? (
        <Sandbox slug={c.slug} relatedCourses={related} />
      ) : (
        <>
          <p className="font-semibold text-brand-green">
            Free lesson · {c.level} · {c.duration}
          </p>
          <h1 className={siteStyles.pageTitle + " mt-2"}>{c.title}</h1>
          <p className="my-4">{c.shortDescription}</p>
          <div id="free-lesson" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
            <div>
              <video
                controls
                playsInline
                preload="none"
                aria-label={c.title + " introduction"}
                className="aspect-video w-full rounded-2xl bg-brand-primary"
                poster={`${base}/images/${c.slug}-v2.webp`}
                src={`${base}/videos/${c.slug}.mp4`}
              />
              {c.slug === "intro-to-robotics" && <RoverDemo />}
            </div>
            <div className="space-y-5">
              <section className={siteStyles.card + " p-5 space-y-3"}>
                <h2 className={siteStyles.cardHeading}>Try it yourself</h2>
                <p>{c.question}</p>
                {c.choices.map((answer, i) => (
                  <button
                    key={answer}
                    className="block w-full rounded-xl border p-3 text-left aria-pressed:bg-brand-primary aria-pressed:text-white"
                    aria-pressed={choice === i}
                    onClick={() => setChoice(i)}
                  >
                    {answer}
                  </button>
                ))}
                <p role="status" className="text-brand-green">
                  {choice !== undefined &&
                    (choice === c.correct ? "That’s right! " : "Try again. ") + c.explanation}
                </p>
              </section>
              <h2 className={siteStyles.cardHeading}>What you’ll need</h2>
              <p>
                {c.prerequisites}. {c.deviceRequirements}. You can try this lesson without a kit.
              </p>
              {kit && (
                <Link className="block underline" href={`/kits/#${kit.id}`}>
                  Physical project components · {kit.name}
                </Link>
              )}
              <Button href="/contact">Enquire About This Course</Button>
            </div>
          </div>
          {related.length > 0 && (
            <>
              <h2 className={siteStyles.heading + " mt-10"}>Explore more courses</h2>
              <div className={siteStyles.grid + " md:grid-cols-3"}>
                {related.map((course) => (
                  <CourseCard course={course} key={course.id} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
