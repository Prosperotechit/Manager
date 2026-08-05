import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageSquareText, X, Send, ChevronDown, Mail } from 'lucide-react';

// ─── FAQ Knowledge Base ───────────────────────────────────────────────────────
interface FAQ {
  patterns: string[];
  response: string;
  followUps?: string[];
}

const FAQS: FAQ[] = [
  {
    patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings'],
    response: "Hi there! 👋 I'm Jane, AskJane Digital Solutions' AI assistant. I'm here to answer any questions you have about our services, team, or how we can help your organisation. What would you like to know?",
    followUps: ['What services do you offer?', 'How do I get started?', 'How can I contact the team?'],
  },
  {
    patterns: ['what is askjane', 'who are you', 'about askjane', 'tell me about', 'what does askjane do', 'company', 'what do you do'],
    response: "AskJane Digital Solutions (AJDS) is a forward-thinking AI implementation and digital transformation company. We help organisations harness the power of artificial intelligence and cutting-edge technology to drive efficiency, innovation, and sustainable growth. Our expert team partners with businesses across industries to design and deliver intelligent digital solutions tailored to their unique goals.",
    followUps: ['What services do you offer?', 'Which industries do you serve?', 'How do I contact the team?'],
  },
  {
    patterns: ['services', 'what do you offer', 'offerings', 'capabilities', 'what can you do', 'solutions'],
    response: "We offer a comprehensive suite of services:\n\n🤖 **AI Solutions** — Custom AI models and tools that enhance productivity and unlock new opportunities.\n\n💻 **Software Development** — Scalable web and mobile applications built for performance and growth.\n\n☁️ **Cloud & Infrastructure** — Secure, scalable, and cost-effective cloud solutions.\n\n📊 **Data & Analytics** — Turn raw data into actionable insights and decisions.\n\n🔄 **Automation & Integration** — Streamline operations with smart process automation.\n\n🎯 **Consulting & Advisory** — Expert guidance to innovate, transform, and stay ahead.",
    followUps: ['Tell me about AI consulting', 'What industries do you serve?', 'How do I get started?'],
  },
  {
    patterns: ['ai', 'artificial intelligence', 'machine learning', 'ai consulting', 'ai strategy', 'ai implementation', 'ai solutions'],
    response: "AI is at the heart of everything we do! Our AI services include:\n\n• **AI Strategy & Implementation** — We assess your current landscape and develop a tailored AI roadmap aligned with your business goals.\n• **Custom Model Development** — We build and fine-tune ML models specific to your industry and use case.\n• **AI-Powered Automation** — From intelligent document processing to conversational AI, we automate repetitive work.\n• **AI Integration** — We seamlessly integrate AI capabilities into your existing systems and workflows.\n\nWe help you move from AI curiosity to real, measurable business impact.",
    followUps: ['How do I get started?', 'What industries do you serve?', 'How can I contact the team?'],
  },
  {
    patterns: ['digital transformation', 'transform', 'modernise', 'modernize', 'legacy', 'digital journey'],
    response: "Digital transformation is about fundamentally rethinking how your organisation uses technology to create value. At AJDS, we guide organisations through:\n\n• Assessing your current digital maturity\n• Designing a transformation roadmap\n• Modernising legacy systems and processes\n• Building new digital capabilities\n• Upskilling your team\n• Measuring and scaling impact\n\nWe're a trusted partner throughout your entire digital journey — not just a one-off vendor.",
    followUps: ['What services do you offer?', 'How long does a project take?', 'How do I get started?'],
  },
  {
    patterns: ['industry', 'industries', 'sector', 'sectors', 'who do you work with', 'clients', 'customers'],
    response: "We work with organisations across a wide range of industries, including:\n\n🏥 **Healthcare** — Patient experience, clinical AI, and health data analytics.\n🏦 **Finance & Banking** — Risk modelling, fraud detection, and intelligent automation.\n🛍️ **Retail & E-Commerce** — Personalisation, demand forecasting, and supply chain optimisation.\n🎓 **Education** — EdTech platforms, adaptive learning, and admin automation.\n⚡ **Energy & Utilities** — Predictive maintenance and smart grid analytics.\n🏛️ **Government & Public Sector** — Digital services and data-driven decision-making.\n\nNo matter your industry, if data and technology can drive impact, we're the partner to call.",
    followUps: ['What services do you offer?', 'How do I get started?', 'How can I contact the team?'],
  },
  {
    patterns: ['contact', 'reach', 'email', 'phone', 'get in touch', 'talk to someone', 'human', 'speak to'],
    response: "You can reach our team directly at:\n\n📧 **Email:** support@askjanedigitalsolutions.com\n\nWe typically respond within one business day. You can also click **\"Contact Our Team\"** in the navigation or scroll to the bottom of the page to fill in our contact form. We'd love to hear about your project!",
    followUps: ['How do I get started?', 'What services do you offer?'],
  },
  {
    patterns: ['get started', 'start', 'begin', 'onboard', 'first step', 'how does it work', 'process', 'engagement'],
    response: "Getting started with AJDS is simple:\n\n**1. Discovery Call** — We schedule a free consultation to understand your goals, challenges, and vision.\n\n**2. Assessment** — Our team analyses your current state and identifies the highest-impact opportunities.\n\n**3. Proposal** — We present a tailored roadmap with clear deliverables, timelines, and investment.\n\n**4. Implementation** — Our experts execute the plan with regular check-ins and transparent reporting.\n\n**5. Scale & Support** — We help you grow and evolve your digital capabilities over time.\n\nClick **\"Book Consultation\"** in the top navigation to take the first step!",
    followUps: ['How long does a project take?', 'How can I contact the team?'],
  },
  {
    patterns: ['pricing', 'cost', 'price', 'how much', 'rates', 'fee', 'investment', 'budget', 'quote'],
    response: "Our pricing is tailored to the scope and complexity of each engagement, so we don't publish fixed rates. However, we offer:\n\n• **Free initial discovery call** — no commitment required.\n• **Flexible engagement models** — project-based, retainer, or staff augmentation.\n• **Scalable solutions** — from startups to large enterprises.\n\nThe best way to get an accurate picture is to book a free consultation so we can understand your specific needs and provide a detailed proposal.",
    followUps: ['How do I get started?', 'How can I contact the team?'],
  },
  {
    patterns: ['how long', 'timeline', 'duration', 'time', 'turnaround', 'delivery', 'deadline'],
    response: "Project timelines vary based on scope and complexity:\n\n⚡ **Quick-start projects** (e.g. AI proof-of-concept, single automation): 2–4 weeks\n\n📅 **Mid-scale projects** (e.g. custom software, data analytics platform): 6–12 weeks\n\n🏗️ **Enterprise-wide transformations**: 3–12 months\n\nWe work with your deadlines and business cycles, and we're always transparent about milestones. Every engagement starts with a clear project plan.",
    followUps: ['How do I get started?', 'What services do you offer?'],
  },
  {
    patterns: ['team', 'who works', 'staff', 'experts', 'people', 'founders', 'leadership'],
    response: "Our team is made up of experienced professionals spanning AI engineering, cloud architecture, software development, data science, UX design, and business consulting. We are passionate about delivering real impact — not just technology for technology's sake. Our team has worked across global enterprises, startups, and public sector organisations, bringing diverse perspectives to every project.",
    followUps: ['What services do you offer?', 'How do I get started?', 'How can I contact the team?'],
  },
  {
    patterns: ['data', 'analytics', 'insights', 'reporting', 'dashboard', 'visualisation', 'visualization', 'bi', 'business intelligence'],
    response: "Our Data & Analytics services help you go from raw data to actionable insights:\n\n• **Data Strategy & Architecture** — Build a solid data foundation.\n• **Business Intelligence Dashboards** — Real-time visibility into what matters most.\n• **Predictive Analytics** — Forecast trends and outcomes with confidence.\n• **Data Engineering** — Clean, reliable pipelines from any source.\n• **AI-Driven Insights** — Let machine learning surface patterns humans miss.\n\nWe turn your data into your most powerful business asset.",
    followUps: ['What services do you offer?', 'How do I get started?'],
  },
  {
    patterns: ['cloud', 'aws', 'azure', 'google cloud', 'infrastructure', 'hosting', 'migration', 'devops'],
    response: "Our Cloud & Infrastructure services include:\n\n☁️ **Cloud Migration** — Lift-and-shift or full re-architecture to AWS, Azure, or Google Cloud.\n🔒 **Security & Compliance** — Enterprise-grade protection and regulatory readiness.\n⚙️ **DevOps & CI/CD** — Faster, more reliable software delivery.\n📈 **Scalable Architecture** — Systems that grow with your business.\n💡 **Cost Optimisation** — Right-size your cloud spend.\n\nWe help you move to the cloud confidently and operate it efficiently.",
    followUps: ['What services do you offer?', 'How do I get started?'],
  },
  {
    patterns: ['automation', 'automate', 'rpa', 'workflow', 'bot', 'robotic', 'process automation'],
    response: "Our Automation & Integration services free your team from repetitive work:\n\n🔄 **Robotic Process Automation (RPA)** — Automate rule-based tasks at scale.\n🔗 **System Integration** — Connect disparate tools and platforms seamlessly.\n📋 **Intelligent Document Processing** — Extract and process information automatically.\n💬 **Conversational AI & Chatbots** — Like the one you're chatting with right now!\n🧩 **API Development & Management** — Build the connective tissue of your digital ecosystem.",
    followUps: ['What services do you offer?', 'How do I get started?'],
  },
  {
    patterns: ['thanks', 'thank you', 'great', 'awesome', 'helpful', 'perfect', 'appreciate', 'cheers'],
    response: "You're very welcome! 😊 If you have any more questions or are ready to take the next step, feel free to ask — or click **\"Book Consultation\"** to speak with one of our experts. We're excited to help you on your digital journey!",
    followUps: ['How do I get started?', 'How can I contact the team?'],
  },
  {
    patterns: ['bye', 'goodbye', 'see you', 'later', 'farewell'],
    response: "Thanks for stopping by! 👋 Whenever you're ready to explore how AskJane Digital Solutions can help your organisation, we'll be right here. Have a wonderful day!",
    followUps: [],
  },
];

