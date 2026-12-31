"use client";

const ThemeToggle = () => {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };

  // Both labels are rendered and CSS shows the right one, so the server and
  // client markup always match.
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 cursor-pointer items-center text-sm text-muted hover:text-ink"
    >
      <span className="dark:hidden">Dark theme</span>
      <span className="hidden dark:inline">Light theme</span>
    </button>
  );
};

export default ThemeToggle;
