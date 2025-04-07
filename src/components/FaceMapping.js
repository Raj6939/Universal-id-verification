import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  background-color: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
`;

const Header = styled.div`
  padding: 1.5rem;
  text-align: center;
  border-bottom: 1px solid var(--border);
`;

const Title = styled.h2`
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: black;
  text-align: center;
`;

const Description = styled.p`
  color: var(--text-secondary);
  font-size: 0.85rem;
  text-align: center;
`;

const CameraContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 9/16;
  max-height: 480px;
  margin: 0 auto;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background-color: #f8f8f8;
`;

const Video = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const FallbackMessage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
  background-color: #f8f8f8;
`;

const CameraOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const FaceFrame = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 240px;
  height: 320px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 300px 300px 220px 220px / 360px 360px 240px 240px;
  pointer-events: none;
`;

const FaceMesh = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 220px;
  height: 300px;
  pointer-events: none;

  &:before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg width='220' height='300' viewBox='0 0 220 300' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M110 40 L80 100 L110 120 L140 100 L110 40' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M60 150 L90 130 L130 130 L160 150' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M80 100 L60 150' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M140 100 L160 150' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M110 120 L110 200' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M60 150 L40 120 L40 200 L60 240 L90 260' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M160 150 L180 120 L180 200 L160 240 L130 260' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Cpath d='M90 260 L110 270 L130 260' stroke='%233b5aff' stroke-width='1' stroke-dasharray='4' /%3E%3Ccircle cx='110' cy='40' r='3' fill='%233b5aff' /%3E%3Ccircle cx='80' cy='100' r='3' fill='%233b5aff' /%3E%3Ccircle cx='110' cy='120' r='3' fill='%233b5aff' /%3E%3Ccircle cx='140' cy='100' r='3' fill='%233b5aff' /%3E%3Ccircle cx='60' cy='150' r='3' fill='%233b5aff' /%3E%3Ccircle cx='90' cy='130' r='3' fill='%233b5aff' /%3E%3Ccircle cx='130' cy='130' r='3' fill='%233b5aff' /%3E%3Ccircle cx='160' cy='150' r='3' fill='%233b5aff' /%3E%3Ccircle cx='40' cy='120' r='3' fill='%233b5aff' /%3E%3Ccircle cx='40' cy='200' r='3' fill='%233b5aff' /%3E%3Ccircle cx='60' cy='240' r='3' fill='%233b5aff' /%3E%3Ccircle cx='90' cy='260' r='3' fill='%233b5aff' /%3E%3Ccircle cx='110' cy='200' r='3' fill='%233b5aff' /%3E%3Ccircle cx='110' cy='270' r='3' fill='%233b5aff' /%3E%3Ccircle cx='130' cy='260' r='3' fill='%233b5aff' /%3E%3Ccircle cx='160' cy='240' r='3' fill='%233b5aff' /%3E%3Ccircle cx='180' cy='200' r='3' fill='%233b5aff' /%3E%3Ccircle cx='180' cy='120' r='3' fill='%233b5aff' /%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    opacity: 0.9;
  }
`;

const ScanLine = styled.div`
  position: absolute;
  width: 100%;
  height: 3px;
  background-color: #3b5aff;
  transform: translateY(-50%);
  top: ${props => props.position}%;
  box-shadow: 0 0 8px rgba(59, 90, 255, 0.5);
  opacity: 0.8;
`;

const ScanArea = styled.div`
  position: absolute;
  width: 100%;
  height: ${props => props.height}%;
  bottom: 0;
  background-color: rgba(59, 90, 255, 0.05);
`;

const AlignmentIndicator = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: ${props => props.aligned ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.3)'};
  color: white;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  
  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: ${props => props.aligned ? '#4ADE80' : '#F87171'};
    margin-right: 6px;
  }
`;

const Instructions = styled.div`
  padding: 1rem;
  text-align: center;
  font-size: 0.85rem;
  color: var(--text-secondary);
`;

const Button = styled.button`
  background-color: black;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  width: calc(100% - 3rem);
  margin: 0 1.5rem 1.5rem;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    opacity: 0.8;
  }

  &:disabled {
    background-color: #e0e0e0;
    color: #999999;
    cursor: not-allowed;
  }
`;

