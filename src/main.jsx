import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import App from './App';
import './styles/main.css';
import './styles/menu.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ShopProvider><App /></ShopProvider>
    </HashRouter>
  </React.StrictMode>,
);
