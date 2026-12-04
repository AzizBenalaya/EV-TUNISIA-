import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import styles from './styles.css?inline';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <style>{styles}</style>
      <App />
    </>
  </React.StrictMode>,
);