const DEFAULT_RESPONSE = "That's a great question! For detailed information on that topic, our team would be best placed to help. You can reach us at **support@askjanedigitalsolutions.com** or book a free consultation using the button above. Is there anything else I can help you with?";
const DEFAULT_FOLLOW_UPS = ['What services do you offer?', 'How do I get started?', 'How can I contact the team?'];

function getResponse(input: string): { response: string; followUps: string[] } {
  const lower = input.toLowerCase().trim();
  for (const faq of FAQS) {
    if (faq.patterns.some(p => lower.includes(p))) {
      return { response: faq.response, followUps: faq.followUps ?? DEFAULT_FOLLOW_UPS };
    }
  }
  return { response: DEFAULT_RESPONSE, followUps: DEFAULT_FOLLOW_UPS };
}

// ─── Message types ────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  followUps?: string[];
}

// ─── Markdown-lite renderer (bold only) ──────────────────────────────────────
function renderText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>
      : <span key={i}>{part}</span>
  );
}

// ─── Chat Widget ─────────────────────────────────────────────────────────────
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'bot',
      text: "Hi! I'm Jane 👋 — AskJane Digital Solutions' AI assistant. How can I help you today?",
      followUps: ['What services do you offer?', 'How do I get started?', 'Which industries do you serve?'],
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, messages]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const delay = 800 + Math.random() * 600;
    setTimeout(() => {
      const { response, followUps } = getResponse(trimmed);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        text: response,
        followUps,
      };
      setMessages(prev => [...prev, botMsg]);
      setTyping(false);
    }, delay);
  };

  const emailTranscript = () => {
    const transcript = messages
      .map(m => `${m.role === 'user' ? 'Me' : 'AskJane Assistant'}: ${m.text.replace(/\*\*/g, '')}`)
      .join('\n\n');
    const body = encodeURIComponent(
      `Hi AskJane team,\n\nI was chatting with your assistant and would like to follow up.\n\n--- Chat transcript ---\n\n${transcript}\n`
    );
    const subject = encodeURIComponent('Chat follow-up — AskJane Assistant');
    window.open(
      `https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* ── Collapsed mini-card (shown when chat is closed) ── */}
      <AnimatePresence>
        {!open && (
          <motion.div
            key="mini-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ y: [0, -12, 0], opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 0.3 } }}
            className="absolute top-10 lg:top-24 right-0 lg:-right-8 bg-green-50 border border-primary/20 shadow-2xl rounded-2xl p-5 flex flex-col gap-3 z-20 w-64"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Bot size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground leading-tight">AskJane<br />Assistant</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Hi! I'm your AI assistant. Ask me anything about our services, team, or how we can help.
            </p>
            <button
              onClick={() => setOpen(true)}
              className="mt-2 w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              Chat Now <MessageSquareText size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Expanded chat window ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-4 lg:top-8 right-0 lg:-right-8 z-30 w-[340px] sm:w-[380px] flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-primary/15"
            style={{ height: '480px', background: '#fff' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-primary text-white flex-shrink-0">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold leading-tight">AskJane Assistant</p>
                <p className="text-[10px] text-white/70 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block" />
                  Online · Replies instantly
                </p>
              </div>
              <button
                onClick={emailTranscript}
                title="Email this conversation to our team"
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Mail size={17} />
              </button>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/20 transition-colors">
                <ChevronDown size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-secondary text-white rounded-br-sm'
                        : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm shadow-sm'
                    }`}
                  >
                    {renderText(msg.text)}
                  </div>
                  {/* Quick-reply chips */}
                  {msg.role === 'bot' && msg.followUps && msg.followUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.followUps.map((q) => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="text-[10px] font-semibold px-2.5 py-1 rounded-full border border-primary/30 text-primary bg-white hover:bg-primary hover:text-white transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex items-start">
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-primary/60"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex gap-2 px-3 py-3 border-t border-gray-100 bg-white flex-shrink-0">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything…"
                className="flex-1 text-xs rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition bg-gray-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary/90 disabled:opacity-40 transition-all flex-shrink-0"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
