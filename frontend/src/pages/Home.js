import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { BookOpen, Users, MapPin, ArrowRight, Sparkles, Target, Heart } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const { t } = useLanguage();
  const [regions, setRegions] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState(null);

  useEffect(() => {
    fetchRegions();
  }, []);

  const fetchRegions = async () => {
    try {
      const response = await axios.get(`${API}/regions`);
      setRegions(response.data.regions);
    } catch (error) {
      console.error('Error fetching regions:', error);
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: t('home.features.learning.title'),
      description: t('home.features.learning.description'),
      color: 'bg-blue-500',
    },
    {
      icon: Users,
      title: t('home.features.community.title'),
      description: t('home.features.community.description'),
      color: 'bg-green-500',
    },
    {
      icon: MapPin,
      title: t('home.features.regions.title'),
      description: t('home.features.regions.description'),
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-bg py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-8 fade-in">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold">
                <span className="gradient-text">{t('home.title')}</span>
              </h1>
              <p className="text-2xl md:text-3xl font-semibold text-muted-foreground">
                {t('home.subtitle')}
              </p>
            </div>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('home.description')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/submit-question">
                <Button size="lg" className="btn-primary px-8 py-4 text-lg">
                  {t('home.getStarted')}
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                  {t('home.learnMore')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Почему QuizIQ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Инновационная платформа для изучения культуры и традиций Словении
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 scale-in border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8 text-center space-y-4">
                  <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Regions Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              {t('home.regionsTitle')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Откройте для себя уникальную культуру каждого региона Словении
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {regions.map((region, index) => (
              <Card 
                key={region} 
                className={`region-card cursor-pointer border-2 ${
                  selectedRegion === region 
                    ? 'border-primary bg-primary/10' 
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedRegion(selectedRegion === region ? null : region)}
              >
                <CardContent className="p-6 text-center">
                  <div className="space-y-2">
                    <MapPin className="mx-auto text-primary" size={24} />
                    <h3 className="font-semibold text-sm">{t(`regions.${region}`)}</h3>
                    {selectedRegion === region && (
                      <Badge variant="secondary" className="mt-2">
                        <Sparkles size={12} className="mr-1" />
                        Выбрано
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {selectedRegion && (
            <div className="mt-8 text-center fade-in">
              <Card className="max-w-md mx-auto bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <Target className="mx-auto text-primary mb-3" size={32} />
                  <h3 className="text-lg font-semibold mb-2">
                    Выбран регион: {t(`regions.${selectedRegion}`)}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Исследуйте культуру и традиции этого уникального региона
                  </p>
                  <Link to="/submit-question">
                    <Button className="btn-primary">
                      <Heart className="mr-2" size={16} />
                      Предложить вопрос
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10">
        <div className="max-w-4xl mx-auto text-center space-y-8 scale-in">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Присоединяйтесь к сообществу
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Станьте частью уникальной платформы для изучения культуры и традиций Словении
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/submit-question">
              <Button size="lg" className="btn-primary px-8 py-4 text-lg">
                <Sparkles className="mr-2" size={20} />
                Начать сейчас
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                Узнать больше
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;