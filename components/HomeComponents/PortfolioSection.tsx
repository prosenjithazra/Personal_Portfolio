'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticlesBackground from '@/components/ParticlesBackground';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { 
  PortfolioContainer, 
  FilterBar, 
  FilterBtn, 
  PortfolioGrid, 
  ProjectCard, 
  ProjectImageWrapper, 
  ProjectImage, 
  CategoryTag, 
  ProjectInfo, 
  ProjectTitle, 
  ProjectDesc, 
  LinkWrapper 
} from '@/styles/StyledComponents/PortfolioSectionWrapper';
import { 
  SectionHeader,
  SectionSub, 
  SectionTitle, 
  SectionDesc 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'custom'>('all');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger fade-in of cards
      const cards = gsap.utils.toArray('.gsap-portfolio-card');
      gsap.fromTo(cards, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-portfolio-grid',
            start: 'top 80%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: 'AetherSaaS Cloud Dashboard',
      desc: 'An AI-powered resource dashboard built with Next.js and Tailwind, offering sub-second reporting and multi-tenant security.',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Vertex - Mobile FinTech App',
      desc: 'Secure iOS and Android digital payment ledger optimized with hardware biometric authentication and real-time socket updates.',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Helios Automations Controller',
      desc: 'Proprietary enterprise integration connecting assembly lines with telemetry and inventory databases.',
      category: 'custom',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Nebula - Web3 Token Portal',
      desc: 'React Web3 gateway facilitating token exchanges, smart contract validation, and clean SVG visualisations.',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Titan - Logistics Tracking App',
      desc: 'Cross-platform app featuring live maps coordinates, driver routing, and offsite cache database sync.',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Chronos Scheduling Tool',
      desc: 'Corporate calendar automation utilizing machine learning to predict team availability and coordinate slots.',
      category: 'custom',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <PortfolioContainer ref={containerRef} id="portfolio">
      <ParticlesBackground id="portfolio-particles" density={18} links={false} speed={0.4} interactive={false} />
      <Container maxWidth="xl">
        <SectionHeader>
          <SectionSub>Selected Work</SectionSub>
          <SectionTitle>Transforming Ideas into Solid Codebases</SectionTitle>
          <SectionDesc>
            Explore our curated projects. Each layout is engineered for smooth user transitions and optimized for low memory footprints.
          </SectionDesc>
        </SectionHeader>

        <FilterBar>
          {(['all', 'web', 'mobile', 'custom'] as const).map((cat) => (
            <FilterBtn 
              key={cat} 
              $active={filter === cat}
              onClick={() => {
                setFilter(cat);
                // Trigger quick cards reshuffle animation using GSAP
                gsap.fromTo('.gsap-portfolio-card', 
                  { opacity: 0, scale: 0.95 }, 
                  { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08 }
                );
              }}
            >
              {cat.toUpperCase()}
            </FilterBtn>
          ))}
        </FilterBar>

        <PortfolioGrid className="gsap-portfolio-grid">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="gsap-portfolio-card">
              <ProjectCard>
                <ProjectImageWrapper>
                  <ProjectImage $bgUrl={project.image} />
                  <CategoryTag>{project.category}</CategoryTag>
                </ProjectImageWrapper>
                <ProjectInfo>
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <ProjectDesc>{project.desc}</ProjectDesc>
                  <LinkWrapper>
                    View Project Details
                    <ArrowForwardIcon />
                  </LinkWrapper>
                </ProjectInfo>
              </ProjectCard>
            </div>
          ))}
        </PortfolioGrid>
      </Container>
    </PortfolioContainer>
  );
}
