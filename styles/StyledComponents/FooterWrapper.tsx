import styled from 'styled-components';

export const FooterBox = styled.footer`
  background-color: #06070a;
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  padding: 80px 0 40px 0;
  position: relative;
  overflow: hidden;

  @media (max-width: 900px) {
    padding: 60px 0 120px 0; /* Add bottom margin so bottom nav bar does not block content */
  }
`;

export const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  margin-bottom: 60px;
  position: relative;
  z-index: 2;

  @media (min-width: 600px) {
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
  }
`;

export const FooterCol = styled.div`
  display: flex;
  flex-direction: column;
`;

export const BrandInfo = styled.div`
  margin-bottom: 24px;
`;

export const BrandDesc = styled.p`
  font-family: var(--font-outfit);
  font-size: 14px;
  line-height: 1.6;
  color: ${(props: any) => props.theme.palette.text.secondary};
  max-width: 280px;
  margin-top: 15px;
`;

export const ColTitle = styled.h4`
  font-family: var(--font-play-fair);
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
`;

export const FooterLinks = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const FooterLink = styled.li`
  font-family: var(--font-outfit);
  font-size: 14px;
  color: ${(props: any) => props.theme.palette.text.secondary};
  
  a {
    transition: all 0.3s ease;
    
    &:hover {
      color: ${(props: any) => props.theme.palette.secondary.light};
      padding-left: 4px;
    }
  }
`;

export const NewsletterBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  p {
    font-family: var(--font-outfit);
    font-size: 14px;
    color: ${(props: any) => props.theme.palette.text.secondary};
    line-height: 1.5;
    margin-bottom: 12px;
  }
`;

export const SubInputRow = styled.div`
  display: flex;
  position: relative;
  
  input {
    width: 100%;
    padding: 12px 50px 12px 16px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 8px;
    color: #ffffff;
    font-family: var(--font-outfit);
    font-size: 13px;
    
    &:focus {
      border-color: ${(props: any) => props.theme.palette.secondary.light};
    }
  }
  
  button {
    position: absolute;
    right: 4px;
    top: 4px;
    bottom: 4px;
    padding: 0 18px;
    background: ${(props: any) => props.theme.palette.primary.main};
    border: none;
    border-radius: 6px;
    color: #ffffff;
    font-family: var(--font-outfit);
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      background: ${(props: any) => props.theme.palette.primary.dark};
      box-shadow: 0 0 12px ${(props: any) => props.theme.palette.primary.main}4d;
    }
  }
`;

export const BottomBar = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;

  @media (min-width: 768px) {
    flex-direction: row;
  }
  
  p {
    font-family: var(--font-outfit);
    font-size: 13px;
    color: ${(props: any) => props.theme.palette.text.secondary};
  }
`;
