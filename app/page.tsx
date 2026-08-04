'use client';

import { useState } from 'react';
import { Box } from '@mui/material';
import Header from '@/layout/Header';
import LoadingScreen from '@/components/HomeComponents/LoadingScreen';
import HeroSection from '@/components/HomeComponents/HeroSection';
import ServicesSection from '@/components/HomeComponents/ServicesSection';
import PlansSection from '@/components/HomeComponents/PlansSection';
import AboutSection from '@/components/HomeComponents/AboutSection';
import TechStackSection from '@/components/HomeComponents/TechStackSection';
import PortfolioSection from '@/components/HomeComponents/PortfolioSection';
import ProcessSection from '@/components/HomeComponents/ProcessSection';
import WhyChooseUsSection from '@/components/HomeComponents/WhyChooseUsSection';
import TeamSection from '@/components/HomeComponents/TeamSection';
import ContactSection from '@/components/HomeComponents/ContactSection';
import Footer from '@/components/HomeComponents/Footer';
import useLenis from '@/hooks/useLenis';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize smooth momentum scroll
  useLenis();

  const handleStartProject = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewServices = () => {
    const servicesSection = document.getElementById('services');
    servicesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box style={{ backgroundColor: '#06070a', minHeight: '100vh', position: 'relative' }}>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <Box>
          {/* Dedicated layout Header */}
          <Header />
          
          {/* Main sections */}
          <HeroSection 
            onStartProject={handleStartProject} 
            onViewServices={handleViewServices} 
          />
          <ServicesSection />
          <PlansSection />
          <AboutSection />
          <TechStackSection />
          <PortfolioSection />
          <ProcessSection />
          <WhyChooseUsSection />
          <TeamSection />
          <ContactSection />
          <Footer />
        </Box>
      )}
    </Box>
  );
}
