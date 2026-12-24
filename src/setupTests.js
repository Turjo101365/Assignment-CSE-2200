// Adds DOM matchers such as toBeInTheDocument() to Jest
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// React Router 7 uses TextEncoder, which the jsdom version in Create React App lacks
if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}
