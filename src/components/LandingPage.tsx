import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BarChart3, Zap, Shield, Users, Check, Star, MessageCircle, Phone, Mail } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const LandingPage = () => {
  const handleGetStarted = () => {
    window.location.href = "/dashboard";
  };

  const handleLogin = () => {
    window.location.href = "/login";
  };

  const packages = [
    {
      name: "الباقة الأساسية",
      price: "99",
      period: "شهرياً",
      features: [
        "لوحة تحكم أساسية",
        "تقارير شهرية",
        "دعم فني عبر البريد",
        "5 مستخدمين",
        "10 جيجا مساحة تخزين"
      ],
      popular: false
    },
    {
      name: "الباقة المتقدمة",
      price: "199",
      period: "شهرياً",
      features: [
        "لوحة تحكم متقدمة",
        "تقارير يومية",
        "دعم فني على مدار الساعة",
        "25 مستخدم",
        "100 جيجا مساحة تخزين",
        "تحليلات متقدمة",
        "API متكامل"
      ],
      popular: true
    },
    {
      name: "الباقة الاحترافية",
      price: "399",
      period: "شهرياً",
      features: [
        "لوحة تحكم كاملة",
        "تقارير فورية",
        "مدير حساب مخصص",
        "مستخدمين غير محدود",
        "مساحة تخزين غير محدودة",
        "ذكاء اصطناعي متقدم",
        "تخصيص كامل",
        "نسخ احتياطية يومية"
      ],
      popular: false
    }
  ];

  const faqs = [
    {
      question: "كيف يمكنني البدء باستخدام المنصة؟",
      answer: "يمكنك البدء بتسجيل حساب جديد واختيار الباقة المناسبة لك. بعد التسجيل، ستحصل على إمكانية الوصول الفوري للوحة التحكم مع دليل تفصيلي للاستخدام."
    },
    {
      question: "هل يمكنني تغيير الباقة لاحقاً؟",
      answer: "نعم، يمكنك ترقية أو تخفيض باقتك في أي وقت من خلال إعدادات الحساب. سيتم تطبيق التغييرات فوراً مع احتساب الفرق في السعر."
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer: "نقبل جميع بطاقات الائتمان الرئيسية، التحويل البنكي، وخدمات الدفع الإلكتروني مثل مدى وفيزا وماستركارد."
    },
    {
      question: "هل البيانات آمنة ومحمية؟",
      answer: "نعم، نستخدم أحدث تقنيات التشفير وبروتوكولات الأمان لحماية بياناتك. جميع البيانات مخزنة في خوادم آمنة مع نسخ احتياطية منتظمة."
    },
    {
      question: "كيف يمكنني الحصول على الدعم الفني؟",
      answer: "يمكنك التواصل معنا عبر البريد الإلكتروني، الهاتف، أو نظام التذاكر داخل المنصة. فريق الدعم متاح 24/7 للباقات المتقدمة والاحترافية."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10 relative overflow-hidden">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">منصة التحكم الذكية</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">المميزات</a>
            <a href="#packages" className="text-muted-foreground hover:text-foreground transition-colors">الباقات</a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">الأسئلة الشائعة</a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">التواصل</a>
          </div>

          <div className="flex items-center space-x-4 space-x-reverse">
            <Button variant="outline" onClick={handleLogin}>تسجيل الدخول</Button>
            <Button onClick={handleGetStarted}>تجربة مجانية</Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-right">
              <h2 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                منصة <span className="text-primary">التحكم الذكية</span>
                <br />
                مستقبل الإدارة الإلكترونية
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                نربط نظامك بعالم من الإمكانيات باستخدام الذكاء الاصطناعي والتحليلات المتقدمة
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" onClick={handleGetStarted} className="text-lg px-8 py-6">
                  تجربة مجانية لمدة 3 أيام
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  اكتشف المميزات
                </Button>
              </div>
              
              <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4 space-x-reverse">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background"></div>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">انضم إلى أكثر من 500+ مستخدم ناجح</span>
              </div>
            </div>

            <div className="relative">
              <Card className="relative overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50 shadow-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-card-foreground">لوحة التحكم</h3>
                    <div className="flex space-x-1 space-x-reverse">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">124</div>
                      <div className="text-sm text-muted-foreground">العمليات اليوم</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-500">96%</div>
                      <div className="text-sm text-muted-foreground">نسبة النجاح</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-500">48</div>
                      <div className="text-sm text-muted-foreground">تنبيهات ذكية</div>
                    </div>
                  </div>

                  <div className="h-24 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-sm text-muted-foreground">جاري تحليل الأداء...</span>
                  </div>

                  <Button className="w-full" variant="outline">
                    عرض التقرير
                    <ArrowLeft className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="absolute -bottom-4 -left-4 w-80 bg-primary text-primary-foreground shadow-xl">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">🤖 توصيات الذكاء الاصطناعي</h4>
                  <p className="text-sm opacity-90">يمكنك زيادة الكفاءة بنسبة 70% بسبب سرعة التنفيذ</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-16 bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">لماذا تختار منصتنا؟</h3>
            <p className="text-lg text-muted-foreground">مميزات متقدمة تجعل إدارة أعمالك أسهل وأكثر فعالية</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-3">سرعة فائقة</h4>
                <p className="text-muted-foreground">معالجة البيانات بسرعة البرق مع استجابة فورية</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-3">أمان متقدم</h4>
                <p className="text-muted-foreground">حماية بيانات عالية المستوى مع تشفير متطور</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-3">فريق الدعم</h4>
                <p className="text-muted-foreground">دعم فني متخصص على مدار 24 ساعة</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="relative z-10 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">اختر الباقة المناسبة لك</h3>
            <p className="text-lg text-muted-foreground">باقات مرنة تناسب جميع احتياجاتك</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card key={index} className={`relative p-6 ${pkg.popular ? 'border-primary border-2 shadow-xl' : 'bg-card/50 backdrop-blur-sm border border-border/50'}`}>
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 ml-1" />
                      الأكثر طلباً
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-xl mb-2">{pkg.name}</CardTitle>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {pkg.price} <span className="text-lg text-muted-foreground">ر.س</span>
                  </div>
                  <p className="text-muted-foreground">{pkg.period}</p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 ml-2 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${pkg.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                    variant={pkg.popular ? 'default' : 'outline'}
                    onClick={handleGetStarted}
                  >
                    اختيار الباقة
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 px-6 py-16 bg-card/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">الأسئلة الأكثر شيوعاً</h3>
            <p className="text-lg text-muted-foreground">إجابات على أهم الأسئلة التي قد تخطر ببالك</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-right">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">هل لديك أسئلة أخرى؟</h3>
          <p className="text-lg text-muted-foreground mb-8">فريقنا هنا لمساعدتك في أي وقت</p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <CardContent className="text-center p-0">
                <Phone className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">اتصل بنا</h4>
                <p className="text-muted-foreground">+966 50 123 4567</p>
              </CardContent>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <CardContent className="text-center p-0">
                <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">راسلنا</h4>
                <p className="text-muted-foreground">support@platform.com</p>
              </CardContent>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <CardContent className="text-center p-0">
                <MessageCircle className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">دردشة مباشرة</h4>
                <p className="text-muted-foreground">متوفر 24/7</p>
              </CardContent>
            </Card>
          </div>
          
          <Button size="lg" onClick={handleGetStarted} className="text-lg px-8 py-6">
            ابدأ تجربتك المجانية الآن
          </Button>
        </div>
      </section>

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LandingPage;