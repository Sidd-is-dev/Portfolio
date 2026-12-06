"use client";

import { useEffect, useState } from "react";

type HeroTitleProps = {
  name: string;
  role: string;
};

export default function HeroTitle({ name, role }: HeroTitleProps) {
  const [activeTitle, setActiveTitle] = useState<"name" | "role">("name");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const title = activeTitle === "name" ? name : role;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedCharacters < title.length) {
      timeout = setTimeout(() => {
        setTypedCharacters((count) => count + 1);
      }, 65);
    } else if (!isDeleting) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (typedCharacters > 0) {
      timeout = setTimeout(() => {
        setTypedCharacters((count) => count - 1);
      }, 45);
    } else {
      timeout = setTimeout(() => {
        setActiveTitle(activeTitle === "name" ? "role" : "name");
        setIsDeleting(false);
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [activeTitle, isDeleting, prefersReducedMotion, title.length, typedCharacters]);

  return (
    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
      {prefersReducedMotion ? (
        <>
          <span className="block">{name}</span>
          <span className="block text-xl font-normal sm:text-2xl">
            {role}
          </span>
        </>
      ) : (
        <>
          <span className="sr-only">
            {name}. {role}
          </span>
          <span aria-hidden="true" className="grid">
            <span className="invisible col-start-1 row-start-1 font-normal">
              {role}
            </span>
            <span className="col-start-1 row-start-1">
              {title.slice(0, typedCharacters)}
            </span>
          </span>
        </>
      )}
    </h1>
  );
}
