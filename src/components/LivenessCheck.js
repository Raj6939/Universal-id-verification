import React, { useState } from 'react';
import styled from 'styled-components';
import ProgressIndicator from './ProgressIndicator';
import FaceMapping from './FaceMapping';

const LivenessContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  min-height: 100vh;
  background-color: #ffffff;
  max-width: 100%;
  margin: 0 auto;
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2.5rem;
  width: 100%;
  gap: 12px;
`;

const Step = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${props => props.active ? '#000000' : '#e0e0e0'};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Button = styled.button`
  background-color: #000000;
  color: #ffffff;
  border: none;
  padding: 1.25rem 2.5rem;
  border-radius: 16px;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 2rem 0;
  cursor: pointer;
  width: 100%;
  max-width: 360px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);

  &:disabled {
    background-color: #e0e0e0;
    color: #999999;
    cursor: not-allowed;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Instructions = styled.div`
  color: #000000;
  text-align: center;
  margin: 0.5rem 0 2.5rem;
  padding: 0 1rem;
  max-width: 360px;

  h2 {
    font-size: 1.75rem;
    margin-bottom: 1rem;
    font-weight: 700;
    letter-spacing: -0.5px;
  }

  p {
    color: #666666;
    font-size: 1.1rem;
    line-height: 1.5;
    letter-spacing: 0.3px;
  }
`;

const StepText = styled.div`
  font-size: 0.9rem;
  color: #666666;
  margin-top: 1rem;
  text-align: center;
  letter-spacing: 0.5px;
`;

const VerificationResult = styled.div`
  width: 100%;
  max-width: 360px;
  margin: 2rem auto;
  padding: 2rem;
  border-radius: 24px;
  background-color: #f8f8f8;
  text-align: center;
  display: ${props => props.show ? 'block' : 'none'};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  animation: fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ResultText = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #000000;
  letter-spacing: 0.5px;
`;

const CapturedImage = styled.img`
  width: 100%;
  max-width: 360px;
  border-radius: 24px;
  margin: 2rem 0;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  animation: fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
`;

const LivenessCheck = ({ onComplete }) => {
  const [isMapping, setIsMapping] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationComplete, setVerificationComplete] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  
  const verificationSteps = [
    { label: 'Capture', icon: '' },
    { label: 'Process', icon: '' },
    { label: 'Save', icon: '' },
    { label: 'Complete', icon: '' }
  ];

  const startMapping = () => {
    setIsMapping(true);
  };

  const handleImageCapture = (imageSrc) => {
    setCapturedImage(imageSrc);
    setIsMapping(false);
    setIsVerifying(true);
    setCurrentStep(0);
    
    // Simulate verification steps
    setTimeout(() => {
      setCurrentStep(1);
      setTimeout(() => {
        setCurrentStep(2);
        setTimeout(() => {
          setCurrentStep(3);
          setTimeout(() => {
            setIsVerifying(false);
            setVerificationComplete(true);
            onComplete && onComplete(imageSrc);
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <LivenessContainer>
      <StepIndicator>
        <Step active />
        <Step />
        <Step />
        <Step />
      </StepIndicator>
      
      <Instructions>
        <h2>Face Verification</h2>
        <p>Position your face in the frame and click capture when ready</p>
      </Instructions>
      
      {!isMapping && !isVerifying && !verificationComplete && (
        <FaceMapping onComplete={handleImageCapture} />
      )}
      
      {isVerifying && capturedImage && (
        <>
          <CapturedImage src={capturedImage} alt="Captured face" />
          <ProgressIndicator 
            currentStep={currentStep} 
            steps={verificationSteps} 
          />
        </>
      )}
      
      {verificationComplete && (
        <VerificationResult show={verificationComplete}>
          <ResultText>Verification complete</ResultText>
        </VerificationResult>
      )}

      {!isMapping && !isVerifying && !verificationComplete && (
        <Button onClick={startMapping}>
          Start Verification
        </Button>
      )}
      
      <StepText>1 of 4 steps</StepText>
    </LivenessContainer>
  );
};

export default LivenessCheck; 