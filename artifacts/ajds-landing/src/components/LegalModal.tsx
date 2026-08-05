import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export type LegalDoc = 'privacy' | 'terms' | 'security';

interface Props {
  doc: LegalDoc | null;
  onClose: () => void;
}

// ─── Document content ────────────────────────────────────────────────────────

const EFFECTIVE_DATE = 'August 1, 2025';
const COMPANY = 'AskJane Digital Solutions';
const EMAIL = 'support@askjanedigitalsolutions.com';
const ADDRESS = '53 Keeler Court, Norwood, Ontario K0L 2V0, Canada';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-8">
    <h2 className="text-base font-bold text-foreground mb-3 pb-2 border-b border-border">{title}</h2>
    <div className="text-sm text-muted-foreground leading-relaxed space-y-3">{children}</div>
  </div>
);

function PrivacyPolicy() {
  return (
    <>
      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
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
        <p>We process your data on the following legal grounds:</p>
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
          <li><strong className="text-foreground">Service Providers:</strong> Trusted third-party vendors (e.g. cloud hosting, analytics, CRM) bound by data processing agreements.</li>
          <li><strong className="text-foreground">Professional Advisors:</strong> Lawyers, accountants, or auditors under confidentiality obligations.</li>
          <li><strong className="text-foreground">Legal Authorities:</strong> When required by law, court order, or to protect our legal rights.</li>
          <li><strong className="text-foreground">Business Transfers:</strong> In the event of a merger, acquisition, or asset sale, subject to equivalent privacy protections.</li>
        </ul>
      </Section>

      <Section title="5. Data Retention">
        <p>We retain personal data only as long as necessary for the purposes outlined in this policy or as required by law. Client project data is typically retained for 7 years for audit and legal purposes. You may request deletion at any time (subject to legal retention requirements).</p>
      </Section>

      <Section title="6. Your Rights">
        <p>Depending on your jurisdiction, you may have the right to:</p>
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
        <p>We use essential, functional, and analytical cookies. Essential cookies are required for the site to operate. You may disable non-essential cookies through your browser settings, though this may affect functionality. A full cookie list is available on request.</p>
      </Section>

      <Section title="8. International Transfers">
        <p>Your data may be processed outside Canada. Where this occurs, we ensure appropriate safeguards are in place (e.g. Standard Contractual Clauses or equivalent mechanisms) consistent with PIPEDA, GDPR, and other applicable privacy laws.</p>
      </Section>

      <Section title="9. Children's Privacy">
        <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe a minor has provided us with data, please contact us immediately.</p>
      </Section>

      <Section title="10. Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. Material changes will be notified via email or a prominent notice on our website. Continued use of our services after changes constitutes acceptance of the revised policy.</p>
      </Section>

      <Section title="11. Contact Us">
        <p>For privacy-related enquiries or complaints:<br />
          <strong className="text-foreground">{COMPANY}</strong><br />
          {ADDRESS}<br />
          Email: <strong className="text-foreground">{EMAIL}</strong>
        </p>
      </Section>
    </>
  );
}

