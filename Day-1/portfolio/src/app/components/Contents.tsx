"use client";

import { useEffect, useState } from "react";
import { sections } from "@/contents/profile";

/** Section links that work without JavaScript and mark the current section with it. */
const Contents = () => {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      // Other pages, such as the 404 page, have no sections to mark.
      if (!document.getElementById(sections[0].id)) {
        setCurrent(null);
        return;
      }

      const line = window.innerHeight * 0.3;
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;

      if (atEnd) {
        setCurrent(sections[sections.length - 1].id);
        return;
      }

      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= line;
      });
      setCurrent((passed[passed.length - 1] ?? sections[0]).id);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ul>
      {sections.map(({ id, label }) => {
        const isCurrent = id === current;
        return (
          <li key={id}>
            <a
              href={`/#${id}`}
              aria-current={isCurrent ? "location" : undefined}
              onClick={(event) =>
                event.currentTarget.closest("details")?.removeAttribute("open")
              }
              className={`flex min-h-11 items-center lg:min-h-9 ${
                isCurrent ? "font-semibold text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span
                className={
                  isCurrent
                    ? "bg-signal px-1.5 text-on-signal -mx-1.5"
                    : undefined
                }
              >
                {label}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default Contents;
