import styled from 'styled-components';

export const PlansContainer = styled.section`
  padding: 100px 0;
  background-color: #06070a;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);

  @media (max-width: 900px) {
    padding: 60px 0;
  }

  @media (max-width: 600px) {
    padding: 45px 0;
  }
`;

export const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
  position: relative;
  z-index: 2;
`;

export const SectionSub = styled.span`
  font-family: var(--font-outfit);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  color: ${(props: any) => props.theme.palette.secondary.light || '#22D3EE'};
  text-transform: uppercase;
  margin-bottom: 12px;
  display: block;
`;

export const SectionTitle = styled.h2`
  font-family: var(--font-play-fair);
  font-size: 34px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 16px;
  letter-spacing: -0.5px;

  @media (min-width: 900px) {
    font-size: 42px;
  }
`;

export const SectionDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 15px;
  color: ${(props: any) => props.theme.palette.text.secondary || '#94A3B8'};
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
`;

export const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  position: relative;
  z-index: 2;
  align-items: stretch;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const CardWrapper = styled.div`
  height: 100%;
  display: flex;
`;

export const PlanGlassCard = styled.div<{ $featured?: boolean }>`
  background: ${props => props.$featured 
    ? 'linear-gradient(180deg, rgba(34, 211, 238, 0.05) 0%, rgba(15, 23, 42, 0.6) 100%)' 
    : 'linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(15, 23, 42, 0.4) 100%)'};
  border: 1px solid ${props => props.$featured 
    ? 'rgba(34, 211, 238, 0.35)' 
    : 'rgba(255, 255, 255, 0.07)'};
  border-radius: 20px;
  padding: 32px 24px;
  backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  box-shadow: ${props => props.$featured ? '0 10px 30px rgba(34, 211, 238, 0.1)' : 'none'};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle at 50% 0%, 
      ${props => props.$featured ? 'rgba(34, 211, 238, 0.15)' : 'rgba(99, 102, 241, 0.1)'} 0%, 
      transparent 70%
    );
    opacity: ${props => props.$featured ? '1' : '0'};
    transition: opacity 0.4s ease;
  }

  &:hover {
    transform: translateY(-6px);
    border-color: ${props => props.$featured ? 'rgba(34, 211, 238, 0.6)' : 'rgba(99, 102, 241, 0.4)'};
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), 0 0 25px ${props => props.$featured ? 'rgba(34, 211, 238, 0.2)' : 'rgba(99, 102, 241, 0.15)'};

    &::before {
      opacity: 1;
    }
  }
`;

export const CardTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

export const CardIconBox = styled.div<{ $featured?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.$featured ? 'rgba(34, 211, 238, 0.12)' : 'rgba(255, 255, 255, 0.03)'};
  border: 1px solid ${props => props.$featured ? 'rgba(34, 211, 238, 0.3)' : 'rgba(255, 255, 255, 0.08)'};
  color: ${props => props.$featured ? '#22D3EE' : '#818CF8'};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 24px;
    height: 24px;
  }
`;

export const PlanBadge = styled.span<{ $featured?: boolean }>`
  font-family: var(--font-outfit);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 20px;
  background: ${props => props.$featured ? 'rgba(34, 211, 238, 0.15)' : 'rgba(255, 255, 255, 0.04)'};
  border: 1px solid ${props => props.$featured ? 'rgba(34, 211, 238, 0.4)' : 'rgba(255, 255, 255, 0.08)'};
  color: ${props => props.$featured ? '#67E8F9' : 'rgba(255, 255, 255, 0.7)'};
`;

export const PlanTitle = styled.h3`
  font-family: var(--font-play-fair);
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 8px;
`;

export const PlanSubtitle = styled.p`
  font-family: var(--font-outfit);
  font-size: 13.5px;
  line-height: 1.5;
  color: ${(props: any) => props.theme.palette.text.secondary || '#94A3B8'};
  margin-bottom: 20px;
  min-height: 40px;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
  margin-bottom: 20px;
`;

export const InclusionsHeader = styled.h4`
  font-family: var(--font-outfit);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 16px;
`;

export const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 28px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
`;

export const FeatureItem = styled.li<{ $highlight?: boolean }>`
  font-family: var(--font-outfit);
  font-size: 13.5px;
  color: ${props => props.$highlight ? '#22D3EE' : 'rgba(255, 255, 255, 0.85)'};
  font-weight: ${props => props.$highlight ? '600' : '400'};
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.4;

  svg {
    color: ${props => props.$highlight ? '#22D3EE' : '#818CF8'};
    font-size: 17px;
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

export const ActionWrapper = styled.div`
  margin-top: auto;
  position: relative;
  z-index: 3;
`;
