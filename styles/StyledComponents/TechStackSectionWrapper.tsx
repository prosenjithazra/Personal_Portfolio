import styled from 'styled-components';

export const TechStackContainer = styled.section`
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

export const DualGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (min-width: 900px) {
    grid-template-columns: 0.9fr 1.1fr;
  }
`;

export const CanvasContainer = styled.div`
  width: 100%;
  height: 500px;
  position: relative;
  background: radial-gradient(circle, rgba(184, 137, 0, 0.05) 0%, rgba(0, 0, 0, 0) 70%);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(8px);
  overflow: hidden;

  @media (max-width: 900px) {
    height: 380px;
  }
`;

export const TechContent = styled.div`
  text-align: left;
`;

export const TechGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 35px;

  @media (min-width: 480px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const TechItemBadge = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 10px;
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;

  span {
    font-family: var(--font-outfit);
    font-size: 13px;
    font-weight: 500;
    color: ${(props: any) => props.theme.palette.text.secondary};
    margin-top: 8px;
  }

  svg {
    width: 24px;
    height: 24px;
    color: rgba(255, 255, 255, 0.45);
    transition: all 0.3s ease;
  }

  &:hover {
    border-color: rgba(184, 137, 0, 0.25);
    background: rgba(184, 137, 0, 0.02);
    transform: translateY(-3px);

    svg {
      color: ${(props: any) => props.theme.palette.secondary.light};
      filter: drop-shadow(0 0 8px ${(props: any) => props.theme.palette.secondary.light});
    }

    span {
      color: #ffffff;
    }
  }
`;
