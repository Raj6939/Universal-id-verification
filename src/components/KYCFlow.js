import React, { useState } from 'react';
import styled from 'styled-components';
import FaceMapping from './FaceMapping';
import DateOfBirth from './DateOfBirth';
import ProgressIndicator from './ProgressIndicator';

const Container = styled.div`
  min-height: 100vh;
  background-color: #ffffff;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Header = styled.header`
  width: 100%;
  max-width: 420px;
  margin-bottom: 2rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 0.9rem;
  color: var(--text-secondary);
`;

const ProgressWrapper = styled.div`
  width: 100%;
  max-width: 420px;
  margin-bottom: 1.5rem;
`;

const StepContainer = styled.div`
  width: 100%;
  max-width: 420px;
`;

const CompletionCard = styled.div`
  width: 100%;
  padding: 2rem;
  background-color: var(--surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  text-align: center;
  animation: fadeIn 0.4s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const CompletionIcon = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: #000000;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 1.5rem;
`;

const CompletionTitle = styled.h2`
  font-size: 1.25rem;
  margin-bottom: 1rem;
  font-weight: 600;
  color: #000000;
`;

const CompletionText = styled.p`
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 2rem;
`;

const CapturedImage = styled.img`
  width: 100%;
  max-width: 240px;
  border-radius: var(--radius-md);
  margin: 0 auto 1.5rem;
  display: block;
  border: 1px solid var(--border);
`;

const InfoText = styled.p`
  color: var(--text-secondary);
  font-size: 0.85rem;
  padding: 0.75rem;
  background-color: var(--primary-light);
  border-radius: var(--radius-sm);
  display: inline-block;
`;

const KYCFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [faceImage, setFaceImage] = useState(null);
  const [dateOfBirth, setDateOfBirth] = useState(null);

  const steps = [
    { label: 'Face ID', icon: '1' },
    { label: 'Date of Birth', icon: '2' },
    { label: 'Complete', icon: '3' }
  ];

  const handleFaceCapture = (imageSrc) => {
    setFaceImage(imageSrc);
    setCurrentStep(1);
  };

  const handleDOBComplete = (dob) => {
    setDateOfBirth(dob);
    setCurrentStep(2);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <FaceMapping onComplete={handleFaceCapture} />;
      case 1:
        return <DateOfBirth onComplete={handleDOBComplete} />;
      case 2:
        return (
          <CompletionCard>
            <CompletionIcon>✓</CompletionIcon>
            <CompletionTitle>Verification Complete</CompletionTitle>
            <CompletionText>
              Your identity has been verified successfully.
            </CompletionText>
            {faceImage && (
              <CapturedImage 
                src={faceImage} 
                alt="Verified face" 
              />
            )}
            {dateOfBirth && (
              <InfoText>
                Date of Birth: {dateOfBirth.toLocaleDateString()}
              </InfoText>
            )}
          </CompletionCard>
        );
      default:
        return null;
    }
  };

  return (
    <Container>
      <Header>
        <Title>Identity Verification</Title>
        <Subtitle>Complete these steps to verify your identity</Subtitle>
      </Header>
      
      <ProgressWrapper>
        <ProgressIndicator 
          currentStep={currentStep} 
          steps={steps} 
        />
      </ProgressWrapper>
      
      <StepContainer>
        {renderCurrentStep()}
      </StepContainer>
    </Container>
  );
};

export default KYCFlow; 