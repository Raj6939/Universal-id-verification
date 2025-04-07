import React from 'react';
import KYCFlow from './components/KYCFlow';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --primary: #000000;
    --primary-light: #f2f2f2;
    --text-primary: #000000;
    --text-secondary: #555555;
    --background: #ffffff;
    --surface: #ffffff;
    --border: #e0e0e0;
    --shadow: rgba(0, 0, 0, 0.06);
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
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
    background-color: #ffffff;
    color: var(--text-primary);
    line-height: 1.5;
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