import Link from "next/link";
import { profile } from "@/contents/profile";
import Contents from "./Contents";
import ThemeToggle from "./ThemeToggle";

const SiteNav = () => (
  <>
    {/* Small screens: a sticky bar with the contents folded away. */}
    <header className="sticky top-0 z-40 border-b border-line bg-paper lg:hidden">
      <details className="group">
        <summary className="flex min-h-14 items-center justify-between px-5 sm:px-8">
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
          <div className="mt-2 border-t border-line pt-2">
            <ThemeToggle />
          </div>
        </nav>
      </details>
    </header>

    {/* Large screens: a contents column that stays in view. */}
    <div className="hidden lg:block">
      <div className="sticky top-0 flex h-screen flex-col border-r border-line py-12 pl-8 pr-6">
        <Link href="/" className="font-bold leading-tight">
          {profile.name}
        </Link>
        <nav aria-label="Contents" className="mt-8 text-[0.9375rem]">
          <Contents />
        </nav>
        <div className="mt-auto">
          <ThemeToggle />
        </div>
      </div>
    </div>
  </>
);

export default SiteNav;
