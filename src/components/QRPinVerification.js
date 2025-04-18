import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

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

const PinContainer = styled.div`
  width: 100%;
  max-width: 480px;
  padding: var(--spacing-xl);
  background-color: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 24px var(--shadow);
  animation: ${fadeIn} 0.5s ease-out 0.2s backwards;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  @media (max-width: 480px) {
    padding: var(--spacing-lg) var(--spacing-md);
    border-radius: var(--radius-md);
  }
`;

const PinInputs = styled.div`
  display: flex;
  gap: 1rem;
  margin: var(--spacing-xl) 0;
  
  @media (max-width: 480px) {
    gap: 0.75rem;
  }
`;

const PinDigit = styled.div`
  width: 60px;
  height: 60px;
  border-radius: var(--radius-md);
  border: 2px solid ${props => props.error ? '#f44336' : props.filled ? 'var(--primary)' : 'var(--border)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.error ? '#f44336' : 'var(--text-primary)'};
  background-color: ${props => props.active ? 'rgba(38, 198, 218, 0.05)' : 'var(--surface)'};
  box-shadow: ${props => props.active ? '0 0 0 2px rgba(38, 198, 218, 0.2)' : 'none'};
  transition: all 0.2s ease;
  
  @media (max-width: 480px) {
    width: 50px;
    height: 50px;
    font-size: 1.3rem;
  }
  
  @media (max-width: 360px) {
    width: 45px;
    height: 45px;
    font-size: 1.2rem;
  }
`;

const Keyboard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  width: 100%;
  max-width: 360px;
  margin-top: var(--spacing-md);
  
  @media (max-width: 480px) {
    gap: 0.6rem;
  }
  
  @media (max-width: 360px) {
    gap: 0.5rem;
  }
`;

const Key = styled.button`
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 1rem 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px var(--shadow);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: rgba(38, 198, 218, 0.05);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px var(--shadow-hover);
  }

  &:active {
    transform: translateY(0);
    background-color: rgba(38, 198, 218, 0.1);
  }
  
  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;

const DeleteKey = styled(Key)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`;

const ErrorMessage = styled.div`
  color: #f44336;
  font-size: 0.9rem;
  text-align: center;
  margin-top: 1rem;
  animation: ${fadeIn} 0.3s ease-out;
  font-weight: 500;
`;

const SuccessMessage = styled.div`
  color: #2e7d32;
  font-size: 0.9rem;
  text-align: center;
  margin-top: 1rem;
  animation: ${fadeIn} 0.3s ease-out;
  font-weight: 500;
`;

const DetailsContainer = styled.div`
  width: 100%;
  max-width: 480px;
  margin-top: var(--spacing-xl);
  padding: var(--spacing-xl);
  background-color: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 24px var(--shadow);
  animation: ${fadeIn} 0.5s ease-out;
  
  @media (max-width: 480px) {
    padding: var(--spacing-lg);
    border-radius: var(--radius-md);
  }
`;

const DetailItem = styled.div`
  margin-bottom: var(--spacing-lg);
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const DetailLabel = styled.div`
  font-size: 0.9rem;
  color: var(--text-tertiary);
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const DetailValue = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  
  @media (max-width: 480px) {
    font-size: 1.05rem;
  }
`;

// User photo display
const UserPhoto = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto var(--spacing-lg);
  border: 3px solid var(--primary-light);
  box-shadow: 0 8px 16px var(--shadow);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
  background-color: ${props => props.verified ? '#e8f5e9' : '#ffebee'};
  color: ${props => props.verified ? '#2e7d32' : '#c62828'};
  font-size: 0.8rem;
  font-weight: 600;
  margin-left: 0.5rem;
