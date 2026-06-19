import styled from 'styled-components';

export const ServicesContainer = styled.section`
  padding: 120px 0;
  background-color: #08090d;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);

  @media (max-width: 900px) {
    padding: 60px 0;
  }

  @media (max-width: 600px) {
    padding: 45px 0;
  }
`;

export const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 70px;
  position: relative;
  z-index: 2;
`;

export const SectionSub = styled.span`
  font-family: var(--font-outfit);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  color: ${(props: any) => props.theme.palette.secondary.light};
  text-transform: uppercase;
  margin-bottom: 12px;
  display: block;
`;

export const SectionTitle = styled.h2`
  font-family: var(--font-play-fair);
  font-size: 36px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 16px;
  letter-spacing: -0.5px;

  @media (min-width: 900px) {
    font-size: 44px;
  }
`;

export const SectionDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 15px;
  color: ${(props: any) => props.theme.palette.text.secondary};
  max-width: 620px;
  margin: 0 auto;
  line-height: 1.6;
`;

export const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
  position: relative;
  z-index: 2;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const GlassCard = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 40px 30px;
  backdrop-filter: blur(12px);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  position: relative;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 50% 0%, rgba(184, 137, 0, 0.08) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  &:hover {
    transform: translateY(-8px);
    border-color: rgba(184, 137, 0, 0.3);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3), 0 0 20px rgba(184, 137, 0, 0.05);

    &::before {
      opacity: 1;
    }
  }
`;

export const CardIconBox = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 28px;
  transition: all 0.3s ease;

  svg {
    width: 28px;
    height: 28px;
    transition: all 0.3s ease;
  }

  ${GlassCard}:hover & {
    background: ${(props: any) => props.theme.palette.secondary.light};
    color: #ffffff;
    box-shadow: 0 0 15px ${(props: any) => props.theme.palette.secondary.light};
    
    svg {
      transform: scale(1.1);
    }
  }
`;

export const CardTitle = styled.h3`
  font-family: var(--font-play-fair);
  font-size: 20px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 12px;
`;

export const CardDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 14px;
  line-height: 1.5;
  color: ${(props: any) => props.theme.palette.text.secondary};
  margin-bottom: 24px;
  flex-grow: 1;
`;

export const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
`;

export const TechTag = styled.span`
  font-family: var(--font-outfit);
  font-size: 11px;
  font-weight: 500;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;

  ${GlassCard}:hover & {
    border-color: rgba(184, 137, 0, 0.15);
    color: ${(props: any) => props.theme.palette.secondary.light};
    background: rgba(184, 137, 0, 0.03);
  }
`;
