import React from 'react';
import { Network, Code2, Cloud, BarChart3, CheckCircle2 } from 'lucide-react';

export interface Service {
  slug: string;
  icon: React.ReactNode;
  iconColor: string;
  title: string;
  tagline: string;
  description: string;
  detail: string[];
  benefits: string[];
  deliverables: string[];
  cta: string;
}

export const services: Service[] = [
  {
    slug: 'ai-solutions',
    icon: <Network size={32} strokeWidth={2} />,
    iconColor: 'text-secondary',
    title: 'AI Solutions',
    tagline: 'Custom AI models and tools that enhance productivity and unlock new opportunities.',
    description:
      'We work with your leadership and technical teams to design a clear, actionable AI roadmap aligned to your organisation\'s goals. From identifying the highest-impact use cases to selecting the right models and infrastructure, we handle the full implementation — not just the advice.',
    detail: [
      'Artificial intelligence is no longer a future concept — it is a present-day competitive advantage. At AskJane Digital Solutions, we go beyond off-the-shelf AI tools to build custom models, pipelines, and intelligent applications tailored to your specific context, industry, and data.',
      'Our AI engagement typically begins with a Discovery & Feasibility phase where we audit your data, map your processes, and identify where AI can deliver the highest measurable return. We then move into model design and training — leveraging the latest approaches in machine learning, large language models, and computer vision as appropriate — before deploying to production with full monitoring and governance in place.',
      'We don\'t hand over a model and walk away. Our team embeds support, continuous improvement, and staff upskilling into every AI engagement so your organisation builds real internal capability alongside the technology.',
    ],
    benefits: [
      'Reduce manual effort with intelligent automation of repetitive tasks',
      'Surface insights from data that would otherwise go unnoticed',
      'Accelerate decision-making with AI-assisted recommendations',
      'Scale operations without scaling headcount',
      'Build a defensible AI capability that compounds over time',
    ],
    deliverables: [
      'AI use-case assessment & prioritisation report',
      'Custom ML/AI model development & training',
      'Production deployment with monitoring dashboards',
      'Staff training & capability-building workshops',
      'Ongoing optimisation & model retraining support',
    ],
    cta: 'Start your AI journey',
  },
  {
    slug: 'software-development',
    icon: <Code2 size={32} strokeWidth={2} />,
    iconColor: 'text-primary',
    title: 'Software Development',
    tagline: 'Scalable web and mobile applications built for performance and growth.',
    description:
      'Off-the-shelf software rarely fits the complexity of your organisation. We build tailored web and mobile applications from the ground up — designed around your workflows, integrated with your existing systems, and built to scale.',
    detail: [
      'Every organisation has processes, rules, and relationships that packaged software cannot fully accommodate. We specialise in building bespoke digital products — from patient portals and citizen-facing government platforms to internal dashboards, e-commerce systems, and operational tools — that fit your exact requirements rather than forcing your team to adapt to a product designed for someone else.',
      'Our software development process follows modern engineering best practices: agile delivery in short sprints, continuous integration and deployment, automated testing, and rigorous code review. You have visibility at every stage — not just at handover.',
      'We build with longevity in mind. That means clean, well-documented codebases, sensible architectural choices that won\'t lock you in, and a handover process that leaves your in-house team empowered to maintain and extend the product independently.',
    ],
    benefits: [
      'Software that fits your workflows perfectly — not the other way around',
      'Faster time-to-market with agile, iterative delivery',
      'Seamless integration with your existing systems and data',
      'High-performance, accessible interfaces for any device',
      'Maintainable codebases your team can own long-term',
    ],
    deliverables: [
      'Full-stack web application development (React, Node.js, Python, and more)',
      'iOS & Android mobile application development',
      'API design, development & documentation',
      'System integration & third-party API connections',
      'QA testing, performance optimisation & deployment',
    ],
    cta: 'Build your product with us',
  },
  {
    slug: 'cloud-infrastructure',
    icon: <Cloud size={32} strokeWidth={2} />,
    iconColor: 'text-secondary',
    title: 'Cloud & Infrastructure',
    tagline: 'Secure, scalable, and cost-effective cloud solutions for the future.',
    description:
      'We design and deploy robust cloud architectures that form the foundation of modern digital businesses. Whether you are migrating from on-premise servers or optimising your current cloud footprint, we ensure your infrastructure is secure, scalable, and cost-efficient.',
    detail: [
      'Your infrastructure is the foundation everything else runs on. A poorly architected cloud environment creates performance bottlenecks, security vulnerabilities, and runaway costs. We design cloud environments that are right-sized, secure by default, and built to grow — whether you are running on AWS, Azure, or Google Cloud.',
      'Our cloud work covers the full spectrum: greenfield architecture design, complex lift-and-shift migrations, cloud-native re-architecture, DevOps culture and tooling (CI/CD, containerisation, Kubernetes), and ongoing cost optimisation. We are cloud-agnostic and will always recommend the platform that best fits your requirements, not the one that generates the most vendor revenue.',
      'Security is never an afterthought in our cloud engagements. Every environment we build follows the principle of least privilege, with encryption at rest and in transit, audit logging, automated vulnerability scanning, and disaster recovery planning built in from day one.',
    ],
    benefits: [
      'Reliable, high-availability infrastructure with guaranteed uptime SLAs',
      'Elastic scalability — handle traffic spikes without manual intervention',
      'Significant cost reduction through right-sizing and reserved capacity planning',
      'Enterprise-grade security with continuous compliance monitoring',
      'Faster deployments through automated CI/CD pipelines',
    ],
    deliverables: [
      'Cloud architecture design & review',
      'Cloud migration planning & execution (AWS, Azure, GCP)',
      'Infrastructure-as-Code (Terraform, CloudFormation)',
      'Kubernetes/container orchestration setup',
      'Security hardening, monitoring & disaster recovery planning',
    ],
    cta: 'Modernise your infrastructure',
  },
  {
    slug: 'consulting-advisory',
    icon: <BarChart3 size={32} strokeWidth={2} />,
    iconColor: 'text-primary',
    title: 'Consulting & Advisory',
    tagline: 'Expert guidance to help you innovate, transform, and stay ahead.',
    description:
      'Technology changes rapidly, and making the right strategic choices is critical. Our advisory services provide executive-level guidance on digital transformation, technology selection, and innovation strategy.',
    detail: [
      'Not every engagement needs to start with writing code. Sometimes the most valuable thing we can do is sit with your leadership team, understand your business deeply, and help you make better decisions about where to invest, what to build, and what to avoid. That is what our consulting and advisory practice is designed to do.',
      'We bring an outside-in perspective shaped by working across industries — healthcare, finance, government, retail, education, and more. We understand the technology landscape, but we also understand organisations, change management, and the gap between a great idea and a successful implementation. Our advisory work bridges that gap.',
      'Engagements range from a focused two-week technology audit to an ongoing fractional CTO or digital transformation advisory relationship. We are independent and objective — our only incentive is to give you advice that genuinely serves your goals, not advice that creates more consulting work for us.',
    ],
    benefits: [
      'Independent, unbiased technology strategy you can trust',
      'Avoid costly mistakes before they are built',
      'Executive-ready recommendations backed by deep technical expertise',
      'Accelerated decision-making with frameworks proven across industries',
      'Fractional CTO capability without the full-time executive cost',
    ],
    deliverables: [
      'Digital maturity assessment & gap analysis',
      'Technology strategy & investment roadmap',
      'Vendor selection & procurement advisory',
      'AI & data readiness evaluation',
      'Ongoing fractional CTO / strategic advisory retainer',
    ],
    cta: 'Talk to our advisors',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug);
}
