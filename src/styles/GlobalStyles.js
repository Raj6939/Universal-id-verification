import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
    width: 100%;
    overflow-x: hidden;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #ffffff;
    color: #000000;
    line-height: 1.5;
    font-size: 16px;
  }

  .container {
    width: 100%;
    max-width: 100%;
    padding: 1rem;
    margin: 0 auto;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #000000;
  }

  button {
    font-family: 'Inter', sans-serif;
    -webkit-tap-highlight-color: transparent;
  }

  @media (min-width: 768px) {
    .container {
      max-width: 360px;
    }
  }

  @media (min-width: 1024px) {
    .container {
      max-width: 960px;
    }
  }
`;

export default GlobalStyles; 