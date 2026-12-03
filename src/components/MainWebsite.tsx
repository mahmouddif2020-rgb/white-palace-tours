import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { HajjUmrahSection } from './HajjUmrahSection';
import { ProgrammesSection } from './ProgrammesSection';
import { FlightsVisasSection } from './FlightsVisasSection';
import { TripPlannerBar } from './TripPlannerBar';
import { ExperiencesSection } from './ExperiencesSection';
import { AboutSection } from './AboutSection';
import { TestimonialsSection } from './TestimonialsSection';
import { GallerySection } from './GallerySection';
import { FaqSection } from './FaqSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { EXPERIENCES } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

export const MainWebsite: React.FC = () => {
  const { isRtl } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTravelers, setSelectedTravelers] = useState<string>('any');
  const [inquiryPackageId, setInquiryPackageId] = useState<string>('');

  const matchedCount = EXPERIENCES.filter((exp) => {
    if (selectedCategory !== 'all' && exp.category !== selectedCategory) return false;
    if (
      selectedTravelers !== 'any' &&
      !exp.suitableFor.includes(selectedTravelers as 'couple' | 'family' | 'group')
    ) {
      return false;
    }
    return true;
  }).length;

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToExperiences = () => {
    const expElem = document.getElementById('experiences');
    if (expElem) {
      expElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireExperience = (experienceId: string) => {
    setInquiryPackageId(experienceId);
    scrollToContact();
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedTravelers('any');
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#FAF9F6] text-neutral-900 flex flex-col selection:bg-[#c5a059]/20 selection:text-neutral-900 ${
        isRtl ? 'font-cairo' : 'font-sans'
      }`}
    >
      <Navbar onPlanTripClick={scrollToContact} />
      <main className="flex-1">
        <Hero onExploreClick={scrollToExperiences} />
        <HajjUmrahSection />
        <ProgrammesSection />
        <FlightsVisasSection />
        <TripPlannerBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedTravelers={selectedTravelers}
          onSelectTravelers={setSelectedTravelers}
          matchedCount={matchedCount}
          onResetFilters={handleResetFilters}
        />
        <ExperiencesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedTravelers={selectedTravelers}
          onInquireExperience={handleInquireExperience}
        />
        <TestimonialsSection />
        <AboutSection />
        <GallerySection />
        <FaqSection />
        <ContactSection
          inquiryPackageId={inquiryPackageId}
          onClearInquiryPackage={() => setInquiryPackageId('')}
        />
      </main>
      <Footer />
    </div>
  );
};
