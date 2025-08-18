import { ThemeProvider, createTheme } from '@mui/material/styles';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { applyMiddleware, compose, createStore } from 'redux';
import { thunk } from 'redux-thunk'; // ✅ correct
import './index.css';

import App from './App';
import { reducers } from './reducers';
const store = createStore(reducers, compose(applyMiddleware(thunk)));
const theme = createTheme();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={theme}>
    <Provider store={store}>
    <App />
  </Provider>,
  </ThemeProvider>
);
