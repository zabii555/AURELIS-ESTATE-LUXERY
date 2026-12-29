import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { HeroSection } from '../components/HeroSection';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { SignatureResidences } from '../components/SignatureResidences';
import { PhilosophySection } from '../components/PhilosophySection';
import { ExclusiveLocations } from '../components/ExclusiveLocations';
import { ArchitecturalExcellence } from '../components/ArchitecturalExcellence';
import { LifestyleGallery } from '../components/LifestyleGallery';
import { PrivateConsultation } from '../components/PrivateConsultation';

export function HomePage({ onNavigateSection }) {
  const location = useLocation();
  const [preselectedResidence, setPreselectedResidence] = useState('');

  useEffect(() => {
    if (location.state?.preselectedResidence) {
      setPreselectedResidence(location.state.preselectedResidence);
      setTimeout(() => onNavigateSection('consultation'), 260);
    } else if (location.state?.scrollTo) {
      setTimeout(() => onNavigateSection(location.state.scrollTo), 260);
    }
  }, [location.state, onNavigateSection]);

  return (
    <PageTransition>
      <main>
        <HeroSection
          onExploreCollection={() => onNavigateSection('featured-properties')}
          onPrivateConsultation={() => onNavigateSection('consultation')}
        />
        <FeaturedProperties />
        <SignatureResidences />
        <PhilosophySection />
        <ExclusiveLocations />
        <ArchitecturalExcellence />
        <LifestyleGallery />
        <PrivateConsultation preselectedResidence={preselectedResidence} />
      </main>
    </PageTransition>
  );
}