function TermsOfService() {
  return (
    <>
      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
        <strong className="text-foreground">Effective Date:</strong> {EFFECTIVE_DATE}<br />
        These Terms of Service ("Terms") govern your access to and use of {COMPANY}'s ("AJDS", "we", "us") website, products, and professional services. By engaging our services or using our website, you agree to be bound by these Terms.
      </p>

      <Section title="1. Services">
        <p>AJDS provides AI implementation, digital transformation, software development, data analytics, cloud infrastructure, automation, and consulting services. Specific deliverables, timelines, and pricing for each engagement are outlined in a separate Statement of Work (SOW) or Service Agreement signed between the parties.</p>
      </Section>

      <Section title="2. Eligibility">
        <p>You must be at least 18 years old and have the legal authority to enter into a binding agreement on behalf of yourself or your organisation. By accepting these Terms, you represent that you meet these requirements.</p>
      </Section>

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
        <p><strong className="text-foreground">Deliverables:</strong> Upon full payment, ownership of custom deliverables specified in the SOW transfers to you, except for AJDS's proprietary tools, frameworks, and methodologies embedded therein, which are licensed (not sold) to you on a non-exclusive basis.</p>
        <p><strong className="text-foreground">Pre-existing IP:</strong> AJDS retains all rights to its pre-existing intellectual property, tools, templates, and know-how.</p>
      </Section>

      <Section title="5. Confidentiality">
        <p>Both parties agree to keep confidential all non-public information shared during the engagement. This obligation survives termination of the agreement for a period of five (5) years. Confidential information does not include information that is publicly known, independently developed, or required to be disclosed by law.</p>
      </Section>

      <Section title="6. Acceptable Use">
        <p>When using our website or services, you agree not to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Violate any applicable law or regulation.</li>
          <li>Infringe the intellectual property rights of AJDS or any third party.</li>
          <li>Transmit malicious code, viruses, or harmful data.</li>
          <li>Attempt to gain unauthorised access to our systems or networks.</li>
          <li>Use our services to develop competing products without prior written consent.</li>
          <li>Misrepresent your identity or affiliation.</li>
        </ul>
      </Section>

      <Section title="7. Warranties & Representations">
        <p>AJDS warrants that its services will be performed in a professional and workmanlike manner consistent with industry standards. THE WEBSITE AND ANY FREE RESOURCES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. AJDS DOES NOT WARRANT UNINTERRUPTED OR ERROR-FREE OPERATION OF ITS WEBSITE.</p>
      </Section>

      <Section title="8. Limitation of Liability">
        <p>To the maximum extent permitted by law, AJDS's total liability for any claim arising out of or related to these Terms or any engagement shall not exceed the total fees paid by you to AJDS in the three (3) months preceding the claim. IN NO EVENT SHALL AJDS BE LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES.</p>
      </Section>

      <Section title="9. Indemnification">
        <p>You agree to indemnify, defend, and hold harmless AJDS and its officers, directors, employees, and agents from any claims, losses, damages, and costs (including reasonable legal fees) arising from your use of our services, your breach of these Terms, or your violation of any third-party rights.</p>
      </Section>

      <Section title="10. Termination">
        <p>Either party may terminate a service engagement with 30 days' written notice. AJDS may terminate immediately for material breach, non-payment, or conduct harmful to our reputation or operations. Upon termination, you will pay for all services rendered up to the termination date.</p>
      </Section>

      <Section title="11. Dispute Resolution">
        <p>Parties agree to first attempt resolution through good-faith negotiation (30 days). If unresolved, disputes shall be submitted to binding arbitration in Ontario, Canada, under the Arbitration Act, 1991. Nothing prevents either party from seeking injunctive relief in a court of competent jurisdiction.</p>
      </Section>

      <Section title="12. Governing Law">
        <p>These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable therein, without regard to conflict of law principles.</p>
      </Section>

      <Section title="13. Amendments">
        <p>We reserve the right to update these Terms at any time. Continued use of our website or services after notice of changes constitutes acceptance. For active engagements, material changes to Terms require mutual written agreement.</p>
      </Section>

      <Section title="14. Contact">
        <p>
          <strong className="text-foreground">{COMPANY}</strong><br />
          {ADDRESS}<br />
          Email: <strong className="text-foreground">{EMAIL}</strong>
        </p>
      </Section>
    </>
  );
}

