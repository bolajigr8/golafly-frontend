"use client";

import React, { Suspense } from "react";
import { LegalHero } from "@/components/legal/hero";
import { LegalLayout } from "@/components/legal/layout";
import {
  LegalSection,
  LegalSubheading,
  LegalList,
  LegalSubList,
  LegalContactCard,
} from "@/components/legal/section";
import { SidebarItem } from "@/components/legal/sidebar";

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "1-about", label: "1. About Golafly" },
  { id: "2-eligibility", label: "2. Eligibility" },
  { id: "3-account", label: "3. Account Registration" },
  { id: "4-services", label: "4. Services Overview" },
  { id: "5-bookings", label: "5. Bookings & Payments" },
  { id: "6-cancellations", label: "6. Cancellations & Refunds" },
  { id: "7-third-party", label: "7. Third-Party Services" },
  { id: "8-conduct", label: "8. User Conduct" },
  { id: "9-disclaimer", label: "9. Player & Scouting Disclaimer" },
  { id: "10-ip", label: "10. Intellectual Property" },
  { id: "11-liability", label: "11. Limitation of Liability" },
  { id: "12-force-majeure", label: "12. Force Majeure" },
  { id: "13-privacy", label: "13. Privacy & Data Protection" },
  { id: "14-modifications", label: "14. Modifications" },
  { id: "15-governing-law", label: "15. Governing Law" },
  { id: "16-contact", label: "16. Contact" },
];

