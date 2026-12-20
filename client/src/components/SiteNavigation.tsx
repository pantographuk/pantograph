import { Link, useLocation } from "wouter";

type SiteNavigationProps = {
  visible?: boolean;
};

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

export function SiteNavigation({ visible = true }: SiteNavigationProps): JSX.Element {
  const [location] = useLocation();

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 px-4 py-4 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="liquid-glass-nav mx-auto flex max-w-lg items-center justify-between rounded-full px-3 py-2"
      >
        <Link href="/" aria-label="Pantograph home" className="relative z-10 shrink-0">
          <img
            className="h-7 w-auto max-w-[150px]"
            alt="Pantograph"
            src="/assets/pantograph-logo.png"
          />
        </Link>
        <div className="relative z-10 flex items-center gap-1">
          {navigationItems.map((item, index) => {
            const isActive =
              item.href === "/blog"
                ? location === "/blog" || location.startsWith("/blog/")
                : location === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-xs font-medium transition-all duration-300 hover:-translate-y-px hover:bg-white/50 hover:text-[#1F512A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F512A]/50 ${
                  isActive
                    ? "bg-white/65 text-[#1F512A] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_4px_rgba(31,81,42,0.08)]"
                    : "text-[#1F512A]/75"
                } ${visible ? "animate-slide-in-right" : ""}`}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
