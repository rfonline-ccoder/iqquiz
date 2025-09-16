import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'sl', name: 'Slovenščina', flag: '🇸🇮' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
];

const LanguageModal = ({ isOpen, onSelect, onClose }) => {
  const handleLanguageSelect = (languageCode) => {
    localStorage.setItem('quiziq-language', languageCode);
    onSelect(languageCode);
    window.location.reload(); // Перезагружаем страницу для применения языка
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-center text-3xl font-bold gradient-text mb-2">
            Выберите язык / Choose Language
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Выберите предпочитаемый язык для начала работы
          </p>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-4 mt-8 mb-4">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant="outline"
              size="lg"
              onClick={() => handleLanguageSelect(lang.code)}
              className="flex items-center justify-start space-x-4 h-16 p-4 hover:bg-primary/10 hover:border-primary transition-all duration-300 text-left"
            >
              <span className="text-3xl">{lang.flag}</span>
              <span className="font-semibold text-lg">{lang.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LanguageModal;