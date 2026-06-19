'use client';

import { useEffect, useRef } from 'react';
import { Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ProcessContainer, 
  TimelineWrapper, 
  TimelineItem, 
  TimelineDot, 
  ProcessCard, 
  StepNumber, 
  StepTitle, 
  StepDesc 
} from '@/styles/StyledComponents/ProcessSectionWrapper';
import { 
  SectionHeader,
  SectionSub, 
  SectionTitle, 
  SectionDesc 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.gsap-timeline-item');
      
      items.forEach((item: any, idx: number) => {
        // Stagger fade-in based on position
        gsap.fromTo(item, 
          { x: idx % 2 === 0 ? -40 : 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            }
          }
        );

        // Animate the timeline dot activation
        gsap.fromTo(item.querySelector('.gsap-timeline-dot'),
          { borderColor: 'rgba(255, 255, 255, 0.1)', scale: 1, backgroundColor: '#08090d' },
          {
            borderColor: '#22d3ee', // Cyan border glow
            backgroundColor: '#6366f1', // Indigo fill
            scale: 1.25,
            duration: 0.6,
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: '01',
      title: 'Requirement Analysis',
      desc: 'We map technical constraints, define functional scopes, outline security protocols, and set code milestones.'
    },
    {
      num: '02',
      title: 'UI/UX Design Wireframing',
      desc: 'Our design studio outlines premium visual pathways, custom animation timings, and design tokens.'
    },
    {
      num: '03',
      title: 'Full-Stack Development',
      desc: 'We build high-performance Next.js modules, backend databases, APIs, and WebGL elements.'
    },
    {
      num: '04',
      title: 'Testing & QA Auditing',
      desc: 'We run type check scripts, performance tests, and lighthouse audits to guarantee sub-second load times.'
    },
    {
      num: '05',
      title: 'Production Deployment',
      desc: 'Deployment to redundant server nodes with optimized image rendering, DNS security, and caching.'
    },
    {
      num: '06',
      title: 'Continuous Maintenance',
      desc: 'Ongoing analytics tracking, core package upgrades, security patches, and scaling support.'
    }
  ];

  return (
    <ProcessContainer ref={containerRef} id="process">
      <Container maxWidth="xl">
        <SectionHeader>
          <SectionSub>Development Pipeline</SectionSub>
          <SectionTitle>Our Process to Deliver Perfection</SectionTitle>
          <SectionDesc>
            A systematic, milestones-driven approach that ensures projects are built with clean code and delivered on schedule.
          </SectionDesc>
        </SectionHeader>

        <TimelineWrapper>
          {steps.map((step, index) => (
            <TimelineItem key={index} index={index} className="gsap-timeline-item">
              <TimelineDot className="gsap-timeline-dot" />
              <ProcessCard>
                <StepNumber>Step {step.num}</StepNumber>
                <StepTitle>{step.title}</StepTitle>
                <StepDesc>{step.desc}</StepDesc>
              </ProcessCard>
            </TimelineItem>
          ))}
        </TimelineWrapper>
      </Container>
    </ProcessContainer>
  );
}
