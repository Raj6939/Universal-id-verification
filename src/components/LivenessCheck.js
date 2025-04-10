import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import Webcam from 'react-webcam';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
  100% { transform: scale(1); opacity: 0.8; }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const scanAnimation = keyframes`
  0% { transform: translateY(0); opacity: 0.7; }
  50% { transform: translateY(calc(100% - 4px)); opacity: 1; }
  100% { transform: translateY(0); opacity: 0.7; }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const Container = styled.div`
  max-width: 420px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  animation: ${fadeIn} 0.5s ease-out;
`;

const Instructions = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  text-align: center;
  color: #000;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  line-height: 1.5;
  max-width: 90%;
  letter-spacing: -0.01em;
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: ${({ status }) => {
    switch(status) {
      case 'success': return '#000';
      case 'error': return '#d32f2f';
      default: return '#666';
    }
  }};
  background-color: ${({ status }) => {
    switch(status) {
      case 'success': return 'rgba(255, 255, 255, 0.9)';
      case 'error': return 'rgba(255, 245, 245, 0.9)';
      default: return 'rgba(240, 240, 240, 0.9)';
    }
  }};
  padding: 0.6rem 1.2rem;
  border-radius: 100px;
  transition: all 0.3s ease;
  box-shadow: ${({ status }) => {
    switch(status) {
      case 'success': return '0 4px 12px rgba(0, 0, 0, 0.12)';
      case 'error': return '0 4px 12px rgba(211, 47, 47, 0.1)';
      default: return '0 2px 8px rgba(0, 0, 0, 0.06)';
    }
  }};
`;

const StatusDot = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  margin-right: 10px;
  background-color: ${({ status }) => {
    switch(status) {
      case 'success': return '#000';
      case 'error': return '#d32f2f';
      default: return '#666';
    }
  }};
  animation: ${pulse} 2s infinite ease-in-out;
`;

const CameraContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 32px;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.15);
  background-color: #f0f0f0;
  margin-bottom: 2rem;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  transform: ${({ isVerifying }) => isVerifying ? 'scale(1.02)' : 'scale(1)'};
  
  &::before {
    content: '';
    display: block;
    padding-top: 100%; // 1:1 Aspect ratio
  }
  
  ${({ isVerifying }) => isVerifying && `
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  `}
`;

const StyledWebcam = styled(Webcam)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 32px;
`;

const CapturedImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 32px;
  transition: all 0.3s ease;
`;

const LivenessOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: white;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  font-weight: 600;
  background-color: ${({ status }) => {
    switch(status) {
      case 'success': return 'rgba(0, 0, 0, 0.15)';
      case 'error': return 'rgba(211, 47, 47, 0.15)';
      default: return 'rgba(0, 0, 0, 0.1)';
    }
  }};
  transition: background-color 0.3s ease;
  
  ${({ status }) => status === 'success' && `
    &:after {
      content: '✓';
      position: absolute;
      font-size: 4rem;
      color: white;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
    }
  `}
  
  ${({ status }) => status === 'error' && `
    &:after {
      content: '✗';
      position: absolute;
      font-size: 4rem;
      color: white;
      text-shadow: 0 2px 8px rgba(211, 47, 47, 0.5);
    }
  `}
`;

const ScanLine = styled.div`
  position: absolute;
  left: 10%;
  right: 10%;
  height: 4px;
  background: linear-gradient(90deg, 
    transparent 0%, 
    rgba(255, 255, 255, 0.9) 50%, 
    transparent 100%
  );
  border-radius: 4px;
  z-index: 10;
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  animation: ${scanAnimation} 2s infinite ease-in-out;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.7);
`;

const ProgressContainer = styled.div`
  position: relative;
  width: 100%;
  height: 6px;
  background-color: #eee;
  border-radius: 3px;
  margin-top: 1rem;
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const ProgressBar = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: ${({ progress, status }) => {
    if (status === 'error') return 'linear-gradient(90deg, #d32f2f 0%, #ff6659 100%)';
    return progress > 90 
      ? 'linear-gradient(90deg, #000 0%, #333 100%)' 
      : 'linear-gradient(90deg, #000 0%, #444 100%)';
  }};
  border-radius: 3px;
  width: ${({ progress }) => `${progress}%`};
  transition: width 0.3s ease;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, 
      rgba(255, 255, 255, 0) 0%, 
      rgba(255, 255, 255, 0.3) 50%, 
      rgba(255, 255, 255, 0) 100%);
    background-size: 200% 100%;
    animation: ${shimmer} 2s infinite linear;
    opacity: ${({ progress }) => progress < 100 ? 1 : 0};
  }
