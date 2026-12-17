"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import KineticMarquee from "@/components/KineticMarquee";
import ManifestoSection from "@/components/ManifestoSection";
import ServicesSection from "@/components/ServicesSection";
import ScrollGallerySection from "@/components/ScrollGallerySection";
import CarouselShowcase from "@/components/CarouselShowcase";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactFooter from "@/components/ContactFooter";
import ProjectModal from "@/components/ProjectModal";
import { PortfolioWork } from "@/data/studioData";

export default function HonesstudioExperience() {
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-pine-950 text-pine-25">
        <Navbar />
        <main>
          <HeroSection />
          <KineticMarquee />
          <ManifestoSection />
          <ServicesSection />
          <ScrollGallerySection onSelectWork={setSelectedWork} />
          <CarouselShowcase onSelectWork={setSelectedWork} />
          <ProcessSection />
          <TestimonialsSection />
        </main>
        <ContactFooter />
        <ProjectModal
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
        />
      </div>
    </MotionConfig>
  );
}
