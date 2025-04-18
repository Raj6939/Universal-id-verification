import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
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

const DataContainer = styled.div`
  margin: 2rem 0;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  overflow: hidden;
`;

const DataSection = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  position: relative;
  
  &:last-child {
    border-bottom: none;
  }
`;

const DataHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const DataTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
`;

const DataIcon = styled.span`
  margin-right: 0.75rem;
  font-size: 1.2rem;
  color: #26c6da;
`;

const EditButton = styled.button`
  background: none;
  border: none;
  color: #26c6da;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.4rem 0.8rem;
  border-radius: 100px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: rgba(38, 198, 218, 0.1);
  }
`;

const DataContent = styled.div`
  padding-left: 2rem;
`;

const DataText = styled.p`
  color: #555;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 0.5rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ImagePreview = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 2rem auto;
  position: relative;
  width: 180px;
  height: 180px;
`;

const FaceImage = styled.img`
  width: 140px;
  height: 140px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid #f0f0f0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
`;

const DocumentIcon = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 80px;
  height: 100px;
  background-color: white;
  border-radius: 8px;
  border: 2px solid #f0f0f0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: -1;
  
  &:before {
    content: '';
    width: 60px;
    height: 8px;
    background-color: #26c6da;
    border-radius: 4px;
    margin-bottom: 0.5rem;
  }
  
  &:after {
    content: '';
    width: 40px;
    height: 6px;
    background-color: #eee;
    border-radius: 3px;
    margin-bottom: 0.5rem;
  }
`;

const DocumentLine = styled.div`
  width: ${props => props.width || '50px'};
  height: 6px;
  background-color: #eee;
  border-radius: 3px;
  margin-bottom: 0.5rem;
`;

const ButtonsContainer = styled.div`
  margin-top: 2rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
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
`;

const DataConfirmation = ({ faceImage, dateOfBirth, phoneNumber, address, kycData, onComplete, onEdit }) => {
  const formatDate = (date) => {
    if (!date) return 'Not provided';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  const formatPhone = (phone) => {
    if (!phone) return 'Not provided';
    
    // Simple formatting for display
    if (phone.startsWith('+')) {
      const countryCode = phone.substring(0, 3);
      const restOfNumber = phone.substring(3);
      return `${countryCode} ${restOfNumber}`;
    }
    
    return phone;
  };
  
  const handleEditClick = (step) => {
    if (onEdit) {
      onEdit(step);
    }
  };
  
  return (
    <Container>
      <Header>
        <Title>Confirm Your Data</Title>
        <Description>Please review your information before proceeding</Description>
      </Header>
      
      <Content>
        <ImagePreview>
          {faceImage && <FaceImage src={faceImage} alt="Your selfie" />}
          <DocumentIcon>
            <DocumentLine width="40px" />
            <DocumentLine width="50px" />
            <DocumentLine width="30px" />
          </DocumentIcon>
        </ImagePreview>
        
        <DataContainer>
          <DataSection>
            <DataHeader>
              <DataTitle>
                <DataIcon>👤</DataIcon>
                Identity
              </DataTitle>
              <EditButton onClick={() => handleEditClick(0)}>Edit</EditButton>
            </DataHeader>
            <DataContent>
              <DataText>Facial recognition completed</DataText>
              {kycData && kycData.identity && (
                <DataText>SSN: {kycData.identity}</DataText>
              )}
            </DataContent>
          </DataSection>
          
          <DataSection>
            <DataHeader>
              <DataTitle>
                <DataIcon>📅</DataIcon>
                Personal Information
              </DataTitle>
              <EditButton onClick={() => handleEditClick(1)}>Edit</EditButton>
            </DataHeader>
            <DataContent>
              <DataText>Date of Birth: {formatDate(dateOfBirth)}</DataText>
              {kycData && kycData.tenure && (
                <DataText>Lifetime Tenure: {kycData.tenure}</DataText>
              )}
              {kycData && kycData.changes && (
                <DataText>Change Activity: {kycData.changes}</DataText>
              )}
            </DataContent>
          </DataSection>
          
          <DataSection>
            <DataHeader>
              <DataTitle>
                <DataIcon>📱</DataIcon>
                Contact Details
              </DataTitle>
              <EditButton onClick={(e) => {
                e.stopPropagation();
                handleEditClick(1);
              }}>Edit</EditButton>
            </DataHeader>
            <DataContent>
              <DataText>Phone Number: {formatPhone(phoneNumber)} (Verified)</DataText>
              {kycData && kycData.altPhones && (
                <DataText>Alternative Numbers: {kycData.altPhones}</DataText>
              )}
              {kycData && kycData.email && (
                <DataText>Email: {kycData.email}</DataText>
              )}
            </DataContent>
          </DataSection>
          
          {/* Address Section */}
          {address && (
            <DataSection>
              <DataHeader>
                <DataTitle>
                  <DataIcon>🏠</DataIcon>
                  Residential Address
                </DataTitle>
                <EditButton onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(1);
                }}>Edit</EditButton>
              </DataHeader>
              <DataContent>
                <DataText>{address.streetAddress}</DataText>
                <DataText>{address.city}, {address.stateProvince} {address.postalCode}</DataText>
              </DataContent>
            </DataSection>
          )}
          
          {kycData && kycData.address && !address && (
            <DataSection>
              <DataHeader>
                <DataTitle>
                  <DataIcon>🏠</DataIcon>
                  Address
                </DataTitle>
                <EditButton onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(1);
                }}>Edit</EditButton>
              </DataHeader>
              <DataContent>
                <DataText>{kycData.address}</DataText>
              </DataContent>
            </DataSection>
          )}
          
          {kycData && kycData.fraud && (
            <DataSection>
              <DataHeader>
                <DataTitle>
                  <DataIcon>🛡️</DataIcon>
                  Security Verification
                </DataTitle>
              </DataHeader>
              <DataContent>
                <DataText>Fraud Check: {kycData.fraud}</DataText>
              </DataContent>
            </DataSection>
          )}
        </DataContainer>
        
        <ButtonsContainer>
          <ConfirmButton onClick={onComplete}>
            Confirm and Complete Verification
          </ConfirmButton>
        </ButtonsContainer>
      </Content>
    </Container>
  );
};

export default DataConfirmation; 