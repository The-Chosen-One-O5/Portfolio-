import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log('🚀 React app starting...');

// Add error handling for the loading state
window.addEventListener('error', (event) => {
  console.error('💥 Global error caught:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('💥 Unhandled promise rejection:', event.reason);
});

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('❌ Could not find root element to mount to');
  throw new Error("Could not find root element to mount to");
}

console.log('✅ Root element found');

try {
  const root = ReactDOM.createRoot(rootElement);
  console.log('✅ React root created');
  
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  
  console.log('🎉 React app rendered successfully!');
} catch (error) {
  console.error('💥 Failed to render React app:', error);
}