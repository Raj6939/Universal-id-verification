import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  margin: 0 auto 1.5rem;
  padding: 1.5rem 1rem;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  animation: ${fadeIn} 0.5s ease-out;
`;

const StepsContainer = styled.div`
  display: flex;
  position: relative;
  justify-content: space-between;
  width: 100%;
  z-index: 1;
`;

const ProgressLine = styled.div`
  position: absolute;
  top: 12px;
  left: 24px;
  right: 24px;
  height: 2px;
  background-color: #f0f0f0;
  z-index: -1;
`;

const ProgressFill = styled.div`
  position: absolute;
  top: 12px;
  left: 24px;
  height: 2px;
  background-color: #26c6da;
  z-index: -1;
  width: ${({ progress }) => progress}%;
  transition: width 0.5s ease-out;
`;

const Step = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  width: ${props => props.totalSteps ? `${100 / props.totalSteps}%` : '20%'};
`;

const StepDot = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${({ active, completed }) => 
    completed ? '#26c6da' : active ? '#fff' : '#f0f0f0'};
  border: 2px solid ${({ active, completed }) => 
    active || completed ? '#26c6da' : '#e0e0e0'};
  margin-bottom: 0.75rem;
  transition: all 0.3s ease;
  box-shadow: ${({ active }) => active ? '0 0 0 4px rgba(38, 198, 218, 0.15)' : 'none'};
  animation: ${({ active }) => active ? pulse : 'none'} 2s infinite ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const StepLabel = styled.div`
  font-size: 0.7rem;
  font-weight: ${({ active, completed }) => active || completed ? '600' : '400'};
  color: ${({ active, completed }) => active || completed ? '#26c6da' : '#999'};
  text-align: center;
  transition: all 0.3s ease;
  margin-top: 0.25rem;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const LabelContainer = styled.div`
  width: 100%;
  text-align: center;
  padding: 0 2px;
`;

const ProgressIndicator = ({ currentStep, totalSteps = 5, labels = [] }) => {
  // Calculate progress percentage
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
  
  return (
    <ProgressContainer>
      <ProgressLine />
      <ProgressFill progress={progressPercentage > 0 ? progressPercentage : 0} />
      
      <StepsContainer>
        {Array.from({ length: totalSteps }, (_, i) => (
          <Step key={i} totalSteps={totalSteps}>
            <StepDot 
              active={i + 1 === currentStep} 
              completed={i === 7 ? i < currentStep : i + 1 < currentStep} 
            >
              {i  < currentStep+1 && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" fill="white"/>
                </svg>
              )}
            </StepDot>
            <LabelContainer>
              <StepLabel 
                active={i + 1 === currentStep}
                completed={i + 1 < currentStep}
              >
                {labels[i] || `Step ${i + 1}`}
              </StepLabel>
            </LabelContainer>
          </Step>
        ))}
      </StepsContainer>
    </ProgressContainer>
  );
};

export default ProgressIndicator; 