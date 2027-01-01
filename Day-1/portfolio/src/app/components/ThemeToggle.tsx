"use client";

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round]"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="size-4 fill-none stroke-current stroke-2 [stroke-linejoin:round]"
  >
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
  </svg>
);

const ThemeToggle = () => {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="group/theme inline-flex min-h-11 shrink-0 cursor-pointer items-center"
    >
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:block">Switch to light theme</span>
      <span
        aria-hidden="true"
        className="relative flex h-8 w-15 items-center justify-between rounded-full border border-muted bg-panel px-[0.4375rem] text-muted group-hover/theme:border-ink"
      >
        <span className="absolute left-[0.1875rem] top-[0.1875rem] size-6 rounded-full bg-signal motion-safe:transition-transform motion-safe:duration-200 dark:translate-x-7" />
        <span className="relative text-on-signal dark:text-muted">
          <SunIcon />
        </span>
        <span className="relative dark:text-on-signal">
          <MoonIcon />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
