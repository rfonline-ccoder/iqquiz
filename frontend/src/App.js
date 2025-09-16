import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Home from './pages/Home';
import SubmitQuestion from './pages/SubmitQuestion';
import About from './pages/About';
import LanguageModal from './components/LanguageModal';
import { Toaster } from './components/ui/sonner';
import './App.css';

function App() {
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  useEffect(() => {
    // Check if language has been selected before
    const savedLanguage = localStorage.getItem('quiziq-language');
    if (!savedLanguage) {
      setShowLanguageModal(true);
    }
  }, []);

  const handleLanguageSelect = (language) => {
    localStorage.setItem('quiziq-language', language);
    setShowLanguageModal(false);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="App min-h-screen transition-colors duration-300">
          <BrowserRouter>
            <Header />
            <main className="pt-16">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/submit-question" element={<SubmitQuestion />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </main>
          </BrowserRouter>
          
          <LanguageModal 
            isOpen={showLanguageModal}
            onSelect={handleLanguageSelect}
            onClose={() => setShowLanguageModal(false)}
          />
          
          <Toaster />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;