import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
`;

const Container = styled.div`
  width: 100%;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  animation: ${fadeIn} 0.5s ease-out;
`;

const Header = styled.div`
  padding: 2rem 1.75rem;
  text-align: center;
  border-bottom: 1px solid #f0f0f0;
`;

const Content = styled.div`
  padding: 2rem 1.75rem;
`;

const Title = styled.h2`
  font-size: 1.4rem;
  margin-bottom: 0.75rem;
  font-weight: 700;
  color: #26c6da;
  text-align: center;
`;

const Description = styled.p`
  color: #666;
  font-size: 0.95rem;
  text-align: center;
  line-height: 1.5;
`;

const PinContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 2.5rem 0;
  gap: 12px;
`;

const PinDigit = styled.div`
  width: 60px;
  height: 70px;
  border-radius: 16px;
  border: 2px solid ${props => props.error ? '#f44336' : props.active ? '#26c6da' : '#e0e0e0'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
  background-color: ${props => props.filled ? 'rgba(38, 198, 218, 0.08)' : 'white'};
  box-shadow: ${props => props.active ? '0 0 0 3px rgba(38, 198, 218, 0.15)' : props.filled ? '0 2px 8px rgba(38, 198, 218, 0.1)' : 'none'};
  transition: all 0.2s ease;
  animation: ${props => props.error ? shake : 'none'} 0.5s ease-in-out;
  
  &::after {
    content: ${props => props.value ? '"•"' : '""'};
    font-size: 2.5rem;
    line-height: 1;
    color: #26c6da;
  }
`;

const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
  user-select: none;
  readonly: true;
`;

const Keyboard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 0 auto;
  width: 100%;
  max-width: 280px;
`;

const Key = styled.button`
  width: 100%;
  aspect-ratio: 1/1;
  border-radius: 16px;
  border: 1px solid #e0e0e0;
  background-color: white;
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  
  &:hover {
    background-color: rgba(38, 198, 218, 0.08);
    border-color: #26c6da;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(38, 198, 218, 0.15);
  }
  
  &:active {
    transform: scale(0.95);
    background-color: rgba(38, 198, 218, 0.12);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const DeleteKey = styled(Key)`
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ConfirmButton = styled.button`
  background-color: #26c6da;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 14px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  margin-top: 2rem;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(38, 198, 218, 0.25);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(38, 198, 218, 0.35);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(38, 198, 218, 0.2);
  }

  &:disabled {
    background-color: #e0e0e0;
    color: #999999;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  position: relative;
  padding: 0.75rem 0;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 80px;
    height: 2px;
    background-color: #e0e0e0;
    transform: translate(-50%, -50%);
    z-index: 0;
  }
`;

const Step = styled.div`
  font-size: 0.9rem;
  font-weight: ${props => props.active ? '600' : '400'};
  color: ${props => props.active ? '#26c6da' : '#999'};
  position: relative;
  padding: 0 1.5rem;
  z-index: 1;
  background-color: white;
  
  &:first-child {
    padding-right: 1rem;
  }
  
  &:last-child {
    padding-left: 1rem;
  }
  
  ${props => props.completed && `
    color: #26c6da;
    font-weight: 600;
  `}
`;

const ErrorMessage = styled.div`
  color: #f44336;
  font-size: 0.85rem;
  text-align: center;
  margin-top: 1rem;
  animation: ${fadeIn} 0.3s ease-out;
`;

