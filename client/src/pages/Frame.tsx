import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Code2 } from "lucide-react";
import { FaDiscord, FaInstagram, FaThreads, FaYoutube } from "react-icons/fa6";
import { SeasonalNavLights } from "@/components/SeasonalNavLights";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

const projectsData = [

  {
    title: "Trackle",
    description: "The UK railway station game.",
    image: "/assets/trackle.png",
    status: "BETA PROGRAMME",
    statusColor: "bg-[#1F512A]",
    link: "https://trackle.pages.dev",
  },
  {
    title: "Chelmsford Bus Simulator",
    description: "Drive a bus in a to-scale replica of Chelmsford, Essex.",
    image: "/assets/cbs.png",
    status: "IN DEVELOPMENT",
    statusColor: "bg-[#1F512A]",
    link: "https://transport.pages.dev",
  },
  {
    title: "SB Photos",
    description: "Aviation and wildlife photography.",
    image: "/assets/sbphotos.png",
    status: null,
    statusColor: null,
    link: "https://sbphotos.pages.dev",
  },
  {
    title: "AeroMix",
    description: "Portable in-flight entertainment.",
    image: "/assets/aeromix.png",
    status: "IN DEVELOPMENT",
    statusColor: "bg-[#1F512A]",
    link: "https://aeromix.pages.dev",
  },
  {
    title: "ticketnow",
    description: "A bus ticketing system.",
    image: "/assets/ticketnow.png",
    status: "IN DEVELOPMENT",
    statusColor: "bg-[#1F512A]",
    link: "https://projecttransport.pages.dev",
  }
];

const subsidiariesData = [
  {
    title: "Project Transport",
    description: "Joint venture with TurquoiseTNT and Lev868",
    image: "/assets/pt.png",
    link: "https://transport.pages.dev",
  },
    {
    title: "Lev868",
    description: "Partner of Lev868.",
    image: "/assets/lev868.png",
    link: "https://lev868.com",
  },
  {
    title: "TurquoiseTNT",
    description: "Partner of TurquoiseTNT.",
    image: "/assets/tnt.png",
    link: "https://turquoisetnt.one",
  },
];

const devsData = [
  {
    title: "Sebastian (SB Designs)",
    description: "Founder, CEO and Developer",
    link: "https://sb.is-a.dev",
  },
];

const socialsData = [
  {
    title: "Instagram",
    link: "https://instagram.com/pantograph_uk",
    Icon: FaInstagram,
  },
  {
    title: "Threads",
    link: "https://threads.com/@pantograph_uk",
    Icon: FaThreads,
  },
  {
    title: "YouTube",
    link: "https://youtube.com/@pantograph_uk",
    Icon: FaYoutube,
  },
  {
    title: "Discord",
    link: "https://discord.gg/FvhT8Ncpef",
    Icon: FaDiscord,
  },
];

const contactData = [
  {
    title: "Email",
    info: "hello@pantograph.uk",
    link: "mailto:hello@pantograph.uk",
  },
  {
    title: "Status",
    info: "See which services are up (or sadly down).",
    link: "https://status.pantograph.uk",
  },
];

