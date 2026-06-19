import styled from 'styled-components';

export const ProcessContainer = styled.section`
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

export const TimelineWrapper = styled.div`
  margin-top: 60px;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 40px;

`;

export const TimelineItem = styled.div<{ index: number }>`
  position: relative;
  display: flex;
  flex-direction: column;
  padding-left: 50px;
  z-index: 2;

  @media (min-width: 900px) {
    flex-direction: row;
    justify-content: ${props => props.index % 2 === 0 ? 'flex-end' : 'flex-start'};
    padding-left: 0;
    width: 50%;
    align-self: ${props => props.index % 2 === 0 ? 'flex-start' : 'flex-end'};
    text-align: ${props => props.index % 2 === 0 ? 'right' : 'left'};
  }
`;

export const TimelineDot = styled.div`
  position: absolute;
  top: 4px;
  left: 11px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #08090d;
  border: 3px solid rgba(255, 255, 255, 0.1);
  z-index: 3;
  transition: all 0.4s ease;

  @media (min-width: 900px) {
    left: auto;
    right: -10px;
    top: 25px;
    
    /* Swap dots positions for odd items */
    ${TimelineItem}:nth-child(odd) & {
      right: auto;
      left: -10px;
    }
  }
`;

export const ProcessCard = styled.div`
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 30px;
  max-width: 460px;
  backdrop-filter: blur(8px);
  transition: all 0.4s ease;

  @media (min-width: 900px) {
    /* Set margin relative to container alignment */
    ${TimelineItem}:nth-child(even) & {
      margin-right: 40px;
    }
    ${TimelineItem}:nth-child(odd) & {
      margin-left: 40px;
    }
  }

  &:hover {
    border-color: rgba(184, 137, 0, 0.2);
    background: rgba(255, 255, 255, 0.02);
  }
`;

export const StepNumber = styled.span`
  font-family: var(--font-outfit);
  font-size: 12px;
  font-weight: 700;
  color: ${(props: any) => props.theme.palette.secondary.light};
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 8px;
  display: block;
`;

export const StepTitle = styled.h3`
  font-family: var(--font-play-fair);
  font-size: 19px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 12px;
`;

export const StepDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 14px;
  line-height: 1.5;
  color: ${(props: any) => props.theme.palette.text.secondary};
`;
