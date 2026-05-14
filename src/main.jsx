import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Selector from './Selector.jsx';
import VariantA from './variants/variant-a/index.jsx';
import VariantB from './variants/variant-b/index.jsx';
import VariantC from './variants/variant-c/index.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Selector />} />
        <Route path="/variante-a" element={<VariantA />} />
        <Route path="/variante-b" element={<VariantB />} />
        <Route path="/variante-c" element={<VariantC />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
