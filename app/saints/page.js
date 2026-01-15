'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, ArrowLeft, Users, Loader2 } from 'lucide-react';
import Link from 'next/link';

// Default saints data as fallback
const defaultSaintsData = {
  en: [
    {
      id: 'saint1',
      name: 'Hazrat Syed Sakhi Shah Deewano',
      title: 'The Spiritual Guide',
      content: 'Hazrat Syed Sakhi Shah Deewano was a renowned Sufi saint known for his profound spiritual wisdom and compassionate teachings. His life exemplified the principles of love, devotion, and service to humanity.',
    },
    {
      id: 'saint2',
      name: 'Hazrat Syed Sakhi Ismail Shah',
      title: 'The Light of Wisdom',
      content: 'Hazrat Syed Sakhi Ismail Shah was a distinguished spiritual master whose teachings illuminated the hearts of countless seekers.',
    },
    {
      id: 'saint3',
      name: 'Faqir Abdul Qayoom Memon Aaziz',
      title: 'The Devoted Servant',
      content: 'Faqir Abdul Qayoom Memon Aaziz was a humble servant of God whose life was dedicated to spiritual practices and service to humanity.',
    },
    {
      id: 'saint4',
      name: 'Faqir Dilshad Ali Mastano Dilber',
      title: 'The Heart Captivator',
      content: 'Faqir Dilshad Ali Mastano Dilber was a spiritual master whose divine love and ecstatic states captivated the hearts of devotees.',
    },
    {
      id: 'saint5',
      name: 'Sahib Zada Faqir Ali Raza Momin Ali',
      title: 'The Faithful Guide',
      content: 'Sahib Zada Faqir Ali Raza Momin Ali was a spiritual guide who carried forward the blessed legacy of his ancestors.',
    },
    {
      id: 'saint6',
      name: 'Sindh Rani',
      title: 'The Blessed Lady',
      content: 'Sindh Rani was a blessed spiritual personality whose devotion and piety made her an inspiration for women seekers.',
    },
  ],
  ur: [
    {
      id: 'saint1',
      name: 'حضرت سید ساکھی شاہ دیوانو',
      title: 'روحانی رہنما',
      content: 'حضرت سید ساکھی شاہ دیوانو ایک مشہور صوفی بزرگ تھے جو اپنی گہری روحانی حکمت اور مہربان تعلیمات کے لیے مشہور تھے۔',
    },
    {
      id: 'saint2',
      name: 'حضرت سید ساکھی اسماعیل شاہ',
      title: 'حکمت کی روشنی',
      content: 'حضرت سید ساکھی اسماعیل شاہ ایک ممتاز روحانی استاد تھے جن کی تعلیمات نے بے شمار طالبین کے دلوں کو روشن کیا۔',
    },
    {
      id: 'saint3',
      name: 'فقیر عبدالقیوم میمن عزیز',
      title: 'وقف خادم',
      content: 'فقیر عبدالقیوم میمن عزیز خدا کے ایک عاجز خادم تھے جن کی زندگی روحانی مشقوں اور انسانیت کی خدمت کے لیے وقف تھی۔',
    },
    {
      id: 'saint4',
      name: 'فقیر دلشاد علی مستانو دلبر',
      title: 'دل ربا',
      content: 'فقیر دلشاد علی مستانو دلبر ایک روحانی استاد تھے جن کی الہی محبت اور وجدانی کیفیات نے عقیدت مندوں کے دلوں کو مسخر کر لیا۔',
    },
    {
      id: 'saint5',
      name: 'صاحبزادہ فقیر علی رضا مومن علی',
      title: 'وفادار رہنما',
      content: 'صاحبزادہ فقیر علی رضا مومن علی ایک روحانی رہنما تھے جنہوں نے اپنے آباؤ اجداد کی مبارک میراث کو آگے بڑھایا۔',
    },
    {
      id: 'saint6',
      name: 'سندھ رانی',
      title: 'مبارک خاتون',
      content: 'سندھ رانی ایک مبارک روحانی شخصیت تھیں جن کی عقیدت اور تقویٰ نے انہیں خواتین طالبات کے لیے ایک تحریک بنا دیا۔',
    },
  ],
  sd: [
    {
      id: 'saint1',
      name: 'حضرت سيد ساکهي شاهه دیوانو',
      title: 'روحاني رهنما',
      content: 'حضرت سيد ساکهي شاهه دیوانو هڪ مشهور صوفي بزرگ هئا جيڪي پنهنجي گهري روحاني حڪمت ۽ مهربان تعليمات لاءِ مشهور هئا.',
    },
    {
      id: 'saint2',
      name: 'حضرت سيد ساکهي اسماعيل شاهه',
      title: 'حڪمت جي روشني',
      content: 'حضرت سيد ساکهي اسماعيل شاهه هڪ ممتاز روحاني استاد هئا جن جي تعليمات بي شمار طالبن جي دلين کي روشن ڪيو.',
    },
    {
      id: 'saint3',
      name: 'فقير عبدالقيوم ميمڻ عزيز',
      title: 'وقف خادم',
      content: 'فقير عبدالقيوم ميمڻ عزيز خدا جو هڪ عاجز خادم هئا جن جي زندگي روحاني مشقن ۽ انسانيت جي خدمت لاءِ وقف هئي.',
    },
    {
      id: 'saint4',
      name: 'فقير دلشاد علي مستانو دلبر',
      title: 'دل ربا',
      content: 'فقير دلشاد علي مستانو دلبر هڪ روحاني استاد هئا جن جي الهي محبت ۽ وجداني ڪيفيتن عقيدتمندن جي دلين کي مسخر ڪري ڇڏيو.',
    },
    {
      id: 'saint5',
      name: 'صاحبزاده فقير علي رضا مومن علي',
      title: 'وفادار رهنما',
      content: 'صاحبزاده فقير علي رضا مومن علي هڪ روحاني رهنما هئا جن پنهنجي ابا جي مبارڪ ميراث کي اڳتي وڌايو.',
    },
    {
      id: 'saint6',
      name: 'سنڌ راڻي',
      title: 'مبارڪ عورت',
      content: 'سنڌ راڻي هڪ مبارڪ روحاني شخصيت هئي جن جي عقيدت ۽ تقويٰ هنن کي عورتن جي طالبات لاءِ هڪ تحريڪ بڻايو.',
    },
  ],
};

