'use client';

import { Container } from '@mui/material';
import { 
  LinkedIn as LinkedInIcon, 
  GitHub as GitHubIcon, 
  Twitter as TwitterIcon 
} from '@mui/icons-material';
import { 
  TeamContainer, 
  TeamGrid, 
  MemberCard, 
  ImageWrapper, 
  MemberInfo, 
  MemberName, 
  MemberRole, 
  MemberBio, 
  TagGroup, 
  SkillTag, 
  SocialLinks, 
  SocialIconLink 
} from '@/styles/StyledComponents/TeamSectionWrapper';
import { SectionHeader, SectionSub, SectionTitle } from '@/styles/StyledComponents/ServicesSectionWrapper';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  skills: string[];
  linkedin: string;
  github: string;
  twitter: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Alex Rivera',
    role: 'Chief Executive Officer & Founder',
    bio: 'Former Tech Lead at Google Cloud. Specializes in scaling distributed architectures and core business logic strategy.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    skills: ['Go', 'Kubernetes', 'SaaS', 'System Design'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    twitter: 'https://twitter.com'
  },
  {
    name: 'Dr. Sophia Chen',
    role: 'Principal AI Architect',
    bio: 'PhD in Machine Learning from MIT. Designs agentic neural networks, custom LLM fine-tuning pipelines, and predictive algorithms.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
    skills: ['Python', 'PyTorch', 'Rust', 'GenAI'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    twitter: 'https://twitter.com'
  },
  {
    name: 'Marcus Thorne',
    role: 'Lead Cloud Engineer',
    bio: 'Infrastructure specialist with a focus on database clustering, real-time data streaming pipelines, and serverless automation.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    skills: ['Rust', 'AWS', 'PostgreSQL', 'Terraform'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    twitter: 'https://twitter.com'
  },
  {
    name: 'Elena Rostova',
    role: 'Creative WebGL Developer',
    bio: 'Passionate about WebGL, shaders, and highly interactive user interfaces that bring visual systems to life.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
    skills: ['React', 'Three.js', 'GLSL', 'GSAP'],
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    twitter: 'https://twitter.com'
  }
];

export default function TeamSection() {
  return (
    <TeamContainer id="team">
      <Container maxWidth="xl">
        <SectionHeader className="gsap-team-header">
          <SectionSub>The Engineering Core</SectionSub>
          <SectionTitle>Meet Our Systems Architects</SectionTitle>
        </SectionHeader>

        <TeamGrid>
          {teamMembers.map((member, index) => (
            <MemberCard key={index} className="gsap-team-card">
              <ImageWrapper>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.image} alt={member.name} loading="lazy" />
              </ImageWrapper>

              <MemberInfo>
                <MemberName>{member.name}</MemberName>
                <MemberRole>{member.role}</MemberRole>
                <MemberBio>{member.bio}</MemberBio>

                <TagGroup>
                  {member.skills.map((skill, sIdx) => (
                    <SkillTag key={sIdx}>{skill}</SkillTag>
                  ))}
                </TagGroup>

                <SocialLinks>
                  <SocialIconLink href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <LinkedInIcon fontSize="small" />
                  </SocialIconLink>
                  <SocialIconLink href={member.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <GitHubIcon fontSize="small" />
                  </SocialIconLink>
                  <SocialIconLink href={member.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    <TwitterIcon fontSize="small" />
                  </SocialIconLink>
                </SocialLinks>
              </MemberInfo>
            </MemberCard>
          ))}
        </TeamGrid>
      </Container>
    </TeamContainer>
  );
}
