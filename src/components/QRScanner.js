import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { Html5Qrcode } from 'html5-qrcode';
import config from '../config/config';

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

  &::after {
    content: ${props => props.$completed ? "'✓'" : `'${props.$number}'`};
  }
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

const CompletedMessage = styled.div`
  margin-top: 2rem;
  text-align: center;
  color: #48bb78;
  font-weight: 600;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &::before {
    content: '✓';
    font-size: 1.3rem;
  }
`;

const DataSharingContainer = styled(ProcessingContainer)`
  padding: 2rem;
`;

const DataList = styled.div`
  width: 100%;
  max-width: 360px;
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const DataItem = styled.label`
  display: flex;
  align-items: center;
  padding: 1.25rem;
  background: ${props => props.$checked ? 'rgba(38, 198, 218, 0.1)' : '#f7fafc'};
  border: 2px solid ${props => props.$checked ? '#26c6da' : '#e2e8f0'};
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    background: ${props => props.$checked ? 'rgba(38, 198, 218, 0.15)' : '#edf2f7'};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  &:active {
    transform: translateY(0);
  }
`;

const CheckboxContainer = styled.div`
  position: relative;
  width: 24px;
  height: 24px;
  margin-right: 1rem;
  flex-shrink: 0;
`;

const HiddenCheckbox = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;

const CustomCheckbox = styled.div`
  width: 24px;
  height: 24px;
  border: 2px solid ${props => props.$checked ? '#26c6da' : '#cbd5e0'};
  border-radius: 8px;
  background: ${props => props.$checked ? '#26c6da' : 'white'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;

  &::after {
    content: '✓';
    font-size: 16px;
    opacity: ${props => props.$checked ? 1 : 0};
    transform: ${props => props.$checked ? 'scale(1)' : 'scale(0.5)'};
    transition: all 0.2s ease;
  }
`;

const DataContent = styled.div`
  flex-grow: 1;
`;

const DataLabel = styled.span`
  font-size: 1.1rem;
  color: #2d3748;
  font-weight: 600;
  display: block;
  margin-bottom: 0.25rem;
`;

const DataDescription = styled.span`
  font-size: 0.9rem;
  color: #718096;
  display: block;
`;

const ShareButton = styled(ScanButton)`
  margin-top: 2rem;
  width: 100%;
  max-width: 360px;
  background: #26c6da;
  padding: 1.25rem;
  font-size: 1.1rem;
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  
  &:hover {
    background: #20b2d2;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(38, 198, 218, 0.2);
  }

  &:active {
    transform: translateY(-1px);
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.1) 0%,
      rgba(255, 255, 255, 0) 100%
    );
  }
`;

const PinContainer = styled(ProcessingContainer)`
  padding: 2rem;
`;

const PinInputContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const PinInput = styled.input`
  width: 50px;
  height: 60px;
  border: 2px solid ${props => props.$error ? '#f56565' : '#e2e8f0'};
  border-radius: 12px;
  font-size: 1.5rem;
  text-align: center;
  background: ${props => props.$error ? '#fff5f5' : 'white'};
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: #26c6da;
    box-shadow: 0 0 0 3px rgba(38, 198, 218, 0.2);
  }
`;

const ErrorMessage = styled.div`
  color: #f56565;
  font-size: 0.9rem;
  margin-top: 1rem;
  text-align: center;
`;

const PinDescription = styled.p`
  color: #718096;
  font-size: 1rem;
  text-align: center;
  margin: 1rem 0;
  max-width: 80%;
  margin: 1rem auto;