const FaceMapping = ({ onComplete }) => {
  const videoRef = useRef(null);
  const [hasCamera, setHasCamera] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [isFaceAligned, setIsFaceAligned] = useState(false);
  const [scanPosition, setScanPosition] = useState(0);
  const [scanAreaHeight, setScanAreaHeight] = useState(0);
  const [scanningComplete, setScanningComplete] = useState(false);
  const [scanningStarted, setScanningStarted] = useState(false);
  const [accessRequested, setAccessRequested] = useState(false);
  const scanIntervalRef = useRef(null);
  const faceCheckIntervalRef = useRef(null);

  const requestCameraAccess = async () => {
    setAccessRequested(true);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: "user"
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        
        // Make sure to set hasCamera after video is loaded
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play().catch(e => {
            console.error("Video play failed:", e);
          });
          setHasCamera(true);
          
          // Start the face alignment simulation after camera is loaded
          faceCheckIntervalRef.current = setInterval(() => {
            // Simulate face detection (70% chance of alignment)
            const isAligned = Math.random() > 0.3;
            setIsFaceAligned(isAligned);
          }, 1000);
        };
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setCameraError('Could not access camera. Please check permissions and try again.');
    }
  };

  useEffect(() => {
    return () => {
      // Clean up camera resources
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
      
      // Clear intervals
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
      
      if (faceCheckIntervalRef.current) {
        clearInterval(faceCheckIntervalRef.current);
      }
    };
  }, []);

  const startScanning = () => {
    // For initial state before camera is accessed
    if (!accessRequested) {
      requestCameraAccess();
      return;
    }
    
    // Only start scanning if face is aligned
    if (!isFaceAligned) return;
    
    // Stop the face alignment check since we're starting the scan
    if (faceCheckIntervalRef.current) {
      clearInterval(faceCheckIntervalRef.current);
    }
    
    setScanningStarted(true);
    setScanPosition(0);
    setScanAreaHeight(0);
    
    scanIntervalRef.current = setInterval(() => {
      setScanPosition(prev => {
        const newPosition = prev + 1;
        setScanAreaHeight(newPosition);
        
        if (newPosition >= 100) {
          clearInterval(scanIntervalRef.current);
          setScanningComplete(true);
          return 100;
        }
        return newPosition;
      });
    }, 50);
  };

  const handleVerify = () => {
    // In a real app, this would capture the actual image from the video feed
    // For demo purposes, we're creating a canvas to take a snapshot
    const canvas = document.createElement('canvas');
    const video = videoRef.current;
    
    if (video) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const imageSrc = canvas.toDataURL('image/png');
      onComplete(imageSrc);
    } else {
      // Fallback if video is not available
      const mockImageUrl = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22288%22 height=%22288%22 viewBox=%220 0 288 288%22%3E%3Crect width=%22288%22 height=%22288%22 fill=%22%23f8f8f8%22/%3E%3Cpath d=%22M144,60 a60,80 0 0,1 0,160 a60,80 0 0,1 0,-160%22 fill=%22%23e0e0e0%22/%3E%3C/svg%3E';
      onComplete(mockImageUrl);
    }
  };

  return (
    <Container>
      <Header>
        <Title>Verify your identity</Title>
        <Description>Position your face in the frame for verification</Description>
      </Header>
      
      <CameraContainer>
        <Video ref={videoRef} autoPlay playsInline muted />
        
        {(!accessRequested || !hasCamera) && (
          <FallbackMessage>
            {cameraError || (accessRequested ? 'Waiting for camera...' : 'Press the button below to start camera')}
          </FallbackMessage>
        )}
        
        {hasCamera && (
          <CameraOverlay>
            <FaceFrame />
            <FaceMesh />
            
            {!scanningStarted && (
              <AlignmentIndicator aligned={isFaceAligned}>
                {isFaceAligned ? 'Face Aligned' : 'Align Face'}
              </AlignmentIndicator>
            )}
            
            {scanningStarted && (
              <>
                <ScanLine position={scanPosition} />
                <ScanArea height={scanAreaHeight} />
              </>
            )}
          </CameraOverlay>
        )}
      </CameraContainer>
      
      <Instructions>
        {!accessRequested ? (
          "Press 'Allow Camera' to continue with face verification"
        ) : !hasCamera ? (
          "Please allow camera access in your browser"
        ) : !scanningStarted ? (
          isFaceAligned ? 
            "Face detected! Press 'Scan Face' to continue" : 
            "Position your face within the outline"
        ) : !scanningComplete ? (
          "Please hold still while we scan your face"
        ) : (
          "Scan complete. Press 'Verify Identity' to continue"
        )}
      </Instructions>
      
      <Button 
        onClick={
          !accessRequested ? requestCameraAccess :
          scanningStarted ? 
            (scanningComplete ? handleVerify : null) : 
            startScanning
        }
        disabled={
          (accessRequested && !hasCamera) || 
          (!scanningStarted && hasCamera && !isFaceAligned) || 
          (scanningStarted && !scanningComplete)
        }
      >
        {!accessRequested ? 
          "Allow Camera" : 
          !hasCamera ? 
            "Waiting for Camera..." :
            (scanningStarted ? 
              (scanningComplete ? "Verify Identity" : "Scanning...") : 
              "Scan Face"
            )
        }
      </Button>
    </Container>
  );
};

export default FaceMapping; 