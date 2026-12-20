// src/index.tsx
// App entry point — you don't need to touch this file.
// Vite picks this up via the <script> tag in root index.html.

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