function SecurityOverview() {
  return (
    <>
      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
        <strong className="text-foreground">Last Updated:</strong> {EFFECTIVE_DATE}<br />
        At {COMPANY}, security is foundational — not an afterthought. We apply enterprise-grade security practices across every engagement, platform, and internal operation to protect client data and ensure the integrity of the solutions we deliver.
      </p>

      <Section title="1. Our Security Philosophy">
        <p>We adopt a <strong className="text-foreground">Defence-in-Depth</strong> approach, layering multiple security controls across people, processes, and technology. Every solution we build follows the principle of <strong className="text-foreground">Least Privilege</strong> — granting only the minimum access necessary to perform a function. Security is embedded from design through deployment.</p>
      </Section>

      <Section title="2. Data Protection">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Encryption at Rest:</strong> All stored client data is encrypted using AES-256 or equivalent standards.</li>
          <li><strong className="text-foreground">Encryption in Transit:</strong> All communications are protected with TLS 1.2+ (preferably TLS 1.3).</li>
          <li><strong className="text-foreground">Data Minimisation:</strong> We collect and retain only the data strictly necessary for service delivery.</li>
          <li><strong className="text-foreground">Data Segregation:</strong> Client data is logically isolated to prevent cross-client exposure.</li>
          <li><strong className="text-foreground">Secure Deletion:</strong> Data is securely wiped upon contract termination in accordance with NIST 800-88 guidelines.</li>
        </ul>
      </Section>

      <Section title="3. Access Control">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Multi-Factor Authentication (MFA):</strong> Required for all internal systems and client-facing platforms.</li>
          <li><strong className="text-foreground">Role-Based Access Control (RBAC):</strong> Access to systems and data is governed by job function and project scope.</li>
          <li><strong className="text-foreground">Privileged Access Management:</strong> Administrative access is tightly controlled, logged, and reviewed quarterly.</li>
          <li><strong className="text-foreground">Zero Standing Privilege:</strong> Temporary elevated access is granted on-demand, time-bound, and fully audited.</li>
          <li><strong className="text-foreground">Single Sign-On (SSO):</strong> Where supported, SSO is enforced to centralise identity management.</li>
        </ul>
      </Section>

      <Section title="4. Infrastructure Security">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Cloud Security:</strong> We leverage leading cloud providers (AWS, Azure, GCP) with security-hardened configurations aligned to CIS Benchmarks.</li>
          <li><strong className="text-foreground">Network Segmentation:</strong> Production environments are isolated from development and staging with strict firewall rules.</li>
          <li><strong className="text-foreground">Intrusion Detection:</strong> Continuous monitoring via IDS/IPS systems and SIEM platforms for anomalous activity.</li>
          <li><strong className="text-foreground">Vulnerability Management:</strong> Regular automated scanning and manual penetration testing of all production systems.</li>
          <li><strong className="text-foreground">Patch Management:</strong> Critical security patches are applied within 24–72 hours of release.</li>
          <li><strong className="text-foreground">DDoS Protection:</strong> Rate limiting and CDN-level DDoS mitigation are standard for all hosted solutions.</li>
        </ul>
      </Section>

      <Section title="5. Secure Development Practices">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Secure SDLC:</strong> Security requirements are defined at project inception and reviewed at each development stage.</li>
          <li><strong className="text-foreground">Code Reviews:</strong> All code undergoes peer review with security checklists before merging.</li>
          <li><strong className="text-foreground">Static & Dynamic Analysis:</strong> Automated SAST and DAST tools are integrated into CI/CD pipelines.</li>
          <li><strong className="text-foreground">Dependency Auditing:</strong> Third-party libraries are continuously scanned for known vulnerabilities (CVEs).</li>
          <li><strong className="text-foreground">Secrets Management:</strong> API keys, credentials, and secrets are never hardcoded; managed via vault-based systems (e.g. AWS Secrets Manager, HashiCorp Vault).</li>
        </ul>
      </Section>

      <Section title="6. AI & Data Security">
        <p>Given our focus on AI solutions, we apply additional controls specific to AI/ML systems:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Training Data Governance:</strong> Client data used for model training is anonymised or pseudonymised where possible, and never used across client boundaries.</li>
          <li><strong className="text-foreground">Model Access Controls:</strong> AI model endpoints are protected with authentication and rate limiting.</li>
          <li><strong className="text-foreground">Prompt Injection Defences:</strong> For conversational AI systems, input validation and output filtering are applied to prevent adversarial manipulation.</li>
          <li><strong className="text-foreground">Bias & Safety Reviews:</strong> AI models undergo fairness and safety evaluations before deployment.</li>
        </ul>
      </Section>

      <Section title="7. Compliance & Certifications">
        <p>Our security practices are aligned with the following frameworks and regulations:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>PIPEDA (Personal Information Protection and Electronic Documents Act)</li>
          <li>GDPR (General Data Protection Regulation) — for EU data subjects</li>
          <li>ISO/IEC 27001 principles (information security management)</li>
          <li>NIST Cybersecurity Framework (CSF)</li>
          <li>OWASP Top 10 (application security)</li>
          <li>SOC 2 Type II principles (for hosted solutions)</li>
        </ul>
      </Section>

      <Section title="8. Incident Response">
        <p>We maintain a documented Incident Response Plan (IRP) with the following stages:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Detection & Triage:</strong> Automated alerting for anomalous events; 24/7 on-call security response.</li>
          <li><strong className="text-foreground">Containment:</strong> Immediate isolation of affected systems to limit blast radius.</li>
          <li><strong className="text-foreground">Client Notification:</strong> Affected clients are notified within 72 hours of a confirmed breach, in line with PIPEDA and GDPR requirements.</li>
          <li><strong className="text-foreground">Remediation:</strong> Root cause analysis, patch deployment, and control improvements.</li>
          <li><strong className="text-foreground">Post-Incident Review:</strong> Full incident report shared with affected clients within 14 days.</li>
        </ul>
      </Section>

      <Section title="9. Employee Security">
        <ul className="list-disc pl-5 space-y-1">
          <li>All employees and contractors undergo background checks prior to engagement.</li>
          <li>Security awareness training is mandatory at onboarding and conducted annually.</li>
          <li>Employees sign NDAs and data handling agreements before accessing any client data.</li>
          <li>Workstations use endpoint protection, full-disk encryption, and remote-wipe capabilities.</li>
          <li>Access is immediately revoked upon employee departure.</li>
        </ul>
      </Section>

      <Section title="10. Business Continuity & Disaster Recovery">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-foreground">Regular Backups:</strong> Client data is backed up daily with geo-redundant copies.</li>
          <li><strong className="text-foreground">RTO/RPO Targets:</strong> Recovery Time Objective of 4 hours and Recovery Point Objective of 1 hour for critical systems.</li>
          <li><strong className="text-foreground">DR Testing:</strong> Disaster recovery procedures are tested at least annually.</li>
        </ul>
      </Section>

      <Section title="11. Responsible Disclosure">
        <p>If you discover a security vulnerability in our systems or solutions, we encourage responsible disclosure. Please report findings to <strong className="text-foreground">{EMAIL}</strong> with a description of the issue and steps to reproduce. We commit to acknowledging reports within 48 hours and resolving validated critical issues within 14 days. We do not pursue legal action against good-faith security researchers.</p>
      </Section>

      <Section title="12. Contact Our Security Team">
        <p>
          <strong className="text-foreground">{COMPANY} — Security Team</strong><br />
          {ADDRESS}<br />
          Email: <strong className="text-foreground">{EMAIL}</strong>
        </p>
      </Section>
    </>
  );
}

