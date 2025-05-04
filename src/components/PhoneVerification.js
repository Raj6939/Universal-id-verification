import React, { useState, useEffect } from 'react';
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

const PhoneDisplay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 2rem 0;
  padding: 1rem;
  background-color: #f8f8f8;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #000;
`;

const OtpContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 2rem 0;
  gap: 0.5rem;
`;

const OtpInput = styled.input`
  width: 3.5rem;
  height: 4rem;
  padding: 0.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  color: #000;
  background-color: white;
  transition: all 0.2s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);

  &:focus {
    outline: none;
    border-color: #26c6da;
    box-shadow: 0 2px 8px rgba(38, 198, 218, 0.15);
  }

  &:hover {
    border-color: #ccc;
  }
`;

const ResendButton = styled.button`
  background: none;
  border: none;
  color: #26c6da;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  margin: 0 auto;
  margin-bottom: 1.5rem;
  border-radius: 100px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(38, 198, 218, 0.1);
  }

  &:disabled {
    color: #999;
    cursor: not-allowed;
  }
`;

const Timer = styled.span`
  margin-left: 0.5rem;
  color: #666;
`;

const Button = styled.button`
  background-color: #26c6da;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 14px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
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

const ErrorMessage = styled.div`
  color: #d32f2f;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  text-align: center;
  animation: ${fadeIn} 0.3s ease-out;
`;

const StatusIndicator = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 8px;
  background-color: ${props => props.success ? '#2e7d32' : '#d32f2f'};
  animation: ${pulse} 2s infinite ease-in-out;
`;

const StatusWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  width: 100%;
`;

const LoadingSpinnerAnimation = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const LoadingSpinnerComponent = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: ${LoadingSpinnerAnimation} 0.8s linear infinite;
  margin-left: 12px;
`;

const SuccessMessage = styled.div`
  color: #2e7d32;
  font-size: 0.9rem;
  margin-bottom: 0;
  text-align: center;
  animation: ${fadeIn} 0.3s ease-out;
  flex: 1;
  padding: 4px 0;
`;

const ProcessingMessage = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  text-align: center;
  animation: ${fadeIn} 0.3s ease-out;
  flex: 1;
  padding: 4px 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PhoneVerification = ({ phoneNumber, onComplete }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputRefs] = useState(Array(6).fill(0).map(() => React.createRef()));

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
  
  // Timer for resend OTP
  useEffect(() => {
    if (timeLeft <= 0) {
      setIsResendDisabled(false);
      return;
    }
    
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [timeLeft]);
  
  // Simulate OTP sent on mount
  useEffect(() => {
    // Focus on first input when component mounts
    if (inputRefs[0].current) {
      inputRefs[0].current.focus();
    }
  }, [inputRefs]);
  
  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && index < 5 && inputRefs[index + 1].current) {
      inputRefs[index + 1].current.focus();
    }
  };
  
  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs[index - 1].current) {
      inputRefs[index - 1].current.focus();
    }
  };
  
  const handleResendOtp = () => {
    setTimeLeft(60);
    setIsResendDisabled(true);
    setError('');
    
    // Clear the OTP fields
    setOtp(['', '', '', '', '', '']);
    
    // Focus on the first input
    if (inputRefs[0].current) {
      inputRefs[0].current.focus();
    }
    
    // Here you would call your API to resend OTP
    console.log(`Resending OTP to ${phoneNumber}`);
  };
  
  const handleVerifyOtp = async () => {
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }
    
    setIsVerifying(true);
    setError('');
    setIsProcessing(true);
    
    // For demo purposes, let's consider "123456" as valid OTP
    if (otpValue === '123456') {
      setSuccess(true);
      // Call onComplete and wait for the API verification
      try {
        await onComplete();
      } catch (error) {
        setError('Verification failed. Please try again.');
        setSuccess(false);
      }
    } else {
      setError('Invalid verification code. Please try again.');
    }
    
    setIsVerifying(false);
    setIsProcessing(false);
  };
  
  const isOtpComplete = otp.every(digit => digit !== '');
  
  return (
    <Container>
      <Header>
        <Title>Phone Verification</Title>
        <Description>Enter the 6-digit code sent to your phone</Description>
      </Header>
      
      <Content>
        <PhoneDisplay>{formatPhone(phoneNumber)}</PhoneDisplay>
        
        <OtpContainer>
          {otp.map((digit, index) => (
            <OtpInput
              key={index}
              ref={inputRefs[index]}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              disabled={success || isProcessing}
            />
          ))}
        </OtpContainer>
        
        {error && (
          <StatusWrapper>
            <ErrorMessage>{error}</ErrorMessage>
          </StatusWrapper>
        )}
        
        {success && !isProcessing && (
          <StatusWrapper>
            <SuccessMessage>Phone verified successfully</SuccessMessage>
          </StatusWrapper>
        )}
        
        {isProcessing && (
          <StatusWrapper>
            <ProcessingMessage>
              Verifying your identity...
              <LoadingSpinnerComponent />
            </ProcessingMessage>
          </StatusWrapper>
        )}
        
        {!success && !isProcessing && (
          <ResendButton 
            onClick={handleResendOtp} 
            disabled={isResendDisabled}
          >
            Resend Code
            {isResendDisabled && <Timer>{timeLeft}s</Timer>}
          </ResendButton>
        )}
        
        <Button 
          onClick={handleVerifyOtp}
          disabled={!isOtpComplete || isVerifying || success || isProcessing}
        >
          {isVerifying || isProcessing ? (
            <>
              Verifying
              <LoadingSpinnerComponent />
            </>
          ) : success ? (
            "Verified"
          ) : (
            "Verify"
          )}
        </Button>
      </Content>
    </Container>
  );
};

export default PhoneVerification; 