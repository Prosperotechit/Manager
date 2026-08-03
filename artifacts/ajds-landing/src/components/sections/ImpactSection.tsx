import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "AJDS didn't just give us a strategy, they built the actual models we use today. Our case processing time dropped by 40% in the first quarter.",
    name: "Sarah Jenkins",
    role: "Chief Innovation Officer",
    org: "Global Health Partners"
  },
  {
    quote: "Working with AskJane was the turning point for our digital infrastructure. Their understanding of enterprise security and AI capabilities is unmatched.",
    name: "Marcus Thorne",
    role: "Director of Digital Services",
    org: "State Department of Revenue"
  },
  {
    quote: "We needed a partner who could execute, not just advise. The custom dashboard and predictive analytics tool they delivered changed how we operate.",
    name: "Elena Rodriguez",
    role: "VP of Operations",
    org: "Nexus Logistics Solutions"
  }
];

export default function ImpactSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section id="impact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Testimonials */}
        <div className="max-w-4xl mx-auto bg-gray-50 rounded-[3rem] p-8 md:p-16 relative">
          <Quote className="absolute top-12 left-12 text-primary/10 w-24 h-24 pointer-events-none" />
          
          <div className="overflow-hidden relative z-10" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((test, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                  <div className="text-center">
                    <p className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed mb-10 text-foreground">
                      "{test.quote}"
                    </p>
                    <div className="flex items-center justify-center gap-4">
                       <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                         <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${test.name}&backgroundColor=00C853`} alt={test.name} />
                       </div>
                       <div className="text-left">
                         <h4 className="font-bold text-lg">{test.name}</h4>
                         <p className="text-sm text-muted-foreground">{test.role}, <span className="text-primary font-semibold">{test.org}</span></p>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => emblaApi?.scrollTo(i)}
                className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-primary transition-colors focus:outline-none"
                aria-label={`Go to slide ${i+1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
