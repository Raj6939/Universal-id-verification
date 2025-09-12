import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import logo from '../assets/personal-data.png';


const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background-color: var(--background);
  padding: var(--spacing-xl) var(--spacing-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 480px) {
    padding: var(--spacing-lg) var(--spacing-sm);
  }
`;

const Header = styled.header`
  width: 100%;
  max-width: 480px;
  margin-bottom: var(--spacing-xxl);
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
  
  @media (max-width: 480px) {
    margin-bottom: var(--spacing-xl);
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: var(--spacing-md);
  
  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: var(--text-secondary);
  line-height: 1.5;
  max-width: 90%;
  margin: 0 auto;
  
  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

const OptionButton = styled.button`
  background-color: var(--surface);
  border: 2px solid var(--primary);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--primary);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  box-shadow: 0 8px 24px var(--shadow);
  width: 100%;
  max-width: 480px;
  margin-top: var(--spacing-lg);
  animation: ${fadeIn} 0.5s ease-out 0.2s backwards;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(38, 198, 218, 0.15);
    background-color: var(--primary);
    color: white;
  }

  &:active {
    transform: translateY(-2px);
  }
  
  @media (max-width: 480px) {
    padding: var(--spacing-lg);
    border-radius: var(--radius-md);
    font-size: 1.1rem;
  }
`;

const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: ${props => props.isHovered ? 'white' : 'rgba(38, 198, 218, 0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  @media (max-width: 480px) {
    width: 56px;
    height: 56px;
  }
`;

const DataProtectionSection = styled.div`
  margin-top: 2rem;
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out 0.4s backwards;
`;

const DataProtectionImage = styled.img`
  width: 120px;
  height: auto;
  margin-bottom: 1rem;
`;

const DataProtectionText = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  max-width: 80%;
  margin: 0 auto;
  font-weight: 800;
  font-family: 'Ice Sans', sans-serif;
`;

const InitialScreen = ({ onSelectOption }) => {
  const [hoveredOption, setHoveredOption] = useState(null);
  
  return (
    <Container>
      <Header>
        <Title>Welcome to Iraq Pass</Title>
        <Subtitle>Begin your identity verification process</Subtitle>
      </Header>

      <OptionButton 
        onClick={() => onSelectOption('register')}
        onMouseEnter={() => setHoveredOption('register')}
        onMouseLeave={() => setHoveredOption(null)}
      >
        <IconWrapper isHovered={hoveredOption === 'register'}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" fill="currentColor"/>
          </svg>
        </IconWrapper>
        Register New Iraq Pass
      </OptionButton>

      <OptionButton
        onClick={() => onSelectOption('share')}
        onMouseEnter={() => setHoveredOption('share')}
        onMouseLeave={() => setHoveredOption(null)}
      >
        <IconWrapper isHovered={hoveredOption === 'share'}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 16.08c-0.76 0-1.44 0.3-1.96 0.77l-7.13-4.13c0.05-0.25 0.09-0.51 0.09-0.77s-0.03-0.52-0.09-0.77l7.12-4.13c0.54 0.5 1.25 0.81 2.04 0.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 0.26 0.03 0.52 0.09 0.77l-7.12 4.13c-0.54-0.5-1.25-0.81-2.04-0.81-1.66 0-3 1.34-3 3s1.34 3 3 3c0.79 0 1.5-0.31 2.04-0.81l7.13 4.13c-0.06 0.25-0.09 0.51-0.09 0.77 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/>
          </svg>
        </IconWrapper>
        Share Existing Iraq Pass
      </OptionButton>

      <DataProtectionSection>
        <DataProtectionImage src={logo} alt="Certified Data Protection" />
        <DataProtectionText>
          Your personal data is protected with industry-leading security standards and encryption
        </DataProtectionText>
      </DataProtectionSection>
    </Container>
  );
};

export default InitialScreen; 