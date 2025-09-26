import React from 'react';
import { PasswordGenerator } from './components/PasswordGenerator';
import { ToastProvider } from './components/ui/Toast';

function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <PasswordGenerator />
        </div>
      </div>
    </ToastProvider>
  );
}

export default App;