import Link from "next/link";
import { LogoOnDark } from "@/components/ui/logo";
import { HeroRoad } from "@/features/landing/components/hero-road";
import { HeroScene } from "@/features/landing/components/hero-scene";

/**
 * The left half of every auth screen on a wide display (phones don't get it: the form comes first there).
 * It is ALWAYS dark, in light mode too, like the road at night: so it uses the dark artwork on purpose.
 * The dome lifts and the pin appears once when the page loads (see ".auth-scene" in globals.css).
 */
export function AuthBrandPanel() {
  return (
    <aside className="auth-panel relative hidden overflow-hidden bg-forest-900 text-cream-100 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_55%_at_55%_50%,#22432f_0%,rgba(20,42,28,0)_72%)]" />
      <HeroRoad />

      <div className="relative z-10 px-10 pt-10">
        <Link href="/" aria-label="Streetwise home" className="inline-block">
          <LogoOnDark className="h-10 w-auto" />
        </Link>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-10">
        <div className="auth-scene w-full max-w-[34rem]">
          <HeroScene tone="dark" />
        </div>
      </div>

      <div className="relative z-10 px-10 pb-12">
        <p className="max-w-[26rem] text-balance text-[1.7rem] font-semibold leading-snug tracking-tight">Find the spots that aren&apos;t on any map.</p>
        <p className="mt-3 max-w-[26rem] text-balance text-base leading-relaxed text-cream-200/80">Walk there, eat well, and earn credits for the ones you discover.</p>
      </div>
    </aside>
  );
}