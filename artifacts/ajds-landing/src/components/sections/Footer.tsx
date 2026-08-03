import React from 'react';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import { BrainCircuit } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-xl text-white">
                <BrainCircuit size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                AskJane<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              An AI implementation and digital transformation company. We build enterprise-grade systems that drive efficiency and growth globally.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#solutions" className="text-muted-foreground hover:text-primary transition-colors">Solutions</a></li>
              <li><a href="#industries" className="text-muted-foreground hover:text-primary transition-colors">Industries</a></li>
              <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">How We Work</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Security Overview</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="font-medium text-foreground">Email:</span>
                <a href="mailto:askjanedigitalsolutions@gmail.com" className="hover:text-primary transition-colors">askjanedigitalsolutions@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-medium text-foreground">Phone:</span>
                <a href="tel:+16474107459" className="hover:text-primary transition-colors">+1 (647) 410-7459</a>
              </li>
              <li className="flex items-start gap-3 mt-4">
                <span className="font-medium text-foreground">Address:</span>
                <span>53 Keeler Court, Norwood,<br />Ontario K0L 2V0, Canada</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-100 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} AskJane Digital Solutions. All rights reserved.
          </p>
          <div className="text-sm text-gray-500">
            Designed for impact.
          </div>
        </div>
      </div>
    </footer>
  );
}
