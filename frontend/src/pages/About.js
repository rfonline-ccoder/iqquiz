import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  BookOpen, 
  Shield, 
  Lightbulb, 
  Briefcase,
  ArrowRight,
  Sparkles,
  Globe
} from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: BookOpen,
      key: 'education',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      key: 'community',
      color: 'bg-green-500'
    },
    {
      icon: Shield,
      key: 'heritage',
      color: 'bg-purple-500'
    },
    {
      icon: Lightbulb,
      key: 'innovation',
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            {t('about.title')}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16 slide-up">
          <Card className="border-0 shadow-2xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={32} />
              </div>
              <CardTitle className="text-3xl gradient-text">
                {t('about.mission.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                {t('about.mission.description')}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Vision Section */}
        <section className="mb-16 slide-up">
          <Card className="border-0 shadow-2xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="text-white" size={32} />
              </div>
              <CardTitle className="text-3xl gradient-text">
                {t('about.vision.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                {t('about.vision.description')}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Values Section */}
        <section className="mb-16 slide-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              {t('about.values.title')}
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.key} className="group hover:shadow-xl transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`w-12 h-12 ${value.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="text-white" size={24} />
                  </div>
                  <h3 className="font-semibold">
                    {t(`about.values.items.${value.key}`)}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Business Section */}
        <section className="mb-16 slide-up">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="text-white" size={32} />
              </div>
              <CardTitle className="text-3xl gradient-text">
                {t('about.business.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto mb-8">
                {t('about.business.description')}
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                    <Globe size={24} className="text-white" />
                  </div>
                  <h4 className="font-semibold">Региональное спонсорство</h4>
                  <p className="text-sm text-muted-foreground">
                    Спонсируйте викторины конкретных регионов и привлекайте местную аудиторию
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                    <Heart size={24} className="text-white" />
                  </div>
                  <h4 className="font-semibold">Образовательный контент</h4>
                  <p className="text-sm text-muted-foreground">
                    Создавайте ценный образовательный контент, связанный с вашим брендом
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                    <Users size={24} className="text-white" />
                  </div>
                  <h4 className="font-semibold">Активная аудитория</h4>
                  <p className="text-sm text-muted-foreground">
                    Взаимодействуйте с заинтересованными пользователями всех возрастов
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Stats Section */}
        <section className="mb-16 slide-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              QuizIQ в цифрах
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '11', label: 'Регионов Словении', icon: Globe },
              { number: '7', label: 'Поддерживаемых языков', icon: BookOpen },
              { number: '∞', label: 'Возможностей для обучения', icon: Sparkles },
              { number: '1', label: 'Общая цель - знания', icon: Target }
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6 border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="space-y-4">
                  <stat.icon className="mx-auto text-primary" size={32} />
                  <div className="text-3xl font-bold gradient-text">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center scale-in">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-primary/20 via-transparent to-primary/20 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold gradient-text">
                  Готовы присоединиться?
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Станьте частью сообщества, которое объединяет поколения через знания и традиции
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/submit-question">
                    <Button size="lg" className="btn-primary px-8 py-4 text-lg">
                      <Sparkles className="mr-2" size={20} />
                      Предложить вопрос
                      <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </Link>
                  <Link to="/">
                    <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                      На главную
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default About;