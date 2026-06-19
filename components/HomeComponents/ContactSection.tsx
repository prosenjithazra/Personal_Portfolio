'use client';

import { useEffect, useRef, useState } from 'react';
import { Container, Button } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticlesBackground from '@/components/ParticlesBackground';
import { toast } from 'react-hot-toast';
import { 
  Email as EmailIcon, 
  Phone as PhoneIcon, 
  LocationOn as MapIcon 
} from '@mui/icons-material';
import { 
  ContactSectionBox, 
  ContactSplit, 
  FormCard, 
  StyledForm, 
  FormRow, 
  InputGroup, 
  StyledInput, 
  StyledTextArea, 
  InfoCol, 
  ContactInfoList, 
  InfoItem, 
  InfoIconCircle, 
  InfoText 
} from '@/styles/StyledComponents/ContactSectionWrapper';
import { 
  SectionSub, 
  SectionTitle, 
  SectionDesc 
} from '@/styles/StyledComponents/ServicesSectionWrapper';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Form card slide-in
      gsap.fromTo('.gsap-form-card', 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-contact-trigger',
            start: 'top 75%',
          }
        }
      );

      // Info items slide-in
      gsap.fromTo('.gsap-contact-info', 
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-contact-trigger',
            start: 'top 75%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please complete all required fields.');
      return;
    }

    // Interactive Toast Notification
    toast.success(`Message sent! Thank you, ${formData.name}.`, {
      style: {
        border: '1px solid #6366f1',
        background: '#0f172a',
        color: '#f8fafc',
        fontFamily: 'var(--font-outfit)',
      },
      iconTheme: {
        primary: '#6366f1',
        secondary: '#070a13',
      },
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <ContactSectionBox ref={containerRef} className="gsap-contact-trigger" id="contact">
      <ParticlesBackground id="contact-particles" density={15} links={false} speed={0.3} interactive={false} />
      <Container maxWidth="xl">
        <ContactSplit>
          <FormCard className="gsap-form-card">
            <SectionSub>Get In Touch</SectionSub>
            <SectionTitle style={{ fontSize: '28px', marginBottom: '30px' }}>Let's Start Your Project</SectionTitle>
            
            <StyledForm onSubmit={handleSubmit}>
              <FormRow>
                <InputGroup>
                  <StyledInput 
                    type="text" 
                    name="name" 
                    value={formData.name}
                    placeholder="Your Name *"
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
                
                <InputGroup>
                  <StyledInput 
                    type="email" 
                    name="email" 
                    value={formData.email}
                    placeholder="Your Email *"
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
              </FormRow>

              <InputGroup>
                <StyledInput 
                  type="text" 
                  name="subject" 
                  value={formData.subject}
                  placeholder="Subject"
                  onChange={handleChange}
                />
              </InputGroup>

              <InputGroup>
                <StyledTextArea 
                  name="message" 
                  value={formData.message}
                  placeholder="Tell us about your project *..."
                  onChange={handleChange}
                  required
                />
              </InputGroup>

              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                size="large"
                style={{ alignSelf: 'flex-start' }}
              >
                Send Message
              </Button>
            </StyledForm>
          </FormCard>

          <InfoCol className="gsap-contact-info">
            <SectionSub>Contact Channels</SectionSub>
            <SectionTitle>Connect With Our Core Engineers</SectionTitle>
            <SectionDesc>
              Have a question about a technical requirement, timeline milestone, or pricing structure? Send us a message and we'll reply within 12 hours.
            </SectionDesc>

            <ContactInfoList>
              <InfoItem>
                <InfoIconCircle>
                  <EmailIcon />
                </InfoIconCircle>
                <InfoText>
                  <span>Email Core</span>
                  <a href="mailto:hello@nextgenora.com">hello@nextgenora.com</a>
                </InfoText>
              </InfoItem>

              <InfoItem>
                <InfoIconCircle>
                  <PhoneIcon />
                </InfoIconCircle>
                <InfoText>
                  <span>Call Us</span>
                  <a href="tel:+15550199">+1 (555) 0199</a>
                </InfoText>
              </InfoItem>

              <InfoItem>
                <InfoIconCircle>
                  <MapIcon />
                </InfoIconCircle>
                <InfoText>
                  <span>HQ Address</span>
                  <p>Suite 400, Future Tech Building, Silicon Valley, CA</p>
                </InfoText>
              </InfoItem>
            </ContactInfoList>
          </InfoCol>
        </ContactSplit>
      </Container>
    </ContactSectionBox>
  );
}
