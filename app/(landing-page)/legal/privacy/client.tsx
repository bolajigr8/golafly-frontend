"use client";

import React, { Suspense } from "react";
import { LegalHero } from "@/components/legal/hero";
import { LegalLayout } from "@/components/legal/layout";
import {
  LegalSection,
  LegalSubheading,
  LegalList,
  LegalContactCard,
  LegalLink,
} from "@/components/legal/section";
import { SidebarItem } from "@/components/legal/sidebar";

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "1-introduction", label: "1. Introduction" },
  { id: "2-who-we-are", label: "2. Who We Are" },
  { id: "3-info-collect", label: "3. Information We Collect" },
  { id: "4-how-we-use", label: "4. How We Use It" },
  { id: "5-legal-basis", label: "5. Legal Basis (GDPR)" },
  { id: "6-cookies", label: "6. Cookies & Tracking" },
  { id: "7-sharing", label: "7. Sharing Information" },
  { id: "8-international", label: "8. International Transfers" },
  { id: "9-retention", label: "9. Data Retention" },
  { id: "10-rights", label: "10. Your Rights" },
  { id: "11-security", label: "11. Data Security" },
  { id: "12-third-party", label: "12. Third-Party Links" },
  { id: "13-children", label: "13. Children's Privacy" },
  { id: "14-updates", label: "14. Policy Updates" },
  { id: "15-contact", label: "15. Contact" },
];

