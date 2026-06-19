import styled from 'styled-components';

export const StickyHeader = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: ${props => props.$scrolled ? '15px 0' : '25px 0'};
  z-index: 1000;
  backdrop-filter: blur(12px);
  background: ${props => props.$scrolled ? 'rgba(7, 10, 19, 0.85)' : 'rgba(7, 10, 19, 0.5)'};
  border-bottom: 1px solid ${props => props.$scrolled ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)'};
  transition: all 0.4s ease;
`;

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const NavMenu = styled.nav`
  display: none;
  align-items: center;
  gap: 32px;

  @media (min-width: 900px) {
    display: flex;
  }
`;

export const HeaderNavLink = styled.a`
  font-family: var(--font-outfit);
  font-weight: 500;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.65);
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;

  &:hover {
    color: #ffffff;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${(props: any) => props.theme.palette.secondary.light};
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
`;

export const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const BottomNavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 65px;
  background: rgba(7, 10, 19, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 1000;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.5);
  
  @media (min-width: 900px) {
    display: none;
  }
`;

export const BottomNavItem = styled.a<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: ${props => props.$active ? '#22d3ee' : 'rgba(255, 255, 255, 0.55)'};
  text-decoration: none;
  font-family: var(--font-outfit);
  font-size: 10px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 20%;
  height: 100%;

  svg {
    font-size: 20px;
    transition: transform 0.3s ease, color 0.3s ease;
    color: ${props => props.$active ? '#22d3ee' : 'rgba(255, 255, 255, 0.55)'};
  }

  &:hover {
    color: #ffffff;
    svg {
      transform: translateY(-2px);
      color: #ffffff;
    }
  }
`;

