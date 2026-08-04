import React, { useState, useEffect } from 'react';
import { Menu, X, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ajdsLogo from '@assets/1abed6a0-48d3-4b20-936a-f5fc57a307a2_1785765976798.jpg';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Industries', href: '#industries' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#cta' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    // Quick fix for scrolling to top if href is #home
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm border-gray-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 z-50">
          <div className="rounded-xl overflow-hidden bg-[#0A0510] h-11 w-11 flex-shrink-0 flex items-center justify-center p-1">
            <img src={ajdsLogo} alt="AJDS Logo" className="h-full w-full object-contain mix-blend-screen" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-secondary leading-tight">
              AskJane<span className="text-primary">.</span>
            </span>
            <span className="text-[10px] uppercase font-semibold text-foreground tracking-widest leading-none">
              Digital Solutions
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          <div className="flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors hover:-translate-y-0.5 transform duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
          <Button 
            className="rounded-lg px-5 py-5 font-bold shadow-md hover:shadow-lg transition-all bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
            onClick={(e) => handleNavClick(e as any, '#cta')}
          >
            <CalendarDays size={18} />
            Book Consultation
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden z-50 text-foreground p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white/95 backdrop-blur-md z-40 transition-transform duration-300 ease-in-out flex flex-col pt-24 px-6 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden`}
      >
        <nav className="flex flex-col gap-6 text-center mt-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-2xl font-bold text-foreground hover:text-primary"
            >
              {link.name}
            </a>
          ))}
          <div className="mt-8">
            <Button 
              size="lg" 
              className="w-full rounded-lg text-lg h-14 bg-primary flex items-center justify-center gap-2"
              onClick={(e) => handleNavClick(e as any, '#cta')}
            >
              <CalendarDays size={20} />
              Book a Consultation
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