const SuccessAnimation = keyframes`
  0% { transform: scale(0.5); opacity: 0; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

const SuccessIcon = styled.div`
  display: ${props => props.show ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #26c6da;
  color: white;
  margin: 1.5rem auto;
  animation: ${SuccessAnimation} 0.5s ease-out forwards;
  box-shadow: 0 6px 16px rgba(38, 198, 218, 0.3);
  
  svg {
    width: 40px;
    height: 40px;
  }
`;

const LoadingSpinner = styled.div`
  width: 30px;
  height: 30px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #26c6da;
  border-radius: 50%;
  margin: 1rem auto;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const PinSetup = ({ onComplete }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [confirmPin, setConfirmPin] = useState(['', '', '', '']);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showCheckMark, setShowCheckMark] = useState(false);
  
  const inputRef = useRef(null);
  
  useEffect(() => {
    // Focus hidden input on mount and whenever active index changes
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [activeIndex]);
  
  const handleKeyPress = (value) => {
    setError('');
    setShowError(false);
    
    if (currentStep === 0) {
      // Setting up PIN
      const newPin = [...pin];
      if (activeIndex < 4) {
        newPin[activeIndex] = value;
        setPin(newPin);
        
        if (activeIndex < 3) {
          setActiveIndex(activeIndex + 1);
        }
        
        // Check if pin is complete
        if (activeIndex === 3) {
          // Wait a moment before moving to confirmation step
          setTimeout(() => {
            setCurrentStep(1);
            setActiveIndex(0);
          }, 300);
        }
      }
    } else {
      // Confirming PIN
      const newConfirmPin = [...confirmPin];
      if (activeIndex < 4) {
        newConfirmPin[activeIndex] = value;
        setConfirmPin(newConfirmPin);
        
        if (activeIndex < 3) {
          setActiveIndex(activeIndex + 1);
        }
        
        // Check if confirmation is complete
        if (activeIndex === 3) {
          // Check if PINs match
          setTimeout(async () => {
            const originalPin = pin.join('');
            const confirmedPin = newConfirmPin.join('');
            
            if (originalPin === confirmedPin) {
              // PINs match, show loader first
              setSuccess(true);
              setIsLoading(true);
              
              // After 3 seconds, show check mark and complete
              setTimeout(async () => {
                setIsLoading(false);
                setShowCheckMark(true);
                try {
                  await onComplete(originalPin);
                } catch (error) {
                  console.error('Error completing PIN setup:', error);
                }
              }, 3000);
            } else {
              // PINs don't match, show error and reset confirmation
              setError('PINs do not match. Please try again.');
              setShowError(true);
              setConfirmPin(['', '', '', '']);
              setActiveIndex(0);
            }
          }, 300);
        }
      }
    }
  };
  
  const handleDelete = () => {
    setError('');
    setShowError(false);
    
    if (currentStep === 0) {
      const newPin = [...pin];
      if (activeIndex > 0) {
        setActiveIndex(activeIndex - 1);
        newPin[activeIndex - 1] = '';
        setPin(newPin);
      } else if (pin[0]) {
        newPin[0] = '';
        setPin(newPin);
      }
    } else {
      const newConfirmPin = [...confirmPin];
      if (activeIndex > 0) {
        setActiveIndex(activeIndex - 1);
        newConfirmPin[activeIndex - 1] = '';
        setConfirmPin(newConfirmPin);
      } else if (confirmPin[0]) {
        newConfirmPin[0] = '';
        setConfirmPin(newConfirmPin);
      }
    }
  };
  
  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value && !isNaN(value)) {
      handleKeyPress(value.substr(-1));
    }
  };
  
  const handleStartOver = () => {
    setCurrentStep(0);
    setPin(['', '', '', '']);
    setConfirmPin(['', '', '', '']);
    setActiveIndex(0);
    setError('');
    setShowError(false);
  };
  
  const currentPinArray = currentStep === 0 ? pin : confirmPin;
  
  return (
    <Container>
      <Header>
        <Title>Setup PIN</Title>
        <Description>
          {currentStep === 0 
            ? 'Create a 4-digit PIN to secure your identity information' 
            : 'Re-enter your PIN to confirm'}
        </Description>
      </Header>
      
      <Content>
        <StepIndicator>
          <Step active={currentStep === 0} completed={currentStep > 0}>Create PIN</Step>
          <Step active={currentStep === 1}>Confirm PIN</Step>
        </StepIndicator>
        
        {success ? (
          <>
            {isLoading && <LoadingSpinner />}
            {showCheckMark && (
              <SuccessIcon show={true}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" fill="white"/>
                </svg>
              </SuccessIcon>
            )}
          </>
        ) : (
          <PinContainer>
            {[0, 1, 2, 3].map((index) => (
              <PinDigit 
                key={index}
                active={index === activeIndex}
                filled={Boolean(currentPinArray[index])}
                value={currentPinArray[index]}
                error={showError}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </PinContainer>
        )}
        
        {showError && <ErrorMessage>{error}</ErrorMessage>}
        
        <HiddenInput 
          ref={inputRef}
          type="number"
          pattern="[0-9]*"
          inputMode="none"
          readOnly={true}
          value=""
          onChange={handleInputChange}
          onBlur={() => inputRef.current?.focus()}
        />
        
        {!success && (
          <>
            <Keyboard>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                <Key 
                  key={num} 
                  onClick={() => handleKeyPress(String(num))}
                >
                  {num}
                </Key>
              ))}
              <Key onClick={() => handleStartOver()}>↺</Key>
              <Key onClick={() => handleKeyPress('0')}>0</Key>
              <DeleteKey onClick={handleDelete}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H7.07L2.4 12l4.66-7H22v14zm-11.59-2L14 13.41 17.59 17 19 15.59 15.41 12 19 8.41 17.59 7 14 10.59 10.41 7 9 8.41 12.59 12 9 15.59 10.41 17z" fill="#333"/>
                </svg>
              </DeleteKey>
            </Keyboard>
            
            {currentStep === 1 && (
              <ConfirmButton 
                onClick={handleStartOver}
                disabled={showError}
              >
                Start Over
              </ConfirmButton>
            )}
          </>
        )}
      </Content>
    </Container>
  );
};

export default PinSetup; 