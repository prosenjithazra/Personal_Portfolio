'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticlesBackground from '@/components/ParticlesBackground';
import { 
  KeyboardArrowDown as ArrowDownIcon,
  Code as CodeIcon,
  FlashOn as SpeedIcon,
  TrendingUp as ScaleIcon,
  SupportAgent as SupportIcon,
  Security as SecureIcon
} from '@mui/icons-material';
import { 
  WhyChooseContainer, 
  SplitLayout, 
  InfoPart, 
  AccordionList, 
  AccordionCard, 
  AccordionHeader, 
  HeaderLeft, 
  IconContainer, 
  AccordionTitle, 
  AccordionBody, 
  ShowcaseVisual, 
  FloatingHex 
} from '@/styles/StyledComponents/WhyChooseUsSectionWrapper';
import { 
  SectionSub, 
  SectionTitle, 
  SectionDesc 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Accordion reveal
      gsap.fromTo('.gsap-why-accordion', 
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-why-trigger',
            start: 'top 75%',
          }
        }
      );

      // Visual items float
      gsap.fromTo('.gsap-why-visual', 
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-why-trigger',
            start: 'top 75%',
          }
        }
      );

      // Micro-animations on hexagons
      gsap.to('.hex-1', { y: '+=15', duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.hex-2', { y: '-=20', duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.3 });
      gsap.to('.hex-3', { y: '+=10', duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.6 });
      gsap.to('.hex-4', { y: '-=15', duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.9 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const items = [
    {
      title: 'Clean Code Standards',
      desc: 'We write modular, type-safe TypeScript code. We adhere to rigorous naming conventions and perform static checks before every merge.',
      icon: <CodeIcon />
    },
    {
      num: '02',
      title: 'Modern Technology Ecosystem',
      desc: 'Leveraging Next.js app router configs, CSS-in-JS style compilers, WebGL renderers, and modern deployment pipelines.',
      icon: <SecureIcon />
    },
    {
      title: 'Sub-Second Loading Speeds',
      desc: 'We optimize static compilation pipelines, lazy-load 3D geometry objects, and optimize image assets to maintain high lighthouse scores.',
      icon: <SpeedIcon />
    },
    {
      title: 'Highly Scalable Architectures',
      desc: 'Engineered from day one for database sharding, horizontal cluster scaling, load balancing, and multi-tenant security structures.',
      icon: <ScaleIcon />
    },
    {
      title: '24/7 Dedicated Support',
      desc: 'Our devops core engineers provide active logging audits, service level agreements, and quick scaling adjustments.',
      icon: <SupportIcon />
    }
  ];

  return (
    <WhyChooseContainer ref={containerRef} className="gsap-why-trigger" id="why">
      <ParticlesBackground id="why-particles" density={12} links={false} speed={0.25} interactive={false} />
      <Container maxWidth="xl">
        <SplitLayout>
          <InfoPart className="gsap-why-accordion">
            <SectionSub>Our Value Advantage</SectionSub>
            <SectionTitle>Why Global Innovators Partner With Us</SectionTitle>
            <SectionDesc style={{ marginBottom: '35px' }}>
              We don't just build websites; we build technical solutions designed to give your enterprise a lasting competitive edge.
            </SectionDesc>

            <AccordionList>
              {items.map((item, idx) => (
                <AccordionCard 
                  key={idx} 
                  $active={activeIdx === idx}
                  onClick={() => setActiveIdx(idx)}
                >
                  <AccordionHeader>
                    <HeaderLeft>
                      <IconContainer $active={activeIdx === idx}>
                        {item.icon}
                      </IconContainer>
                      <AccordionTitle>{item.title}</AccordionTitle>
                    </HeaderLeft>
                    <ArrowDownIcon style={{ transform: activeIdx === idx ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                  </AccordionHeader>
                  <AccordionBody $active={activeIdx === idx}>
                    <p>{item.desc}</p>
                  </AccordionBody>
                </AccordionCard>
              ))}
            </AccordionList>
          </InfoPart>

          <ShowcaseVisual className="gsap-why-visual">
            {/* Constellation of floating hexagons reflecting core properties */}
            <FloatingHex className="hex-1" scale={1.1} delay={0} style={{ top: '15%', left: '15%' }}>
              <CodeIcon />
              CLEAN CODE
            </FloatingHex>
            
            <FloatingHex className="hex-2" scale={1.0} delay={0.5} style={{ top: '10%', right: '15%' }}>
              <SpeedIcon />
              FAST SPEED
            </FloatingHex>
            
            <FloatingHex className="hex-3" scale={1.2} delay={1} style={{ bottom: '15%', left: '20%' }}>
              <ScaleIcon />
              SCALABILITY
            </FloatingHex>
            
            <FloatingHex className="hex-4" scale={0.9} delay={1.5} style={{ bottom: '25%', right: '20%' }}>
              <SupportIcon />
              SUPPORT
            </FloatingHex>
          </ShowcaseVisual>
        </SplitLayout>
      </Container>
    </WhyChooseContainer>
  );
}
