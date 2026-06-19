import styled from 'styled-components';

export const PortfolioContainer = styled.section`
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

export const FilterBar = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 55px;
  position: relative;
  z-index: 2;
`;

export const FilterBtn = styled.button<{ $active: boolean }>`
  font-family: var(--font-outfit);
  font-size: 14px;
  font-weight: 600;
  padding: 10px 24px;
  border-radius: 30px;
  border: 1px solid ${props => props.$active ? 'rgba(184, 137, 0, 0.4)' : 'rgba(255, 255, 255, 0.05)'};
  background: ${props => props.$active ? 'rgba(184, 137, 0, 0.1)' : 'rgba(255, 255, 255, 0.02)'};
  color: ${props => props.$active ? '#ffffff' : 'rgba(255, 255, 255, 0.6)'};
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
  backdrop-filter: blur(8px);

  &:hover {
    color: #ffffff;
    border-color: rgba(184, 137, 0, 0.25);
    background: rgba(184, 137, 0, 0.05);
    transform: translateY(-2px);
  }
`;

export const PortfolioGrid = styled.div`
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

export const ProjectCard = styled.div`
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(184, 137, 0, 0.2);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
  }
`;

export const ProjectImageWrapper = styled.div`
  width: 100%;
  height: 220px;
  position: relative;
  overflow: hidden;
  background: #14151a;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(0deg, rgba(6, 7, 10, 0.9) 0%, transparent 60%);
    z-index: 1;
  }
`;

export const ProjectImage = styled.div<{ $bgUrl: string }>`
  width: 100%;
  height: 100%;
  background-image: url(${props => props.$bgUrl});
  background-size: cover;
  background-position: center;
  transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);

  ${ProjectCard}:hover & {
    transform: scale(1.08);
  }
`;

export const CategoryTag = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  font-family: var(--font-outfit);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 5px 12px;
  background: rgba(6, 7, 10, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  color: ${(props: any) => props.theme.palette.secondary.light};
  backdrop-filter: blur(4px);
`;

export const ProjectInfo = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  position: relative;
  z-index: 2;
`;

export const ProjectTitle = styled.h3`
  font-family: var(--font-play-fair);
  font-size: 19px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 10px;
  transition: color 0.3s ease;

  ${ProjectCard}:hover & {
    color: ${(props: any) => props.theme.palette.secondary.light};
  }
`;

export const ProjectDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 14px;
  color: ${(props: any) => props.theme.palette.text.secondary};
  line-height: 1.5;
  margin-bottom: 20px;
`;

export const LinkWrapper = styled.div`
  margin-top: auto;
  display: flex;
  align-items: center;
  font-family: var(--font-outfit);
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
  
  svg {
    font-size: 16px;
    margin-left: 6px;
    transition: transform 0.3s ease;
  }

  ${ProjectCard}:hover & svg {
    transform: translateX(4px);
  }
`;
