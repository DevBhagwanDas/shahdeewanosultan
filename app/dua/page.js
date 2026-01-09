'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Play, Download, Heart } from 'lucide-react';
import Link from 'next/link';

const translations = {
  en: {
    title: 'Dua - Supplications',
    backToHome: 'Back to Home',
    subtitle: 'Heartfelt Prayers and Supplications',
    play: 'Play',
    download: 'Download',
    noAudio: 'No Dua available yet',
    description: 'Dua is the essence of worship - a direct conversation with Allah. These supplications are recited for seeking blessings, guidance, and divine assistance.',
  },
  ur: {
    title: 'دعا - مناجات',
    backToHome: 'واپس ہوم پیج',
    subtitle: 'دل کی گہرائیوں سے دعائیں',
    play: 'چلائیں',
    download: 'ڈاؤن لوڈ',
    noAudio: 'ابھی کوئی دعا دستیاب نہیں',
    description: 'دعا عبادت کا جوہر ہے - اللہ تعالیٰ سے براہ راست گفتگو۔ یہ مناجات برکات، رہنمائی اور الہی مدد کے لیے پڑھی جاتی ہیں۔',
  },
  sd: {
    title: 'دعا - مناجات',
    backToHome: 'واپس گهر',
    subtitle: 'دل جي گہرائين مان دعائون',
    play: 'هلايو',
    download: 'ڊائون لوڊ',
    noAudio: 'هاڻي ڪا به دعا موجود ناهي',
    description: 'دعا عبادت جو جوهر آهي - الله تعاليٰ سان سڌي ڳالهه ٻولهه. اهي مناجات برڪتون، رهنمائي ۽ الهي مدد لاءِ پڙهيون وينديون آهن.',
  },
};

export default function DuaPage() {
  const [language, setLanguage] = useState('en');
  const [isRTL, setIsRTL] = useState(false);
  const [audioFiles, setAudioFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const t = translations[language];

  useEffect(() => {
    setIsRTL(language === 'ur' || language === 'sd');
    fetchAudio();
  }, [language]);

  const fetchAudio = async () => {
    try {
      const response = await fetch(`/api/audio?language=${language}&category=dua`);
      const data = await response.json();
      setAudioFiles(data.audioFiles || []);
    } catch (error) {
      console.error('Failed to fetch audio:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setIsRTL(lang === 'ur' || lang === 'sd');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t.backToHome}
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-center flex-1">{t.title}</h1>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm" onClick={() => handleLanguageChange('en')} className={`${language === 'en' ? 'bg-white/20' : 'hover:bg-white/10'}`}>English</Button>
              <Button variant="ghost" size="sm" onClick={() => handleLanguageChange('ur')} className={`${language === 'ur' ? 'bg-white/20' : 'hover:bg-white/10'}`}>اردو</Button>
              <Button variant="ghost" size="sm" onClick={() => handleLanguageChange('sd')} className={`${language === 'sd' ? 'bg-white/20' : 'hover:bg-white/10'}`}>سنڌي</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-72 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1590076215667-875d4ef2d7de?w=1200" alt="Dua" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30 flex items-center justify-center">
          <div className="text-center text-white">
            <Heart className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold">{t.title}</h1>
            <p className="text-xl mt-2 opacity-90">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Description */}
        <Card className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50">
          <CardContent className="p-6">
            <p className="text-lg text-gray-700 text-center leading-relaxed">{t.description}</p>
          </CardContent>
        </Card>

        {/* Audio List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-emerald-600 border-t-transparent"></div>
          </div>
        ) : audioFiles.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">{t.noAudio}</h3>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {audioFiles.map((audio) => (
              <Card key={audio.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                      <Heart className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{audio.title}</h3>
                      {audio.description && <p className="text-sm text-gray-600 mb-2">{audio.description}</p>}
                      <div className="flex space-x-2">
                        {audio.audioUrl && (
                          <>
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                              <Play className="mr-1 h-3 w-3" />
                              {t.play}
                            </Button>
                            <a href={audio.audioUrl} download>
                              <Button size="sm" variant="outline">
                                <Download className="mr-1 h-3 w-3" />
                              </Button>
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