function TermsContent() {
  return (
    <>
      <LegalHero
        eyebrow="Legal · Terms of use"
        title="Terms &"
        highlight="Conditions"
        description="Please read these terms carefully before using Golafly. They govern your use of our platform, including our website, mobile applications, and services."
        lastUpdated="March 2026"
      />

      <LegalLayout
        sidebarTitle="Terms of Use"
        sidebarItems={SIDEBAR_ITEMS}
        intro={
          <>
            <p>
              Welcome to Golafly. These Terms &amp; Conditions (&ldquo;Terms&rdquo;)
              govern your use of the Golafly platform, including our website,
              mobile applications, and services.
            </p>
            <p>
              By accessing or using Golafly, you agree to comply with and be
              bound by these Terms.
            </p>
          </>
        }
      >
        <LegalSection id="1-about" number="01" title="About Golafly">
          <p>Golafly is a global football platform that connects:</p>
          <LegalList
            items={[
              "Fans with football travel experiences, tickets, and packages",
              "Players with scouting, academy, and career opportunities",
              "Clubs, scouts, and partners through a verified network",
            ]}
          />
          <p>Golafly acts as:</p>
          <LegalList
            items={["A marketplace facilitator", "A service provider", "A technology platform"]}
          />
          <p>We do not own or operate all third-party services listed on the platform.</p>
        </LegalSection>

        <LegalSection id="2-eligibility" number="02" title="Eligibility">
          <p>To use Golafly, you must:</p>
          <LegalList
            items={["Be at least 18 years old, or", "Have parental/guardian consent"]}
          />
          <p>By using the platform, you confirm that:</p>
          <LegalList
            items={[
              "All information provided is accurate",
              "You have the legal capacity to enter into agreements",
            ]}
          />
        </LegalSection>

        <LegalSection id="3-account" number="03" title="Account Registration">
          <p>When creating an account:</p>
          <LegalList
            items={[
              "You are responsible for maintaining confidentiality of your login details",
              "You agree to accept responsibility for all activities under your account",
            ]}
          />
          <p>Golafly reserves the right to suspend or terminate accounts for:</p>
          <LegalList
            items={["Fraudulent activity", "Misuse of services", "Violation of these Terms"]}
          />
        </LegalSection>

        <LegalSection id="4-services" number="04" title="Services Overview">
          <p>Golafly provides access to:</p>
          <LegalSubheading>4.1 Fan Services</LegalSubheading>
          <LegalList items={["Match tickets", "Travel packages", "Football experiences"]} />
          <LegalSubheading>4.2 Player Services</LegalSubheading>
          <LegalList
            items={[
              "Scouting opportunities",
              "Trial access",
              "Player representation connections",
            ]}
          />
          <LegalSubheading>4.3 Partner &amp; Scout Services</LegalSubheading>
          <LegalList
            items={[
              "Talent discovery tools",
              "Player database access",
              "Collaboration opportunities",
            ]}
          />
          <p className="pt-2">
            All services may be subject to availability, eligibility, and
            additional terms.
          </p>
        </LegalSection>

        <LegalSection id="5-bookings" number="05" title="Bookings & Payments">
          <LegalSubheading>5.1 Pricing</LegalSubheading>
          <LegalList
            items={[
              "Prices are displayed in applicable currencies",
              "May include taxes and service fees unless stated otherwise",
            ]}
          />
          <LegalSubheading>5.2 Payments</LegalSubheading>
          <LegalList
            items={[
              "Payments must be completed at the time of booking",
              "Golafly uses secure third-party payment providers",
            ]}
          />
          <LegalSubheading>5.3 Confirmation</LegalSubheading>
          <p>A booking is confirmed only after:</p>
          <LegalList items={["Full payment is received", "Confirmation email is issued"]} />
        </LegalSection>

        <LegalSection id="6-cancellations" number="06" title="Cancellations & Refunds">
          <p>
            All cancellations and refunds are governed by the Golafly Refund
            Policy.
          </p>
          <p>Key principles:</p>
          <LegalList
            items={[
              "Some services (e.g., match tickets) may be non-refundable",
              <>
                Refund eligibility depends on:
                <LegalSubList
                  items={[
                    "Supplier policies",
                    "Timing of cancellation",
                    "Nature of the service",
                  ]}
                />
              </>,
            ]}
          />
          <p>Golafly reserves the right to:</p>
          <LegalList
            items={[
              "Charge cancellation fees",
              "Deny refunds where policy conditions are not met",
            ]}
          />
        </LegalSection>

        <LegalSection id="7-third-party" number="07" title="Third-Party Services">
          <p>Golafly may offer services provided by third parties, including:</p>
          <LegalList
            items={[
              "Travel providers",
              "Event organizers",
              "Football clubs and academies",
            ]}
          />
          <p>Golafly:</p>
          <LegalList
            items={[
              "Is not responsible for third-party performance",
              "Does not guarantee availability or quality of third-party services",
            ]}
          />
          <p>Users agree that:</p>
          <LegalList
            items={[
              "Third-party terms may apply",
              "Liability rests with the third-party provider where applicable",
            ]}
          />
        </LegalSection>

        <LegalSection id="8-conduct" number="08" title="User Conduct">
          <p>You agree not to:</p>
          <LegalList
            items={[
              "Use Golafly for unlawful purposes",
              "Provide false or misleading information",
              "Attempt to disrupt or hack the platform",
              "Resell tickets or services without authorization",
              "Harass or abuse other users",
            ]}
          />
          <p>Violation may result in:</p>
          <LegalList items={["Account suspension", "Legal action"]} />
        </LegalSection>

        <LegalSection id="9-disclaimer" number="09" title="Player & Scouting Disclaimer">
          <p>Golafly does not guarantee:</p>
          <LegalList
            items={["Selection by clubs or scouts", "Professional contracts", "Trial outcomes"]}
          />
          <p>Golafly provides:</p>
          <LegalList
            items={["Access to opportunities", "Visibility within the football ecosystem"]}
          />
          <p>Final decisions are made solely by:</p>
          <LegalList items={["Clubs", "Scouts", "Academies"]} />
        </LegalSection>

        <LegalSection id="10-ip" number="10" title="Intellectual Property">
          <p>All content on Golafly, including:</p>
          <LegalList
            items={["Logos", "Branding", "Platform design", "Content and data"]}
          />
          <p>Is owned or licensed by Golafly.</p>
          <p>You may not:</p>
          <LegalList items={["Copy, reproduce, or distribute content without permission"]} />
        </LegalSection>

        <LegalSection id="11-liability" number="11" title="Limitation of Liability">
          <p>To the maximum extent permitted by law, Golafly is not liable for:</p>
          <LegalList
            items={[
              "Indirect or consequential losses",
              "Loss of opportunities (e.g., player selection)",
              "Travel disruptions or event cancellations",
              "Third-party failures",
            ]}
          />
          <p>Total liability (if applicable) is limited to:</p>
          <LegalList items={["The amount paid for the specific service"]} />
        </LegalSection>

        <LegalSection id="12-force-majeure" number="12" title="Force Majeure">
          <p>Golafly is not responsible for delays or failures caused by:</p>
          <LegalList
            items={[
              "Natural disasters",
              "Government restrictions",
              "Pandemics",
              "Strikes or unforeseen events",
            ]}
          />
        </LegalSection>

        <LegalSection id="13-privacy" number="13" title="Privacy & Data Protection">
          <p>
            Your use of Golafly is also governed by our Privacy Policy, which
            explains:
          </p>
          <LegalList
            items={[
              "How we collect and use data",
              "Your rights under applicable data protection laws (e.g., GDPR)",
            ]}
          />
        </LegalSection>

        <LegalSection id="14-modifications" number="14" title="Modifications to Terms">
          <p>Golafly may update these Terms at any time.</p>
          <p>Users will be notified via:</p>
          <LegalList
            items={["Website updates", "Email notifications (where applicable)"]}
          />
          <p>
            Continued use of the platform constitutes acceptance of updated
            Terms.
          </p>
        </LegalSection>

        <LegalSection id="15-governing-law" number="15" title="Governing Law">
          <p>These Terms are governed by:</p>
          <LegalList
            items={[
              "Applicable international laws",
              "Local regulations depending on the user's jurisdiction",
            ]}
          />
          <p>Disputes may be resolved through:</p>
          <LegalList items={["Arbitration or courts of competent jurisdiction"]} />
        </LegalSection>

        <LegalSection id="16-contact" number="16" title="Contact Information">
          <p>For any questions regarding these Terms:</p>
          <LegalContactCard />
        </LegalSection>
      </LegalLayout>
    </>
  );
}

export default function TermsClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white dark:bg-black w-full" />}>
      <TermsContent />
    </Suspense>
  );
}
