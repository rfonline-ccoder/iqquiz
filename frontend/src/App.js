import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Home from './pages/Home';
import SubmitQuestion from './pages/SubmitQuestion';
import About from './pages/About';
import LanguageModal from './components/LanguageModal';
import { Toaster } from './components/ui/sonner';
import './App.css';

function AppContent() {
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check if language has been selected before
    const savedLanguage = localStorage.getItem('quiziq-language');
    // Only show modal on home page and if no language is selected
    if (!savedLanguage && location.pathname === '/') {
      setShowLanguageModal(true);
    }
  }, [location.pathname]);

  const handleLanguageSelect = (language) => {
    localStorage.setItem('quiziq-language', language);
    setShowLanguageModal(false);
  };

  return (
    <div className="App min-h-screen transition-colors duration-300">
      <Header />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submit-question" element={<SubmitQuestion />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      
      <LanguageModal 
        isOpen={showLanguageModal}
        onSelect={handleLanguageSelect}
        onClose={() => setShowLanguageModal(false)}
      />
      
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;