import { useEffect } from 'react';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './router';
import { initializeStorage } from './services/localStorageManager';
import './App.css';

function App() {
  // Initialize localStorage on app mount
  useEffect(() => {
    initializeStorage();
  }, []);

  return <RouterProvider router={router} />;
}

export default App;
