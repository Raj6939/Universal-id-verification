import React from 'react';
import KYCFlow from './components/KYCFlow';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  :root {
    --primary: #26c6da;
    --primary-light: #80deea;
    --primary-dark: #00acc1;
    --text-primary: #333333;
    --text-secondary: #666666;
    --text-tertiary: #888888;
    --background: #fafafa;
    --surface: #ffffff;
    --border: #e0e0e0;
    --shadow: rgba(0, 0, 0, 0.08);
    --shadow-hover: rgba(0, 0, 0, 0.12);
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 24px;
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --spacing-xxl: 3rem;
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    
    @media (max-width: 768px) {
      font-size: 15px;
    }
    
    @media (max-width: 480px) {
      font-size: 14px;
    }
  }

  html, body {
    height: 100%;
    width: 100%;
    overflow-x: hidden;
  }

  body {
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--background);
    color: var(--text-primary);
    line-height: 1.5;
    font-weight: 400;
  }

  button, input, select, textarea {
    font-family: inherit;
    font-size: inherit;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.01em;
  }
  
  p {
    margin-bottom: 1rem;
  }
  
  button {
    cursor: pointer;
    border: none;
    outline: none;
  }
  
  input, button {
    -webkit-tap-highlight-color: transparent;
  }
  
  @media (hover: hover) {
    a:hover, button:hover {
      transition: all 0.2s ease;
    }
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <KYCFlow />
    </>
  );
}

export default App; 