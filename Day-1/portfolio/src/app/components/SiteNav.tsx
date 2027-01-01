import Link from "next/link";
import { profile } from "@/contents/profile";
import Contents from "./Contents";
import ThemeToggle from "./ThemeToggle";

const SiteNav = () => (
  <>
    <header className="sticky top-0 z-40 border-b border-line bg-paper lg:hidden">
      <div className="absolute left-5 top-1.5 sm:left-8">
        <ThemeToggle />
      </div>
      <details className="group">
        <summary className="ml-[5.75rem] flex min-h-14 items-center justify-between pr-5 sm:ml-[6.5rem] sm:pr-8">
          <span className="font-bold">{profile.name}</span>
          <span className="text-sm text-muted">
            <span className="group-open:hidden">Contents</span>
            <span className="hidden group-open:inline">Close</span>
          </span>
        </summary>
        <nav
          aria-label="Contents"
          className="border-t border-line px-5 py-3 sm:px-8"
        >
          <Contents />
        </nav>
      </details>
    </header>

    {/* Large screens: a contents column that stays in view. */}
    <div className="hidden lg:block">
      <div className="sticky top-0 flex h-screen flex-col items-start border-r border-line py-8 pl-8 pr-6">
        <ThemeToggle />
        <Link href="/" className="mt-6 font-bold leading-tight">
          {profile.name}
        </Link>
        <nav aria-label="Contents" className="mt-6 text-[0.9375rem]">
          <Contents />
        </nav>
      </div>
    </div>
  </>
);

export default SiteNav;