`;

const QRPinVerification = ({ qrData, onComplete }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(0);
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  
  const inputRef = useRef(null);
  
  // For demo purposes, let's use a fixed PIN
  const correctPin = '1234';
  
  useEffect(() => {
    // Focus hidden input on mount and whenever active index changes
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [activeIndex]);
  
  const handleKeyPress = (value) => {
    setError('');
    
    if (activeIndex < 4) {
      const newPin = [...pin];
      newPin[activeIndex] = value;
      setPin(newPin);
      
      if (activeIndex < 3) {
        setActiveIndex(activeIndex + 1);
      } else {
        // PIN is complete, verify it
        verifyPin(newPin.join(''));
      }
    }
  };
  
  const handleDelete = () => {
    if (activeIndex > 0) {
      const newPin = [...pin];
      newPin[activeIndex - 1] = '';
      setPin(newPin);
      setActiveIndex(activeIndex - 1);
    }
  };
  
  const verifyPin = (enteredPin) => {
    if (enteredPin === correctPin) {
      setVerified(true);
      setShowDetails(true);
      if (onComplete) {
        onComplete();
      }
    } else {
      setError('Incorrect PIN. Please try again.');
      setPin(['', '', '', '']);
      setActiveIndex(0);
    }
  };
  
  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value.length <= 4 && /^\d*$/.test(value)) {
      const newPin = value.split('').concat(Array(4).fill('')).slice(0, 4);
      setPin(newPin);
      setActiveIndex(Math.min(value.length, 3));
      
      if (value.length === 4) {
        verifyPin(value);
      }
    }
  };
  
  // Parse QR data for display (this is just a demo)
  const parsedData = {
    name: "John Doe",
    id: qrData || "QR-12345",
    date: new Date().toLocaleDateString(),
    status: "Verified",
    profilePic: "https://randomuser.me/api/portraits/men/32.jpg"
  };
  
  return (
    <Container>
      <Header>
        <Title>Enter PIN to View Details</Title>
        <Description>Please enter the PIN associated with this QR code</Description>
      </Header>
      
      <PinContainer>
        <PinInputs>
          {pin.map((digit, index) => (
            <PinDigit 
              key={index}
              active={index === activeIndex}
              filled={Boolean(digit)}
              error={Boolean(error)}
            >
              {digit}
            </PinDigit>
          ))}
        </PinInputs>
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        {verified && <SuccessMessage>PIN verified successfully!</SuccessMessage>}
        
        <HiddenInput 
          ref={inputRef}
          type="number"
          pattern="[0-9]*"
          inputMode="numeric"
          value={pin.join('')}
          onChange={handleInputChange}
          onBlur={() => inputRef.current?.focus()}
        />
        
        {!verified && (
          <Keyboard>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <Key 
                key={num} 
                onClick={() => handleKeyPress(String(num))}
              >
                {num}
              </Key>
            ))}
            <Key onClick={() => handleKeyPress('0')}>0</Key>
            <DeleteKey onClick={handleDelete}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H7.07L2.4 12l4.66-7H22v14zm-11.59-2L14 13.41 17.59 17 19 15.59 15.41 12 19 8.41 17.59 7 14 10.59 10.41 7 9 8.41 12.59 12 9 15.59 10.41 17z" fill="currentColor"/>
              </svg>
            </DeleteKey>
          </Keyboard>
        )}
      </PinContainer>
      
      {showDetails && (
        <DetailsContainer>
          <UserPhoto>
            <img src={parsedData.profilePic} alt={parsedData.name} />
          </UserPhoto>
          
          <DetailItem>
            <DetailLabel>Name</DetailLabel>
            <DetailValue>{parsedData.name}</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>ID</DetailLabel>
            <DetailValue>{parsedData.id}</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>Date</DetailLabel>
            <DetailValue>{parsedData.date}</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>Status</DetailLabel>
            <DetailValue>
              {parsedData.status}
              <Badge verified={true}>Verified</Badge>
            </DetailValue>
          </DetailItem>
        </DetailsContainer>
      )}
    </Container>
  );
};

export default QRPinVerification; 