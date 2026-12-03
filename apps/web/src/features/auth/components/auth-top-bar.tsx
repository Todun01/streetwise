import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ArrowLeftIcon } from "./icons";

/** The strip across the top of the form side: the logo on phones, a "back" link on wide screens, and the light/dark switch. */
export function AuthTopBar() {
  return (
    <header className="flex items-center justify-between px-6 py-5 sm:px-10">
      {/* on a wide screen the logo is already in the dark panel, so here it only shows on phones */}
      <Link href="/" aria-label="Streetwise home" className="lg:hidden">
        <Logo className="h-8 w-auto" />
      </Link>
      <Link href="/" className="hidden items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground lg:inline-flex">
        <ArrowLeftIcon /> Back to home
      </Link>
      <ThemeToggle />
    </header>
  );
}