import styled from 'styled-components';
import { Typography } from '@mui/material';

export const HeroContainer = styled.section`
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: #06070a;
`;

export const OverlayGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: center;
  position: relative;
  z-index: 2;
  width: 100%;
  padding-top: 120px;
  padding-bottom: 40px;

  @media (max-width: 900px) {
    padding-top: 85px;
    padding-bottom: 15px;
    gap: 20px;
  }

  @media (min-width: 900px) {
    grid-template-columns: 1.2fr 0.8fr;
  }
`;

export const HeroContent = styled.div`
  text-align: left;
`;

export const TaglineBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(184, 137, 0, 0.08);
  border: 1px solid rgba(184, 137, 0, 0.2);
  border-radius: 30px;
  color: ${(props: any) => props.theme.palette.secondary.light};
  font-family: var(--font-outfit);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 24px;
  backdrop-filter: blur(8px);
`;

export const PulseDot = styled.span`
  width: 6px;
  height: 6px;
  background-color: ${(props: any) => props.theme.palette.secondary.light};
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 8px ${(props: any) => props.theme.palette.secondary.light};
`;

export const HeroHeading = styled.h1`
  font-family: var(--font-play-fair);
  font-size: 42px;
  line-height: 1.15;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 24px;
  letter-spacing: -1.5px;

  @media (min-width: 600px) {
    font-size: 56px;
  }

  @media (min-width: 1200px) {
    font-size: 68px;
  }
`;

export const GoldGradientText = styled.span`
  background: linear-gradient(135deg, #ffffff 20%, ${(props: any) => props.theme.palette.secondary.light} 80%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(184, 137, 0, 0.15);
`;

export const HeroDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 16px;
  line-height: 1.6;
  color: ${(props: any) => props.theme.palette.text.secondary};
  margin-bottom: 40px;
  max-width: 580px;

  @media (min-width: 900px) {
    font-size: 18px;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`;

export const InteractiveCanvasWrapper = styled.div`
  width: 100%;
  height: 580px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 1200px) {
    height: 500px;
  }

  @media (max-width: 900px) {
    height: 460px;
  }

  @media (max-width: 600px) {
    height: 400px;
  }
`;

export const GlowingLogo = styled(Typography)`
  font-family: var(--font-sora);
  font-weight: 700;
  color: ${(props: any) => props.theme.palette.text.primary};
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  
  span {
    color: ${(props: any) => props.theme.palette.secondary.light};
  }
`;
