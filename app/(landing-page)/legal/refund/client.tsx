"use client";

import React, { Suspense } from "react";
import { LegalHero } from "@/components/legal/hero";
import { LegalLayout } from "@/components/legal/layout";
import {
  LegalSection,
  LegalSubheading,
  LegalList,
  LegalContactCard,
} from "@/components/legal/section";
import { SidebarItem } from "@/components/legal/sidebar";

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "1-overview", label: "1. Overview" },
  { id: "2-general-principles", label: "2. General Principles" },
  { id: "3-match-tickets", label: "3. Match Tickets" },
  { id: "4-travel-packages", label: "4. Travel Packages" },
  { id: "5-scouting", label: "5. Scouting Services" },
  { id: "6-academy", label: "6. Academy Camps & Events" },
  { id: "7-subscriptions", label: "7. Subscriptions" },
  { id: "8-failed-transactions", label: "8. Failed / Duplicate Charges" },
  { id: "9-force-majeure", label: "9. Exceptional Circumstances" },
  { id: "10-process", label: "10. Refund Process" },
  { id: "11-currency", label: "11. Currency & Fees" },
  { id: "12-fraud", label: "12. Fraud & Abuse" },
  { id: "13-contact", label: "13. Contact" },
  { id: "14-updates", label: "14. Policy Updates" },
];

