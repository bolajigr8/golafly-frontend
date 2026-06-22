import { Routes } from "@/routes";

export const faqData = {
  footballTourism: {
    id: "footballTourism",
    label: "Football Tourism",
    cta: { text: "Plan Your Trip", link: Routes.footballTourism },
    sections: [
      {
        title: "Matchday Experience",
        faqs: [
          { q: "What’s included in a matchday package?", a: "Match tickets, guided assistance, and depending on your tier, access to hospitality and accommodations." },
          { q: "Are match tickets guaranteed?", a: "Yes, all our match tickets are officially sourced from reliable partners and are 100% guaranteed." },
          { q: "Can I choose my seat?", a: "Seat selection can be requested for VIP packages. General packages guarantee seating within specific stadium zones." },
          { q: "Do you offer VIP options?", a: "Yes, we offer premium VIP options including hospitality access, complimentary dining, and premium seating." },
          { q: "What if a match date changes?", a: "If a fixture changes date or time due to television broadcasting, your itinerary and hotel stay will be automatically adjusted." },
        ]
      },
      {
        title: "Travel & Accommodation",
        faqs: [
          { q: "Do you arrange hotels?", a: "Yes, we partner with top 3 to 5-star hotels ideally situated close to stadiums and city centers." },
          { q: "Are flights included?", a: "Standard packages do not include flights, but our travel concierges can book them for you upon request." },
          { q: "Can I extend my stay?", a: "Absolutely! Just inform our travel advisors during the booking process and we will handle the extension." },
          { q: "Do you offer airport transfers?", a: "Yes, private and shared airport transfers can be included in your custom travel package." },
          { q: "Is travel insurance included?", a: "Travel insurance is not included automatically as standard, but we strongly recommend securing coverage." },
        ]
      },
      {
        title: "Experiences & Add-Ons",
        faqs: [
          { q: "What extra activities can I book?", a: "You can book comprehensive stadium tours, local cultural walking tours, and exclusive dining experiences." },
          { q: "Can I meet players or legends?", a: "Meet and greet sessions with legends are occasionally available as part of our high-tier VIP tournament packages." },
          { q: "Do you offer stadium tours?", a: "Yes! Guided stadium and museum tours are available at major European clubs." },
          { q: "Can I attend multiple matches?", a: "Certainly! We frequently curate action-packed multi-match weekend itineraries." },
          { q: "Are there exclusive Golafly events?", a: "Yes, during major finals and tournaments, we host exclusive fan meet-ups and pre-match parties." },
        ]
      }
    ]
  },
  sportsMarketing: {
    id: "sportsMarketing",
    label: "Sports Marketing",
    cta: { text: "Work With Us", link: Routes.sportsMarketing },
    sections: [
      {
        title: "General Inquiries",
        faqs: [
          { q: "What marketing services do you offer?", a: "We offer digital activation campaigns, sponsorship acquisition, athlete endorsements, and specialized social media management." },
          { q: "Who can partner with Golafly?", a: "We partner with local professional clubs, international brands, regional sports academies, and relevant sports-tech startups." },
          { q: "Do you manage player endorsements?", a: "Yes! We broker lucrative and image-enhancing endorsement deals for our managed athletes." },
          { q: "How do you measure campaign success?", a: "We utilize advanced analytics reporting on engagement, brand reach, and direct conversion metrics." },
          { q: "Can we sponsor a Golafly event?", a: "Yes. Brand sponsorship opportunities are openly available for our tournaments and trial showcases." },
        ]
      }
    ]
  },
  playerManagement: {
    id: "playerManagement",
    label: "Player Management",
    cta: { text: "Get Scouted", link: Routes.applyNowWithProgram("player-management") },
    sections: [
      {
        title: "General Inquiries",
        faqs: [
          { q: "How can Golafly help my career?", a: "We offer dedicated representation, arrange trials with professional clubs, negotiate complex contracts, and shape your long-term career." },
          { q: "Do you assist with transfers?", a: "Yes. Our expert team securely and transparently facilitates domestic and international player transfers." },
          { q: "How do I join Golafly as a player?", a: "You can apply for representation through our 'Get Scouted' page, or attend one of our official trial showcases." },
          { q: "What fees do you charge?", a: "We operate on an industry-standard commission model. All fees are transparently outlined before any contract is signed." },
        ]
      }
    ]
  }
};
