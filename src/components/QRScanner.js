import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { Html5Qrcode } from 'html5-qrcode';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const scanAnimation = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(calc(100% - 2px)); }
  100% { transform: translateY(0); }
`;

const Container = styled.div`
  width: 100%;
  max-width: 480px;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  animation: ${fadeIn} 0.5s ease-out;
  margin: 0 auto;
`;

const Header = styled.div`
  padding: 1rem;
  text-align: center;
  border-bottom: 1px solid #f0f0f0;
`;

const Title = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 0.25rem;
  font-weight: 700;
  color: #26c6da;
`;

const Description = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const ScannerContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background-color: black;
  overflow: hidden;
`;

const ScannerContent = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  #qr-reader {
    width: 100% !important;
    height: 100% !important;
    border: none !important;
    background: transparent !important;
  }

  #qr-reader video {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    border-radius: 0 !important;
  }

  #qr-reader__status_span {
    display: none !important;
  }

  #qr-reader__dashboard {
    display: none !important;
  }

  #qr-reader__scan_region {
    position: relative !important;
    min-height: unset !important;
    background: transparent !important;
  }

  #qr-reader__scan_region > img {
    display: none !important;
  }

  #qr-reader__scan_region > div {
    display: none !important;  /* Hide the default scanning frame */
  }

  section {
    background: transparent !important;
    border: none !important;
  }
`;

const ScanFrame = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 65%;
  height: 65%;
  border: 2px solid rgba(255, 255, 255, 0.8);
  border-radius: 24px;
  box-shadow: 0 0 0 100vmax rgba(0, 0, 0, 0.3);
  pointer-events: none;
  z-index: 100; /* Increased z-index to ensure it's above the scanner */

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-color: #26c6da;
    border-style: solid;
  }

  &::before {
    top: -2px;
    left: -2px;
    border-width: 3px 0 0 3px;
    border-radius: 12px 0 0 0;
  }

  &::after {
    bottom: -2px;
    right: -2px;
    border-width: 0 3px 3px 0;
    border-radius: 0 0 12px 0;
  }
`;

const ScanLine = styled.div`
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 2px;
  background: linear-gradient(90deg, 
    transparent 0%, 
    #26c6da 50%, 
    transparent 100%
  );
  animation: ${scanAnimation} 2s linear infinite;
  box-shadow: 0 0 8px rgba(38, 198, 218, 0.5);
  z-index: 101; /* Ensure scan line is above the frame */
`;

const StatusMessage = styled.div`
  padding: 1rem;
  text-align: center;
  background-color: ${({ $type }) => $type === 'error' ? '#ffebee' : '#fff'};
  color: ${({ $type }) => $type === 'error' ? '#c62828' : '#666'};
  font-size: 0.9rem;
  font-weight: 500;
`;

const IntroContainer = styled(Container)`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  text-align: center;
`;

const IntroTitle = styled.h2`
  font-size: 1.5rem;
  color: #26c6da;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const IntroDescription = styled.p`
  color: #666;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 90%;
