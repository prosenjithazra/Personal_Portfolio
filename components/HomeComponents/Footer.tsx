'use client';

import { Container, IconButton, Stack } from '@mui/material';
import { 
  LinkedIn as LinkedInIcon, 
  GitHub as GithubIcon, 
  Twitter as TwitterIcon 
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { 
  FooterBox, 
  FooterGrid, 
  FooterCol, 
  BrandInfo, 
  BrandDesc, 
  ColTitle, 
  FooterLinks, 
  FooterLink, 
  NewsletterBox, 
  SubInputRow, 
  BottomBar 
} from '@/styles/StyledComponents/FooterWrapper';
import { GlowingLogo } from '@/styles/StyledComponents/HeroSectionWrapper';

export default function Footer() {
  const handleSubscribe = () => {
    toast.success('Thank you for subscribing!', {
      style: {
        border: '1px solid #6366f1',
        background: '#0f172a',
        color: '#f8fafc',
        fontFamily: 'var(--font-outfit)',
      }
    });
  };

  return (
    <FooterBox>
      <Container maxWidth="xl">
        <FooterGrid>
          <FooterCol>
            <BrandInfo>
              <GlowingLogo variant="h5" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                NextGen Orbit
              </GlowingLogo>
              <BrandDesc>
                Designing and engineering modern software systems optimized for speed, reliability, and scale.
              </BrandDesc>
            </BrandInfo>
          </FooterCol>

          <FooterCol>
            <ColTitle>Services</ColTitle>
            <FooterLinks>
              <FooterLink><a href="#services">Web Development</a></FooterLink>
              <FooterLink><a href="#services">Mobile App Development</a></FooterLink>
              <FooterLink><a href="#services">UI/UX Design</a></FooterLink>
              <FooterLink><a href="#services">SaaS Solutions</a></FooterLink>
            </FooterLinks>
          </FooterCol>

          <FooterCol>
            <ColTitle>Resources</ColTitle>
            <FooterLinks>
              <FooterLink><a href="#about">About Agency</a></FooterLink>
              <FooterLink><a href="#tech">Tech Stack</a></FooterLink>
              <FooterLink><a href="#portfolio">Our Portfolio</a></FooterLink>
              <FooterLink><a href="#process">Our Process</a></FooterLink>
            </FooterLinks>
          </FooterCol>

          <FooterCol>
            <ColTitle>Newsletter</ColTitle>
            <NewsletterBox>
              <p>Subscribe to our core release updates for fresh development guidelines.</p>
              <SubInputRow>
                <input type="email" placeholder="Your Email address" required />
                <button onClick={handleSubscribe}>JOIN</button>
              </SubInputRow>
            </NewsletterBox>
          </FooterCol>
        </FooterGrid>

        <BottomBar>
          <p>© {new Date().getFullYear()} NextGen Orbit. All rights reserved.</p>
          <Stack direction="row" spacing={1}>
            <IconButton size="small" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <LinkedInIcon />
            </IconButton>
            <IconButton size="small" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <GithubIcon />
            </IconButton>
            <IconButton size="small" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <TwitterIcon />
            </IconButton>
          </Stack>
        </BottomBar>
      </Container>
    </FooterBox>
  );
}
