import type { ReactNode } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SeasonalNavLights } from "@/components/SeasonalNavLights";

export function BlogLayout({ children }: { children: ReactNode }): JSX.Element {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0ECE8] font-['DM_Sans'] text-[#1F512A]">
      <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
        <div className="relative mx-auto flex max-w-lg items-center justify-between rounded-full border border-[#1F512A]/20 bg-[#EBEBEB]/80 px-4 py-4 backdrop-blur-md">
          <SeasonalNavLights />
          <Link href="/" aria-label="Pantograph home">
            <img className="h-7 w-auto max-w-[150px]" alt="Pantograph" src="/assets/pantograph-logo.png" />
          </Link>
          <nav aria-label="Main navigation" className="flex gap-1">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full px-2 py-1 text-xs text-[#1F512A]/80 transition-all duration-500 hover:scale-105 hover:bg-[#1F512A]/10 hover:text-[#1F512A]"
            >
              <Link href="/">Home</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full px-2 py-1 text-xs text-[#1F512A]/80 transition-all duration-500 hover:scale-105 hover:bg-[#1F512A]/10 hover:text-[#1F512A]"
            >
              <Link href="/blog">Blog</Link>
            </Button>
          </nav>
        </div>
      </header>

      {children}

      <footer className="px-4 py-12">
        <div className="mx-auto max-w-sm space-y-6 text-center lg:max-w-md">
          <div className="mb-6 flex items-center justify-center gap-3">
            <Link href="/" aria-label="Pantograph home">
              <img className="h-10 w-auto" alt="Pantograph logo" src="/assets/pantograph-logo.png" />
            </Link>
          </div>
          <p className="text-sm text-[#1F512A]/80">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
