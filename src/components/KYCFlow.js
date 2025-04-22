import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { QRCodeSVG } from 'qrcode.react';
import InitialScreen from './InitialScreen';
import FaceMapping from './FaceMapping';
import DateOfBirth from './DateOfBirth';
import PhoneProcessing from './PhoneProcessing';
import PhoneVerification from './PhoneVerification';
import DataConfirmation from './DataConfirmation';
import PinSetup from './PinSetup';
import ProgressIndicator from './ProgressIndicator';
import KYCDataVerification from './KYCDataVerification';
import DigitalIdCreation from './DigitalIdCreation';
import logo from '../assets/logo.svg';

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

const LogoContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 100px;
  height: auto;
  z-index: 100;
`;

const LogoImage = styled.img`
  width: 100%;
  height: auto;
`;

const KYCFlow = () => {
  const [flow, setFlow] = useState('initial'); // 'initial', 'register'
  const [currentStep, setCurrentStep] = useState(0);
  const [faceImage, setFaceImage] = useState(null);
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [address, setAddress] = useState(null);
  const [processingPhone, setProcessingPhone] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [verifyingKYCData, setVerifyingKYCData] = useState(false);
  const [creatingDigitalId, setCreatingDigitalId] = useState(false);
  const [kycData, setKycData] = useState(null);
  const [pin, setPin] = useState(null);
  const [verificationId, setVerificationId] = useState(null);

  const steps = ['Liveness Check', 'Personal Info', 'Verify Phone', 'KYC Verification', 'Digital ID', 'Confirm Data', 'Setup PIN', 'Complete'];

  const handleFlowSelection = (selectedFlow) => {
    setFlow(selectedFlow);
    if (selectedFlow === 'register') {
      setCurrentStep(0);
    }
  };

  const handleFaceCapture = (imageSrc) => {
    setFaceImage(imageSrc);
    setCurrentStep(1);
  };

  const handlePersonalInfoComplete = (dob, phone, addressData) => {
    setDateOfBirth(dob);
    setPhoneNumber(phone);
    setAddress(addressData);
    setProcessingPhone(true);
  };

  const handlePhoneProcessingComplete = () => {
    setProcessingPhone(false);
    setCurrentStep(2);
  };

  const handlePhoneVerified = () => {
    setPhoneVerified(true);
    setVerifyingKYCData(true);
    setCurrentStep(3);
  };

  const handleKYCDataVerified = (userData) => {
    setKycData(userData);
    setVerifyingKYCData(false);
    setCreatingDigitalId(true);
  };

  const handleDigitalIdCreated = () => {
    setCreatingDigitalId(false);
    setCurrentStep(4);
  };

  const handleDataConfirmed = () => {
    setCurrentStep(5);
  };
  
  const handlePinSetup = (setupPin) => {
    setPin(setupPin);
    const id = generateVerificationId();
    setVerificationId(id);
    setCurrentStep(7);
  };

  const generateVerificationId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `HM-${timestamp}-${random}`;
  };

  const renderCurrentStep = () => {
    switch (flow) {
      case 'initial':
        return <InitialScreen onSelectOption={handleFlowSelection} />;
      case 'register':
        switch (currentStep) {
          case 0:
            return <FaceMapping onComplete={handleFaceCapture} />;
          case 1:
            if (processingPhone) {
              return <PhoneProcessing phoneNumber={phoneNumber} onComplete={handlePhoneProcessingComplete} />;
            }
            return <DateOfBirth onComplete={handlePersonalInfoComplete} />;
          case 2:
            return <PhoneVerification phoneNumber={phoneNumber} onComplete={handlePhoneVerified} />;
          case 3:
            if (verifyingKYCData) {
              return <KYCDataVerification phoneNumber={phoneNumber} onComplete={handleKYCDataVerified} />;
            }
            if (creatingDigitalId) {
              return <DigitalIdCreation onComplete={handleDigitalIdCreated} />;
            }
            return <DataConfirmation 
              faceImage={faceImage}
              dateOfBirth={dateOfBirth}
              phoneNumber={phoneNumber}
              address={address}
              kycData={kycData}
              onComplete={handleDataConfirmed}
              onEdit={(step) => setCurrentStep(step)}
            />;
          case 4:
            return <DataConfirmation 
              faceImage={faceImage}
              dateOfBirth={dateOfBirth}
              phoneNumber={phoneNumber}
              address={address}
              kycData={kycData}
              onComplete={handleDataConfirmed}
              onEdit={(step) => setCurrentStep(step)}
            />;
          case 5:
            return <PinSetup onComplete={handlePinSetup} />;
          case 7:
            return (
              <CompletionCard>
                <CompletionIcon>✓</CompletionIcon>
                <CompletionTitle>Verification Complete</CompletionTitle>
                <CompletionText>
                  Your Digital ID is ready to be shared securely.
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
                
                <InfoText>
                  Verification ID: {verificationId}
                </InfoText>
              </CompletionCard>
            );
          default:
            return null;
        }
      default:
        return null;
    }
  };

  const displayStep = Math.min(currentStep, steps.length - 1);

  return (
    <Container>
      {flow === 'register' && (
        <>
          <Header>
            <Title>{steps[displayStep]}</Title>
            <Subtitle>Complete these steps to verify your identity and secure your account</Subtitle>
          </Header>
          
          <ProgressWrapper>
            <ProgressIndicator 
              currentStep={displayStep + 1} 
              totalSteps={8}
              labels={steps}
            />
          </ProgressWrapper>
        </>
      )}
      
      <StepContainer>
        {renderCurrentStep()}
      </StepContainer>
      
      <LogoContainer>
        <LogoImage src={logo} alt="KYXStart Logo" />
      </LogoContainer>
    </Container>
  );
};

export default KYCFlow; 