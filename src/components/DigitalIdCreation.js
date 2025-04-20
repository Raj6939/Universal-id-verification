import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const loadingDots = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
`;

const Container = styled.div`
  width: 100%;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  animation: ${fadeIn} 0.5s ease-out;
  padding: 2.5rem 1.75rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: #26c6da;
  animation: ${pulse} 2s infinite ease-in-out;
`;

const Description = styled.p`
  color: #666;
  font-size: 1rem;
  margin-bottom: 2rem;
  line-height: 1.6;
  max-width: 80%;
`;

const LoadingIcon = styled.div`
  width: 80px;
  height: 80px;
  border: 4px solid rgba(38, 198, 218, 0.1);
  border-radius: 50%;
  border-top: 4px solid #26c6da;
  margin: 1rem auto 2rem;
  animation: ${spin} 1.5s linear infinite;
`;

const StatusContainer = styled.div`
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  width: 100%;
  max-width: 280px;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  margin-bottom: 0.75rem;
  background-color: ${props => props.active ? 'rgba(38, 198, 218, 0.05)' : props.completed ? 'rgba(76, 175, 80, 0.05)' : 'transparent'};
  border-radius: 8px;
  border: 1px solid ${props => props.active ? 'rgba(38, 198, 218, 0.2)' : props.completed ? 'rgba(76, 175, 80, 0.2)' : 'transparent'};
  transition: all 0.3s ease;
`;

const StatusIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${props => props.completed ? '#4caf50' : props.active ? '#26c6da' : '#e0e0e0'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  margin-right: 0.75rem;
`;

const StatusText = styled.div`
  font-size: 0.9rem;
  color: ${props => props.active ? '#26c6da' : props.completed ? '#4caf50' : '#555'};
  font-weight: ${props => props.active || props.completed ? '500' : '400'};
`;

const LoadingDots = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-top: 0.75rem;
`;

const Dot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #26c6da;
  animation: ${loadingDots} 1.5s infinite;
  animation-delay: ${props => props.delay || '0s'};
`;

const DigitalIdCreation = ({ onComplete }) => {
  const [status, setStatus] = useState({
    verifying: { active: true, completed: false },
    generating: { active: false, completed: false },
    securing: { active: false, completed: false },
    finalizing: { active: false, completed: false }
  });
  
  useEffect(() => {
    const runCreation = async () => {
      // Verifying identity
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            verifying: { active: false, completed: true },
            generating: { active: true, completed: false }
          }));
          resolve();
        }, 2000);
      });
      
      // Generating digital ID
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            generating: { active: false, completed: true },
            securing: { active: true, completed: false }
          }));
          resolve();
        }, 2500);
      });
      
      // Securing with encryption
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            securing: { active: false, completed: true },
            finalizing: { active: true, completed: false }
          }));
          resolve();
        }, 2000);
      });
      
      // Finalizing
      await new Promise(resolve => {
        setTimeout(() => {
          setStatus(prev => ({
            ...prev,
            finalizing: { active: false, completed: true }
          }));
          resolve();
        }, 1500);
      });
      
      // Complete
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 1000);
    };
    
    runCreation();
  }, [onComplete]);
  
  return (
    <Container>
      <Title>Creating Your Digital ID</Title>
      <Description>
        Please wait while we securely create your digital identity
      </Description>
      
      <LoadingIcon />
      
      <StatusContainer>
        <StatusItem active={status.verifying.active} completed={status.verifying.completed}>
          <StatusIcon active={status.verifying.active} completed={status.verifying.completed}>
            {status.verifying.completed ? '✓' : ''}
          </StatusIcon>
          <StatusText active={status.verifying.active} completed={status.verifying.completed}>
            Verifying identity data
          </StatusText>
        </StatusItem>
        
        <StatusItem active={status.generating.active} completed={status.generating.completed}>
          <StatusIcon active={status.generating.active} completed={status.generating.completed}>
            {status.generating.completed ? '✓' : ''}
          </StatusIcon>
          <StatusText active={status.generating.active} completed={status.generating.completed}>
            Generating digital identity
          </StatusText>
        </StatusItem>
        
        <StatusItem active={status.securing.active} completed={status.securing.completed}>
          <StatusIcon active={status.securing.active} completed={status.securing.completed}>
            {status.securing.completed ? '✓' : ''}
          </StatusIcon>
          <StatusText active={status.securing.active} completed={status.securing.completed}>
            Securing with encryption
          </StatusText>
        </StatusItem>
        
        <StatusItem active={status.finalizing.active} completed={status.finalizing.completed}>
          <StatusIcon active={status.finalizing.active} completed={status.finalizing.completed}>
            {status.finalizing.completed ? '✓' : ''}
          </StatusIcon>
          <StatusText active={status.finalizing.active} completed={status.finalizing.completed}>
            Finalizing
          </StatusText>
        </StatusItem>
      </StatusContainer>
      
      <LoadingDots>
        <Dot delay="0s" />
        <Dot delay="0.2s" />
        <Dot delay="0.4s" />
      </LoadingDots>
    </Container>
  );
};

export default DigitalIdCreation; 