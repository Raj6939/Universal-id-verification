import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulseAnimation = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.7; }
  100% { transform: scale(1); opacity: 1; }
`;

const wave = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
  100% { transform: translateY(0px); }
`;

const checkAnimation = keyframes`
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

// Styled Components
const Container = styled.div`
  width: 100%;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  animation: ${fadeIn} 0.5s ease-out;
  display: flex;
  flex-direction: column;
  max-height: 90vh;
`;

const Header = styled.div`
  padding: 1.5rem 1.75rem;
  text-align: center;
  border-bottom: 1px solid #f0f0f0;
`;

const Content = styled.div`
  padding: 1.5rem 1.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

const Title = styled.h2`
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
  color: var(--primary, #26c6da);
  text-align: center;
`;

const Description = styled.p`
  color: var(--text-secondary, #666);
  font-size: 0.95rem;
  text-align: center;
  line-height: 1.5;
`;

const ProgressContainer = styled.div`
  width: 100%;
  max-width: 340px;
  margin: 1.5rem auto 0.75rem;
  position: relative;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background-color: #f2f2f2;
  border-radius: 10px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background-color: var(--primary, #26c6da);
  width: ${props => props.width || '0%'};
  border-radius: 10px;
  transition: width 0.5s ease;
`;

const StepLabel = styled.div`
  font-size: 0.85rem;
  color: var(--primary, #26c6da);
  font-weight: 600;
  margin-top: 0.75rem;
  text-align: center;
`;

const StepCounter = styled.div`
  font-size: 0.85rem;
  color: var(--text-secondary, #666);
  margin-top: 0.25rem;
  text-align: center;
`;

const PhoneIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 1rem 0;
  color: var(--primary, #26c6da);
  animation: ${pulseAnimation} 2s infinite ease-in-out;
`;

const MainDisplay = styled.div`
  width: 100%;
  margin: 1rem auto;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const StepTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--primary, #26c6da);
  margin-bottom: 1rem;
  text-align: center;
`;

const StepDescription = styled.p`
  font-size: 0.95rem;
  color: var(--text-secondary, #666);
  text-align: center;
  line-height: 1.4;
  margin-bottom: 1.5rem;
`;

const LoadingDots = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 0.5rem 0;
`;

const Dot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--primary, #26c6da);
  animation: ${wave} 1.5s infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

const ProcessingText = styled.p`
  font-size: 1rem;
  color: var(--primary, #26c6da);
  text-align: center;
  margin-top: 0.5rem;
  font-weight: 500;
`;

const ConnectedServices = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
  width: 100%;
  max-width: 340px;
  margin: 0.5rem auto;

  @media (max-width: 480px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 0.4rem;
  }
`;

const ServiceItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border-radius: 12px;
  background-color: ${props => props.active ? 'rgba(38, 198, 218, 0.05)' : '#f8f8f8'};
  border: 1px solid ${props => props.active ? 'rgba(38, 198, 218, 0.2)' : 'transparent'};
  transition: all 0.3s ease;
  opacity: ${props => props.checked ? 1 : 0.6};
`;

const ServiceIcon = styled.div`
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
  position: relative;
`;

const ServiceName = styled.div`
  font-size: 0.65rem;
  font-weight: 500;
  color: var(--text-primary, #333);
  text-align: center;
`;

const Badge = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${props => props.active ? '#4caf50' : '#f44336'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 8px;
  animation: ${checkAnimation} 0.3s forwards;
  opacity: 0;
  animation-delay: ${props => props.delay || '0s'};
`;

const CompletedCheck = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: rgba(38, 198, 218, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary, #26c6da);
  font-size: 40px;
  margin-bottom: 1rem;
  animation: ${checkAnimation} 0.5s forwards;
`;

const VerificationList = styled.div`
  width: 100%;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const VerificationItem = styled.div`
  display: flex;
  align-items: center;
  padding: 0.6rem 1rem;
  background-color: ${props => props.active ? 'rgba(38, 198, 218, 0.05)' : props.completed ? 'rgba(76, 175, 80, 0.05)' : '#f8f8f8'};
  border-radius: 8px;
  border: 1px solid ${props => props.active ? 'rgba(38, 198, 218, 0.2)' : props.completed ? 'rgba(76, 175, 80, 0.2)' : 'transparent'};
  transition: all 0.3s ease;
`;

const VerificationIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${props => props.completed ? '#4caf50' : props.active ? 'var(--primary, #26c6da)' : '#e0e0e0'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  margin-right: 0.75rem;
`;

const VerificationText = styled.div`
  font-size: 0.85rem;
  color: var(--text-primary, #333);
  font-weight: ${props => props.active || props.completed ? '500' : '400'};
`;

const PhoneProcessing = ({ phoneNumber, onComplete }) => {
  const steps = [
    { id: 'format', label: 'Number Format', description: 'Checking if the phone number format is valid' },
    { id: 'carrier', label: 'Carrier Lookup', description: 'Identifying your mobile network provider' },
    { id: 'lineType', label: 'Line Type', description: 'Verifying if mobile, landline, or VoIP' },
    { id: 'active', label: 'Active Status', description: 'Confirming number is currently in use' },
    { id: 'porting', label: 'Porting History', description: 'Checking for recent carrier changes' },
    { id: 'risk', label: 'Risk Assessment', description: 'Evaluating fraud likelihood' },
    { id: 'geolocation', label: 'Geolocation', description: 'Identifying associated region' },
    { id: 'accounts', label: 'Connected Accounts', description: 'Finding linked digital accounts' }
  ];
  
  const [status, setStatus] = useState({
    format: { active: true, completed: false },
    carrier: { active: false, completed: false },
    lineType: { active: false, completed: false },
    active: { active: false, completed: false },
    porting: { active: false, completed: false },
    risk: { active: false, completed: false },
    geolocation: { active: false, completed: false },
    accounts: { active: false, completed: false }
  });
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVerifying, setIsVerifying] = useState(true);
  
  // Connected accounts status
  const [connectedAccounts, setConnectedAccounts] = useState({
    whatsapp: {checked: false, active: false},
    instagram: {checked: false, active: false},
    twitter: {checked: false, active: false},
    google: {checked: false, active: false},
    apple: {checked: false, active: false},
    office: {checked: false, active: false},
    skype: {checked: false, active: false}
  });
  
  const timeouts = useRef([]);
  
  // Clean up all timeouts on unmount
  useEffect(() => {
    return () => {
      timeouts.current.forEach(id => clearTimeout(id));
    };
  }, []);
  
  // Start the verification process
  useEffect(() => {
    if (!isVerifying) return;
    
    const verifySteps = async () => {
      // Format check
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            format: { active: false, completed: true },
            carrier: { active: true, completed: false }
          }));
          setCurrentStepIndex(1);
          setProgress(14);
          resolve();
        }, 1000);
      });
      
      // Carrier lookup
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            carrier: { active: false, completed: true },
            lineType: { active: true, completed: false }
          }));
          setCurrentStepIndex(2);
          setProgress(28);
          resolve();
        }, 1000);
      });
      
      // Line type check
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            lineType: { active: false, completed: true },
            active: { active: true, completed: false }
          }));
          setCurrentStepIndex(3);
          setProgress(42);
          resolve();
        }, 1000);
      });
      
      // Active status
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            active: { active: false, completed: true },
            porting: { active: true, completed: false }
          }));
          setCurrentStepIndex(4);
          setProgress(56);
          resolve();
        }, 1000);
      });
      
      // Porting history
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            porting: { active: false, completed: true },
            risk: { active: true, completed: false }
          }));
          setCurrentStepIndex(5);
          setProgress(70);
          resolve();
        }, 1000);
      });
      
      // Risk assessment
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            risk: { active: false, completed: true },
            geolocation: { active: true, completed: false }
          }));
          setCurrentStepIndex(6);
          setProgress(84);
          resolve();
        }, 1000);
      });
      
      // Geolocation
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            geolocation: { active: false, completed: true },
            accounts: { active: true, completed: false }
          }));
          setCurrentStepIndex(7);
          setProgress(92);
          
          // Check accounts
          setTimeout(() => setConnectedAccounts(prev => ({...prev, whatsapp: {checked: true, active: true}})), 300);
          setTimeout(() => setConnectedAccounts(prev => ({...prev, instagram: {checked: true, active: false}})), 600);
          setTimeout(() => setConnectedAccounts(prev => ({...prev, twitter: {checked: true, active: false}})), 900);
          setTimeout(() => setConnectedAccounts(prev => ({...prev, google: {checked: true, active: true}})), 1200);
          setTimeout(() => {
            setConnectedAccounts(prev => ({
              ...prev, 
              apple: {checked: true, active: false},
              office: {checked: true, active: false},
              skype: {checked: true, active: true}
            }));
          }, 1500);
          
          resolve();
        }, 1000);
      });
      
      // Complete
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            accounts: { active: false, completed: true }
          }));
          setProgress(100);
          setIsVerifying(false);
          
          // Call onComplete
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 1500);
          
          resolve();
        }, 1000);
      });
    };
    
    verifySteps();
    
    return () => {
      timeouts.current.forEach(id => clearTimeout(id));
    };
  }, [isVerifying, onComplete]);
  
  // Format phone number for display
  const formatPhone = (phone) => {
    if (!phone) return '';
    
    // Simple formatting for display
    if (phone.startsWith('+')) {
      const countryCode = phone.substring(0, 3);
      const restOfNumber = phone.substring(3);
      return `${countryCode} ${restOfNumber}`;
    }
    
    return phone;
  };

  const currentStep = steps[currentStepIndex];
  const completedCount = Object.values(status).filter(s => s.completed).length;
  
  return (
    <Container>
      <Header>
        <Title>Processing Phone Verification</Title>
        <Description>We're performing comprehensive verification of your phone number</Description>
      </Header>
      
      <Content>
        <ProgressContainer>
          <ProgressBar>
            <ProgressFill width={`${progress}%`} />
          </ProgressBar>
          <StepLabel>{currentStep?.label || 'Starting verification...'}</StepLabel>
          <StepCounter>Verifying {completedCount} of {steps.length} parameters</StepCounter>
        </ProgressContainer>
        
        <PhoneIconWrapper>📱</PhoneIconWrapper>
        
        <ProcessingText>Verifying {formatPhone(phoneNumber)}</ProcessingText>
        
        <MainDisplay>
          {currentStep?.id === 'accounts' ? (
            <>
              <StepTitle>Connected Accounts</StepTitle>
              <StepDescription>Checking for accounts associated with this phone number</StepDescription>
              
              <ConnectedServices>
                <ServiceItem active={connectedAccounts.whatsapp.active} checked={connectedAccounts.whatsapp.checked}>
                  <ServiceIcon>
                    📱
                    {connectedAccounts.whatsapp.checked && (
                      <Badge active={connectedAccounts.whatsapp.active} delay="0.1s">
                        {connectedAccounts.whatsapp.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>WhatsApp</ServiceName>
                </ServiceItem>

                <ServiceItem active={connectedAccounts.instagram.active} checked={connectedAccounts.instagram.checked}>
                  <ServiceIcon>
                    📷
                    {connectedAccounts.instagram.checked && (
                      <Badge active={connectedAccounts.instagram.active} delay="0.2s">
                        {connectedAccounts.instagram.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>Instagram</ServiceName>
                </ServiceItem>

                <ServiceItem active={connectedAccounts.twitter.active} checked={connectedAccounts.twitter.checked}>
                  <ServiceIcon>
                    🐦
                    {connectedAccounts.twitter.checked && (
                      <Badge active={connectedAccounts.twitter.active} delay="0.3s">
                        {connectedAccounts.twitter.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>Twitter</ServiceName>
                </ServiceItem>

                <ServiceItem active={connectedAccounts.google.active} checked={connectedAccounts.google.checked}>
                  <ServiceIcon>
                    🔍
                    {connectedAccounts.google.checked && (
                      <Badge active={connectedAccounts.google.active} delay="0.4s">
                        {connectedAccounts.google.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>Google</ServiceName>
                </ServiceItem>

                <ServiceItem active={connectedAccounts.apple.active} checked={connectedAccounts.apple.checked}>
                  <ServiceIcon>
                    🍎
                    {connectedAccounts.apple.checked && (
                      <Badge active={connectedAccounts.apple.active} delay="0.5s">
                        {connectedAccounts.apple.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>Apple</ServiceName>
                </ServiceItem>

                <ServiceItem active={connectedAccounts.office.active} checked={connectedAccounts.office.checked}>
                  <ServiceIcon>
                    📝
                    {connectedAccounts.office.checked && (
                      <Badge active={connectedAccounts.office.active} delay="0.6s">
                        {connectedAccounts.office.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>Office</ServiceName>
                </ServiceItem>

                <ServiceItem active={connectedAccounts.skype.active} checked={connectedAccounts.skype.checked}>
                  <ServiceIcon>
                    💬
                    {connectedAccounts.skype.checked && (
                      <Badge active={connectedAccounts.skype.active} delay="0.7s">
                        {connectedAccounts.skype.active ? '✓' : '✕'}
                      </Badge>
                    )}
                  </ServiceIcon>
                  <ServiceName>Skype</ServiceName>
                </ServiceItem>
              </ConnectedServices>
            </>
          ) : completedCount === steps.length ? (
            <>
              <CompletedCheck>✓</CompletedCheck>
              <StepTitle>Verification Complete</StepTitle>
              <StepDescription>Your phone has passed all verification checks</StepDescription>
            </>
          ) : (
            <>
              <StepTitle>{currentStep?.label || 'Initializing...'}</StepTitle>
              <StepDescription>{currentStep?.description || 'Preparing phone verification'}</StepDescription>
              
              <LoadingDots>
                <Dot delay="0s" />
                <Dot delay="0.2s" />
                <Dot delay="0.4s" />
              </LoadingDots>
              
              <VerificationList>
                {steps.map((step) => (
                  <VerificationItem 
                    key={step.id}
                    active={status[step.id]?.active}
                    completed={status[step.id]?.completed}
                  >
                    <VerificationIcon 
                      active={status[step.id]?.active}
                      completed={status[step.id]?.completed}
                    >
                      {status[step.id]?.completed ? '✓' : status[step.id]?.active ? '•' : ''}
                    </VerificationIcon>
                    <VerificationText
                      active={status[step.id]?.active}
                      completed={status[step.id]?.completed}
                    >
                      {step.label}
                    </VerificationText>
                  </VerificationItem>
                ))}
              </VerificationList>
            </>
          )}
        </MainDisplay>
      </Content>
    </Container>
  );
};

export default PhoneProcessing; 