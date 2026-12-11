// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemedApp } from './components/ThemedApp';
import { initializeTheme } from './styles/theme';
import { ThemeProvider } from './styles/themeContext';
import './index.css';

// Restore the saved palette before the first paint to avoid a flash.
initializeTheme();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <ThemedApp />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
