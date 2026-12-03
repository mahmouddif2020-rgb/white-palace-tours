/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { TripPlannerBar } from './TripPlannerBar';
import { ExperiencesSection } from './ExperiencesSection';
import { HajjUmrahSection } from './HajjUmrahSection';
import { AboutSection } from './AboutSection';
import { GallerySection } from './GallerySection';
import { TestimonialsSection } from './TestimonialsSection';
import { BlogSection } from './BlogSection';
import { FaqSection } from './FaqSection';
import { ContactSection } from './ContactSection';
import { NewsletterSection } from './NewsletterSection';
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
        <Hero
          onPlanTripClick={scrollToContact}
          onExploreClick={scrollToExperiences}
        />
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
        <HajjUmrahSection />
        <AboutSection />
        <GallerySection />
        <TestimonialsSection />
        <BlogSection />
        <FaqSection />
        <ContactSection
          inquiryPackageId={inquiryPackageId}
          onClearInquiryPackage={() => setInquiryPackageId('')}
        />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};