`;

const dataItems = [
  {
    key: 'personalInfo',
    label: 'Personal Information',
    description: 'Name, Date of Birth, and Address'
  },
  {
    key: 'bankDetails',
    label: 'Bank Account Details',
    description: 'Account Number and Branch Information'
  },
  {
    key: 'kycDocuments',
    label: 'KYC Documents',
    description: 'Identity and Address Proof Documents'
  },
  {
    key: 'contactInfo',
    label: 'Contact Information',
    description: 'Phone Number and Email Address'
  }
];

const steps = [
  {
    title: 'Verifying ABC Bank Request',
    description: 'Validating your secure banking credentials'
  },
  {
    title: 'Processing QR Request',
    description: 'Decoding encrypted QR data'
  },
  {
    title: 'Initializing Details',
    description: 'Setting up your secure session'
  }
];

const QRScanner = ({ onScanComplete }) => {
  const [showScanner, setShowScanner] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [step, setStep] = useState(0);
  const [showDataSharing, setShowDataSharing] = useState(false);
  const [showPinVerification, setShowPinVerification] = useState(false);
  const [pin, setPin] = useState(['', '', '', '']);
  const [pinError, setPinError] = useState('');
  const pinInputRefs = [useRef(), useRef(), useRef(), useRef()];
  const [selectedData, setSelectedData] = useState({
    personalInfo: true,
    bankDetails: true,
    kycDocuments: true,
    contactInfo: true
  });
  const scannerRef = useRef(null);
  const isRunningRef = useRef(false);
  const decodedTextRef = useRef(null);
  const stepTimeoutRef = useRef(null);
  const hasScannedRef = useRef(false);
  const [loading, setLoading] = useState(false);
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [nationalID, setNationalID] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [faceData, setFaceData] = useState('');

  const handleCheckboxChange = (key) => {
    setSelectedData(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePinChange = (index, value) => {
    if (value.length > 1) {
      value = value[0];
    }
    
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setPinError('');

    // Auto-focus next input
    if (value && index < 3) {
      pinInputRefs[index + 1].current.focus();
    }

    // If this is the last PIN digit and all digits are filled
    if (index === 3 && value && !newPin.includes('')) {
      // Call parent's handleSubmit with the user data
      if (onScanComplete) {
        onScanComplete({
          type: 'PIN_SET',
          data: {
            pin: newPin.join(''),
            lastName,
            phoneNumber,
            faceData
          }
        });
      }
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      pinInputRefs[index - 1].current.focus();
    }
  };

  const verifyPin = () => {
    const enteredPin = pin.join('');
    console.log('Entered PIN:', enteredPin);
    
    // For testing: use default PIN 1234 if no stored PINs
    const DEFAULT_TEST_PIN = '1234';
    
    // Get stored pins from localStorage
    const storedPinsJson = localStorage.getItem('userPins');
    console.log('Stored PINs:', storedPinsJson);
    
    let isValidPin = false;
    
    if (!storedPinsJson) {
      // If no stored PINs, use default test PIN
      console.log('Using default test PIN');
      isValidPin = enteredPin === DEFAULT_TEST_PIN;
    } else {
      // If we have stored PINs, check against them
      const storedUsers = JSON.parse(storedPinsJson);
      const matchedUser = storedUsers.find(user => user.pin === enteredPin);
      isValidPin = !!matchedUser;
    }

    if (isValidPin) {
      console.log('PIN verified successfully');
      setShowPinVerification(false);
      // Call submitData after successful PIN verification
      submitData();
      setPinError('');
    } else {
      console.log('Invalid PIN');
      setPinError('Incorrect PIN. Please try again.');
      setPin(['', '', '', '']);
      pinInputRefs[0].current.focus();
    }
  };

  const handleShareData = () => {
    if (onScanComplete && decodedTextRef.current) {
      const sharedDataPayload = {
        qrData: decodedTextRef.current,
        sharedData: selectedData
      };
      // Pass the stringified data with a type indicator
      onScanComplete({
        type: 'SHARED_DATA',
        data: sharedDataPayload
      });
    }
  };

  // Clear any existing timeouts
  const clearStepTimeout = () => {
    if (stepTimeoutRef.current) {
      clearTimeout(stepTimeoutRef.current);
      stepTimeoutRef.current = null;
    }
  };

  // Progress to the next step
  const progressToNextStep = () => {
    clearStepTimeout();
    console.log('Current step:', step);
    if (step >= 1 && step < 3) {
      console.log('Progressing to step:', step + 1);
      stepTimeoutRef.current = setTimeout(() => {
        setStep(step + 1);
      }, 2500);
    } else if (step === 3) {
      console.log('Showing PIN verification');
      stepTimeoutRef.current = setTimeout(() => {
        setShowPinVerification(true);
      }, 1000);
    }
  };

  useEffect(() => {
    if (step >= 1) {
      progressToNextStep();
    }
    return () => {
      clearStepTimeout();
    };
  }, [step, onScanComplete]);

  const stopScanner = async () => {
    try {
      if (scannerRef.current && isRunningRef.current) {
        await scannerRef.current.stop();
        isRunningRef.current = false;
      }
    } catch (error) {
      console.error("Stop scanner error:", error);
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
            if (!hasScannedRef.current) {
              console.log("QR Code scanned:", decodedText);
              
              hasScannedRef.current = true;
              await stopScanner();
              decodedTextRef.current = decodedText;
              
              // Call onScanComplete with the decoded text
              if (onScanComplete) {
                try {
                  // Try to parse the QR data as JSON
                  const qrData = JSON.parse(decodedText);
                  onScanComplete(qrData);
                } catch (e) {
                  // If not valid JSON, pass the raw text
                  onScanComplete(decodedText);
                }
              }
              
              setStep(1);
            }
          },
          (error) => {
            if (!hasScannedRef.current) {
              console.log("QR Scan error:", error);
            }
          }
        );
        
        isRunningRef.current = true;
      } catch (err) {
        console.error("Scanner initialization failed:", err);
        setHasError(true);
      }
    };

    if (showScanner) {
      hasScannedRef.current = false;
      initializeScanner();
    }

    return () => {
      clearStepTimeout();
      stopScanner().finally(() => {
        scannerRef.current = null;
      });
    };
  }, [showScanner]);

  const submitData = async () => {
    try {
      setLoading(true);
      console.log("Hi i am submitData");
      console.log(lastName);
      console.log(phoneNumber);
      console.log(faceData);
      console.log(address);
      // console.log(nationalID);
      console.log(birthDate);
      const url = config.subdomain + "/api/v1/credential/issue";
      const body = {
        schemaId: config.schemaID,
        subjectDid: config.subDid,
        issuerDid: "did:hid:testnet:036d6edb-d4ae-4df5-9369-d5ff5598061e",
        expirationDate: "2027-12-10T18:30:00.000Z",
        fields: {
          lastName: lastName,
          phoneNumber: phoneNumber,
          faceData: faceData,
          address: address.streetAddress,
          // nationalID: nationalID,
          birthDate: birthDate
        },
        namespace: "testnet",
        verificationMethodId: "did:hid:testnet:036d6edb-d4ae-4df5-9369-d5ff5598061e#key-1",
        persist: true,
        registerCredentialMethod: true,
      };

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + config.authToken,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Error: ${errorData.message || response.statusText}`);
      }

      const data = await response.json();
      console.log("Credential issued:", data.credentialDocument.id);
      
      // Store user data in localStorage
      const userData = {
        pin: pin.join(''),
        lastName: lastName,
        phoneNumber: phoneNumber,
        did: config.subDid,
        faceData: faceData,
        // address: address.streetAddress,
        // nationalID: nationalID,
        // birthDate: birthDate,
        vcID: data.credentialDocument.id
      };

      let storedUsers = JSON.parse(localStorage.getItem("userPins")) || [];
      storedUsers.push(userData);
      localStorage.setItem("userPins", JSON.stringify(storedUsers));

      // Show success notification
      if (onScanComplete) {
        onScanComplete({
          type: 'REGISTRATION_COMPLETE',
          data: userData
        });
      }

      // Reset form
      setPin(['', '', '', '']);
      setLastName('');
      setPhoneNumber('');
      setFaceData('');
      // setAddress('');
      // setNationalID('');
      // setBirthDate('');
      setStep(1);
    } catch (error) {
      console.error("Error issuing credential:", error);
      setHasError(true);
    } finally {
      setLoading(false);
    }
  };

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

  if (showPinVerification) {
    return (
      <PinContainer>
        <SecurityBadge>Secure Connection</SecurityBadge>
        <ProcessingTitle>Verify Your PIN</ProcessingTitle>
        <PinDescription>
          Please enter your 4-digit PIN to access your KYC data
        </PinDescription>
        <PinInputContainer>
          {pin.map((digit, index) => (
            <PinInput
              key={index}
              ref={pinInputRefs[index]}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePinChange(index, e.target.value)}
              onKeyDown={(e) => handlePinKeyDown(index, e)}
              $error={!!pinError}
              pattern="[0-9]*"
              inputMode="numeric"
              autoComplete="off"
            />
          ))}
        </PinInputContainer>
        {pinError && <ErrorMessage>{pinError}</ErrorMessage>}
        <ShareButton 
          onClick={submitData}
          disabled={pin.some(digit => !digit)}
          style={{ opacity: pin.some(digit => !digit) ? 0.7 : 1 }}
        >
          Verify PIN
        </ShareButton>
      </PinContainer>
    );
  }

  if (showDataSharing) {
    return (
      <DataSharingContainer>
        <SecurityBadge>Secure Connection</SecurityBadge>
        <ProcessingTitle>Share Data with ABC Bank</ProcessingTitle>
        <DataList>
          {dataItems.map(item => (
            <DataItem 
              key={item.key}
              $checked={selectedData[item.key]}
            >
              <CheckboxContainer>
                <HiddenCheckbox 
                  type="checkbox"
                  checked={selectedData[item.key]}
                  onChange={() => handleCheckboxChange(item.key)}
                />
                <CustomCheckbox $checked={selectedData[item.key]} />
              </CheckboxContainer>
              <DataContent>
                <DataLabel>{item.label}</DataLabel>
                <DataDescription>{item.description}</DataDescription>
              </DataContent>
            </DataItem>
          ))}
        </DataList>
        <ShareButton onClick={handleShareData}>
          Share Selected Data
        </ShareButton>
      </DataSharingContainer>
    );
  }

  if (step > 0) {
    return (
      <ProcessingContainer>
        <SecurityBadge>Secure Connection</SecurityBadge>
        <ProcessingTitle>ABC Bank Authentication</ProcessingTitle>
        <StepsList>
          {steps.map((stepItem, index) => (
            <StepItem 
              key={index}
              $completed={step > index}
              $active={step === index + 1}
            >
              <StepNumber 
                $completed={step > index}
                $active={step === index + 1}
                $number={index + 1}
              />
              <StepContent>
                <StepTitle 
                  $completed={step > index}
                  $active={step === index + 1}
                >
                  {stepItem.title}
                </StepTitle>
                <StepDescription>{stepItem.description}</StepDescription>
                {step === index + 1 && <ProgressIndicator />}
              </StepContent>
            </StepItem>
          ))}
        </StepsList>
        {step > 3 && (
          <CompletedMessage>All checks completed successfully</CompletedMessage>
        )}
      </ProcessingContainer>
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