function RefundContent() {
  return (
    <>
      <LegalHero
        eyebrow="Legal · Refunds"
        title="Refund"
        highlight="Policy"
        description="Please read this refund policy carefully to understand the conditions regarding purchases on Golafly."
        lastUpdated="March 2026"
      />

      <LegalLayout
        sidebarTitle="Refund Policy"
        sidebarItems={SIDEBAR_ITEMS}
        intro={
          <>
            <p>
              Golafly operates as a global football platform offering match
              tickets, travel packages, scouting services, academy programs,
              and related experiences. Due to the nature of these services —
              many of which involve third-party providers — this Refund Policy
              defines the conditions under which refunds may be granted.
            </p>
            <p>
              By purchasing through Golafly, customers agree to the terms
              outlined below.
            </p>
          </>
        }
      >
        <LegalSection id="1-overview" number="01" title="Overview">
          <p>
            Golafly operates as a global football platform offering match
            tickets, travel packages, scouting services, academy programs, and
            related experiences. Due to the nature of these services — many of
            which involve third-party providers — this Refund Policy defines
            the conditions under which refunds may be granted.
          </p>
          <p>
            By purchasing through Golafly, customers agree to the terms outlined
            below.
          </p>
        </LegalSection>

        <LegalSection
          id="2-general-principles"
          number="02"
          title="General Refund Principles"
        >
          <LegalList
            items={[
              "Refund eligibility depends on the type of product or service purchased.",
              "Certain services are non-refundable due to supplier constraints.",
              "When applicable, refunds are processed using the original payment method.",
              "Refund timelines may vary depending on banking providers and partners.",
            ]}
          />
        </LegalSection>

        <LegalSection
          id="3-match-tickets"
          number="03"
          title="Match Tickets (Football Events)"
        >
          <p>All ticket sales are final and non-refundable, unless:</p>
          <LegalList
            items={[
              "The event is cancelled (not postponed), or",
              "Refund is explicitly allowed by the event organizer.",
            ]}
          />
          <p>
            If a match is rescheduled, tickets remain valid for the new date.
            No refund will be issued.
          </p>
          <p>In case of event cancellation:</p>
          <LegalList
            items={[
              "Refunds will be processed after Golafly receives funds from the organizer or supplier.",
            ]}
          />
        </LegalSection>

        <LegalSection
          id="4-travel-packages"
          number="04"
          title="Travel Packages (Flights, Hotels, Experiences)"
        >
          <p>
            Travel packages may include third-party services and are subject to
            supplier policies:
          </p>
          <LegalSubheading>Flights</LegalSubheading>
          <LegalList
            items={[
              "Refunds depend on airline fare rules (e.g., non-refundable, partially refundable).",
            ]}
          />
          <LegalSubheading>Hotels &amp; Accommodation</LegalSubheading>
          <LegalList
            items={[
              "Refund eligibility depends on cancellation windows defined at booking.",
            ]}
          />
          <LegalSubheading>Experiences &amp; Tours</LegalSubheading>
          <LegalList
            items={[
              "Refunds may be available if cancelled within the specified timeframe (typically 48–72 hours prior).",
            ]}
          />
          <p className="pt-2">
            Golafly may charge a processing fee for cancellations where
            applicable.
          </p>
        </LegalSection>

        <LegalSection
          id="5-scouting"
          number="05"
          title="Scouting Services & Player Programs"
        >
          <p>
            Payments for scouting visibility, trials, or player programs are
            generally non-refundable, except:
          </p>
          <LegalList
            items={[
              "If the service is not delivered as described, or",
              "If Golafly cancels the program.",
            ]}
          />
          <p>If a player withdraws voluntarily, no refund will be issued.</p>
        </LegalSection>

        <LegalSection
          id="6-academy"
          number="06"
          title="Academy Camps & Events"
        >
          <LegalSubheading>Cancellations by participants</LegalSubheading>
          <LegalList
            items={[
              "More than 30 days before event: Partial refund (up to 70%)",
              "15–30 days before event: Partial refund (up to 50%)",
              "Less than 15 days: No refund",
            ]}
          />
          <LegalSubheading>If Golafly cancels the event</LegalSubheading>
          <LegalList
            items={["Full refund or option to transfer to a future event."]}
          />
        </LegalSection>

        <LegalSection
          id="7-subscriptions"
          number="07"
          title="Subscription & Membership Services"
        >
          <LegalList
            items={[
              "Subscriptions (e.g., scouting access, club memberships) are non-refundable once activated.",
              "Users may cancel future renewals at any time.",
            ]}
          />
        </LegalSection>

        <LegalSection
          id="8-failed-transactions"
          number="08"
          title="Failed or Duplicate Transactions"
        >
          <p>If a payment is duplicated or fails but is charged:</p>
          <LegalList
            items={["Golafly will issue a full refund after verification."]}
          />
        </LegalSection>

        <LegalSection
          id="9-force-majeure"
          number="09"
          title="Exceptional Circumstances (Force Majeure)"
        >
          <p>Refunds may not be guaranteed in cases of:</p>
          <LegalList
            items={[
              "Natural disasters",
              "Government restrictions",
              "Travel bans",
              "Pandemics or global disruptions",
            ]}
          />
          <p>Golafly will work with partners to provide alternatives such as:</p>
          <LegalList items={["Credit vouchers", "Rescheduling options"]} />
        </LegalSection>

        <LegalSection id="10-process" number="10" title="Refund Process">
          <p>To request a refund, users must:</p>
          <LegalList
            items={[
              "Contact Golafly support within the eligible timeframe",
              "Provide booking reference and relevant details",
              "Allow up to 10–30 business days for processing (depending on providers)",
            ]}
          />
        </LegalSection>

        <LegalSection id="11-currency" number="11" title="Currency & Fees">
          <LegalList
            items={[
              "Refunds will be processed in the original transaction currency.",
              "Exchange rate differences and bank fees are not covered by Golafly.",
            ]}
          />
        </LegalSection>

        <LegalSection id="12-fraud" number="12" title="Fraud & Abuse">
          <p>Golafly reserves the right to:</p>
          <LegalList
            items={[
              "Deny refunds in cases of suspected fraud or misuse",
              "Suspend accounts engaging in abusive refund practices",
            ]}
          />
        </LegalSection>

        <LegalSection id="13-contact" number="13" title="Contact">
          <p>For all refund-related inquiries:</p>
          <LegalContactCard />
        </LegalSection>

        <LegalSection id="14-updates" number="14" title="Policy Updates">
          <p>
            Golafly reserves the right to update this policy at any time.
            Changes will be communicated via the platform.
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}

export default function RefundClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white dark:bg-black w-full" />}>
      <RefundContent />
    </Suspense>
  );
}
