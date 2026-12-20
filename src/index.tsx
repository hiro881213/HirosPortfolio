import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter} from 'react-router-dom';

import './index.scss';
import App from './App';

import { getUrl } from './CommonUtil';

const baseURL = getUrl();

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter basename={baseURL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
