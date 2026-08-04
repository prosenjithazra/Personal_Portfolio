'use client';

import { useEffect, useRef } from 'react';
import { Container, Button } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  CheckCircleOutlined as CheckIcon, 
  ArrowForward as ArrowIcon,
  RocketLaunch as RocketIcon,
  TrendingUp as GrowthIcon,
  WorkspacePremium as EnterpriseIcon
} from '@mui/icons-material';
import ParticlesBackground from '@/components/ParticlesBackground';

import {
  PlansContainer,
  SectionHeader,
  SectionSub,
  SectionTitle,
  SectionDesc,
  PlansGrid,
  CardWrapper,
  PlanGlassCard,
  CardTopRow,
  CardIconBox,
  PlanBadge,
  PlanTitle,
  PlanSubtitle,
  Divider,
  InclusionsHeader,
  FeatureList,
  FeatureItem,
  ActionWrapper
} from '@/styles/StyledComponents/PlansSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function PlansSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.gsap-plans-header', 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-plans-header',
            start: 'top 85%',
          }
        }
      );

      // Cards staggered reveal animation with fallback visibility
      const cards = gsap.utils.toArray('.gsap-plan-card');
      gsap.fromTo(cards, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-plans-grid',
            start: 'top 85%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSelectPlan = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plansData = [
    {
      id: 'mvp',
      badge: 'Startup MVP',
      featured: false,
      icon: <RocketIcon />,
      title: 'MVP Launch Plan',
      subtitle: 'Fast-track essential digital presence for startups and core product validation.',
      inclusions: [
        { text: 'Complete Responsive Website Architecture', highlight: false },
        { text: 'Custom Interactive Homepage', highlight: false },
        { text: 'About Section & Brand Story', highlight: false },
        { text: 'Testimonials & Social Proof Showcase', highlight: false },
        { text: 'Detailed Services & Capabilities Page', highlight: false },
        { text: 'Core SEO & Meta Tags Optimization', highlight: false }
      ],
      ctaText: 'Select MVP Scope'
    },
    {
      id: 'growth',
      badge: 'Most Popular',
      featured: true,
      icon: <GrowthIcon />,
      title: 'Growth & Scale Plan',
      subtitle: 'Comprehensive solution with active lead acquisition and automated email workflows.',
      inclusions: [
        { text: 'Everything included in MVP Launch Plan', highlight: true },
        { text: 'Interactive Contact Us Interface', highlight: false },
        { text: 'Automated Mail Service & Email Backend', highlight: false },
        { text: 'Lead Capture & Inquiry System', highlight: false },
        { text: 'Enhanced UI Micro-Interactions', highlight: false },
        { text: 'Performance & Speed Tuning', highlight: false }
      ],
      ctaText: 'Start Growth Scope'
    },
    {
      id: 'enterprise',
      badge: 'Enterprise',
      featured: false,
      icon: <EnterpriseIcon />,
      title: 'Enterprise Custom Plan',
      subtitle: 'Full-scale custom platform with dynamic content control, database management, and ongoing support.',
      inclusions: [
        { text: 'Everything included in Growth & Scale Plan', highlight: true },
        { text: 'Admin Controlled Content Updates (CMS)', highlight: false },
        { text: 'Full Database Control & Architecture', highlight: false },
        { text: 'Custom Data Management Dashboard', highlight: false },
        { text: '1 Year Dedicated Technical Support & SLA', highlight: true },
        { text: 'Custom API Integrations & Security', highlight: false }
      ],
      ctaText: 'Discuss Enterprise Scope'
    }
  ];

  return (
    <PlansContainer ref={containerRef} id="plans">
      <ParticlesBackground id="plans-particles" density={12} links={false} speed={0.3} interactive={false} />
      <Container maxWidth="xl">
        <SectionHeader className="gsap-plans-header">
          <SectionSub>Service Packages & Scope</SectionSub>
          <SectionTitle>Tailored Plans for Every Scale</SectionTitle>
          <SectionDesc>
            Select the plan that fits your current goals. Each package bundles integrated engineering and design services to turn your vision into reality.
          </SectionDesc>
        </SectionHeader>

        <PlansGrid className="gsap-plans-grid">
          {plansData.map((plan) => (
            <CardWrapper key={plan.id} className="gsap-plan-card">
              <PlanGlassCard $featured={plan.featured}>
                <CardTopRow>
                  <CardIconBox $featured={plan.featured}>
                    {plan.icon}
                  </CardIconBox>
                  <PlanBadge $featured={plan.featured}>
                    {plan.badge}
                  </PlanBadge>
                </CardTopRow>

                <PlanTitle>{plan.title}</PlanTitle>
                <PlanSubtitle>{plan.subtitle}</PlanSubtitle>
                
                <Divider />
                
                <InclusionsHeader>What&apos;s Included</InclusionsHeader>
                <FeatureList>
                  {plan.inclusions.map((inc, iIdx) => (
                    <FeatureItem key={iIdx} $highlight={inc.highlight}>
                      <CheckIcon />
                      <span>{inc.text}</span>
                    </FeatureItem>
                  ))}
                </FeatureList>

                <ActionWrapper>
                  <Button
                    variant={plan.featured ? "contained" : "outlined"}
                    color="primary"
                    fullWidth
                    size="medium"
                    endIcon={<ArrowIcon />}
                    onClick={handleSelectPlan}
                    sx={{
                      py: 1.25,
                      borderRadius: '10px',
                      textTransform: 'none',
                      fontWeight: 600,
                      fontSize: '14px',
                      ...(plan.featured ? {
                        background: 'linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)',
                        color: '#ffffff',
                        fontWeight: 700,
                        border: 'none',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #67E8F9 0%, #22D3EE 100%)',
                          boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)',
                        }
                      } : {
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                        color: '#ffffff',
                        '&:hover': {
                          borderColor: '#818CF8',
                          backgroundColor: 'rgba(99, 102, 241, 0.08)',
                          boxShadow: '0 0 15px rgba(99, 102, 241, 0.15)',
                        }
                      })
                    }}
                  >
                    {plan.ctaText}
                  </Button>
                </ActionWrapper>
              </PlanGlassCard>
            </CardWrapper>
          ))}
        </PlansGrid>
      </Container>
    </PlansContainer>
  );
}
