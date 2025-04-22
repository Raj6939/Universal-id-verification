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

const IconWrapper = styled.div`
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

const DataTable = styled.div`
  width: 100%;
  max-width: 340px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #f0f0f0;
  margin-top: 1rem;
`;

const DataRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background-color: ${props => props.highlighted ? 'rgba(38, 198, 218, 0.05)' : 'white'};
  border-bottom: ${props => props.last ? 'none' : '1px solid #f0f0f0'};

  &:last-child {
    border-bottom: none;
  }
`;

const DataLabel = styled.div`
  font-size: 0.8rem;
  color: var(--text-secondary, #666);
`;

const DataValue = styled.div`
  font-size: 0.85rem;
  color: var(--text-primary, #333);
  font-weight: 500;
`;

const KYCDataVerification = ({ phoneNumber, onComplete }) => {
  const steps = [
    { id: 'tenure', label: 'Lifetime Tenure', description: 'Checking length of time with carrier' },
    { id: 'history', label: 'Change Activity', description: 'Analyzing historical phone activity' },
    { id: 'altPhones', label: 'Alt. Phone Numbers', description: 'Identifying linked phone numbers' },
    { id: 'identity', label: 'SSN/DoB Verification', description: 'Validating personal identifiers' },
    { id: 'address', label: 'Address Validation', description: 'Confirming current address' },
    { id: 'fraud', label: 'Fraud Check', description: 'Detecting any known fraud indicators' }
  ];
  
  const [status, setStatus] = useState({
    tenure: { active: true, completed: false },
    history: { active: false, completed: false },
    altPhones: { active: false, completed: false },
    identity: { active: false, completed: false },
    address: { active: false, completed: false },
    fraud: { active: false, completed: false }
  });
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVerifying, setIsVerifying] = useState(true);
  const [userData, setUserData] = useState(null);
  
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
      // Lifetime Tenure
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            tenure: { active: false, completed: true },
            history: { active: true, completed: false }
          }));
          setCurrentStepIndex(1);
          setProgress(16);
          resolve();
        }, 1000);
      });
      
      // Change Activity
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            history: { active: false, completed: true },
            altPhones: { active: true, completed: false }
          }));
          setCurrentStepIndex(2);
          setProgress(33);
          resolve();
        }, 1000);
      });
      
      // Alternative Phone Numbers
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            altPhones: { active: false, completed: true },
            identity: { active: true, completed: false }
          }));
          setCurrentStepIndex(3);
          setProgress(50);
          resolve();
        }, 1000);
      });
      
      // SSN/DoB Verification
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            identity: { active: false, completed: true },
            address: { active: true, completed: false }
          }));
          setCurrentStepIndex(4);
          setProgress(66);
          resolve();
        }, 1000);
      });
      
      // Address Validation
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            address: { active: false, completed: true },
            fraud: { active: true, completed: false }
          }));
          setCurrentStepIndex(5);
          setProgress(83);
          resolve();
        }, 1000);
      });
      
      // Fraud Check
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            fraud: { active: false, completed: true }
          }));
          setProgress(100);
          
          // Set user data with the provided information
          setUserData({
            tenure: '3 years, 4 months',
            changes: 'Last change: 11/14/2022',
            altPhones: '***-***-4578, ***-***-9032',
            identity: 'Validated (SSN: ***-**-6789)',
            address: '123 Main St, Anytown, USA',
            phone: '800-740-0224',
            email: 'john.doe@example.com',
            fraud: 'No fraud indicators detected'
          });
          
          setIsVerifying(false);
          resolve();
        }, 1000);
      });
      
      // Complete
      await new Promise(resolve => {
        setTimeout(() => {
          if (onComplete) {
            onComplete(userData);
          }
          resolve();
        }, 3000);
      });
    };
    
    verifySteps();
    
    return () => {
      timeouts.current.forEach(id => clearTimeout(id));
    };
  }, [isVerifying, onComplete, userData]);
  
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
        <Title>KYC Data Verification</Title>
        <Description>Verifying your identity with authoritative data partners</Description>
      </Header>
      
      <Content>
        <ProgressContainer>
          <ProgressBar>
            <ProgressFill width={`${progress}%`} />
          </ProgressBar>
          <StepLabel>{currentStep?.label || 'Starting verification...'}</StepLabel>
          <StepCounter>Verifying {completedCount} of {steps.length} data points</StepCounter>
        </ProgressContainer>
        
        <IconWrapper>🔍</IconWrapper>
        
        <ProcessingText>Verifying identity for {formatPhone(phoneNumber)}</ProcessingText>
        
        <MainDisplay>
          {userData ? (
            <>
              <CompletedCheck>✓</CompletedCheck>
              <StepTitle>Verification Complete</StepTitle>
              <StepDescription>Your identity has been verified with authoritative data sources</StepDescription>
              
              <DataTable>
                <DataRow highlighted>
                  <DataLabel>Lifetime Tenure:</DataLabel>
                  <DataValue>{userData.tenure}</DataValue>
                </DataRow>
                <DataRow>
                  <DataLabel>Change Activity:</DataLabel>
                  <DataValue>{userData.changes}</DataValue>
                </DataRow>
                <DataRow highlighted>
                  <DataLabel>Alt. Phone Numbers:</DataLabel>
                  <DataValue>{userData.altPhones}</DataValue>
                </DataRow>
                <DataRow>
                  <DataLabel>SSN:</DataLabel>
                  <DataValue>{userData.identity}</DataValue>
                </DataRow>
                <DataRow highlighted>
                  <DataLabel>Phone:</DataLabel>
                  <DataValue>{userData.phone}</DataValue>
                </DataRow>
                <DataRow>
                  <DataLabel>Email:</DataLabel>
                  <DataValue>{userData.email}</DataValue>
                </DataRow>
                <DataRow highlighted>
                  <DataLabel>Address:</DataLabel>
                  <DataValue>{userData.address}</DataValue>
                </DataRow>
                <DataRow last>
                  <DataLabel>Fraud Status:</DataLabel>
                  <DataValue>{userData.fraud}</DataValue>
                </DataRow>
              </DataTable>
            </>
          ) : (
            <>
              <StepTitle>{currentStep?.label || 'Initializing...'}</StepTitle>
              <StepDescription>{currentStep?.description || 'Preparing verification'}</StepDescription>
              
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

export default KYCDataVerification; 