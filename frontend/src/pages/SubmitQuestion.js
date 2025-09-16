import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { toast } from 'sonner';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SubmitQuestion = () => {
  const { t } = useLanguage();
  const [regions, setRegions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    region: '',
    question: '',
    answerA: '',
    answerB: '',
    answerC: '',
    answerD: '',
    correctAnswer: ''
  });

  useEffect(() => {
    fetchRegions();
  }, []);

  const fetchRegions = async () => {
    try {
      const response = await axios.get(`${API}/regions`);
      setRegions(response.data.regions);
    } catch (error) {
      console.error('Error fetching regions:', error);
      toast.error('Ошибка при загрузке регионов');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    const required = ['firstName', 'lastName', 'email', 'phone', 'region', 'question', 'answerA', 'answerB', 'answerC', 'answerD', 'correctAnswer'];
    
    for (const field of required) {
      if (!formData[field]) {
        toast.error(`${t('submitQuestion.form.required')}: ${t(`submitQuestion.form.${field}`)}`);
        return false;
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Неверный формат email');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/submit-question`, formData);
      
      if (response.data.status === 'success') {
        toast.success(t('submitQuestion.success'));
        
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          region: '',
          question: '',
          answerA: '',
          answerB: '',
          answerC: '',
          answerD: '',
          correctAnswer: ''
        });
      }
    } catch (error) {
      console.error('Error submitting question:', error);
      toast.error(t('submitQuestion.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {t('submitQuestion.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('submitQuestion.subtitle')}
          </p>
        </div>

        <Card className="border-0 shadow-2xl bg-card/50 backdrop-blur-sm slide-up">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-center">
              Форма отправки вопроса
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <Label htmlFor="firstName" className="form-label">
                    {t('submitQuestion.form.firstName')} *
                  </Label>
                  <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <Label htmlFor="lastName" className="form-label">
                    {t('submitQuestion.form.lastName')} *
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <Label htmlFor="email" className="form-label">
                    {t('submitQuestion.form.email')} *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <Label htmlFor="phone" className="form-label">
                    {t('submitQuestion.form.phone')} *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <Label htmlFor="region" className="form-label">
                  {t('submitQuestion.form.region')} *
                </Label>
                <Select value={formData.region} onValueChange={(value) => handleInputChange('region', value)}>
                  <SelectTrigger className="form-input">
                    <SelectValue placeholder={t('submitQuestion.form.selectRegion')} />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((region) => (
                      <SelectItem key={region} value={region}>
                        {t(`regions.${region}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Question */}
              <div className="form-group">
                <Label htmlFor="question" className="form-label">
                  {t('submitQuestion.form.question')} *
                </Label>
                <Textarea
                  id="question"
                  value={formData.question}
                  onChange={(e) => handleInputChange('question', e.target.value)}
                  placeholder={t('submitQuestion.form.questionPlaceholder')}
                  className="form-input min-h-[120px]"
                  required
                />
              </div>

              {/* Answer Options */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Варианты ответов *</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <Label htmlFor="answerA" className="form-label">
                      {t('submitQuestion.form.answerA')}
                    </Label>
                    <Input
                      id="answerA"
                      type="text"
                      value={formData.answerA}
                      onChange={(e) => handleInputChange('answerA', e.target.value)}
                      placeholder={t('submitQuestion.form.answerPlaceholder')}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <Label htmlFor="answerB" className="form-label">
                      {t('submitQuestion.form.answerB')}
                    </Label>
                    <Input
                      id="answerB"
                      type="text"
                      value={formData.answerB}
                      onChange={(e) => handleInputChange('answerB', e.target.value)}
                      placeholder={t('submitQuestion.form.answerPlaceholder')}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <Label htmlFor="answerC" className="form-label">
                      {t('submitQuestion.form.answerC')}
                    </Label>
                    <Input
                      id="answerC"
                      type="text"
                      value={formData.answerC}
                      onChange={(e) => handleInputChange('answerC', e.target.value)}
                      placeholder={t('submitQuestion.form.answerPlaceholder')}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <Label htmlFor="answerD" className="form-label">
                      {t('submitQuestion.form.answerD')}
                    </Label>
                    <Input
                      id="answerD"
                      type="text"
                      value={formData.answerD}
                      onChange={(e) => handleInputChange('answerD', e.target.value)}
                      placeholder={t('submitQuestion.form.answerPlaceholder')}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Correct Answer Selection */}
              <div className="form-group">
                <Label className="form-label">
                  {t('submitQuestion.form.correctAnswer')} *
                </Label>
                <RadioGroup 
                  value={formData.correctAnswer} 
                  onValueChange={(value) => handleInputChange('correctAnswer', value)}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3"
                >
                  {['a', 'b', 'c', 'd'].map((option) => (
                    <div key={option} className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                      <RadioGroupItem value={option} id={`correct-${option}`} />
                      <Label htmlFor={`correct-${option}`} className="font-medium cursor-pointer">
                        Ответ {option.toUpperCase()}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  size="lg"
                  className="btn-primary px-12 py-4 text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner mr-2" />
                      Отправка...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2" size={20} />
                      {t('common.submit')}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Success Message */}
        <div className="mt-8 text-center">
          <Card className="max-w-md mx-auto bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
            <CardContent className="p-6 text-center">
              <CheckCircle className="mx-auto text-green-600 mb-3" size={32} />
              <p className="text-green-800 dark:text-green-200">
                После отправки ваш вопрос будет рассмотрен модераторами и добавлен в базу викторин
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubmitQuestion;