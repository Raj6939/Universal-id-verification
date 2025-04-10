import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { QRCodeSVG } from 'qrcode.react';
import FaceMapping from './FaceMapping';
import DateOfBirth from './DateOfBirth';
import PhoneVerification from './PhoneVerification';
import DataConfirmation from './DataConfirmation';
import PinSetup from './PinSetup';
import ProgressIndicator from './ProgressIndicator';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background-color: #fafafa;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Header = styled.header`
  width: 100%;
  max-width: 480px;
  margin-bottom: 2rem;
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #26c6da;
  margin-bottom: 0.75rem;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: #666;
  line-height: 1.5;
  max-width: 90%;
  margin: 0 auto;
`;

const ProgressWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin-bottom: 1.5rem;
`;

const StepContainer = styled.div`
  width: 100%;
  max-width: 480px;
  animation: ${fadeIn} 0.5s ease-out;
`;

const CompletionCard = styled.div`
  width: 100%;
  padding: 2.5rem 2rem;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
`;

const CompletionIcon = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: #26c6da;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.75rem;
  font-size: 1.8rem;
  box-shadow: 0 10px 25px rgba(38, 198, 218, 0.2);
`;

const CompletionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: #26c6da;
`;

const CompletionText = styled.p`
  color: #666;
  font-size: 1rem;
  margin-bottom: 2.5rem;
  line-height: 1.6;
`;

const CapturedImage = styled.img`
  width: 100%;
  max-width: 260px;
  border-radius: 16px;
  margin: 0 auto 1.75rem;
  display: block;
  border: 1px solid #eee;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
`;

const InfoText = styled.p`
  color: #666;
  font-size: 0.9rem;
  padding: 0.9rem 1.2rem;
  background-color: #f8f8f8;
  border-radius: 12px;
  display: inline-block;
  border: 1px solid #eee;
  margin-bottom: 0.75rem;
`;

const QRCodeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 1.5rem auto;
  background-color: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;
`;

const QRLabel = styled.div`
  margin-top: 0.75rem;
  font-size: 0.9rem;
  color: #666;
  text-align: center;
`;

const KYCFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [faceImage, setFaceImage] = useState(null);
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [pin, setPin] = useState(null);
  const [verificationId, setVerificationId] = useState(null);

  const steps = ['Selfie', 'Personal Info', 'Verify Phone', 'Confirm Data', 'Setup PIN', 'Complete'];

  const handleFaceCapture = (imageSrc) => {
    setFaceImage(imageSrc);
    setCurrentStep(1);
  };

  const handlePersonalInfoComplete = (dob, phone) => {
    setDateOfBirth(dob);
    setPhoneNumber(phone);
    setCurrentStep(2);
  };

  const handlePhoneVerified = () => {
    setPhoneVerified(true);
    setCurrentStep(3);
  };

  const handleDataConfirmed = () => {
    setCurrentStep(4);
  };
  
  const handlePinSetup = (setupPin) => {
    setPin(setupPin);
    const id = generateVerificationId();
    setVerificationId(id);
    setCurrentStep(5);
  };

  const generateVerificationId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `HM-${timestamp}-${random}`;
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <FaceMapping onComplete={handleFaceCapture} />;
      case 1:
        return <DateOfBirth onComplete={handlePersonalInfoComplete} />;
      case 2:
        return <PhoneVerification phoneNumber={phoneNumber} onComplete={handlePhoneVerified} />;
      case 3:
        return <DataConfirmation 
          faceImage={faceImage}
          dateOfBirth={dateOfBirth}
          phoneNumber={phoneNumber}
          onComplete={handleDataConfirmed}
          onEdit={(step) => setCurrentStep(step)}
        />;
      case 4:
        return <PinSetup onComplete={handlePinSetup} />;
      case 5:
        return (
          <CompletionCard>
            <CompletionIcon>✓</CompletionIcon>
            <CompletionTitle>Verification Complete</CompletionTitle>
            <CompletionText>
              Your identity has been verified successfully and your account is now secure.
            </CompletionText>
            
            <QRCodeContainer>
              <QRCodeSVG 
                value={verificationId || 'https://hypermine.com/verify'}
                size={160}
                bgColor={"#ffffff"}
                fgColor={"#26c6da"}
                level={"L"}
                includeMargin={false}
              />
              <QRLabel>Your Verification QR Code</QRLabel>
            </QRCodeContainer>
            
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
            {phoneNumber && phoneVerified && (
              <InfoText>
                Phone: {phoneNumber} (Verified)
              </InfoText>
            )}
            {pin && (
              <InfoText>
                PIN: Set up successfully
              </InfoText>
            )}
            {verificationId && (
              <InfoText>
                Verification ID: {verificationId}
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
        <Subtitle>Complete these steps to verify your identity and secure your account</Subtitle>
      </Header>
      
      <ProgressWrapper>
        <ProgressIndicator 
          currentStep={currentStep + 1} 
          totalSteps={6}
          labels={steps}
        />
      </ProgressWrapper>
      
      <StepContainer>
        {renderCurrentStep()}
      </StepContainer>
    </Container>
  );
};

export default KYCFlow; 