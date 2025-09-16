import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* Reset and base styles */
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    font-family: ${props => props.theme.fonts.secondary};
    font-size: ${props => props.theme.fontSizes.base};
    font-weight: ${props => props.theme.fontWeights.normal};
    line-height: ${props => props.theme.lineHeights.normal};
    color: ${props => props.theme.colors.textPrimary};
    background-color: ${props => props.theme.colors.background};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-family: ${props => props.theme.fonts.primary};
    font-weight: ${props => props.theme.fontWeights.bold};
    line-height: ${props => props.theme.lineHeights.tight};
    color: ${props => props.theme.colors.textPrimary};
    margin-bottom: ${props => props.theme.spacing[4]};
  }

  h1 {
    font-size: ${props => props.theme.fontSizes['4xl']};
    color: ${props => props.theme.colors.primary};
  }

  h2 {
    font-size: ${props => props.theme.fontSizes['3xl']};
    color: ${props => props.theme.colors.primary};
  }

  h3 {
    font-size: ${props => props.theme.fontSizes['2xl']};
  }

  h4 {
    font-size: ${props => props.theme.fontSizes.xl};
  }

  h5 {
    font-size: ${props => props.theme.fontSizes.lg};
  }

  h6 {
    font-size: ${props => props.theme.fontSizes.base};
  }

  p {
    margin-bottom: ${props => props.theme.spacing[4]};
    color: ${props => props.theme.colors.textPrimary};
  }

  /* Links */
  a {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
    transition: ${props => props.theme.transitions.base};

    &:hover {
      color: ${props => props.theme.colors.primaryDark};
      text-decoration: underline;
    }

    &:focus {
      outline: 2px solid ${props => props.theme.colors.primary};
      outline-offset: 2px;
    }
  }

  /* Buttons */
  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    border-radius: ${props => props.theme.borderRadius.base};
    transition: ${props => props.theme.transitions.base};
    
    &:focus {
      outline: 2px solid ${props => props.theme.colors.primary};
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  /* Form elements */
  input, select, textarea {
    font-family: inherit;
    font-size: ${props => props.theme.fontSizes.base};
    border: 2px solid ${props => props.theme.colors.border};
    border-radius: ${props => props.theme.borderRadius.base};
    padding: ${props => props.theme.spacing[3]};
    transition: ${props => props.theme.transitions.base};

    &:focus {
      outline: none;
      border-color: ${props => props.theme.colors.primary};
    }

    &::placeholder {
      color: ${props => props.theme.colors.textSecondary};
    }

    &:disabled {
      background-color: ${props => props.theme.colors.lightGray};
      cursor: not-allowed;
    }
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: ${props => props.theme.spacing[6]};
  }

  th, td {
    padding: ${props => props.theme.spacing[3]};
    text-align: left;
    border-bottom: 1px solid ${props => props.theme.colors.border};
  }

  th {
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.textPrimary};
    background-color: ${props => props.theme.colors.backgroundLight};
  }

  /* Utility classes */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .text-center {
    text-align: center;
  }

  .text-right {
    text-align: right;
  }

  .font-bold {
    font-weight: ${props => props.theme.fontWeights.bold};
  }

  .font-medium {
    font-weight: ${props => props.theme.fontWeights.medium};
  }

  .text-primary {
    color: ${props => props.theme.colors.primary};
  }

  .text-secondary {
    color: ${props => props.theme.colors.textSecondary};
  }

  .text-success {
    color: ${props => props.theme.colors.success};
  }

  .text-error {
    color: ${props => props.theme.colors.error};
  }

  .text-warning {
    color: ${props => props.theme.colors.warning};
  }

  /* Responsive design helpers */
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    html {
      font-size: 14px;
    }

    h1 {
      font-size: ${props => props.theme.fontSizes['3xl']};
    }

    h2 {
      font-size: ${props => props.theme.fontSizes['2xl']};
    }

    h3 {
      font-size: ${props => props.theme.fontSizes.xl};
    }
  }

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    html {
      font-size: 12px;
    }
  }

  /* Custom scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.backgroundLight};
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.lightGray};
    border-radius: ${props => props.theme.borderRadius.base};
    
    &:hover {
      background: ${props => props.theme.colors.darkGray};
    }
  }

  /* Toast notifications styling override */
  .Toastify__toast {
    border-radius: ${props => props.theme.borderRadius.lg};
    font-family: ${props => props.theme.fonts.secondary};
  }

  .Toastify__toast--success {
    background: ${props => props.theme.colors.success};
  }

  .Toastify__toast--error {
    background: ${props => props.theme.colors.error};
  }

  .Toastify__toast--warning {
    background: ${props => props.theme.colors.warning};
  }

  .Toastify__toast--info {
    background: ${props => props.theme.colors.info};
  }

  /* Loading spinner and animations */
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .spinner {
    animation: spin 1s linear infinite;
  }

  /* Fade in animation */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .fade-in {
    animation: fadeIn 0.3s ease-out;
  }
`;

export default GlobalStyles;