`;

const Button = styled.button`
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  background-color: black;
  border: none;
  border-radius: 100px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  margin-top: 1.5rem;
  letter-spacing: 0.01em;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  &:disabled {
    background-color: #e0e0e0;
    color: #a0a0a0;
    cursor: default;
    transform: none;
    box-shadow: none;
  }
`;

const ButtonContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoadingSpinner = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: ${LoadingSpinner} 0.8s linear infinite;
  margin-left: 12px;
`;

const LivenessCheck = ({ onComplete }) => {
  const webcamRef = useRef(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [capturedImage, setCapturedImage] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, verifying, success, error
  const [isProcessing, setIsProcessing] = useState(false);

  // Simulate verification process
  useEffect(() => {
    if (!isVerifying) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const increment = Math.random() * 4;
        const newProgress = prev + increment;
        
        if (newProgress >= 100) {
          clearInterval(interval);
          completeVerification();
          return 100;
        }
        
        if (newProgress > 70 && !capturedImage && webcamRef.current) {
          const image = webcamRef.current.getScreenshot();
          setCapturedImage(image);
        }
        
        return newProgress;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isVerifying, capturedImage]);

  const completeVerification = () => {
    // 90% success rate
    const isSuccess = Math.random() > 0.1;
    
    setStatus(isSuccess ? 'success' : 'error');
    setIsVerifying(false);
    
    if (isSuccess) {
      setTimeout(() => {
        if (onComplete) {
          onComplete(capturedImage);
        }
      }, 1500);
    }
  };

  const handleStartVerification = () => {
    setIsVerifying(true);
    setProgress(0);
    setStatus('verifying');
    setCapturedImage(null);
    setIsProcessing(true);
    
    // Simulate initial processing delay
    setTimeout(() => {
      setIsProcessing(false);
    }, 1200);
  };

  const handleRetry = () => {
    setStatus('idle');
    setCapturedImage(null);
    setProgress(0);
  };

  const getStatusText = () => {
    switch (status) {
      case 'idle': 
        return "Ready for verification";
      case 'verifying':
        if (isProcessing) return "Initializing camera...";
        if (capturedImage) return "Processing image...";
        return "Position your face in the frame";
      case 'success':
        return "Verification successful";
      case 'error':
        return "Verification failed";
      default:
        return "";
    }
  };

  const getInstructionText = () => {
    switch (status) {
      case 'idle':
        return "Click verify to begin liveness check";
      case 'verifying':
        if (isProcessing) return "Starting liveness verification...";
        if (capturedImage) return "Analyzing face movement...";
        return "Look directly at the camera";
      case 'success':
        return "Liveness check complete!";
      case 'error':
        return "Please try again";
      default:
        return "";
    }
  };

  return (
    <Container>
      <Instructions>{getInstructionText()}</Instructions>
      
      <StatusIndicator status={status}>
        <StatusDot status={status} />
        {getStatusText()}
      </StatusIndicator>
      
      <CameraContainer isVerifying={isVerifying}>
        {capturedImage ? (
          <CapturedImage src={capturedImage} alt="Captured" />
        ) : (
          <StyledWebcam
            ref={webcamRef}
            mirrored={true}
            screenshotFormat="image/jpeg"
            videoConstraints={{
              facingMode: "user",
              width: { ideal: 1280 },
              height: { ideal: 1280 }
            }}
          />
        )}
        
        <LivenessOverlay status={status} />
        <ScanLine isActive={isVerifying && !capturedImage} />
      </CameraContainer>
      
      <ProgressContainer>
        <ProgressBar progress={progress} status={status} />
      </ProgressContainer>
      
      {status === 'error' ? (
        <Button onClick={handleRetry}>
          Try Again
        </Button>
      ) : status === 'success' ? (
        <Button disabled>
          Verification Complete
        </Button>
      ) : (
        <Button 
          onClick={handleStartVerification} 
          disabled={isVerifying}
        >
          <ButtonContent>
            {isVerifying ? "Verifying..." : "Start Verification"}
            {isProcessing && <Spinner />}
          </ButtonContent>
        </Button>
      )}
    </Container>
  );
};

export default LivenessCheck;