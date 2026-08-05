import React from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link } from 'wouter';
import ajdsLogo from '@assets/1abed6a0-48d3-4b20-936a-f5fc57a307a2_1785765976798.jpg';

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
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
            <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
              An AI implementation and digital transformation company. We build enterprise-grade systems that drive efficiency and growth globally.
            </p>
            <div className="flex gap-3">
              <a href="https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors" title="Email us on Gmail">
                <FaGoogle size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">Services</a></li>
              <li><a href="#industries" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">Industries</a></li>
              <li><a href="#process" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">How We Work</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/legal/privacy-policy" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/legal/terms-of-service" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/legal/security-overview" className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors">Security Overview</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Contact</h4>
            <ul className="space-y-4 text-muted-foreground text-sm font-medium">
              <li className="flex items-start gap-3">
                <span className="font-bold text-foreground">Email:</span>
                <a href="https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">support@askjanedigitalsolutions.com</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-foreground">Phone:</span>
                <div className="flex flex-col gap-1">
                  <a href="tel:+14734164233" className="hover:text-primary transition-colors">+1 (473) 416-4233</a>
                  <a href="tel:+14373653221" className="hover:text-primary transition-colors">+1 (437) 365-3221</a>
                </div>
              </li>
              <li className="flex items-start gap-3 mt-4">
                <span className="font-bold text-foreground">Address:</span>
                <span className="leading-relaxed">53 Keeler Court, Norwood,<br />Ontario K0L 2V0, Canada</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium text-muted-foreground">
            © {new Date().getFullYear()} AskJane Digital Solutions. All rights reserved.
          </p>
          <div className="text-sm font-medium text-muted-foreground">
            Designed for impact.
          </div>
        </div>
      </div>

    </footer>
  );
}