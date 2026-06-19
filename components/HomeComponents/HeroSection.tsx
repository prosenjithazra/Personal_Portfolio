'use client';

import { useEffect, useRef } from 'react';
import { Container, Button, Box } from '@mui/material';
import gsap from 'gsap';
import ParticlesBackground from '@/components/ParticlesBackground';
import ThreeDElement from '@/components/ThreeDElement';
import { 
  HeroContainer, 
  OverlayGrid, 
  HeroContent, 
  TaglineBadge, 
  PulseDot, 
  HeroHeading, 
  GoldGradientText, 
  HeroDesc, 
  ButtonContainer, 
  InteractiveCanvasWrapper 
} from '@/styles/StyledComponents/HeroSectionWrapper';

interface HeroSectionProps {
  onStartProject: () => void;
  onViewServices: () => void;
}

export default function HeroSection({ onStartProject, onViewServices }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP entrance reveal animation on mount
    const ctx = gsap.context(() => {
      gsap.fromTo('.badge-anim', 
        { y: -30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );

      gsap.fromTo('.title-anim', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.3 }
      );

      gsap.fromTo('.desc-anim', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.5 }
      );

      gsap.fromTo('.buttons-anim', 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.7 }
      );

      gsap.fromTo('.canvas-anim', 
        { scale: 0.9, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.75)', delay: 0.5 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <HeroContainer ref={containerRef} id="home">
      <ParticlesBackground />
      <Container maxWidth="xl">
        <OverlayGrid>
          <HeroContent>
            <TaglineBadge className="badge-anim">
              <PulseDot />
              Digital Vanguard Agency
            </TaglineBadge>
            
            <HeroHeading className="title-anim">
              Transform Your Ideas <br />
              Into <GoldGradientText>Digital Experiences</GoldGradientText>
            </HeroHeading>
            
            <HeroDesc className="desc-anim">
              We engineer world-class software architectures, next-gen mobile applications, immersive UI/UX graphics, and enterprise SaaS environments designed for speed and scalability.
            </HeroDesc>
            
            <ButtonContainer className="buttons-anim">
              <Button 
                variant="contained" 
                color="primary" 
                size="large"
                onClick={onStartProject}
              >
                Start Project
              </Button>
              <Button 
                variant="contained" 
                color="info" 
                size="large"
                style={{ border: '1px solid rgba(255, 255, 255, 0.15)' }}
                onClick={onViewServices}
              >
                View Services
              </Button>
            </ButtonContainer>
          </HeroContent>

          <InteractiveCanvasWrapper className="canvas-anim">
            <ThreeDElement />
          </InteractiveCanvasWrapper>
        </OverlayGrid>
      </Container>
    </HeroContainer>
  );
}
