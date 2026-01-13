import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Home, 
  Building2, 
  Paintbrush, 
  CalendarCheck, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Clock, 
  Shield, 
  Award,
  Zap,
  MessageCircle,
  ChevronDown
} from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import logo from '@/logo.jpeg';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'services', 'how-it-works', 'transparency', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" dir="rtl" style={{ fontFamily: "'Tajawal', sans-serif" }}>
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shadow-lg bg-white">
                <img src={logo} alt="سماسكو" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-black bg-gradient-to-l from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                سماسكو
              </span>
            </motion.div>
            
            <div className="hidden md:flex gap-8">
              {[
                { id: 'home', label: 'الرئيسية' },
                { id: 'about', label: 'من نحن' },
                { id: 'services', label: 'خدماتنا' },
                { id: 'how-it-works', label: 'كيف نعمل' },
                { id: 'contact', label: 'تواصل معنا' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative transition-colors ${
                    activeSection === item.id ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div 
                      layoutId="activeSection"
                      className="absolute -bottom-1 right-0 left-0 h-0.5 bg-blue-600"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6"
              >
                <Award className="w-4 h-4" />
                <span className="text-sm">الخيار الأمثل للنظافة الاحترافية</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl mb-6 leading-tight"
              >
                <span className="bg-gradient-to-l from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  خدمات نظافة
                </span>
                <br />
                <span className="text-gray-800">للمنازل والمكاتب</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600 mb-4"
              >
                حلول تنظيف تناسب احتياجاتك اليومية
              </motion.p>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-gray-500 mb-8"
              >
                احجز خدمة النظافة بسهولة
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 bg-gradient-to-l from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all flex items-center gap-2"
                >
                  <span>احجز الآن</span>
                  <Zap className="w-5 h-5" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('services')}
                  className="px-8 py-4 bg-white text-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-gray-200"
                >
                  تصفح الخدمات
                </motion.button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12 flex items-center gap-8"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-gray-600">خدمة احترافية</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-gray-600">أسعار شفافة</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-gray-600">موثوقية عالية</span>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1760827797819-4361cd5cd353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjbGVhbmluZyUyMHNlcnZpY2V8ZW58MXx8fHwxNzY4MjcxNTk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="خدمات النظافة الاحترافية"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
              </div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl text-gray-800">100+</div>
                    <div className="text-sm text-gray-600">عميل سعيد</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 right-1/2 translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ChevronDown className="w-8 h-8 text-gray-400" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              <span className="bg-gradient-to-l from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                من نحن
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-l from-blue-600 to-indigo-600 mx-auto mb-8 rounded-full"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1581578949510-fa7315c4c350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwY2xlYW5pbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY4MjkwNTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="فريق سماسكو"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl blur-2xl opacity-50"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl blur-2xl opacity-50"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
                <p className="text-xl text-gray-700 leading-relaxed">
                  نحن مؤسسة متخصصة في تقديم <span className="text-blue-600">خدمات النظافة فقط</span> للمنازل والمكاتب.
                  نقوم بتقديم خدمات التنظيف وفق احتياجات العميل، مع الالتزام بالوضوح والشفافية في جميع التفاصيل.
                </p>
              </div>
              
              <div className="bg-amber-50 border-r-4 border-amber-500 p-6 rounded-xl">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div className="space-y-2">
                    <p className="text-gray-700">
                      <strong className="text-amber-700">تنويه مهم:</strong> لا نقدم خدمات توظيف أو استقدام عمالة، ولا نمثل جهة توظيف مباشرة.
                    </p>
                    <p className="text-gray-700">
                      يقتصر دورنا على تقديم خدمات النظافة المتفق عليها فقط.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
                >
                  <Sparkles className="w-8 h-8 text-blue-600 mb-3" />
                  <div className="text-2xl text-gray-800 mb-1">احترافية</div>
                  <div className="text-sm text-gray-600">خدمة عالية الجودة</div>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
                >
                  <Shield className="w-8 h-8 text-green-600 mb-3" />
                  <div className="text-2xl text-gray-800 mb-1">شفافية</div>
                  <div className="text-sm text-gray-600">لا وعود زائفة</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              <span className="bg-gradient-to-l from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                خدماتنا
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-l from-blue-600 to-indigo-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              جميع الخدمات تقدم وفق اتفاق مسبق مع العميل، ولا تتضمن أي التزامات أو اشتراكات إجبارية
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Home,
                title: 'تنظيف المنازل',
                description: 'خدمة تنظيف شاملة لجميع أنواع المنازل والشقق السكنية',
                color: 'from-blue-500 to-blue-600',
                bgColor: 'from-blue-50 to-blue-100'
              },
              {
                icon: Building2,
                title: 'تنظيف المكاتب',
                description: 'حلول نظافة احترافية للمكاتب والمنشآت التجارية',
                color: 'from-indigo-500 to-indigo-600',
                bgColor: 'from-indigo-50 to-indigo-100'
              },
              {
                icon: Home,
                title: 'تنظيف الشقق',
                description: 'خدمات تنظيف مخصصة للشقق بمختلف أحجامها',
                color: 'from-purple-500 to-purple-600',
                bgColor: 'from-purple-50 to-purple-100'
              },
              {
                icon: Paintbrush,
                title: 'تنظيف بعد التشطيب',
                description: 'إزالة آثار الدهانات والأتربة بعد أعمال التشطيب',
                color: 'from-pink-500 to-pink-600',
                bgColor: 'from-pink-50 to-pink-100'
              },
              {
                icon: CalendarCheck,
                title: 'تنظيف دوري',
                description: 'خدمة تنظيف منتظمة حسب جدول زمني متفق عليه',
                color: 'from-green-500 to-green-600',
                bgColor: 'from-green-50 to-green-100'
              },
              {
                icon: Sparkles,
                title: 'خدمات مخصصة',
                description: 'حلول نظافة مصممة خصيصاً حسب احتياجاتك',
                color: 'from-amber-500 to-amber-600',
                bgColor: 'from-amber-50 to-amber-100'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                  
                  <div className="relative p-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl text-gray-800 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    
                    <motion.div
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      className={`h-1 bg-gradient-to-l ${service.color} mt-6 rounded-full`}
                    ></motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              <span className="bg-gradient-to-l from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                كيف تعمل الخدمة؟
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-l from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute top-0 bottom-0 right-8 md:right-12 w-1 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
              
              {[
                {
                  step: '1',
                  title: 'تواصل معنا واطلب خدمة النظافة',
                  description: 'اتصل بنا أو أرسل رسالة عبر واتساب لطلب الخدمة',
                  icon: Phone
                },
                {
                  step: '2',
                  title: 'تحديد نوع الخدمة والموعد المناسب',
                  description: 'نناقش معك نوع الخدمة المطلوبة ونحدد الموعد الأنسب لك',
                  icon: CalendarCheck
                },
                {
                  step: '3',
                  title: 'تنفيذ الخدمة حسب الاتفاق',
                  description: 'فريقنا المحترف ينفذ الخدمة وفقاً للمواصفات المتفق عليها',
                  icon: Sparkles
                },
                {
                  step: '4',
                  title: 'متابعة رضا العميل بعد الانتهاء',
                  description: 'نتابع معك للتأكد من رضاك التام عن الخدمة المقدمة',
                  icon: CheckCircle2
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative pr-24 md:pr-32 pb-16 last:pb-0"
                >
                  <div className="absolute right-0 top-0 w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl md:text-3xl text-white">{step.step}</span>
                  </div>
                  
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-4 mb-3">
                      <step.icon className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                      <h3 className="text-xl md:text-2xl text-gray-800">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 pr-10">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section id="transparency" className="py-20 px-4 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              الشفافية والمسؤولية
            </h2>
            <div className="w-24 h-1 bg-gradient-to-l from-blue-400 to-indigo-400 mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'لا نعد بنتائج غير واقعية',
                description: 'نلتزم بتقديم وعود واقعية وقابلة للتنفيذ فقط'
              },
              {
                icon: CheckCircle2,
                title: 'لا نستخدم أي أساليب مضللة',
                description: 'جميع المعلومات المقدمة واضحة وصادقة وشفافة'
              },
              {
                icon: Award,
                title: 'المعلومات للتوضيح فقط',
                description: 'جميع المعلومات المعروضة هدفها توضيح الخدمة فقط'
              },
              {
                icon: Zap,
                title: 'حرية الاختيار',
                description: 'العميل حر في قبول أو رفض الخدمة في أي وقت'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">{item.title}</h3>
                    <p className="text-blue-100">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-blue-500/20 backdrop-blur-lg rounded-2xl border border-blue-400/30 max-w-3xl mx-auto"
          >
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-blue-300 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl mb-3">حماية البيانات</h3>
                <p className="text-blue-100 leading-relaxed">
                  لا يتم جمع أي بيانات إلا لغرض التواصل بخصوص الخدمة. نحترم خصوصيتك ولا نشارك بياناتك مع أي طرف ثالث دون موافقتك.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              <span className="bg-gradient-to-l from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                تواصل معنا
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-l from-blue-600 to-indigo-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600">نحن هنا للإجابة على استفساراتك وتلبية احتياجاتك</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.a
                href="tel:+966593553097"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">رقم الهاتف</div>
                  <div className="text-2xl text-gray-800" dir="ltr">+966 59 355 3097</div>
                </div>
              </motion.a>
              
              <motion.a
                href="https://wa.me/966593553097"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-6 bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all group text-white"
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-green-100 mb-1">واتساب</div>
                  <div className="text-2xl" dir="ltr">+966 59 355 3097</div>
                </div>
              </motion.a>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-lg"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">ساعات العمل</div>
                  <div className="text-xl text-gray-800">من 9 صباحاً إلى 6 مساءً</div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-1 rounded-3xl">
                <div className="bg-white p-8 rounded-3xl">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-6">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1622814859704-c6cd5ae75dd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjbGVhbmluZ3xlbnwxfHx8fDE3NjgzMTkzMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="تواصل مع سماسكو"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  
                  <h3 className="text-2xl text-gray-800 mb-4">نسعد بخدمتك</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    فريقنا جاهز للرد على استفساراتك وتقديم أفضل حلول النظافة التي تناسب احتياجاتك. تواصل معنا الآن واحجز موعدك.
                  </p>
                  
                  <motion.a
                    href="https://wa.me/966593553097"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full py-4 bg-gradient-to-l from-blue-600 to-indigo-600 text-white text-center rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>تواصل عبر واتساب</span>
                    </span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 to-blue-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl">سماسكو</span>
              </div>
              <p className="text-blue-200 leading-relaxed">
                مؤسسة متخصصة في تقديم خدمات النظافة الاحترافية للمنازل والمكاتب بأعلى معايير الجودة والشفافية.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl mb-4">روابط سريعة</h3>
              <div className="space-y-2">
                {[
                  { label: 'من نحن', id: 'about' },
                  { label: 'خدماتنا', id: 'services' },
                  { label: 'كيف نعمل', id: 'how-it-works' },
                  { label: 'تواصل معنا', id: 'contact' }
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="block text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl mb-4">معلومات الاتصال</h3>
              <div className="space-y-3 text-blue-200">
                  <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  <span dir="ltr">+966 59 355 3097</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  <span dir="ltr">+966 59 355 3097</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" />
                  <span>9 ص - 6 م</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8">
            <div className="grid md:grid-cols-2 gap-6">
              <a href="/privacy.html" className="block bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 hover:shadow-lg transition-all">
                <h4 className="text-lg mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  سياسة الخصوصية
                </h4>
                <p className="text-sm text-blue-200">
                  نحترم خصوصية المستخدمين، وأي بيانات يتم مشاركتها تُستخدم فقط لغرض التواصل وتقديم الخدمة، ولا يتم مشاركتها مع أي طرف ثالث دون موافقة.
                </p>
              </a>
              
              <a href="/terms.html" className="block bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 hover:shadow-lg transition-all">
                <h4 className="text-lg mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  الشروط والأحكام
                </h4>
                <p className="text-sm text-blue-200">
                  باستخدام هذا الموقع، يقر المستخدم أن الخدمات المقدمة تقتصر على خدمات النظافة فقط، ولا تشمل أي توظيف أو استقدام أو ضمانات غير مذكورة صراحة.
                </p>
              </a>
            </div>
          </div>
          
          <div className="text-center mt-8 pt-8 border-t border-white/20">
            <p className="text-blue-200">
              © 2026 سماسكو. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
