"use client";

import React from "react";
import Hero from "@/components/home/hero";
import Services from "@/components/home/services";
import ExploreSection from "@/components/home/ExploreSection";
import VerticalsSection from "@/components/home/VerticalsSection";
import SuccessGateway from "@/components/home/SuccessGateway";
import AcademyGrid from "@/components/home/Academy";
import Clubs from "@/components/home/Clubs";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/cta";

const HomeClient = () => {
  return (
    <div className="w-full">
      <Hero />
      <ExploreSection />
      <VerticalsSection />
      <SuccessGateway />
      <AcademyGrid />
      <Clubs />
      <Testimonials />
      <CallToAction />
      {/* <Services /> */}
      {/* <WhyChoose /> */}
    </div>
  );
};

export default HomeClient;
