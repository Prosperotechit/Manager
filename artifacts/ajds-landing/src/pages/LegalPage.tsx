import React from 'react';
import { useRoute, Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/sections/Navbar';

const EFFECTIVE_DATE = 'August 1, 2025';
const COMPANY = 'AskJane Digital Solutions';
const EMAIL = 'support@askjanedigitalsolutions.com';
const ADDRESS = '53 Keeler Court, Norwood, Ontario K0L 2V0, Canada';

type LegalDoc = 'privacy-policy' | 'terms-of-service' | 'security-overview';

const META: Record<LegalDoc, { title: string; subtitle: string }> = {
  'privacy-policy':    { title: 'Privacy Policy',    subtitle: 'How we collect, use, and protect your personal information.' },
  'terms-of-service':  { title: 'Terms of Service',  subtitle: 'The rules governing your use of our website and services.' },
  'security-overview': { title: 'Security Overview', subtitle: 'Our commitment to protecting your data and systems.' },
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-lg font-bold text-foreground mb-3 pb-2 border-b border-border">{title}</h2>
    <div className="text-sm text-muted-foreground leading-relaxed space-y-3">{children}</div>
  </div>
);

function PrivacyPolicy() {
  return (
    <>
      <p className="text-sm text-muted-foreground mb-10 leading-relaxed">
        <strong className="text-foreground">Effective Date:</strong> {EFFECTIVE_DATE}<br />
        {COMPANY} ("we", "us", or "our") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit our website or engage our services.
      </p>
      <Section title="1. Information We Collect">
        <p><strong className="text-foreground">Personal Information:</strong> Name, email address, phone number, company name, and job title — provided when you contact us, book a consultation, or fill in a form.</p>
        <p><strong className="text-foreground">Usage Data:</strong> IP address, browser type, pages visited, time spent on pages, and referring URLs, collected automatically via cookies and analytics tools.</p>
        <p><strong className="text-foreground">Communication Data:</strong> Emails, chat messages, and support tickets you send us.</p>
        <p><strong className="text-foreground">Business Data:</strong> Information you share during discovery calls, project engagements, or workshops, necessary to deliver our services.</p>
      </Section>
      <Section title="2. How We Use Your Information">
        <ul className="list-disc pl-5 space-y-1">
          <li>To respond to enquiries and provide requested services.</li>
          <li>To deliver, manage, and improve our AI and digital transformation solutions.</li>
          <li>To send service updates, project communications, and relevant company news (with your consent).</li>
          <li>To analyse website performance and user behaviour for continuous improvement.</li>
          <li>To comply with legal and regulatory obligations.</li>
          <li>To protect against fraud, security threats, and misuse of our systems.</li>
        </ul>
      </Section>
      <Section title="3. Legal Basis for Processing (GDPR / PIPEDA)">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Consent</strong> — for marketing communications and optional data collection.</li>
          <li><strong className="text-foreground">Contract</strong> — where processing is necessary to deliver services you have engaged us for.</li>
          <li><strong className="text-foreground">Legitimate Interests</strong> — to operate our business, improve our services, and prevent fraud.</li>
          <li><strong className="text-foreground">Legal Obligation</strong> — where required by applicable law.</li>
        </ul>
      </Section>
      <Section title="4. Sharing of Information">
        <p>We do not sell your personal information. We may share it with:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Service Providers:</strong> Trusted third-party vendors bound by data processing agreements.</li>
          <li><strong className="text-foreground">Professional Advisors:</strong> Lawyers, accountants, or auditors under confidentiality obligations.</li>
          <li><strong className="text-foreground">Legal Authorities:</strong> When required by law, court order, or to protect our legal rights.</li>
          <li><strong className="text-foreground">Business Transfers:</strong> In the event of a merger, acquisition, or asset sale, subject to equivalent privacy protections.</li>
        </ul>
      </Section>
      <Section title="5. Data Retention">
        <p>We retain personal data only as long as necessary for the purposes outlined in this policy or as required by law. Client project data is typically retained for 7 years for audit and legal purposes. You may request deletion at any time (subject to legal retention requirements).</p>
      </Section>
      <Section title="6. Your Rights">
        <ul className="list-disc pl-5 space-y-1">
          <li>Access the personal data we hold about you.</li>
          <li>Correct inaccurate or incomplete data.</li>
          <li>Request deletion of your data ("right to be forgotten").</li>
          <li>Restrict or object to certain processing activities.</li>
          <li>Data portability — receive your data in a structured, machine-readable format.</li>
          <li>Withdraw consent at any time without affecting prior processing.</li>
        </ul>
        <p>To exercise any of these rights, contact us at <strong className="text-foreground">{EMAIL}</strong>. We will respond within 30 days.</p>
      </Section>
      <Section title="7. Cookies">
        <p>We use essential, functional, and analytical cookies. Essential cookies are required for the site to operate. You may disable non-essential cookies through your browser settings, though this may affect functionality.</p>
      </Section>
      <Section title="8. International Transfers">
        <p>Your data may be processed outside Canada. Where this occurs, we ensure appropriate safeguards are in place consistent with PIPEDA, GDPR, and other applicable privacy laws.</p>
      </Section>
      <Section title="9. Children's Privacy">
        <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors.</p>
      </Section>
      <Section title="10. Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. Material changes will be notified via email or a prominent notice on our website.</p>
      </Section>
      <Section title="11. Contact Us">
        <p><strong className="text-foreground">{COMPANY}</strong><br />{ADDRESS}<br />Email: <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a></p>
      </Section>
    </>
  );
}

function TermsOfService() {
  return (
    <>
      <p className="text-sm text-muted-foreground mb-10 leading-relaxed">
        <strong className="text-foreground">Effective Date:</strong> {EFFECTIVE_DATE}<br />
        These Terms of Service govern your access to and use of {COMPANY}'s website, products, and professional services. By engaging our services or using our website, you agree to be bound by these Terms.
      </p>
      <Section title="1. Services"><p>{COMPANY} provides AI implementation, digital transformation, software development, data analytics, cloud infrastructure, automation, and consulting services. Specific deliverables, timelines, and pricing are outlined in a separate Statement of Work (SOW) or Service Agreement.</p></Section>
      <Section title="2. Eligibility"><p>You must be at least 18 years old and have legal authority to enter into a binding agreement on behalf of yourself or your organisation.</p></Section>
      <Section title="3. Engagement & Payment">
        <ul className="list-disc pl-5 space-y-1">
          <li>All engagements are governed by a signed SOW or proposal document.</li>
          <li>Payment terms are as specified in the SOW (typically net-30 unless otherwise agreed).</li>
          <li>Late payments may attract interest at 1.5% per month or the maximum rate permitted by law.</li>
          <li>AJDS reserves the right to suspend services for accounts more than 30 days overdue.</li>
          <li>All fees are exclusive of applicable taxes (GST/HST, VAT) unless stated otherwise.</li>
        </ul>
      </Section>
      <Section title="4. Intellectual Property">
        <p><strong className="text-foreground">Client Materials:</strong> You retain full ownership of all data, content, and materials you provide to AJDS.</p>
        <p><strong className="text-foreground">Deliverables:</strong> Upon full payment, ownership of custom deliverables transfers to you, except for AJDS's proprietary tools and frameworks, which are licensed on a non-exclusive basis.</p>
        <p><strong className="text-foreground">Pre-existing IP:</strong> AJDS retains all rights to its pre-existing intellectual property, tools, templates, and know-how.</p>
      </Section>
      <Section title="5. Confidentiality"><p>Both parties agree to keep confidential all non-public information shared during the engagement. This obligation survives termination for five (5) years.</p></Section>
      <Section title="6. Acceptable Use">
        <ul className="list-disc pl-5 space-y-1">
          <li>Violate any applicable law or regulation.</li>
          <li>Infringe the intellectual property rights of AJDS or any third party.</li>
          <li>Transmit malicious code, viruses, or harmful data.</li>
          <li>Attempt to gain unauthorised access to our systems or networks.</li>
          <li>Use our services to develop competing products without prior written consent.</li>
        </ul>
      </Section>
      <Section title="7. Warranties & Representations"><p>AJDS warrants that its services will be performed in a professional and workmanlike manner consistent with industry standards. THE WEBSITE AND FREE RESOURCES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND.</p></Section>
      <Section title="8. Limitation of Liability"><p>AJDS's total liability shall not exceed the total fees paid in the three (3) months preceding the claim. IN NO EVENT SHALL AJDS BE LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES.</p></Section>
      <Section title="9. Indemnification"><p>You agree to indemnify, defend, and hold harmless AJDS and its officers, directors, employees, and agents from any claims, losses, damages, and costs arising from your use of our services or breach of these Terms.</p></Section>
      <Section title="10. Termination"><p>Either party may terminate a service engagement with 30 days' written notice. AJDS may terminate immediately for material breach or non-payment. You will pay for all services rendered up to the termination date.</p></Section>
      <Section title="11. Dispute Resolution"><p>Parties agree to first attempt resolution through good-faith negotiation (30 days). Unresolved disputes shall be submitted to binding arbitration in Ontario, Canada, under the Arbitration Act, 1991.</p></Section>
      <Section title="12. Governing Law"><p>These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable therein.</p></Section>
      <Section title="13. Amendments"><p>We reserve the right to update these Terms at any time. Continued use of our services after notice of changes constitutes acceptance.</p></Section>
      <Section title="14. Contact"><p><strong className="text-foreground">{COMPANY}</strong><br />{ADDRESS}<br />Email: <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a></p></Section>
    </>
  );
}

function SecurityOverview() {
  return (
    <>
      <p className="text-sm text-muted-foreground mb-10 leading-relaxed">
        <strong className="text-foreground">Last Updated:</strong> {EFFECTIVE_DATE}<br />
        At {COMPANY}, security is foundational — not an afterthought. We apply enterprise-grade security practices across every engagement, platform, and internal operation.
      </p>
      <Section title="1. Our Security Philosophy"><p>We adopt a <strong className="text-foreground">Defence-in-Depth</strong> approach, layering multiple security controls across people, processes, and technology. Every solution follows the principle of <strong className="text-foreground">Least Privilege</strong>. Security is embedded from design through deployment.</p></Section>
      <Section title="2. Data Protection">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Encryption at Rest:</strong> All stored client data is encrypted using AES-256 or equivalent.</li>
          <li><strong className="text-foreground">Encryption in Transit:</strong> All communications are protected with TLS 1.2+ (preferably TLS 1.3).</li>
          <li><strong className="text-foreground">Data Minimisation:</strong> We collect and retain only the data strictly necessary for service delivery.</li>
          <li><strong className="text-foreground">Data Segregation:</strong> Client data is logically isolated to prevent cross-client exposure.</li>
          <li><strong className="text-foreground">Secure Deletion:</strong> Data is securely wiped upon contract termination per NIST 800-88 guidelines.</li>
        </ul>
      </Section>
      <Section title="3. Access Control">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Multi-Factor Authentication (MFA):</strong> Required for all internal systems and client-facing platforms.</li>
          <li><strong className="text-foreground">Role-Based Access Control (RBAC):</strong> Access is governed by job function and project scope.</li>
          <li><strong className="text-foreground">Privileged Access Management:</strong> Administrative access is tightly controlled, logged, and reviewed quarterly.</li>
          <li><strong className="text-foreground">Zero Standing Privilege:</strong> Elevated access is granted on-demand, time-bound, and fully audited.</li>
        </ul>
      </Section>
      <Section title="4. Infrastructure Security">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Cloud Security:</strong> Security-hardened configurations aligned to CIS Benchmarks on AWS, Azure, and GCP.</li>
          <li><strong className="text-foreground">Network Segmentation:</strong> Production environments are isolated with strict firewall rules.</li>
          <li><strong className="text-foreground">Intrusion Detection:</strong> Continuous monitoring via IDS/IPS and SIEM platforms.</li>
          <li><strong className="text-foreground">Vulnerability Management:</strong> Regular automated scanning and manual penetration testing.</li>
          <li><strong className="text-foreground">Patch Management:</strong> Critical security patches applied within 24–72 hours of release.</li>
        </ul>
      </Section>
      <Section title="5. Secure Development Practices">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Secure SDLC:</strong> Security requirements defined at project inception and reviewed at each stage.</li>
          <li><strong className="text-foreground">Code Reviews:</strong> All code undergoes peer review with security checklists.</li>
          <li><strong className="text-foreground">Static & Dynamic Analysis:</strong> Automated SAST and DAST tools integrated into CI/CD pipelines.</li>
          <li><strong className="text-foreground">Secrets Management:</strong> Credentials managed via vault-based systems (AWS Secrets Manager, HashiCorp Vault).</li>
        </ul>
      </Section>
      <Section title="6. AI & Data Security">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Training Data Governance:</strong> Client data used for model training is anonymised or pseudonymised where possible.</li>
          <li><strong className="text-foreground">Model Access Controls:</strong> AI endpoints are protected with authentication and rate limiting.</li>
          <li><strong className="text-foreground">Prompt Injection Defences:</strong> Input validation and output filtering applied to conversational AI systems.</li>
          <li><strong className="text-foreground">Bias & Safety Reviews:</strong> AI models undergo fairness and safety evaluations before deployment.</li>
        </ul>
      </Section>
      <Section title="7. Compliance & Certifications">
        <ul className="list-disc pl-5 space-y-1">
          <li>PIPEDA (Personal Information Protection and Electronic Documents Act)</li>
          <li>GDPR (General Data Protection Regulation)</li>
          <li>ISO/IEC 27001 principles</li>
          <li>NIST Cybersecurity Framework (CSF)</li>
          <li>OWASP Top 10</li>
          <li>SOC 2 Type II principles</li>
        </ul>
      </Section>
      <Section title="8. Incident Response">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Detection & Triage:</strong> Automated alerting; 24/7 on-call security response.</li>
          <li><strong className="text-foreground">Containment:</strong> Immediate isolation of affected systems.</li>
          <li><strong className="text-foreground">Client Notification:</strong> Affected clients notified within 72 hours of a confirmed breach.</li>
          <li><strong className="text-foreground">Post-Incident Review:</strong> Full incident report shared with affected clients within 14 days.</li>
        </ul>
      </Section>
      <Section title="9. Employee Security">
        <ul className="list-disc pl-5 space-y-1">
          <li>All employees and contractors undergo background checks prior to engagement.</li>
          <li>Security awareness training is mandatory at onboarding and annually thereafter.</li>
          <li>Workstations use endpoint protection, full-disk encryption, and remote-wipe capabilities.</li>
          <li>Access is immediately revoked upon employee departure.</li>
        </ul>
      </Section>
      <Section title="10. Business Continuity & Disaster Recovery">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Regular Backups:</strong> Client data backed up daily with geo-redundant copies.</li>
          <li><strong className="text-foreground">RTO/RPO Targets:</strong> Recovery Time Objective of 4 hours; Recovery Point Objective of 1 hour.</li>
          <li><strong className="text-foreground">DR Testing:</strong> Disaster recovery procedures tested at least annually.</li>
        </ul>
      </Section>
      <Section title="11. Responsible Disclosure">
        <p>Report security vulnerabilities to <strong className="text-foreground">{EMAIL}</strong>. We acknowledge within 48 hours and resolve validated critical issues within 14 days. We do not pursue legal action against good-faith security researchers.</p>
      </Section>
      <Section title="12. Contact Our Security Team">
        <p><strong className="text-foreground">{COMPANY} — Security Team</strong><br />{ADDRESS}<br />Email: <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a></p>
      </Section>
    </>
  );
}

export default function LegalPage() {
  const [, paramsPrivacy]   = useRoute('/legal/privacy-policy');
  const [, paramsTerms]     = useRoute('/legal/terms-of-service');
  const [, paramsSecurity]  = useRoute('/legal/security-overview');

  const slug: LegalDoc | null =
    paramsPrivacy   ? 'privacy-policy'   :
    paramsTerms     ? 'terms-of-service' :
    paramsSecurity  ? 'security-overview': null;

  if (!slug) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center gap-4">
        <p className="text-lg font-bold text-foreground">Page not found.</p>
        <Link href="/" className="text-primary font-semibold hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  const meta = META[slug];

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden" style={{
        background: 'linear-gradient(135deg, hsl(345,100%,96%) 0%, hsl(340,80%,93%) 60%, hsl(150,60%,95%) 100%)'
      }}>
        <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Legal</div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">{meta.title}</h1>
            <p className="text-lg text-foreground/70 font-medium max-w-2xl">{meta.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white flex-1">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-3xl">
          {slug === 'privacy-policy'   && <PrivacyPolicy />}
          {slug === 'terms-of-service' && <TermsOfService />}
          {slug === 'security-overview'&& <SecurityOverview />}
        </div>
      </section>

      {/* Footer strip */}
      <footer className="border-t border-border bg-muted py-6">
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} AskJane Digital Solutions</span>
          <Link href="/" className="hover:text-primary transition-colors font-medium">Return to Home</Link>
        </div>
      </footer>
    </div>
  );
}