function PrivacyContent() {
  return (
    <>
      <LegalHero
        eyebrow="Legal · Data & privacy"
        title="Privacy"
        highlight="Policy"
        description="At Golafly, we are committed to protecting your personal data and respecting your privacy. This policy explains how we collect, use, and safeguard your information."
        lastUpdated="March 2026"
      />

      <LegalLayout
        sidebarTitle="Privacy Policy"
        sidebarItems={SIDEBAR_ITEMS}
        intro={
          <>
            <p>Welcome to Golafly.</p>
            <p>
              At Golafly, we are committed to protecting your personal data and
              respecting your privacy. This Privacy Policy explains how we
              collect, use, disclose, and safeguard your information when you
              visit our website. By using our platform, you agree to the terms
              of this Privacy Policy.
            </p>
          </>
        }
      >
        <LegalSection id="1-introduction" number="01" title="Introduction">
          <p>Welcome to Golafly.</p>
          <p>
            At Golafly, we are committed to protecting your personal data and
            respecting your privacy. This Privacy Policy explains how we
            collect, use, disclose, and safeguard your information when you
            visit our website.
          </p>
          <p>By using our platform, you agree to the terms of this Privacy Policy.</p>
        </LegalSection>

        <LegalSection id="2-who-we-are" number="02" title="Who We Are">
          <p>Golafly is a digital platform connecting:</p>
          <LegalList
            items={[
              "Football fans (tickets, travel, experiences)",
              "Players (opportunities, exposure)",
              "Scouts and academies (talent discovery)",
            ]}
          />
          <p>
            For the purposes of data protection laws, Golafly acts as a Data
            Controller.
          </p>
          <p>
            Contact:{" "}
            <LegalLink href="mailto:contact@golafly.com">
              contact@golafly.com
            </LegalLink>
          </p>
        </LegalSection>

        <LegalSection
          id="3-info-collect"
          number="03"
          title="Information We Collect"
        >
          <p>We may collect the following categories of personal data:</p>
          <LegalSubheading>a. Personal Information</LegalSubheading>
          <LegalList
            items={[
              "Full name",
              "Email address",
              "Phone number",
              "Date of birth (if required)",
            ]}
          />
          <LegalSubheading>b. Account Information</LegalSubheading>
          <LegalList
            items={["Login credentials", "Preferences and interests"]}
          />
          <LegalSubheading>c. Usage Data</LegalSubheading>
          <LegalList
            items={[
              "IP address",
              "Browser type",
              "Device information",
              "Pages visited and time spent",
            ]}
          />
          <LegalSubheading>d. Transaction Data (if applicable)</LegalSubheading>
          <LegalList
            items={[
              "Booking details",
              "Payment references (processed securely via third parties)",
            ]}
          />
        </LegalSection>

        <LegalSection
          id="4-how-we-use"
          number="04"
          title="How We Use Your Information"
        >
          <p>We use your data to:</p>
          <LegalList
            items={[
              "Provide and manage our services",
              "Process bookings and inquiries",
              "Personalize your experience",
              "Improve website performance and usability",
              "Communicate updates, offers, and support",
              "Ensure platform security and prevent fraud",
              "Comply with legal obligations",
            ]}
          />
        </LegalSection>

        <LegalSection
          id="5-legal-basis"
          number="05"
          title="Legal Basis for Processing (GDPR)"
        >
          <p>We process your data under the following legal bases:</p>
          <LegalList
            items={[
              <>
                <strong className="text-[#1A1C19] dark:text-white">Consent</strong>
                {" — "}when you subscribe to newsletters or marketing
              </>,
              <>
                <strong className="text-[#1A1C19] dark:text-white">
                  Contractual necessity
                </strong>
                {" — "}to deliver services you request
              </>,
              <>
                <strong className="text-[#1A1C19] dark:text-white">
                  Legal obligation
                </strong>
                {" — "}compliance with laws
              </>,
              <>
                <strong className="text-[#1A1C19] dark:text-white">
                  Legitimate interests
                </strong>
                {" — "}improving services and preventing fraud
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          id="6-cookies"
          number="06"
          title="Cookies and Tracking Technologies"
        >
          <p>Golafly uses cookies and similar technologies to:</p>
          <LegalList
            items={[
              "Enhance user experience",
              "Analyze website traffic",
              "Store preferences",
            ]}
          />
          <p>You can manage or disable cookies through your browser settings.</p>
        </LegalSection>

        <LegalSection id="7-sharing" number="07" title="Sharing Your Information">
          <p>We may share your data with:</p>
          <LegalList
            items={[
              "Trusted service providers (hosting, analytics, payment processors)",
              "Football partners (clubs, academies, event organizers)",
              "Legal authorities (if required by law)",
            ]}
          />
          <p>We do not sell your personal data.</p>
        </LegalSection>

        <LegalSection
          id="8-international"
          number="08"
          title="International Data Transfers"
        >
          <p>
            Your information may be transferred and stored outside the European
            Economic Area (EEA).
          </p>
          <p>We ensure appropriate safeguards are in place, such as:</p>
          <LegalList
            items={["Standard Contractual Clauses (SCCs)", "GDPR-compliant providers"]}
          />
        </LegalSection>

        <LegalSection id="9-retention" number="09" title="Data Retention">
          <p>We retain your personal data only as long as necessary to:</p>
          <LegalList
            items={[
              "Fulfill the purposes outlined in this policy",
              "Comply with legal obligations",
              "Resolve disputes",
            ]}
          />
        </LegalSection>

        <LegalSection id="10-rights" number="10" title="Your Rights (GDPR)">
          <p>Under GDPR, you have the right to:</p>
          <LegalList
            items={[
              "Access your data",
              "Correct inaccurate data",
              "Request deletion (\"Right to be forgotten\")",
              "Restrict or object to processing",
              "Data portability",
              "Withdraw consent at any time",
            ]}
          />
          <p>
            To exercise your rights, contact:{" "}
            <LegalLink href="mailto:contact@golafly.com">
              contact@golafly.com
            </LegalLink>
          </p>
        </LegalSection>

        <LegalSection id="11-security" number="11" title="Data Security">
          <p>
            We implement appropriate technical and organizational measures to
            protect your data, including:
          </p>
          <LegalList
            items={["Secure servers", "Encryption protocols", "Access controls"]}
          />
          <p>However, no system is 100% secure.</p>
        </LegalSection>

        <LegalSection id="12-third-party" number="12" title="Third-Party Links">
          <p>
            Our website may contain links to third-party platforms (e.g.,
            ticket providers, clubs).
          </p>
          <p>We are not responsible for their privacy practices.</p>
        </LegalSection>

        <LegalSection id="13-children" number="13" title="Children's Privacy">
          <p>
            Golafly does not knowingly collect personal data from children under
            16 without parental consent.
          </p>
        </LegalSection>

        <LegalSection id="14-updates" number="14" title="Updates to This Policy">
          <p>We may update this Privacy Policy from time to time.</p>
          <p>
            Updates will be posted on this page with a revised &ldquo;Effective
            Date.&rdquo;
          </p>
        </LegalSection>

        <LegalSection id="15-contact" number="15" title="Contact Us">
          <p>If you have any questions about this Privacy Policy or your data:</p>
          <LegalContactCard />
        </LegalSection>
      </LegalLayout>
    </>
  );
}

export default function PrivacyClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white dark:bg-black w-full" />}>
      <PrivacyContent />
    </Suspense>
  );
}
