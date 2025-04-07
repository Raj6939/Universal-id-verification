import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  background-color: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
`;

const Header = styled.div`
  padding: 1.5rem;
  text-align: center;
  border-bottom: 1px solid var(--border);
`;

const Content = styled.div`
  padding: 1.5rem;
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

const DateSelector = styled.div`
  display: flex;
  gap: 0.75rem;
  margin: 1.5rem 0;
`;

const FormGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-bottom: 0.4rem;
  font-weight: 500;
`;

const SelectContainer = styled.div`
  position: relative;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  color: black;
  background-color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23555555' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
  background-size: 0.85rem;
  padding-right: 2rem;

  &:focus {
    outline: none;
    border-color: black;
  }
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
  width: 100%;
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

const DateOfBirth = ({ onComplete }) => {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const handleSubmit = () => {
    if (day && month && year) {
      const dateOfBirth = new Date(year, months.indexOf(month), day);
      onComplete && onComplete(dateOfBirth);
    }
  };

  return (
    <Container>
      <Header>
        <Title>Date of Birth</Title>
        <Description>Please select your date of birth</Description>
      </Header>
      
      <Content>
        <DateSelector>
          <FormGroup>
            <Label htmlFor="day-select">Day</Label>
            <SelectContainer>
              <Select 
                id="day-select"
                value={day} 
                onChange={(e) => setDay(e.target.value)}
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
                onChange={(e) => setMonth(e.target.value)}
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
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="">Select</option>
                {years.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </Select>
            </SelectContainer>
          </FormGroup>
        </DateSelector>

        <Button 
          onClick={handleSubmit}
          disabled={!day || !month || !year}
        >
          Continue
        </Button>
      </Content>
    </Container>
  );
};

export default DateOfBirth; 