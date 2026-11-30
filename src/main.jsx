import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store.js';
import { loadProjects } from './features/projects/projectsSlice.js';
import App from './App.jsx';
import './index.css';

// Start loading outside React so StrictMode's double effects can't trigger a second request.
store.dispatch(loadProjects());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