const scrollToSection = (href: string) => {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export const Frame = (): JSX.Element => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...Array.from(prev), entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F0ECE8] text-[#1F512A] font-['DM_Sans'] overflow-x-hidden">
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
      {/* Hero Section - Full Height */}
      <section className="min-h-screen flex items-center justify-center px-4 text-center relative overflow-hidden">
        <div className={`max-w-lg lg:max-w-xl mx-auto space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}> 
          <h1 className={`text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight text-[#1F512A] transition-all duration-1200 ${isVisible ? 'animate-fade-in-up' : ''}`}> 
            Innovation, <i>Electrified</i>
          </h1> 
          <p className={`text-base lg:text-xl text-[#1F512A]/90 font-medium transition-all duration-1200 delay-300 ${isVisible ? 'animate-fade-in-up' : ''}`}> 
            Innovative technology driving a more connected, seamless and intelligent travel and transport industry.
          </p> 
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              className="bg-[#1F512A] hover:bg-[#163B20] text-[#F0ECE8] px-8 py-3 rounded-full text-base font-medium shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1"
              data-testid="button-explore"
              onClick={() => scrollToSection('#projects')}
            >
              Explore
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#1F512A]/30 bg-[#EBEBEB]/70 px-8 py-3 text-base font-medium text-[#1F512A] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:scale-105 hover:bg-[#EBEBEB] hover:shadow-xl"
              data-testid="button-blog"
            >
              <Link href="/blog">Blog</Link>
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#1F512A]/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#1F512A]/60 rounded-full mt-2 animate-scroll-indicator"></div>
          </div>
        </div>
      </section> 
      {/* About Us Section */} 
      <section id="about" className="px-4 py-12">
        <div className={`max-w-sm lg:max-w-md mx-auto space-y-6 transition-all duration-1000 ${visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}> 
          <h2 className={`text-2xl lg:text-3xl font-bold text-[#1F512A] transition-all duration-800 ${visibleSections.has('about') ? 'animate-slide-in-left' : ''}`} data-testid="heading-about">About Us</h2> 
          <p className={`text-[#1F512A]/90 text-base lg:text-lg leading-relaxed font-medium transition-all duration-800 delay-200 ${visibleSections.has('about') ? 'animate-slide-in-right' : ''}`}> 
            We're Pantograph, a multimedia company from London, specialising in transport and technology. Founded by Sebastian (SB Designs) in 2022, Pantograph was born from a 
            longstanding fascination with both technology and transport. With a desire to bring these two worlds together, he set out to build a brand that strives to explore, document and celebrate the systems, 
            innovations and ideas that keep the world moving. From graphic design and digital experiences to transport games, we aim to create work that informs, inspires and connects.
          </p>  
        </div> 
      </section> 
      {/* Devs Section */}
      <section id="devs" className="px-4 py-12">
        <div className={`max-w-sm lg:max-w-md mx-auto space-y-6 transition-all duration-1000 ${visibleSections.has('devs') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className={`text-2xl lg:text-3xl font-bold text-[#1F512A] transition-all duration-800 ${visibleSections.has('devs') ? 'animate-slide-in-left' : ''}`} data-testid="heading-devs">Devs</h2>
          <div className="grid grid-cols-1 gap-4">
            {devsData.map((dev, index) => (
              <Card
                key={dev.title}
                className={`bg-[#EBEBEB] border-[#1F512A]/20 overflow-hidden backdrop-blur-sm hover:bg-[#E8E8E8] hover:border-[#1F512A]/40 transition-all duration-500 shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-2 ${visibleSections.has('devs') ? 'animate-slide-in-up' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${index * 150}ms` }}
                data-testid={`card-dev-${index}`}
              >
                <a href={dev.link} target="_blank" rel="noopener noreferrer" className="block">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Code2 aria-hidden="true" className="w-14 h-14 p-3 rounded-xl bg-[#1F512A]/10 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-dm-mono font-medium text-base mb-1 text-[#1F512A]" data-testid={`text-dev-title-${index}`}>
                          {dev.title}
                        </h3>
                        <p className="text-[#1F512A]/85 text-sm" data-testid={`text-dev-description-${index}`}>
                          {dev.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Projects Section */} 
      <section id="projects" className="px-4 py-12"> 
        <div className={`max-w-sm lg:max-w-md mx-auto space-y-6 transition-all duration-1000 ${visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}> 
          <h2 className={`text-2xl lg:text-3xl font-bold text-[#1F512A] transition-all duration-800 ${visibleSections.has('projects') ? 'animate-slide-in-left' : ''}`} data-testid="heading-projects">Projects</h2>  
          <div className="grid grid-cols-1 gap-4">  
            {projectsData.map((project, index) => (
              <Card
                key={index}
                className={`bg-[#EBEBEB] border-[#1F512A]/20 overflow-hidden backdrop-blur-sm cursor-pointer hover:bg-[#E8E8E8] hover:border-[#1F512A]/40 transition-all duration-500 shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-2 ${visibleSections.has('projects') ? 'animate-slide-in-up' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`card-project-${index}`}
                onClick={() => window.open(project.link, '_blank')}
              >
                <CardContent className="p-4"> 
                  <div className="flex items-center gap-4">  
                    <img 
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0 transition-transform duration-300 hover:scale-110"  
                      alt={project.title}  
                      src={project.image}  
                    />
                    <div className="flex-1 min-w-0"> 
                      <h3 className="font-dm-mono font-medium text-base mb-1 text-[#1F512A]" data-testid={`text-title-${index}`}>
                        {project.title}  
                      </h3> 
                      <p className="text-[#1F512A]/85 text-sm mb-2" data-testid={`text-description-${index}`}> 
                        {project.description}  
                      </p> 
                      {project.status && (
                        <span  
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-[#F0ECE8] ${project.statusColor} animate-pulse`}
                          data-testid={`status-${index}`}
                        >
                          {project.status}  
                        </span>
                      )} 
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}  
          </div>  
        </div>  
      </section>  
      {/* Subsidiaries Section */}  
      <section id="subsidiaries" className="px-4 py-12">  
        <div className={`max-w-sm lg:max-w-md mx-auto space-y-6 transition-all duration-1000 ${visibleSections.has('subsidiaries') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}> 
          <h2 className={`text-2xl lg:text-3xl font-bold text-[#1F512A] transition-all duration-800 ${visibleSections.has('subsidiaries') ? 'animate-slide-in-left' : ''}`} data-testid="heading-subsidiaries">Companies</h2>  
          <div className="grid grid-cols-1 gap-4">  
            {subsidiariesData.map((subsidiary, index) => (  
              <Card  
                key={index}  
                className={`bg-[#EBEBEB] border-[#1F512A]/20 overflow-hidden backdrop-blur-sm cursor-pointer hover:bg-[#E8E8E8] hover:border-[#1F512A]/40 transition-all duration-500 shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-2 ${visibleSections.has('subsidiaries') ? 'animate-slide-in-up' : 'opacity-0 translate-y-10'}`}  
                style={{ animationDelay: `${index * 150}ms` }}  
                data-testid={`card-subsidiary-${index}`}  
                onClick={() => window.open(subsidiary.link, '_blank')}  
              >  
                <CardContent className="p-4">  
                  <div className="flex items-center gap-4">  
                    <img  
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0 transition-transform duration-300 hover:scale-110"  
                      alt={subsidiary.title}  
                      src={subsidiary.image}  
                    />  
                    <div className="flex-1 min-w-0">  
                      <h3 className="font-dm-mono font-medium text-base mb-1 text-[#1F512A]" data-testid={`text-subsidiary-title-${index}`}>
                        {subsidiary.title}  
                      </h3>  
                      <p className="text-[#1F512A]/85 text-sm" data-testid={`text-subsidiary-description-${index}`}>  
                        {subsidiary.description}  
                      </p>  
                    </div>  
                  </div>  
                </CardContent>  
              </Card>  
            ))}  
          </div>  
        </div>  
      </section>  

      {/* Socials Section */}
      <section id="socials" className="px-4 py-12">
        <div className={`max-w-sm lg:max-w-md mx-auto space-y-6 transition-all duration-1000 ${visibleSections.has('socials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className={`text-2xl lg:text-3xl font-bold text-[#1F512A] transition-all duration-800 ${visibleSections.has('socials') ? 'animate-slide-in-left' : ''}`} data-testid="heading-socials">Socials</h2>
          <div className="grid grid-cols-2 gap-4">
            {socialsData.map(({ title, link, Icon }, index) => (
              <Card
                key={title}
                className={`bg-[#EBEBEB] border-[#1F512A]/20 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 ${visibleSections.has('socials') ? 'animate-slide-in-up' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`card-social-${index}`}
              >
                <a href={link} target="_blank" rel="noopener noreferrer" className="block">
                  <CardContent className="p-5 flex flex-col items-center gap-3 text-center">
                    <Icon aria-hidden="true" className="w-7 h-7 text-[#1F512A]" />
                    <h3 className="font-dm-mono font-medium text-base text-[#1F512A]" data-testid={`text-social-title-${index}`}>
                      {title}
                    </h3>
                  </CardContent>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}  
      <section id="contact" className="px-4 py-12">  
        <div className={`max-w-sm lg:max-w-md mx-auto space-y-6 transition-all duration-1000 ${visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}> 
          <h2 className={`text-2xl lg:text-3xl font-bold text-[#1F512A] transition-all duration-800 ${visibleSections.has('contact') ? 'animate-slide-in-left' : ''}`} data-testid="heading-contact">More</h2>  
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">  
            {contactData.map((contact, index) => (
              <Card
                key={index}
                className={`bg-[#EBEBEB] border-[#1F512A]/20 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 cursor-pointer ${visibleSections.has('contact') ? 'animate-slide-in-up' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${index * 200}ms` }}
                data-testid={`card-contact-${index}`}
                onClick={() => window.open(contact.link, '_blank')}
              >
                <CardContent className="p-5 text-center">  
                  <h3 className="font-dm-mono font-medium text-base mb-3 text-[#1F512A]" data-testid={`text-contact-title-${index}`}>
                    {contact.title}  
                  </h3>  
                  <p className="text-[#1F512A]/85 text-sm" data-testid={`text-contact-info-${index}`}>  
                    {contact.info}  
                  </p>  
                </CardContent>  
              </Card>  
            ))}  
          </div>  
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
          <p className="text-[#1F512A]/80 text-sm animate-fade-in-up delay-200" data-testid="text-copyright">© {new Date().getFullYear()}</p>
        </div>  
      </footer>
    </div>
  );
};