export default function SaintsPage() {
  const [language, setLanguage] = useState('en');
  const [isRTL, setIsRTL] = useState(false);
  const [saints, setSaints] = useState(defaultSaintsData.en);
  const [loading, setLoading] = useState(true);

  // Fetch saints from database
  useEffect(() => {
    const fetchSaints = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/saints?language=${language}`);
        const data = await response.json();
        if (data.saints && data.saints.length > 0) {
          // Map database saints to expected format
          const formattedSaints = data.saints.map(saint => ({
            id: saint.saintId || saint.id,
            name: saint.name,
            title: saint.title,
            content: saint.content || saint.biography,
            imageUrl: saint.imageUrl,
            pdfUrl: saint.pdfUrl,
          }));
          setSaints(formattedSaints);
        } else {
          // Use default data if no saints in database
          setSaints(defaultSaintsData[language] || defaultSaintsData.en);
        }
      } catch (error) {
        console.error('Failed to fetch saints:', error);
        setSaints(defaultSaintsData[language] || defaultSaintsData.en);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSaints();
  }, [language]);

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
                {language === 'en' ? 'Back to Home' : language === 'ur' ? 'واپس ہوم پیج' : 'واپس گهر'}
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-center flex-1">
              {language === 'en' ? 'Blessed Saints' : language === 'ur' ? 'مقدس بزرگان' : 'مقدس بزرگ'}
            </h1>
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLanguageChange('en')}
                className={`${language === 'en' ? 'bg-white/20' : 'hover:bg-white/10'}`}
              >
                English
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLanguageChange('ur')}
                className={`${language === 'ur' ? 'bg-white/20' : 'hover:bg-white/10'}`}
              >
                اردو
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLanguageChange('sd')}
                className={`${language === 'sd' ? 'bg-white/20' : 'hover:bg-white/10'}`}
              >
                سنڌي
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1632782532013-bd3f5f9197db?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwYXJjaGl0ZWN0dXJlfGVufDB8fHx8MTc2MDAwOTQ5Mnww&ixlib=rb-4.1.0&q=85"
          alt="Saints"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {language === 'en' ? 'Our Blessed Saints' : language === 'ur' ? 'ہمارے مقدس بزرگان' : 'اسان جا مقدس بزرگ'}
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-emerald-600" />
            <p className="mt-4 text-gray-600">Loading saints...</p>
          </div>
        ) : saints.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">No saints found</h3>
          </div>
        ) : (
          <Tabs defaultValue={saints[0]?.id} className="w-full">
            <TabsList className={`grid w-full mb-8 ${saints.length <= 3 ? 'grid-cols-' + saints.length : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'}`}>
              {saints.map((saint, index) => (
                <TabsTrigger key={saint.id} value={saint.id} className="text-sm">
                  {language === 'en' ? `Saint ${index + 1}` : language === 'ur' ? `بزرگ ${index + 1}` : `بزرگ ${index + 1}`}
                </TabsTrigger>
              ))}
            </TabsList>

            {saints.map((saint) => (
              <TabsContent key={saint.id} value={saint.id}>
                <Card>
                  <CardContent className="p-8">
                    <div className="mb-8">
                      <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-2">{saint.name}</h2>
                      <p className="text-xl text-gray-600 mb-6">{saint.title}</p>
                      <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mb-8"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      <div className="md:col-span-2">
                        <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">{saint.content}</p>
                      </div>
                      <div>
                        <img
                          src={saint.imageUrl || "https://images.unsplash.com/photo-1542414110-ae27fdb87ee1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHw0fHxpc2xhbWljJTIwYXJjaGl0ZWN0dXJlfGVufDB8fHx8MTc2MDAwOTQ5Mnww&ixlib=rb-4.1.0&q=85"}
                          alt={saint.name}
                          className="rounded-lg shadow-xl"
                        />
                      </div>
                    </div>

                    {saint.pdfUrl && (
                      <div className="mt-6">
                        <a href={saint.pdfUrl} target="_blank" rel="noopener noreferrer">
                          <Button className="bg-emerald-600 hover:bg-emerald-700">
                            <Download className="mr-2 h-4 w-4" />
                            {language === 'en' ? 'Download PDF' : language === 'ur' ? 'پی ڈی ایف ڈاؤن لوڈ' : 'پي ڊي ايف ڊائون لوڊ'}
                          </Button>
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>
    </div>
  );
}
