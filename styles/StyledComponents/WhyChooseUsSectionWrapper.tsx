import styled from 'styled-components';

export const WhyChooseContainer = styled.section`
  padding: 120px 0;
  background-color: #06070a;
  position: relative;
  overflow: hidden;

  @media (max-width: 900px) {
    padding: 60px 0;
  }

  @media (max-width: 600px) {
    padding: 45px 0;
  }
`;

export const SplitLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (min-width: 900px) {
    grid-template-columns: 0.95fr 1.05fr;
  }
`;

export const InfoPart = styled.div`
  text-align: left;
`;

export const AccordionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const AccordionCard = styled.div<{ $active: boolean }>`
  background: ${props => props.$active ? 'rgba(184, 137, 0, 0.02)' : 'rgba(255, 255, 255, 0.01)'};
  border: 1px solid ${props => props.$active ? 'rgba(184, 137, 0, 0.2)' : 'rgba(255, 255, 255, 0.03)'};
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(184, 137, 0, 0.2);
    background: rgba(184, 137, 0, 0.01);
  }
`;

export const AccordionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  svg {
    color: ${(props: any) => props.theme.palette.secondary.light};
    transition: transform 0.3s ease;
  }
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const IconContainer = styled.div<{ $active: boolean }>`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: ${props => props.$active ? 'rgba(184, 137, 0, 0.1)' : 'rgba(255, 255, 255, 0.02)'};
  border: 1px solid ${props => props.$active ? 'rgba(184, 137, 0, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.$active ? '#ffffff' : 'rgba(255, 255, 255, 0.5)'};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const AccordionTitle = styled.h3`
  font-family: var(--font-play-fair);
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
`;

export const AccordionBody = styled.div<{ $active: boolean }>`
  max-height: ${props => props.$active ? '150px' : '0'};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
  
  p {
    font-family: var(--font-outfit);
    font-size: 14px;
    line-height: 1.5;
    color: ${(props: any) => props.theme.palette.text.secondary};
    padding-top: 14px;
    padding-left: 56px;
  }
`;

export const ShowcaseVisual = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  background: radial-gradient(circle, rgba(184, 137, 0, 0.05) 0%, rgba(0, 0, 0, 0) 70%);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.02);
  overflow: hidden;

  @media (max-width: 900px) {
    height: 300px;
  }
`;

export const FloatingHex = styled.div<{ delay: number; scale: number }>`
  position: absolute;
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.03);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.5);
  font-family: var(--font-outfit);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  transform: scale(${props => props.scale});

  svg {
    font-size: 24px;
    margin-bottom: 6px;
    color: ${(props: any) => props.theme.palette.secondary.light};
  }

  @media (max-width: 600px) {
    width: 90px;
    height: 90px;
    font-size: 9px;
    
    svg {
      font-size: 18px;
      margin-bottom: 4px;
    }
  }

  &:hover {
    background: rgba(184, 137, 0, 0.05);
    border-color: rgba(184, 137, 0, 0.3);
    color: #ffffff;
    box-shadow: 0 0 15px rgba(184, 137, 0, 0.1);
  }
`;
