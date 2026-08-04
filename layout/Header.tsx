'use client';

import { useEffect, useState } from 'react';
import { Container, Button } from '@mui/material';
import { 
  Home as HomeIcon, 
  Layers as ServicesIcon, 
  Work as PortfolioIcon, 
  AccountTree as ProcessIcon, 
  Email as ContactIcon 
} from '@mui/icons-material';
import { 
  StickyHeader, 
  HeaderContainer, 
  NavMenu, 
  HeaderNavLink, 
  ActionGroup,
  BottomNavContainer,
  BottomNavItem
} from '@/styles/StyledComponents/HeaderWrapper';
import { GlowingLogo } from '@/styles/StyledComponents/HeroSectionWrapper';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect active section for mobile tab bar
      const sections = ['home', 'services', 'plans', 'portfolio', 'process', 'contact'];
      let currentSection = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is in the upper half of the viewport
          if (rect.top <= window.innerHeight * 0.4) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactScroll = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <StickyHeader $scrolled={scrolled}>
        <Container maxWidth="xl">
          <HeaderContainer>
            <GlowingLogo 
              variant="h5" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              NextGen Orbit
            </GlowingLogo>

            {/* Desktop Navigation */}
            <NavMenu>
              <HeaderNavLink href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</HeaderNavLink>
              <HeaderNavLink href="#services" onClick={(e) => handleNavClick(e, 'services')}>Services</HeaderNavLink>
              <HeaderNavLink href="#plans" onClick={(e) => handleNavClick(e, 'plans')}>Plans</HeaderNavLink>
              <HeaderNavLink href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</HeaderNavLink>
              <HeaderNavLink href="#team" onClick={(e) => handleNavClick(e, 'team')}>Team</HeaderNavLink>
              <HeaderNavLink href="#tech" onClick={(e) => handleNavClick(e, 'tech')}>Tech Stack</HeaderNavLink>
              <HeaderNavLink href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')}>Portfolio</HeaderNavLink>
              <HeaderNavLink href="#process" onClick={(e) => handleNavClick(e, 'process')}>Process</HeaderNavLink>
              <HeaderNavLink href="#why" onClick={(e) => handleNavClick(e, 'why')}>Why Choose Us</HeaderNavLink>
            </NavMenu>

            <ActionGroup>
              {/* CTA button visible only on sm screen size and above */}
              <Button 
                variant="contained" 
                color="primary" 
                size="medium"
                onClick={handleContactScroll}
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Start Project
              </Button>
            </ActionGroup>
          </HeaderContainer>
        </Container>
      </StickyHeader>

      {/* Bottom Mobile Tab Bar */}
      <BottomNavContainer>
        <BottomNavItem 
          href="#home" 
          $active={activeSection === 'home'} 
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <HomeIcon />
          Home
        </BottomNavItem>
        <BottomNavItem 
          href="#services" 
          $active={activeSection === 'services'} 
          onClick={(e) => handleNavClick(e, 'services')}
        >
          <ServicesIcon />
          Services
        </BottomNavItem>
        <BottomNavItem 
          href="#portfolio" 
          $active={activeSection === 'portfolio'} 
          onClick={(e) => handleNavClick(e, 'portfolio')}
        >
          <PortfolioIcon />
          Portfolio
        </BottomNavItem>
        <BottomNavItem 
          href="#process" 
          $active={activeSection === 'process'} 
          onClick={(e) => handleNavClick(e, 'process')}
        >
          <ProcessIcon />
          Process
        </BottomNavItem>
        <BottomNavItem 
          href="#contact" 
          $active={activeSection === 'contact'} 
          onClick={(e) => handleNavClick(e, 'contact')}
        >
          <ContactIcon />
          Contact
        </BottomNavItem>
      </BottomNavContainer>
    </>
  );
}
