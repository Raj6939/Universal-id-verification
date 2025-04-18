import React, { useState } from 'react';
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

const Section = styled.div`
  margin: 2rem 0;
`;

const SectionTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
`;

const DateSelector = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const FormGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 0.85rem;
  color: #555;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const SelectContainer = styled.div`
  position: relative;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.9rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 1rem;
  color: #000;
  background-color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23555555' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
  padding-right: 2.5rem;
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

const Input = styled.input`
  width: 100%;
  padding: 0.9rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 1rem;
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

const ErrorMessage = styled.div`
  color: #d32f2f;
  font-size: 0.8rem;
  margin-top: 0.5rem;
`;

const DateErrorContainer = styled.div`
  margin-top: 0.5rem;
  margin-bottom: 1rem;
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

const DateOfBirth = ({ onComplete }) => {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [ageError, setAgeError] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateProvince, setStateProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [addressError, setAddressError] = useState('');

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const validatePhone = (number) => {
    // Simple validation for demonstration - in production use more robust validation
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    return phoneRegex.test(number);
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    setPhoneNumber(value);
    
    if (value && !validatePhone(value)) {
      setPhoneError('Please enter a valid phone number');
    } else {
      setPhoneError('');
    }
  };

  const isAtLeast18 = (birthDate) => {
    const today = new Date();
    const eighteenYearsAgo = new Date(
      today.getFullYear() - 18,
      today.getMonth(),
      today.getDate()
    );
    return birthDate <= eighteenYearsAgo;
  };

  const validateAge = () => {
    if (day && month && year) {
      const birthDate = new Date(year, months.indexOf(month), day);
      if (!isAtLeast18(birthDate)) {
        setAgeError('You must be at least 18 years old');
        return false;
      } else {
        setAgeError('');
        return true;
      }
    }
    return false;
  };

  const handleDayChange = (e) => {
    setDay(e.target.value);
    if (month && year && e.target.value) {
      setTimeout(() => validateAge(), 100);
    }
  };

  const handleMonthChange = (e) => {
    setMonth(e.target.value);
    if (day && year && e.target.value) {
      setTimeout(() => validateAge(), 100);
    }
  };

  const handleYearChange = (e) => {
    setYear(e.target.value);
    if (day && month && e.target.value) {
      setTimeout(() => validateAge(), 100);
    }
  };

  const validateAddress = () => {
    // Basic validation to ensure all fields are filled
    if (!streetAddress || !city || !stateProvince || !postalCode) {
      setAddressError('All address fields are required');
      return false;
    }
    
    // Basic postal code validation (adjust for your country's format)
    const postalRegex = /^[A-Za-z0-9\s-]{3,10}$/;
    if (!postalRegex.test(postalCode)) {
      setAddressError('Please enter a valid postal code');
      return false;
    }
    
    setAddressError('');
    return true;
  };

  const handleSubmit = () => {
    if (day && month && year && phoneNumber && !phoneError) {
      const dateOfBirth = new Date(year, months.indexOf(month), day);
      
      if (!isAtLeast18(dateOfBirth)) {
        setAgeError('You must be at least 18 years old');
        return;
      }
      
      if (!validateAddress()) {
        return;
      }
      
      onComplete && onComplete(dateOfBirth, phoneNumber, {
        streetAddress,
        city,
        stateProvince,
        postalCode
      });
    } else if (phoneNumber && !validatePhone(phoneNumber)) {
      setPhoneError('Please enter a valid phone number');
    }
  };

  const isFormValid = day && month && year && phoneNumber && !phoneError && !ageError && 
                     streetAddress && city && stateProvince && postalCode && !addressError;

  return (
    <Container>
      <Header>
        <Title>Personal Information</Title>
        <Description>Please provide your details to continue verification</Description>
      </Header>
      
      <Content>
        <Section>
          <SectionTitle>Date of Birth</SectionTitle>
          <DateSelector>
            <FormGroup>
              <Label htmlFor="day-select">Day</Label>
              <SelectContainer>
                <Select 
                  id="day-select"
                  value={day} 
                  onChange={handleDayChange}
                >
                  <option value="">Select</option>
                  {days.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </Select>
              </SelectContainer>
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="month-select">Month</Label>
              <SelectContainer>
                <Select 
                  id="month-select"
                  value={month} 
                  onChange={handleMonthChange}
                >
                  <option value="">Select</option>
                  {months.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </Select>
              </SelectContainer>
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="year-select">Year</Label>
              <SelectContainer>
                <Select 
                  id="year-select"
                  value={year} 
                  onChange={handleYearChange}
                >
                  <option value="">Select</option>
                  {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </Select>
              </SelectContainer>
            </FormGroup>
          </DateSelector>
          {ageError && (
            <DateErrorContainer>
              <ErrorMessage>{ageError}</ErrorMessage>
            </DateErrorContainer>
          )}
        </Section>
        
        <Section>
          <SectionTitle>Phone Number</SectionTitle>
          <FormGroup>
            <Label htmlFor="phone-input">Phone Number</Label>
            <Input
              id="phone-input"
              type="tel"
              placeholder="+1 (123) 456-7890"
              value={phoneNumber}
              onChange={handlePhoneChange}
            />
            {phoneError && <ErrorMessage>{phoneError}</ErrorMessage>}
          </FormGroup>
        </Section>

        <Section>
          <SectionTitle>Residential Address</SectionTitle>
          <FormGroup>
            <Label htmlFor="street-input">Street Address</Label>
            <Input
              id="street-input"
              type="text"
              placeholder="123 Main St, Apt 4B"
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
            />
          </FormGroup>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <FormGroup>
              <Label htmlFor="city-input">City</Label>
              <Input
                id="city-input"
                type="text"
                placeholder="New York"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="state-input">State/Province</Label>
              <Input
                id="state-input"
                type="text"
                placeholder="NY"
                value={stateProvince}
                onChange={(e) => setStateProvince(e.target.value)}
              />
            </FormGroup>
          </div>
          
          <FormGroup style={{ marginTop: '1rem' }}>
            <Label htmlFor="postal-input">Postal Code</Label>
            <Input
              id="postal-input"
              type="text"
              placeholder="10001"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
            />
          </FormGroup>
          
          {addressError && <ErrorMessage>{addressError}</ErrorMessage>}
        </Section>

        <Button 
          onClick={handleSubmit}
          disabled={!isFormValid}
        >
          Continue
        </Button>
      </Content>
    </Container>
  );
};

export default DateOfBirth; 