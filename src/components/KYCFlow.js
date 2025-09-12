import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { QRCodeSVG } from 'qrcode.react';
import InitialScreen from './InitialScreen';
import FaceMapping from './FaceMapping';
import DateOfBirth from './DateOfBirth';
import PhoneProcessing from './PhoneProcessing';
import PhoneVerification from './PhoneVerification';
import DataConfirmation from './DataConfirmation';
import PinSetup from './PinSetup';
import ProgressIndicator from './ProgressIndicator';
import KYCDataVerification from './KYCDataVerification';
import DigitalIdCreation from './DigitalIdCreation';
import QRScanner from './QRScanner';
import logo from '../assets/logo.jpg';
import { issueCredential, verifyCredential } from '../services/credentialService';
import apiService from '../services/api';
import config from '../config';
import { saveUserData, verifyUserPin, shareSelectedData } from '../firebase/services';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background-color: #fafafa;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Header = styled.header`
  width: 100%;
  max-width: 480px;
  margin-bottom: 2rem;
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #26c6da;
  margin-bottom: 0.75rem;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: #666;
  line-height: 1.5;
  max-width: 90%;
  margin: 0 auto;
`;

const ProgressWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin-bottom: 1.5rem;
`;

const StepContainer = styled.div`
  width: 100%;
  max-width: 480px;
  animation: ${fadeIn} 0.5s ease-out;
`;

const CompletionCard = styled.div`
  width: 100%;
  padding: 2.5rem 2rem;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
`;

const CompletionIcon = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: #26c6da;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.75rem;
  font-size: 1.8rem;
  box-shadow: 0 10px 25px rgba(38, 198, 218, 0.2);
`;

const CompletionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: #26c6da;
`;

const CompletionText = styled.p`
  color: #666;
  font-size: 1rem;
  margin-bottom: 2.5rem;
  line-height: 1.6;
`;

const CapturedImage = styled.img`
  width: 100%;
  max-width: 260px;
  border-radius: 16px;
  margin: 0 auto 1.75rem;
  display: block;
  border: 1px solid #eee;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
`;

const InfoText = styled.p`
  color: #666;
  font-size: 0.9rem;
  padding: 0.9rem 1.2rem;
  background-color: #f8f8f8;
  border-radius: 12px;
  display: inline-block;
  border: 1px solid #eee;
  margin-bottom: 0.75rem;
`;

const QRCodeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 1.5rem auto;
  background-color: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;
`;

const QRLabel = styled.div`
  margin-top: 0.75rem;
  font-size: 0.9rem;
  color: #666;
  text-align: center;
`;

const LogoContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 120px;
  height: auto;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const PoweredByText = styled.span`
  font-size: 1rem;
  color: #666;
  margin-right: 8px;
  white-space: nowrap;
`;

const LogoImage = styled.img`
  width: 100%;
  height: auto;
`;

const ScanButton = styled.button`
  background-color: #26c6da;
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(38, 198, 218, 0.2);
  transition: all 0.2s ease;
  margin-top: 2rem;
`;

// Add new styled components for selective disclosure
const SelectiveDisclosureCard = styled.div`
  padding: 2.5rem;
  background: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  max-width: 480px;
  width: 100%;
`;

const CheckboxList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin: 2rem 0;
`;

const CheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1rem;
  color: #333;
  cursor: pointer;
  padding: 1rem;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f5f9;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  input {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    border: 2px solid #94a3b8;
    cursor: pointer;
    appearance: none;
    position: relative;
    background: white;
    transition: all 0.2s ease;

    &:checked {
      background: #26c6da;
      border-color: #26c6da;

      &:after {
        content: '✓';
        position: absolute;
        color: white;
        font-size: 14px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }
  }
`;

const ShareButton = styled.button`
  background-color: #26c6da;
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(38, 198, 218, 0.2);

  &:hover:not(:disabled) {
    background-color: #00bcd4;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(38, 198, 218, 0.3);
  }

  &:disabled {
    background-color: #94a3b8;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const PinVerificationCard = styled.div`
  width: 100%;
  max-width: 480px;
  padding: 2.5rem;
  background-color: white;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PinInputContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin: 2rem 0;
`;

const PinDigit = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  border: 2px solid ${props => props.error ? '#f44336' : props.filled ? '#26c6da' : '#e2e8f0'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 600;
  color: ${props => props.error ? '#f44336' : '#333'};
  background-color: ${props => props.active ? 'rgba(38, 198, 218, 0.05)' : 'white'};
  box-shadow: ${props => props.active ? '0 0 0 2px rgba(38, 198, 218, 0.2)' : 'none'};
  transition: all 0.2s ease;
  
  @media (max-width: 480px) {
    width: 42px;
    height: 42px;
    font-size: 1.1rem;
  }
`;

const Keyboard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
  width: 100%;
  max-width: 380px;
  margin-top: 2rem;
`;

const Key = styled.button`
  background-color: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1rem 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 85px;
  height: 80px;
  margin: 0 auto;

  &:hover {
    background-color: rgba(38, 198, 218, 0.05);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(38, 198, 218, 0.1);
  }

  &:active {
    transform: translateY(0);
    background-color: rgba(38, 198, 218, 0.1);
  }
`;

const DeleteKey = styled(Key)`
  display: flex;
  align-items: center;
  justify-content: center;
  svg {
    width: 28px;
    height: 28px;
    color: #333;
  }
`;

const ErrorMessage = styled.div`
  color: #f44336;
  font-size: 0.9rem;
  text-align: center;
  margin-top: 1rem;
  animation: ${fadeIn} 0.3s ease-out;
  font-weight: 500;
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 480px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

const Step = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
  position: relative;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 16px;
    left: calc(50% + 20px);
    width: calc(100% - 40px);
    height: 2px;
    background-color: ${props => props.completed ? '#26c6da' : '#e2e8f0'};
  }
`;

const StepCircle = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: ${props => props.completed ? '#26c6da' : props.active ? 'white' : '#e2e8f0'};
  border: 2px solid ${props => props.completed || props.active ? '#26c6da' : '#e2e8f0'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.completed ? 'white' : props.active ? '#26c6da' : '#94a3b8'};
  font-size: 0.9rem;
  font-weight: 600;
  z-index: 1;
`;

const StepLabel = styled.span`
  font-size: 0.85rem;
  color: ${props => props.active ? '#26c6da' : '#64748b'};
  font-weight: ${props => props.active ? '500' : '400'};
`;

const SuccessScreen = styled.div`
  width: 100%;
  max-width: 480px;
  padding: 2.5rem;
  background: white;
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  text-align: center;
  animation: ${fadeIn} 0.5s ease-out;
`;

const SuccessIcon = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: #26c6da;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.75rem;
  font-size: 1.8rem;
  box-shadow: 0 10px 25px rgba(38, 198, 218, 0.2);
`;

const HomeButton = styled(ScanButton)`
  margin-top: 2rem;
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #26c6da;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ModernCheckbox = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: white;
  border-radius: 16px;
  border: 1.5px solid #e2e8f0;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #26c6da;
    background-color: rgba(38, 198, 218, 0.02);
  }

  &:active {
    transform: scale(0.995);
  }
`;

const CheckboxIndicator = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 8px;
  border: 1.5px solid ${props => props.$checked ? '#26c6da' : '#e2e8f0'};
  background: ${props => props.$checked ? '#26c6da' : 'white'};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &::after {
    content: '✓';
    color: white;
    font-size: 14px;
    opacity: ${props => props.$checked ? 1 : 0};
  }
`;

const CheckboxContent = styled.div`
  flex: 1;
`;

const CheckboxLabel = styled.div`
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 0.25rem;
`;

const CheckboxDescription = styled.div`
  font-size: 0.9rem;
  color: #64748b;
`;

const VerifyButton = styled.button`
  background-color: #26c6da;
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  max-width: 360px;
  margin-top: 2rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(38, 198, 218, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:hover:not(:disabled) {
    background-color: #00bcd4;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(38, 198, 218, 0.3);
  }

  &:disabled {
    background-color: #94a3b8;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ButtonSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
  margin-left: 8px;
`;

