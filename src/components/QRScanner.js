import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Html5QrcodeScanner } from 'html5-qrcode';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background-color: var(--background);
  padding: var(--spacing-xl) var(--spacing-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  
  @media (max-width: 480px) {
    padding: var(--spacing-lg) var(--spacing-sm);
  }
`;

const Header = styled.header`
  width: 100%;
  max-width: 480px;
  margin-bottom: var(--spacing-xl);
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 0.75rem;
  
  @media (max-width: 480px) {
    font-size: 1.6rem;
  }
`;

const Description = styled.p`
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.5;
  max-width: 90%;
  margin: 0 auto var(--spacing-md);
  
  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

const ScannerContainer = styled.div`
  width: 100%;
  max-width: 480px;
  aspect-ratio: 1;
  position: relative;
  background-color: #000;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 8px 24px var(--shadow);
  animation: ${fadeIn} 0.5s ease-out 0.2s backwards;
  
  /* Fix for html5-qrcode UI */
  #html5-qrcode-select-camera {
    max-width: 100%;
    font-family: var(--font-sans);
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    padding: 8px;
  }
  
  #html5-qrcode-anchor-scan-type-change {
    color: var(--primary);
    font-family: var(--font-sans);
    font-weight: 600;
  }
  
  button {
    background-color: var(--primary) !important;
    border: none !important;
    color: white !important;
    font-family: var(--font-sans) !important;
    padding: 8px 16px !important;
    border-radius: var(--radius-sm) !important;
    font-weight: 600 !important;
  }
  
  @media (max-width: 480px) {
    border-radius: var(--radius-md);
  }
`;

const StatusMessage = styled.div`
  margin-top: var(--spacing-xl);
  padding: var(--spacing-md) var(--spacing-lg);
  background-color: ${props => props.error ? '#ffebee' : '#e8f5e9'};
  color: ${props => props.error ? '#c62828' : '#2e7d32'};
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  font-weight: 500;
  text-align: center;
  animation: ${fadeIn} 0.3s ease-out;
  box-shadow: 0 4px 12px var(--shadow);
  
  @media (max-width: 480px) {
    margin-top: var(--spacing-lg);
    padding: var(--spacing-sm) var(--spacing-md);
  }
`;

const QRScanner = ({ onScanComplete }) => {
  const [scanning, setScanning] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { 
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
        rememberLastUsedCamera: true,
        showTorchButtonIfSupported: true,
      },
      false
    );

    scanner.render(
      (decodedText) => {
        setScanning(false);
        if (onScanComplete) {
          onScanComplete(decodedText);
        }
      },
      (errorMessage) => {
        // Only set error state for critical issues
        if (errorMessage.includes("Unable to start scanning")) {
          setHasError(true);
        }
        // Log all scan errors for debugging
        console.warn(errorMessage);
      }
    );

    return () => {
      scanner.clear();
    };
  }, [onScanComplete]);

  return (
    <Container>
      <Header>
        <Title>Scan QR Code</Title>
        <Description>Position the QR code within the frame to scan</Description>
      </Header>

      <ScannerContainer id="qr-reader" />

      {hasError && (
        <StatusMessage error>
          Could not access camera. Please allow camera permissions and try again.
        </StatusMessage>
      )}
      {!scanning && !hasError && (
        <StatusMessage>QR code scanned successfully!</StatusMessage>
      )}
    </Container>
  );
};

export default QRScanner; 