// ─── Modal shell ──────────────────────────────────────────────────────────────

const DOC_META: Record<LegalDoc, { title: string; subtitle: string }> = {
  privacy:  { title: 'Privacy Policy',    subtitle: 'How we collect, use, and protect your personal information.' },
  terms:    { title: 'Terms of Service',  subtitle: 'The rules governing your use of our website and services.' },
  security: { title: 'Security Overview', subtitle: 'Our commitment to protecting your data and systems.' },
};

export default function LegalModal({ doc, onClose }: Props) {
  // Close on Escape key
  useEffect(() => {
    if (!doc) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [doc, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (doc) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [doc]);

  return (
    <AnimatePresence>
      {doc && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            key="panel"
            className="fixed inset-x-4 top-[5vh] bottom-[5vh] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl z-50 flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between px-8 py-6 border-b border-border bg-white flex-shrink-0">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Legal</div>
                <h2 className="text-2xl font-extrabold text-foreground">{DOC_META[doc].title}</h2>
                <p className="text-sm text-muted-foreground mt-1">{DOC_META[doc].subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="ml-4 mt-1 p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground hover:text-foreground flex-shrink-0"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-8 py-8">
              {doc === 'privacy'  && <PrivacyPolicy />}
              {doc === 'terms'    && <TermsOfService />}
              {doc === 'security' && <SecurityOverview />}
            </div>

            {/* Footer bar */}
            <div className="px-8 py-4 border-t border-border bg-muted/40 flex items-center justify-between flex-shrink-0">
              <p className="text-xs text-muted-foreground">
                Questions? Contact us at <a href={`mailto:${EMAIL}`} className="text-primary font-medium hover:underline">{EMAIL}</a>
              </p>
              <button
                onClick={onClose}
                className="text-xs font-bold px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
