import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% {
    opacity: 0.6;
    transform: scale(0.98);
  }
  50% {
    opacity: 1;
    transform: scale(1.02);
  }
`;

export const LoadingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: #06070a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  color: #ffffff;
  font-family: var(--font-outfit);
`;

export const LogoWrapper = styled.div`
  margin-bottom: 30px;
  animation: ${pulse} 2s infinite ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  svg {
    width: 80px;
    height: 80px;
    fill: ${(props: any) => props.theme.palette.secondary.light};
    filter: drop-shadow(0 0 15px ${(props: any) => props.theme.palette.secondary.light});
  }
`;

export const AgencyName = styled.h2`
  font-family: var(--font-play-fair);
  font-size: 28px;
  font-weight: 700;
  margin-top: 15px;
  letter-spacing: 2px;
  background: linear-gradient(45deg, #ffffff, ${(props: any) => props.theme.palette.secondary.light});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const ProgressWrapper = styled.div`
  width: 240px;
  height: 2px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
`;

export const ProgressBar = styled.div<{ width: number }>`
  height: 100%;
  width: ${props => props.width}%;
  background: linear-gradient(90deg, ${(props: any) => props.theme.palette.primary.light}, ${(props: any) => props.theme.palette.secondary.light});
  box-shadow: 0 0 10px ${(props: any) => props.theme.palette.secondary.light};
  transition: width 0.1s linear;
`;

export const ProgressPercent = styled.span`
  margin-top: 12px;
  font-size: 14px;
  font-weight: 500;
  color: ${(props: any) => props.theme.palette.text.secondary};
  letter-spacing: 1px;
`;