const KYCFlow = () => {
  const [flow, setFlow] = useState('initial');
  const [currentStep, setCurrentStep] = useState(0);
  const [faceImage, setFaceImage] = useState(null);
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [address, setAddress] = useState(null);
  const [processingPhone, setProcessingPhone] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [verifyingKYCData, setVerifyingKYCData] = useState(false);
  const [creatingDigitalId, setCreatingDigitalId] = useState(false);
  const [kycData, setKycData] = useState(null);
  const [pin, setPin] = useState(null);
  const [verificationId, setVerificationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ws, setWs] = useState(null);
  const [scannedQR, setScannedQR] = useState(null);
  const [credentialData, setCredentialData] = useState(null);
  const [selectedAttributes, setSelectedAttributes] = useState([]);
  const [clientId, setClientId] = useState(null);
  const [enteredPin, setEnteredPin] = useState(['', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(0);
  const [error, setError] = useState(false);

  const steps = ['Liveness Check', 'Personal Info', 'Verify Phone', 'KYC Verification', 'Digital ID', 'Confirm Data', 'Setup PIN', 'Complete'];
  const shareSteps = ['Scan QR', 'Verify PIN', 'Select Data', 'Complete'];

  useEffect(() => {
    const websocket = new WebSocket(config.websocketUrl);
    
    websocket.onopen = () => {
      console.log("WebSocket connection established.");
    };

    websocket.onmessage = (event) => {
      console.log("Message received:", event.data);
    };

    websocket.onclose = () => {
      console.log("WebSocket connection closed.");
    };

    websocket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    setWs(websocket);

    return () => {
      if (websocket) {
        websocket.close();
      }
    };
  }, []);

  const handleFlowSelection = (selectedFlow) => {
    setFlow(selectedFlow);
    if (selectedFlow === 'register') {
      setCurrentStep(0);
    }
    if (selectedFlow === 'share') {
      setScannedQR(null);
    }
  };

  const handleFaceCapture = (imageSrc) => {
    setFaceImage(imageSrc);
    setCurrentStep(1);
  };

  const handlePersonalInfoComplete = (dob, phone, addressData) => {
    setDateOfBirth(dob);
    setAddress(addressData);
    setPhoneNumber(phone);
    setAddress({
      streetAddress: "123 Tech Park Avenue",
      city: "San Francisco",
      stateProvince: "CA",
      postalCode: "94105"
    });
    setProcessingPhone(true);
  };

  const handlePhoneProcessingComplete = () => {
    setProcessingPhone(false);
    setCurrentStep(2);
  };

  const handlePhoneVerified = async () => {
    setLoading(true);
    try {
      const verifyData = {
        testMode: true,
        checks: ["prefill"],
        country: "USA",
        userConsent: true,
        clientReference: "test7",
        ssn: "123-45-6789",
        phoneNumber: "+12506581904",
        emailLimit: 2,
        addressLimit: 2
      };
      // const response = await apiService.post('/verify', verifyData);
      // const { details } = response;
      console.log("Hi i am details");
      // console.log(details);
      setKycData({
        name: "Ali Hassan Al-Khalidi",
        dob: "November 20, 1996",
        phone: {
          number: "9647701234567",
          type: "mobile",
          carrier: "Zain Iraq"
        },
        email: "ali.khalidi@example.com",
        address: {
          address1: "12 Al-Mansour Street",
          address2: "Apartment 5B",           // optional – can be left empty or null
          city: "Baghdad",
          state: "Baghdad Governorate",
          postalCode: "10011",
          country: "Iraq"
        },
        digitalServices: ["Facebook", "WhatsApp", "Telegram"]
      });
      setPhoneVerified(true);
      setCurrentStep(3);
    } catch (error) {
      console.error('Verification API error:', error.response?.data || error);
      setError('Error during verification. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKYCDataVerified = (userData) => {
    setKycData(userData);
    setVerifyingKYCData(false);
    setCreatingDigitalId(true);
  };

  const handleDigitalIdCreated = () => {
    setCreatingDigitalId(false);
    setCurrentStep(4);
  };

  const handleDataConfirmed = () => {
    setCurrentStep(5);
  };

  const handlePinSetup = (setupPin) => {
    setPin(setupPin);
    console.log(kycData?.address);
    console.log(kycData?.name);
  
    const id = generateVerificationId();
    setVerificationId(id);
    handleSubmit({
      pin: setupPin,
      lastName: kycData?.name,
      phoneNumber: phoneNumber,
      faceData: faceImage,
      kycData: kycData
    });
  };

  const generateVerificationId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `HM-${timestamp}-${random}`;
  };

  const handleSubmit = async (userData) => {
    setLoading(true);
    try {
      console.log("Hi i am userData");
      console.log(userData);
      console.log(faceImage);
      console.log(address);
      const url = config.subdomain + "/api/v1/credential/issue";
      const body = {
        schemaId: config.schemaID,
        subjectDid: config.subDid,
        issuerDid: "did:hid:testnet:036d6edb-d4ae-4df5-9369-d5ff5598061e",
        expirationDate: "2027-12-10T18:30:00.000Z",
        fields: {
          lastName: userData.lastName,
          phoneNumber: userData.phoneNumber,
          address: userData.address,
          faceData: userData.faceData || faceImage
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
      const vcID = data.credentialDocument.id;
      
      const userPinData = {
        pin: userData.pin,
        lastName: userData.lastName,
        phoneNumber: userData.phoneNumber,
        did: config.subDid,
        vcID: vcID
      };

      await saveUserData(userPinData);

      const id = generateVerificationId();
      setVerificationId(id);
      setCurrentStep(7);

    } catch (error) {
      console.error("Registration error:", error);
      setError("Registration failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPin = async (pin) => {
    setLoading(true);
    setError(false); 
    try {
      const result = await verifyUserPin(pin);
      
      if (!result) {
        setError("Invalid verification code");
        return;
      }

      setCredentialData(result.credentialData);
      setClientId(scannedQR?.clientId);
      setCurrentStep(6);

    } catch (error) {
      console.error("PIN Verification error:", error);
      setError(error.message || "PIN verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleShareSelected = async () => {
    if (!selectedAttributes.length) {
      setError('Please select at least one attribute to share');
      return;
    }

    setLoading(true);
    try {
      if (ws && ws.readyState === WebSocket.OPEN) {
        const sharedData = {};
        selectedAttributes.forEach(attr => {
          sharedData[attr] = credentialData[attr];
        });

        const qrDataObj = typeof scannedQR === 'string' ? JSON.parse(scannedQR) : scannedQR;
        ws.send(JSON.stringify({
          type: "shareData",
          payload: sharedData,
          clientId: qrDataObj.clientId
        }));
        
        await new Promise(resolve => setTimeout(resolve, 3000));
        setCurrentStep(8);
        setSelectedAttributes([]);
        setCredentialData(null);
        
        setTimeout(() => {
          setFlow('initial');
          setCurrentStep(0);
          setScannedQR(null);
        }, 5000);
      } else {
        throw new Error("WebSocket is not connected");
      }
    } catch (error) {
      console.error("Share error:", error);
      setError(error.message || "Failed to share data");
    } finally {
      setLoading(false);
    }
  };

  const handlePinInputChange = (index, value) => {
    if (value.length > 1) {
      value = value[0];
    }
    
    const newPin = [...enteredPin];
    newPin[index] = value;
    setEnteredPin(newPin);

    if (value && index < 3) {
      setActiveIndex(index + 1);
    }

    if (index === 3 && value && !newPin.includes('')) {
      handleVerifyPin(newPin.join(''));
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !enteredPin[index] && index > 0) {
      setActiveIndex(index - 1);
    }
  };

  const renderCurrentStep = () => {
    switch (flow) {
      case 'initial':
        return <InitialScreen onSelectOption={handleFlowSelection} />;
      case 'register':
        switch (currentStep) {
          case 0:
            return <FaceMapping onComplete={handleFaceCapture} />;
          case 1:
            if (processingPhone) {
              return <PhoneProcessing phoneNumber={phoneNumber} onComplete={handlePhoneProcessingComplete} />;
            }
            return <DateOfBirth onComplete={handlePersonalInfoComplete} />;
          case 2:
            return <PhoneVerification phoneNumber={phoneNumber} onComplete={handlePhoneVerified} />;
          case 3:
            if (verifyingKYCData) {
              return <KYCDataVerification phoneNumber={phoneNumber} onComplete={handleKYCDataVerified} />;
            }
            if (creatingDigitalId) {
              return <DigitalIdCreation onComplete={handleDigitalIdCreated} />;
            }
            return <DataConfirmation 
              faceImage={faceImage}
              dateOfBirth={dateOfBirth}
              phoneNumber={phoneNumber}
              address={address}
              kycData={kycData}
              onComplete={handleDataConfirmed}
              onEdit={(step) => setCurrentStep(step)}
            />;
          case 4:
            return <DataConfirmation 
              faceImage={faceImage}
              dateOfBirth={dateOfBirth}
              phoneNumber={phoneNumber}
              address={address}
              kycData={kycData}
              onComplete={handleDataConfirmed}
              onEdit={(step) => setCurrentStep(step)}
            />;
          case 5:
            return <PinSetup onComplete={handlePinSetup} />;
          case 7:
            return (
              <CompletionCard>
                <CompletionIcon>✓</CompletionIcon>
                <CompletionTitle>Registration Complete</CompletionTitle>
                <CompletionText>
                  Your Iraq Pass has been created successfully. You can now share it securely.
                </CompletionText>
                <ScanButton onClick={() => {
                  setFlow('share');
                  setCurrentStep(0);
                }}>
                  Share Verifiable Identity
                </ScanButton>
              </CompletionCard>
            );
          default:
            return null;
        }
      case 'share':
        if (!scannedQR) {
          return (
            <>
              <Header>
                <Title>{shareSteps[0]}</Title>
                <Subtitle>Scan the QR code to share your verified Iraq Pass Identity</Subtitle>
              </Header>
              <ProgressWrapper>
                <ProgressIndicator 
                  currentStep={1}
                  totalSteps={4}
                  labels={shareSteps}
                />
              </ProgressWrapper>
              <QRScanner onScanComplete={(qrData) => {
                setScannedQR(qrData);
                setCurrentStep(1);
              }} />
            </>
          );
        }
        
        if (currentStep === 1) {
          return (
            <>
              <Header>
                <Title>Verify PIN</Title>
                <Subtitle>Enter your PIN to verify your identity</Subtitle>
              </Header>
              
              <ProgressWrapper>
                <ProgressIndicator 
                  currentStep={2}
                  totalSteps={4}
                  labels={shareSteps}
                />
              </ProgressWrapper>

              <PinVerificationCard>
                <PinInputContainer>
                  {enteredPin.map((digit, index) => (
                    <PinDigit 
                      key={index}
                      active={index === activeIndex}
                      filled={Boolean(digit)}
                      error={Boolean(error)}
                    >
                      {digit}
                    </PinDigit>
                  ))}
                </PinInputContainer>
                
                {error && <ErrorMessage>{error}</ErrorMessage>}
                
                <Keyboard>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <Key
                      key={num}
                      onClick={() => {
                        if (activeIndex < 4) {
                          handlePinInputChange(activeIndex, num.toString());
                        }
                      }}
                    >
                      {num}
                    </Key>
                  ))}
                  <Key style={{ visibility: 'hidden' }} />
                  <Key
                    onClick={() => {
                      if (activeIndex < 4) {
                        handlePinInputChange(activeIndex, '0');
                      }
                    }}
                  >
                    0
                  </Key>
                  <DeleteKey
                    onClick={() => {
                      if (activeIndex > 0) {
                        const newPin = [...enteredPin];
                        newPin[activeIndex - 1] = '';
                        setEnteredPin(newPin);
                        setActiveIndex(activeIndex - 1);
                      }
                    }}
                  >
                    ←
                  </DeleteKey>
                </Keyboard>

                <VerifyButton 
                  onClick={() => handleVerifyPin(enteredPin.join(''))}
                  disabled={enteredPin.includes('') || loading}
                >
                  {loading ? (
                    <>
                      Verifying
                      <ButtonSpinner />
                    </>
                  ) : 'Verify PIN'}
                </VerifyButton>
              </PinVerificationCard>
            </>
          );
        }

        if (currentStep === 6) {
          return (
            <>
              <Header>
                <Title>{shareSteps[2]}</Title>
                <Subtitle>Select the information you want to share</Subtitle>
              </Header>
              <ProgressWrapper>
                <ProgressIndicator 
                  currentStep={3}
                  totalSteps={4}
                  labels={shareSteps}
                />
              </ProgressWrapper>
              <SelectiveDisclosureCard>
                  {credentialData &&
                    Object.entries(credentialData)
                      .sort(([a], [b]) => {
                        const order = ["name", "nationalID", "birthDate", "phoneNumber", "address"];
                        const ia = order.indexOf(a);
                        const ib = order.indexOf(b);
                        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
                      })
                      .map(([key, value]) => {
                        // Friendly labels right here
                        const labelMap = {
                          name: "Full Name",
                          nationalID: "National ID",
                          birthDate: "Date of Birth",
                          phoneNumber: "Phone Number",
                          address: "Address",
                        };
                        const prettyLabel =
                          labelMap[key] ||
                          key
                            .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
                            .replace(/_/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase());

                        const checked = selectedAttributes.includes(key);
                        const toggle = () => {
                          if (checked) {
                            setSelectedAttributes(selectedAttributes.filter((attr) => attr !== key));
                          } else {
                            setSelectedAttributes([...selectedAttributes, key]);
                          }
                        };

                        return (
                          <ModernCheckbox key={key} onClick={toggle}>
                            <CheckboxIndicator $checked={checked} />
                            <CheckboxContent>
                              <CheckboxLabel>{prettyLabel}</CheckboxLabel>
                              <CheckboxDescription>{String(value)}</CheckboxDescription>
                            </CheckboxContent>
                          </ModernCheckbox>
                        );
                      })}

                  <ShareButton
                    onClick={handleShareSelected}
                    disabled={!credentialData || selectedAttributes.length === 0 || loading}
                  >
                    {loading ? (
                      <>
                        Sharing...
                        <ButtonSpinner />
                      </>
                    ) : selectedAttributes.length === 0 ? (
                      "Select Information to Share"
                    ) : (
                      `Share ${selectedAttributes.length} Selected Items`
                    )}
                  </ShareButton>
                </SelectiveDisclosureCard>

            </>
          );
        }

        if (currentStep === 8) {
          return (
            <>
              <Header>
                <Title>{shareSteps[3]}</Title>
                <Subtitle>Your information has been shared successfully</Subtitle>
              </Header>
              <ProgressWrapper>
                <ProgressIndicator 
                  currentStep={4}
                  totalSteps={4}
                  labels={shareSteps}
                />
              </ProgressWrapper>
              <SuccessScreen>
                <SuccessIcon>✓</SuccessIcon>
                <CompletionTitle>Data Shared Successfully!</CompletionTitle>
                <CompletionText>
                  Your information has been securely shared. Returning to home...
                </CompletionText>
                <HomeButton onClick={() => {
                  setFlow('initial');
                  setCurrentStep(0);
                  setScannedQR(null);
                }}>
                  Return to Home
                </HomeButton>
              </SuccessScreen>
            </>
          );
        }
        return null;
      default:
        return null;
    }
  };

  const displayStep = Math.min(currentStep, steps.length - 1);

  return (
    <Container>
      {loading && (
        <LoadingOverlay>
          <LoadingSpinner />
        </LoadingOverlay>
      )}

      {flow === 'register' && (
        <>
          <Header>
            <Title>{steps[displayStep]}</Title>
            <Subtitle>Complete these steps to verify your identity and secure your Iraq Pass</Subtitle>
          </Header>
          
          <ProgressWrapper>
            <ProgressIndicator 
              currentStep={currentStep === 7 ? 8 : displayStep + 1} 
              totalSteps={8}
              labels={steps}
            />
          </ProgressWrapper>
        </>
      )}
      
      <StepContainer>
        {renderCurrentStep()}
      </StepContainer>
      
    </Container>
  );
};

export default KYCFlow;