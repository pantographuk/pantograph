import type { ReactNode } from "react";
import { Link } from "wouter";
import { SiteNavigation } from "@/components/SiteNavigation";

export function BlogLayout({ children }: { children: ReactNode }): JSX.Element {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F2EDE9] font-['DM_Sans'] text-[#1F512A]">
      <SiteNavigation />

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
