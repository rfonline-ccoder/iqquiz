import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';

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
  const { changeLanguage, t } = useLanguage();

  const handleLanguageSelect = (languageCode) => {
    changeLanguage(languageCode);
    onSelect(languageCode);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold gradient-text">
            {t('languageModal.title')}
          </DialogTitle>
          <p className="text-center text-muted-foreground mt-2">
            {t('languageModal.subtitle')}
          </p>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-3 mt-6">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant="outline"
              size="lg"
              onClick={() => handleLanguageSelect(lang.code)}
              className="flex items-center space-x-3 h-14 hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className="font-medium">{lang.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LanguageModal;