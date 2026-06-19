import styled from 'styled-components';

export const TeamContainer = styled.section`
  padding: 120px 0;
  background-color: #06070a;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255, 255, 255, 0.03);

  @media (max-width: 900px) {
    padding: 60px 0;
  }

  @media (max-width: 600px) {
    padding: 45px 0;
  }
`;

export const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
  position: relative;
  z-index: 2;
  margin-top: 50px;

  @media (min-width: 550px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 950px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const MemberCard = styled.div`
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.03);
    border-color: rgba(99, 102, 241, 0.3); /* Primary glow */
    box-shadow: 0 15px 35px rgba(99, 102, 241, 0.08);
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  padding-top: 110%; /* Tall portrait style */
  overflow: hidden;
  background-color: #0b0f19;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }

  ${MemberCard}:hover & img {
    transform: scale(1.06);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50%;
    background: linear-gradient(to top, rgba(6, 7, 10, 0.9) 0%, rgba(6, 7, 10, 0) 100%);
  }
`;

export const MemberInfo = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

export const MemberName = styled.h3`
  font-family: var(--font-sora);
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 6px 0;
  transition: color 0.3s;

  ${MemberCard}:hover & {
    color: #22d3ee; /* Secondary glow color */
  }
`;

export const MemberRole = styled.span`
  font-family: var(--font-outfit);
  font-size: 13px;
  font-weight: 500;
  color: #a0aec0;
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const MemberBio = styled.p`
  font-family: var(--font-inter);
  font-size: 13px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.6);
  margin: 0 0 20px 0;
`;

export const TagGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  margin-bottom: 16px;
`;

export const SkillTag = styled.span`
  font-family: var(--font-inter);
  font-size: 10px;
  font-weight: 600;
  color: #22d3ee;
  background: rgba(34, 211, 238, 0.05);
  border: 1px solid rgba(34, 211, 238, 0.12);
  padding: 3px 8px;
  border-radius: 30px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 16px;
`;

export const SocialIconLink = styled.a`
  color: rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;
  text-decoration: none;

  &:hover {
    color: #22d3ee;
    transform: translateY(-2px);
  }
`;
