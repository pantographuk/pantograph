import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { SeasonalNavLights } from "@/components/SeasonalNavLights";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

const navigateHome = () => {
  window.location.href = "/";
};

export default function NotFound(): JSX.Element {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F0ECE8] text-[#1F512A] font-['DM_Sans'] overflow-x-hidden flex flex-col">
      {/* Fixed Header with Liquid Glass Effect */}
      <header className={`fixed top-0 left-0 right-0 z-50 px-4 py-4 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="relative flex items-center justify-between max-w-lg mx-auto bg-[#EBEBEB]/80 backdrop-blur-md rounded-full px-4 py-4 border border-[#1F512A]/20">
          <SeasonalNavLights />
          <Link href="/" aria-label="Pantograph home">
            <img
              className="h-7 w-auto max-w-[150px]"
              alt="pantograph"
              src="/assets/pantograph-logo.png"
            />
          </Link>
          <div className="flex gap-1">
            {navigationItems.map((item, index) => (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                size="sm"
                className={`text-xs px-2 py-1 text-[#1F512A]/80 hover:text-[#1F512A] hover:bg-[#1F512A]/10 rounded-full transition-all duration-500 hover:scale-105 ${isVisible ? 'animate-slide-in-right' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 text-center pt-20">
        <div className={`max-w-lg lg:max-w-xl mx-auto space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className={`text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight text-[#1F512A] transition-all duration-1200 ${isVisible ? 'animate-fade-in-up' : ''}`}>
            404
          </h1>
          <h2 className={`text-2xl lg:text-4xl font-bold text-[#1F512A]/90 transition-all duration-1200 delay-100 ${isVisible ? 'animate-fade-in-up' : ''}`}>
            Page Not Found
          </h2>
          <p className={`text-base lg:text-xl text-[#1F512A]/80 font-medium transition-all duration-1200 delay-200 ${isVisible ? 'animate-fade-in-up' : ''}`}>
            Did you forget to add the page to the router?
          </p>
          <Button
            className="bg-[#1F512A] hover:bg-[#163B20] text-[#F0ECE8] px-8 py-3 rounded-full text-base font-medium shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1"
            data-testid="button-back"
            onClick={navigateHome}
          >
            Back to Home
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12">
        <div className="max-w-sm lg:max-w-md mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in-up">
            <Link href="/" aria-label="Pantograph home">
              <img
                className="h-10 w-auto"
                alt="pantograph Logo"
                src="/assets/pantograph-logo.png"
              />
            </Link>
          </div>
          <p className="text-[#1F512A]/80 text-sm animate-fade-in-up delay-200" data-testid="text-copyright">@gosbdev | © pantograph {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
