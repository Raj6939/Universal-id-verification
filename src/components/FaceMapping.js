import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import Webcam from 'react-webcam';

// Animation keyframes
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
  100% { transform: scale(1); opacity: 0.8; }
`;

const scanAnimation = keyframes`
  0% { top: 0; box-shadow: 0 0 10px rgba(0, 0, 0, 0.2); }
  50% { box-shadow: 0 0 20px rgba(0, 0, 0, 0.4); }
  100% { top: calc(100% - 2px); box-shadow: 0 0 10px rgba(0, 0, 0, 0.2); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

// Styled components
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

const CameraContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 32px;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.15);
  background-color: #000;
  margin-bottom: 2rem;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  transform: ${({ isCapturing }) => isCapturing ? 'scale(1.02)' : 'scale(1)'};
  
  ${({ isCapturing }) => isCapturing && `
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  `}

  &::before {
    content: '';
    display: block;
    padding-top: 100%; // 1:1 Aspect ratio
  }
`;

const StyledWebcam = styled(Webcam)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 32px;
  transform: scale(1.01); // Slight scale to prevent white edges
`;

const CapturedImageContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: ${props => props.visible ? 'block' : 'none'};
`;

const CapturedImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 32px;
`;

const FaceFrame = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 70%;
  height: 70%;
  border: 3px solid rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  z-index: 2;
  transition: all 0.3s ease;
  
  &:before {
    content: '';
    position: absolute;
    top: -8px;
    left: -8px;
    right: -8px;
    bottom: -8px;
    border: 2px solid rgba(255, 255, 255, 0.6);
    border-radius: 50%;
  }

  ${({ isDetected }) => isDetected && `
    border-color: #26c6da;
    &:before {
      border-color: rgba(38, 198, 218, 0.6);
    }
  `}
`;

const BlurOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  backdrop-filter: blur(8px);
  z-index: 1;
  background: rgba(0, 0, 0, 0.1);

  mask: radial-gradient(
    transparent 0%,
    transparent calc(35% - 2px),
    black calc(35% - 1px),
    black 35%,
    transparent calc(35% + 1px),
    transparent 100%
  );
  -webkit-mask: radial-gradient(
    transparent 0%,
    transparent calc(35% - 2px),
    black calc(35% - 1px),
    black 35%,
    transparent calc(35% + 1px),
    transparent 100%
  );
`;

const ScanningLine = styled.div`
  position: absolute;
  left: 15%;
  right: 15%;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(38, 198, 218, 0.8) 50%,
    transparent 100%
  );
  z-index: 3;
  animation: ${scanAnimation} 2s linear infinite;
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  transition: opacity 0.3s ease;
  box-shadow: 0 0 10px rgba(38, 198, 218, 0.4);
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
  color: ${({ isDetected }) => (isDetected ? '#000' : '#666')};
  background-color: ${({ isDetected }) => (isDetected ? 'rgba(255, 255, 255, 0.9)' : 'rgba(240, 240, 240, 0.9)')};
  padding: 0.6rem 1.2rem;
  border-radius: 100px;
  transition: all 0.3s ease;
  box-shadow: ${({ isDetected }) => (isDetected ? '0 4px 12px rgba(0, 0, 0, 0.12)' : '0 2px 8px rgba(0, 0, 0, 0.06)')};
`;

const StatusDot = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  margin-right: 10px;
  background-color: ${({ isDetected }) => (isDetected ? '#000' : '#666')};
  animation: ${pulse} 2s infinite ease-in-out;
`;

const Button = styled.button`
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ isReady }) => (isReady ? 'white' : '#666')};
  background-color: ${({ isReady }) => (isReady ? 'black' : '#f0f0f0')};
  border: none;
  border-radius: 100px;
  cursor: ${({ isReady }) => (isReady ? 'pointer' : 'default')};
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  margin-top: 1.5rem;
  letter-spacing: 0.01em;
  box-shadow: ${({ isReady }) => 
    isReady ? '0 8px 24px rgba(0, 0, 0, 0.25)' : 'none'};
  
  &:hover {
    transform: ${({ isReady }) => (isReady ? 'translateY(-3px)' : 'none')};
    background-color: ${({ isReady }) => (isReady ? '#000' : '#f0f0f0')};
    box-shadow: ${({ isReady }) => 
      isReady ? '0 10px 30px rgba(0, 0, 0, 0.3)' : 'none'};
  }
  
  &:active {
    transform: ${({ isReady }) => (isReady ? 'translateY(0)' : 'none')};
    box-shadow: ${({ isReady }) => 
      isReady ? '0 5px 15px rgba(0, 0, 0, 0.2)' : 'none'};
  }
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

const ButtonContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

// Main component
const FaceMapping = ({ onComplete }) => {
  const webcamRef = useRef(null);
  const [faceDetected, setFaceDetected] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Auto-detect face
  useEffect(() => {
    if (!isCapturing) return;
    
    // Quickly simulate face detection - just assume face is detected after a brief delay
    const detectionTimeout = setTimeout(() => {
      setFaceDetected(true);
      
      // Auto-capture after face detection
      setTimeout(() => {
        captureImage();
      }, 500);
    }, 800);
    
    return () => clearTimeout(detectionTimeout);
  }, [isCapturing]);
  
  // Handle completion
  useEffect(() => {
    if (isComplete && capturedImage) {
      // Notify parent component after a brief delay
      const completeTimeout = setTimeout(() => {
        if (onComplete) {
          onComplete(capturedImage);
        }
      }, 800);
      
      return () => clearTimeout(completeTimeout);
    }
  }, [isComplete, capturedImage, onComplete]);
  
  const handleStartCapture = () => {
    if (isCapturing || capturedImage || isComplete) return;
    
    setIsCapturing(true);
    setIsProcessing(true);
    
    // Simulate initial camera setup delay
    setTimeout(() => {
      setIsProcessing(false);
    }, 600);
  };
  
  const captureImage = () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
      setIsCapturing(false);
      setIsComplete(true);
    }
  };
  
  const getInstructionText = () => {
    if (isComplete) return "Selfie captured successfully!";
    if (isProcessing) return "Initializing camera...";
    if (isCapturing) {
      if (faceDetected) return "Face detected - Taking photo";
      return "Position your face within the circle";
    }
    return "Click to take a selfie";
  };
  
  return (
    <Container>
      <Instructions>{getInstructionText()}</Instructions>
      
      <StatusIndicator isDetected={faceDetected}>
        <StatusDot isDetected={faceDetected} />
        {faceDetected ? "Face detected" : "Ready for selfie"}
      </StatusIndicator>
      
      <CameraContainer isCapturing={isCapturing}>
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
        
        <CapturedImageContainer visible={capturedImage !== null}>
          {capturedImage && <CapturedImage src={capturedImage} alt="Captured" />}
        </CapturedImageContainer>
        
        <BlurOverlay />
        <FaceFrame isDetected={faceDetected} />
        <ScanningLine isActive={isCapturing} />
      </CameraContainer>
      
      <Button 
        onClick={handleStartCapture} 
        disabled={isCapturing || capturedImage !== null}
        isReady={!isCapturing && capturedImage === null}
      >
        <ButtonContent>
          {isCapturing ? "Taking selfie..." : isComplete ? "Selfie Captured" : "Take Selfie"}
          {isProcessing && <Spinner />}
        </ButtonContent>
      </Button>
    </Container>
  );
};

export default FaceMapping; 