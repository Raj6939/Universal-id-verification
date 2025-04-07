import React from 'react';
import styled from 'styled-components';

const ProgressContainer = styled.div`
  width: 100%;
  padding: 1.5rem 1rem;
  background-color: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
`;

const StepsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  position: relative;
`;

const ProgressLine = styled.div`
  position: absolute;
  top: 12px;
  left: 24px;
  right: 24px;
  height: 1px;
  background-color: var(--border);
  z-index: 1;
`;

const getProgressWidth = (currentStep, totalSteps) => {
  return `${currentStep * (100 / (totalSteps - 1))}%`;
};

const ProgressFill = styled.div`
  position: absolute;
  top: 12px;
  left: 24px;
  height: 1px;
  background-color: black;
  z-index: 2;
  transition: width 0.3s ease;
  width: ${props => props.width};
`;

const Step = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 3;
`;

const StepDot = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${props => props.active ? 'black' : 'white'};
  border: 1px solid ${props => props.active ? 'black' : 'var(--border)'};
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
  color: ${props => props.active ? 'white' : '#555'};
`;

const StepLabel = styled.div`
  font-size: 0.75rem;
  color: ${props => props.active ? 'black' : '#555'};
  font-weight: ${props => props.active ? '500' : '400'};
  text-align: center;
`;

const ProgressIndicator = ({ currentStep, steps }) => {
  const progressWidth = getProgressWidth(currentStep, steps.length);
  
  return (
    <ProgressContainer>
      <StepsContainer>
        <ProgressLine />
        <ProgressFill width={progressWidth} />
        {steps.map((step, index) => (
          <Step key={index}>
            <StepDot active={index <= currentStep}>
              {step.icon}
            </StepDot>
            <StepLabel active={index <= currentStep}>
              {step.label}
            </StepLabel>
          </Step>
        ))}
      </StepsContainer>
    </ProgressContainer>
  );
};

export default ProgressIndicator; 