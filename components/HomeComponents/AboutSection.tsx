'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticlesBackground from '@/components/ParticlesBackground';
import { 
  AboutContainer, 
  MainSplit, 
  AboutContent, 
  StatisticsGrid, 
  StatCard, 
  StatNumber, 
  StatLabel, 
  MissionQuoteBox 
} from '@/styles/StyledComponents/AboutSectionWrapper';
import { 
  SectionSub, 
  SectionTitle, 
  SectionDesc 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useState({
    projects: 0,
    clients: 0,
    experience: 0,
    tech: 0
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Text reveals
      gsap.fromTo('.gsap-about-text', 
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-about-trigger',
            start: 'top 75%',
          }
        }
      );

      // 2. Stat cards reveals
      gsap.fromTo('.gsap-stat-card', 
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-about-trigger',
            start: 'top 75%',
          }
        }
      );

      // 3. Stats counting animation
      const countVal = { p: 0, c: 0, e: 0, t: 0 };
      gsap.to(countVal, {
        p: 250,
        c: 120,
        e: 8,
        t: 35,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.gsap-about-trigger',
          start: 'top 75%',
        },
        onUpdate: () => {
          setStats({
            projects: Math.floor(countVal.p),
            clients: Math.floor(countVal.c),
            experience: Math.floor(countVal.e),
            tech: Math.floor(countVal.t)
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <AboutContainer ref={containerRef} className="gsap-about-trigger" id="about">
      <ParticlesBackground id="about-particles" density={15} links={false} speed={0.3} interactive={false} />
      <Container maxWidth="xl">
        <MainSplit>
          <AboutContent className="gsap-about-text">
            <SectionSub>Who We Are</SectionSub>
            <SectionTitle>Engineers Designing Future Tech Architectures</SectionTitle>
            <SectionDesc style={{ marginBottom: '20px' }}>
              NextGen Orbit is a premium, futuristic software development agency specializing in next-generation cloud architectures, bespoke mobile integrations, and high-performance WebGL/React applications.
            </SectionDesc>
            <SectionDesc>
              We believe code is an art form. By combining modular Next.js architectures, fluid GSAP timeline transitions, and Three.js physics canvases, we make interfaces feel alive and responsive.
            </SectionDesc>
            
            <MissionQuoteBox>
              <p>
                "Our mission is to engineer high-performance systems that simplify complex business workflows and wow users with visual elegance."
              </p>
            </MissionQuoteBox>
          </AboutContent>

          <StatisticsGrid>
            <div className="gsap-stat-card">
              <StatCard>
                <StatNumber>{stats.projects}<span>+</span></StatNumber>
                <StatLabel>Projects Completed</StatLabel>
              </StatCard>
            </div>
            
            <div className="gsap-stat-card">
              <StatCard>
                <StatNumber>{stats.clients}<span>+</span></StatNumber>
                <StatLabel>Happy Clients</StatLabel>
              </StatCard>
            </div>
            
            <div className="gsap-stat-card">
              <StatCard>
                <StatNumber>{stats.experience}<span>+</span></StatNumber>
                <StatLabel>Years Experience</StatLabel>
              </StatCard>
            </div>
            
            <div className="gsap-stat-card">
              <StatCard>
                <StatNumber>{stats.tech}<span>+</span></StatNumber>
                <StatLabel>Technologies Used</StatLabel>
              </StatCard>
            </div>
          </StatisticsGrid>
        </MainSplit>
      </Container>
    </AboutContainer>
  );
}
