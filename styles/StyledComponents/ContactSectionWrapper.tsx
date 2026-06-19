import styled from 'styled-components';

export const ContactSectionBox = styled.section`
  padding: 120px 0;
  background-color: #08090d;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255, 255, 255, 0.03);

  @media (max-width: 900px) {
    padding: 60px 0;
  }

  @media (max-width: 600px) {
    padding: 45px 0;
  }
`;

export const ContactSplit = styled.div`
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

export const FormCard = styled.div`
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 24px;
  padding: 40px;
  backdrop-filter: blur(16px);
  position: relative;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);

  @media (max-width: 600px) {
    padding: 24px 20px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 100% 100%, rgba(184, 137, 0, 0.05) 0%, transparent 50%);
    pointer-events: none;
    border-radius: 24px;
  }
`;

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const InputGroup = styled.div`
  position: relative;
  width: 100%;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  color: #ffffff;
  font-family: var(--font-outfit);
  font-size: 14px;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${(props: any) => props.theme.palette.secondary.light};
    background: rgba(255, 255, 255, 0.03);
    box-shadow: 0 0 10px rgba(184, 137, 0, 0.1);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.25);
  }
`;

export const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  color: #ffffff;
  font-family: var(--font-outfit);
  font-size: 14px;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;
  resize: none;

  &:focus {
    border-color: ${(props: any) => props.theme.palette.secondary.light};
    background: rgba(255, 255, 255, 0.03);
    box-shadow: 0 0 10px rgba(184, 137, 0, 0.1);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.25);
  }
`;

export const InfoCol = styled.div`
  text-align: left;
`;

export const ContactInfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 40px;
`;

export const InfoItem = styled.div`
  display: flex;
  gap: 20px;
  align-items: flex-start;
`;

export const InfoIconCircle = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: ${(props: any) => props.theme.palette.secondary.light};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);

  svg {
    font-size: 20px;
  }
`;

export const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  
  span {
    font-family: var(--font-outfit);
    font-size: 13px;
    color: rgba(255, 255, 255, 0.45);
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  a, p {
    font-family: var(--font-outfit);
    font-size: 16px;
    color: #ffffff;
    font-weight: 500;
  }

  a:hover {
    color: ${(props: any) => props.theme.palette.secondary.light};
  }
`;
