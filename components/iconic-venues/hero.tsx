"use client";

import { Routes } from "@/routes";
import { MoveRight } from "lucide-react";
import ReusableHero from "../shared/ReusableHero";

const LandingPage = () => {
  const bottomNav = [
    { label: "Santiago Bernabéu", route: Routes.matchdayExperiences },
    { label: "Camp Nou", route: Routes.trialShowCase },
    { label: "Old Trafford", route: Routes.playerManagement },
    { label: "Allianz Arena", route: Routes.sportsMarketing },
    { label: "San Siro", route: Routes.iconicVenues },
  ];
  return (
    <>
      <ReusableHero
        bottomNav={bottomNav}
        title={
          <h1 className="text-5xl md:text-8xl font-bold leading-[0.9] mb-8 tracking-tighter text-[#1A1C19] dark:text-white">
            Walk The <br />
            <span className="text-[#76B900] dark:text-[#a3ff00]">
              Legendary
            </span>{" "}
            <br />
            Grounds
          </h1>
        }
        description="Embark on a premier football pilgrimage through Europe's
                most iconic stadiums and museums. Experience the heart of
                football history."
        src="/5a7dd578ff0c7d3f5293e86fe97b933473d2b0d0.png"
        tags={["Iconic Venues"]}
        actions={
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="/destinations"
              className="bg-[#a3ff00] text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#b4ff33] transition-colors shadow-xl shadow-[#a3ff00]/30"
            >
              View Destinations
              <div className="w-6 h-6 flex items-center justify-center">
                <MoveRight size={12} className="text-[#000] fill-current" />
              </div>
            </a>
          </div>
        }
      />
    </>
  );
};

export default LandingPage;
