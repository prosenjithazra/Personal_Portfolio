import styled from 'styled-components';

export const AboutContainer = styled.section`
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

export const MainSplit = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 60px;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const AboutContent = styled.div`
  text-align: left;
`;

export const StatisticsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
`;

export const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 30px 24px;
  text-align: center;
  backdrop-filter: blur(8px);
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(184, 137, 0, 0.15);
    background: rgba(184, 137, 0, 0.01);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }
`;

export const StatNumber = styled.div`
  font-family: var(--font-play-fair);
  font-size: 38px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 8px;
  display: flex;
  justify-content: center;
  align-items: baseline;
  
  span {
    color: ${(props: any) => props.theme.palette.secondary.light};
  }

  @media (min-width: 600px) {
    font-size: 48px;
  }
`;

export const StatLabel = styled.span`
  font-family: var(--font-outfit);
  font-size: 13px;
  font-weight: 500;
  color: ${(props: any) => props.theme.palette.text.secondary};
  text-transform: uppercase;
  letter-spacing: 1px;
  display: block;
`;

export const MissionQuoteBox = styled.div`
  margin-top: 35px;
  padding-left: 20px;
  border-left: 3px solid ${(props: any) => props.theme.palette.secondary.light};
  
  p {
    font-family: var(--font-play-fair);
    font-size: 18px;
    font-style: italic;
    color: #ffffff;
    line-height: 1.5;
  }
`;