`;

const ScanButton = styled.button`
  background-color: #26c6da;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(38, 198, 218, 0.2);

  &:hover {
    background-color: #00bcd4;
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(38, 198, 218, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ProcessingContainer = styled(Container)`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  background: white;
`;

const loadingDots = keyframes`
  0% { content: ''; }
  25% { content: '.'; }
  50% { content: '..'; }
  75% { content: '...'; }
  100% { content: ''; }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const ProcessingTitle = styled.h2`
  font-size: 1.5rem;
  color: #2d3748;
  margin-bottom: 3rem;
  text-align: center;
  font-weight: 600;
`;

const SecurityBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(38, 198, 218, 0.1);
  color: #26c6da;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;

  &::before {
    content: '🔒';
    font-size: 1rem;
  }
`;

const StepsList = styled.div`
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const StepItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  opacity: ${props => props.$active || props.$completed ? 1 : 0.5};
  transition: all 0.3s ease;
`;

const StepNumber = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${props => props.$completed ? '#48bb78' : props.$active ? '#26c6da' : '#e2e8f0'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: 600;
  flex-shrink: 0;
  transition: background 0.3s ease;

  ${props => props.$completed && `
    &::after {
      content: '✓';
    }
  `}

  ${props => !props.$completed && `
    &::after {
      content: '${props.$number}';
    }
  `}
`;

const StepContent = styled.div`
  flex-grow: 1;
`;

const StepTitle = styled.h3`
  font-size: 1rem;
  color: ${props => props.$completed ? '#48bb78' : props.$active ? '#26c6da' : '#4a5568'};
  margin: 0;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StepDescription = styled.p`
  font-size: 0.9rem;
  color: #718096;
  margin: 0.25rem 0 0;
  line-height: 1.4;
`;

const ProgressIndicator = styled.div`
  width: 100%;
  height: 4px;
  background: #edf2f7;
  border-radius: 2px;
  margin-top: 0.75rem;
  overflow: hidden;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 40%;
    background: #26c6da;
    border-radius: 2px;
    animation: slide 1s ease infinite;
  }

  @keyframes slide {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(250%); }
  }
`;

const steps = [
  {
    title: 'Verifying Request',
    description: 'Validating your secure banking request'
  },
  {
    title: 'Processing Data',
    description: 'Setting up encrypted data transfer'
  },
  {
    title: 'Completing',
    description: 'Finalizing your verification'
  }
];

const QRScanner = ({ onScanComplete }) => {
  const [showScanner, setShowScanner] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const scannerRef = useRef(null);
  const isRunningRef = useRef(false);

  useEffect(() => {
    let timer;
    if (processingStep > 0 && processingStep <= steps.length) {
      timer = setTimeout(() => {
        setProcessingStep(prev => prev + 1);
      }, 2000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [processingStep]);

  const stopScanner = async () => {
    try {
      if (scannerRef.current && isRunningRef.current) {
        await scannerRef.current.stop();
        isRunningRef.current = false;
      }
    } catch (error) {
      console.log("Stop scanner error:", error);
    }
  };

  useEffect(() => {
    const initializeScanner = async () => {
      try {
        if (scannerRef.current) {
          await stopScanner();
        }

        const scanner = new Html5Qrcode("qr-reader");
        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0
          },
          async (decodedText) => {
            console.log("QR Code scanned:", decodedText);
            await stopScanner();
            setProcessingStep(1);
            if (onScanComplete) {
              onScanComplete(decodedText);
            }
          },
          (error) => {
            console.log("QR Scan error:", error);
          }
        );
        
        isRunningRef.current = true;
      } catch (err) {
        console.error("Scanner initialization failed:", err);
        setHasError(true);
      }
    };

    if (showScanner) {
      initializeScanner();
    }

    return () => {
      stopScanner().finally(() => {
        scannerRef.current = null;
      });
    };
  }, [showScanner, onScanComplete]);

  if (processingStep > 0) {
    return (
      <ProcessingContainer>
        <SecurityBadge>Secure Connection</SecurityBadge>
        <ProcessingTitle>Verifying Your Request</ProcessingTitle>
        <StepsList>
          {steps.map((step, index) => (
            <StepItem 
              key={index}
              $completed={processingStep > index + 1}
              $active={processingStep === index + 1}
            >
              <StepNumber 
                $completed={processingStep > index + 1}
                $active={processingStep === index + 1}
                $number={index + 1}
              />
              <StepContent>
                <StepTitle 
                  $completed={processingStep > index + 1}
                  $active={processingStep === index + 1}
                >
                  {step.title}
                </StepTitle>
                <StepDescription>{step.description}</StepDescription>
                {processingStep === index + 1 && <ProgressIndicator />}
              </StepContent>
            </StepItem>
          ))}
        </StepsList>
      </ProcessingContainer>
    );
  }

  if (!showScanner) {
    return (
      <IntroContainer>
        <IntroTitle>Share Your Data</IntroTitle>
        <IntroDescription>
          Securely share your verified data by scanning the QR code from the requesting application.
        </IntroDescription>
        <ScanButton onClick={() => setShowScanner(true)}>
          Scan QR Code
        </ScanButton>
      </IntroContainer>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Scan QR Code</Title>
        <Description>Position the QR code within the frame to scan</Description>
      </Header>

      <ScannerContainer>
        <ScannerContent>
          <div id="qr-reader" />
          <ScanLine />
        </ScannerContent>
      </ScannerContainer>

      {hasError && (
        <StatusMessage $type="error">
          Please allow camera access to scan QR codes
        </StatusMessage>
      )}
    </Container>
  );
};

export default QRScanner; 