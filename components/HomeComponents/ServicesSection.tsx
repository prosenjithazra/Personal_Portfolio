'use client';

import { useEffect, useRef } from 'react';
import { Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticlesBackground from '@/components/ParticlesBackground';
import { 
  LaptopMac as WebIcon, 
  SettingsSystemDaydream as SaaSIcon, 
  PhoneIphone as MobileIcon, 
  ColorLens as DesignIcon, 
  ShoppingCart as ShopIcon, 
  CloudQueue as CloudIcon 
} from '@mui/icons-material';
import { 
  ServicesContainer, 
  SectionHeader, 
  SectionSub, 
  SectionTitle, 
  SectionDesc, 
  ServicesGrid, 
  GlassCard, 
  CardIconBox, 
  CardTitle, 
  CardDesc, 
  TagContainer, 
  TechTag 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading slide-up
      gsap.fromTo('.gsap-services-header', 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-services-header',
            start: 'top 85%',
          }
        }
      );

      // Grid items stagger slide-in
      const cards = gsap.utils.toArray('.gsap-service-card');
      gsap.fromTo(cards, 
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-services-grid',
            start: 'top 80%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const serviceData = [
    {
      icon: <LaptopMacIconWrapper />,
      title: 'Web Development',
      desc: 'High-performance, headless, and server-side rendered architectures built to handle enterprise scale.',
      tags: ['Next.js', 'React', 'TypeScript', 'Node.js']
    },
    {
      icon: <MobileIconWrapper />,
      title: 'Mobile App Development',
      desc: 'Immersive cross-platform mobile solutions mapping advanced device hardware integrations and native speeds.',
      tags: ['React Native', 'Flutter', 'Swift', 'Kotlin']
    },
    {
      icon: <DesignIconWrapper />,
      title: 'UI/UX Design',
      desc: 'Futuristic wireframes, premium brand assets, and micro-interaction flowcharts centered around user retention.',
      tags: ['Figma', 'Framer', 'Prototyping', 'Design Systems']
    },
    {
      icon: <ShopIconWrapper />,
      title: 'E-Commerce Solutions',
      desc: 'Seamless shopping systems featuring fast product catalog search interfaces and payment gateways.',
      tags: ['Shopify', 'Medusa.js', 'Stripe', 'GraphQL']
    },
    {
      icon: <SaaSIconWrapper />,
      title: 'SaaS Architecture',
      desc: 'Multi-tenant custom web applications optimized for subscription control, data isolation, and reporting.',
      tags: ['PostgreSQL', 'Docker', 'REST APIs', 'Auth0']
    },
    {
      icon: <CloudIconWrapper />,
      title: 'Custom Software Systems',
      desc: 'End-to-end proprietary development supporting specific corporate automation pipelines and secure APIs.',
      tags: ['Go', 'Python', 'AWS', 'Kubernetes']
    }
  ];

  return (
    <ServicesContainer ref={containerRef} id="services">
      <ParticlesBackground id="services-particles" density={15} links={false} speed={0.3} interactive={false} />
      <Container maxWidth="xl">
        <SectionHeader className="gsap-services-header">
          <SectionSub>Core Capabilities</SectionSub>
          <SectionTitle>Engineered Solutions for Complex Ideas</SectionTitle>
          <SectionDesc>
            We merge premium design principles with cutting-edge engineering toolkits to deliver scalable digital infrastructure.
          </SectionDesc>
        </SectionHeader>

        <ServicesGrid className="gsap-services-grid">
          {serviceData.map((service, index) => (
            <div key={index} className="gsap-service-card">
              <GlassCard>
                <CardIconBox>
                  {service.icon}
                </CardIconBox>
                <CardTitle>{service.title}</CardTitle>
                <CardDesc>{service.desc}</CardDesc>
                <TagContainer>
                  {service.tags.map((tag, tIdx) => (
                    <TechTag key={tIdx}>{tag}</TechTag>
                  ))}
                </TagContainer>
              </GlassCard>
            </div>
          ))}
        </ServicesGrid>
      </Container>
    </ServicesContainer>
  );
}

// Icon wrapper overrides to avoid typescript icon element resolutions in loops
function LaptopMacIconWrapper() { return <WebIcon />; }
function MobileIconWrapper() { return <MobileIcon />; }
function DesignIconWrapper() { return <DesignIcon />; }
function ShopIconWrapper() { return <ShopIcon />; }
function SaaSIconWrapper() { return <SaaSIcon />; }
function CloudIconWrapper() { return <CloudIcon />; }
