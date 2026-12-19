// ponytail: replace with the real number (digits only, e.g. "201012345678") to turn the WhatsApp line into a link
export const WHATSAPP = "201037007345";

export type Lang = "ar" | "en";

type Link = { label: string; href: string };
type Service = { icon: string; title: string; text: string; tags: string[] };
type Step = { no: string; title: string; text: string };
type Case = {
  logo: string;
  client: string;
  title: string;
  text: string;
  tags: string[];
};
type Faq = { q: string; a: string };
type Option = { value: string; label: string };
type About = { title: string; paragraphs: string[]; points: string[] };

export type Copy = {
  brand: string;
  navLabel: string;
  menuLabel: string;
  nav: Link[];
  toolsLabel: string;
  llmsLabel: string;
  switchLabel: string;
  pageTitle: string;
  description: string;
  metaDescription: string;
  ogAlt: string;
  locale: string;
  about: About;
  badge: string;
  heroTitle: string;
  heroLead: string;
  cta1: string;
  cta2: string;
  trust: string[];
  servicesTitle: string;
  servicesSub: string;
  more: string;
  services: Service[];
  processTitle: string;
  steps: Step[];
  workTitle: string;
  workSub: string;
  cases: Case[];
  faqTitle: string;
  faq: Faq[];
  contactTitle: string;
  contactSub: string;
  whatsapp: string;
  fName: string;
  fNameP: string;
  fPhone: string;
  fService: string;
  fServiceP: string;
  options: Option[];
  fMsg: string;
  fMsgH: string;
  send: string;
  sentTitle: string;
  sentText: string;
  errRequired: string;
  errPhone: string;
  errTitle: string;
  errText: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  footText: string;
  copy: string;
};

export const COPY: Record<Lang, Copy> = {
  ar: {
    brand: "تجارتك",
    navLabel: "التنقل الرئيسي",
    menuLabel: "القائمة",
    nav: [
      { label: "من نحن", href: "#about" },
      { label: "الخدمات", href: "#services" },
      { label: "طريقة العمل", href: "#process" },
      { label: "أعمالنا", href: "#work" },
      { label: "تواصل", href: "#contact" },
    ],
    toolsLabel: "أدوات مجانية",
    llmsLabel: "llms.txt",
    switchLabel: "English",
    pageTitle: "تجارتك — منتجات رقمية موثوقة تنمّي تجارتك",
    metaDescription:
      "تجارتك شريك تقني للشركات الصغيرة والمتوسطة: مواقع وتطبيقات موبايل ومتاجر إلكترونية وأتمتة واتساب وفيسبوك. جلسة اكتشاف مجانية.",
    description:
      "تجارتك شريك تقني للشركات الصغيرة والمتوسطة: مواقع، تطبيقات موبايل، متاجر إلكترونية، أنظمة إدارة، وأتمتة واتساب وفيسبوك. جلسة اكتشاف مجانية.",
    ogAlt: "تجارتك — شريكك التقني للشركات الصغيرة والمتوسطة",
    locale: "ar_EG",
    about: {
      title: "من نحن",
      paragraphs: [
        "تجارتك شريك تقني للشركات الصغيرة والمتوسطة. نصمم ونبني مواقع وتطبيقات موبايل ومتاجر إلكترونية وأنظمة إدارة أعمال، ونؤتمت التواصل مع العملاء عبر واتساب وفيسبوك.",
        "نبدأ بفهم نشاطك قبل أي سطر برمجة، ونسلّم على مراحل قصيرة تستطيع تجربتها، ثم نبقى معك بعد الإطلاق.",
      ],
      points: [
        "جلسة اكتشاف مجانية",
        "عرض مكتوب بالنطاق والسعر والجدول",
        "تسليم على مراحل قصيرة",
        "دعم بعد الإطلاق",
      ],
    },
    badge: "شريكك التقني للشركات الصغيرة والمتوسطة",
    heroTitle: "منتجات رقمية موثوقة تنمّي تجارتك",
    heroLead:
      "نصمم ونطور مواقع وتطبيقات موبايل وأنظمة إدارة تساعد شركتك الصغيرة أو المتوسطة على النمو.",
    cta1: "ابدأ مشروعك",
    cta2: "شاهد أعمالنا",
    trust: ["جلسة اكتشاف مجانية", "تسليم على مراحل قصيرة", "دعم بعد الإطلاق"],
    servicesTitle: "خدمات تغطي احتياج نشاطك",
    servicesSub: "اختر خدمة واحدة أو اجمع بينها في مشروع واحد.",
    more: "اعرف المزيد",
    services: [
      {
        icon: "code",
        title: "مواقع ومنصات الويب",
        text: "مواقع شركات ومنصات سريعة وآمنة وجاهزة لمحركات البحث.",
        tags: ["موقع تعريفي", "لوحة تحكم"],
      },
      {
        icon: "mobile",
        title: "تطبيقات الموبايل",
        text: "تطبيقات iOS وAndroid بتجربة سلسة تقرّبك من عملائك.",
        tags: ["iOS", "Android"],
      },
      {
        icon: "cart",
        title: "المتاجر الإلكترونية",
        text: "متجر يستقبل الطلبات ويربط الدفع والشحن بدل المتابعة اليدوية.",
        tags: ["دفع إلكتروني", "شحن"],
      },
      {
        icon: "layers",
        title: "أنظمة إدارة الأعمال",
        text: "فواتير ومخزون وحسابات في نظام واحد يناسب طريقة عمل شركتك.",
        tags: ["مخزون", "فواتير"],
      },
      {
        icon: "chat",
        title: "أتمتة واتساب وفيسبوك",
        text: "ردود تلقائية وشات بوت وتدفقات للطلبات والحجوزات على واتساب بيزنس وماسنجر، لترد على عملائك في أي وقت.",
        tags: ["واتساب", "ماسنجر", "شات بوت"],
      },
    ],
    processTitle: "من الفكرة إلى الإطلاق في أربع خطوات",
    steps: [
      {
        no: "1",
        title: "جلسة اكتشاف",
        text: "نفهم نشاطك وأهدافك ونحدد النطاق والميزانية.",
      },
      {
        no: "2",
        title: "تصميم",
        text: "نعرض عليك التصميم قبل البرمجة لتعتمده.",
      },
      {
        no: "3",
        title: "تطوير على مراحل",
        text: "تستلم نتائج قابلة للتجربة في نهاية كل مرحلة.",
      },
      {
        no: "4",
        title: "إطلاق ودعم",
        text: "نطلق المنتج ونبقى معك لحل أي مشكلة.",
      },
    ],
    workTitle: "من أعمالنا",
    workSub: "نماذج لنوعية المشاريع التي نبنيها.",
    cases: [
      {
        logo: "/images/almutesim.png",
        client: "متجر إلكتروني",
        title: "المعتصم",
        text: "متجر إلكتروني لبيع فلاتر وأنظمة المياه.",
        tags: ["متجر", "ويب"],
      },
      {
        logo: "/images/booklnk.jpeg",
        client: "منصة حجوزات",
        title: "BookLnk",
        text: "نظام حجوزات ومواعيد آلي يربط مقدمي الخدمات بعملائهم، ويحوّل كل حجز إلى تجربة سلسة لعلامتك وكل إجراء إلى محرك نمو.",
        tags: ["حجوزات", "SaaS"],
      },
      {
        logo: "/images/mit-cv.jpeg",
        client: "أداة للباحثين عن عمل",
        title: "MIT CV",
        text: "منشئ سير ذاتية يوفر عليك الكثير من الجهد ويساعدك على استثمار وقتك ومضاعفة فرصك في الحصول على وظيفة.",
        tags: ["سيرة ذاتية", "ويب"],
      },
    ],
    faqTitle: "أسئلة شائعة",
    faq: [
      {
        q: "كيف يتم تحديد سعر المشروع؟",
        a: "بعد جلسة الاكتشاف نقدّم لك عرضاً مكتوباً بالنطاق والسعر والجدول الزمني.",
      },
      {
        q: "هل يمكنني البدء بنسخة صغيرة؟",
        a: "نعم، نبدأ بأهم الميزات ونضيف الباقي على مراحل حسب ميزانيتك.",
      },
      {
        q: "هل يمكنكم أتمتة الرد على عملاء واتساب وفيسبوك؟",
        a: "نعم، نجهّز ردوداً تلقائية وشات بوت وتدفقات للطلبات والحجوزات على واتساب بيزنس وماسنجر، مع تحويل المحادثة إلى فريقك عند الحاجة.",
      },
      {
        q: "ماذا يحدث بعد التسليم؟",
        a: "نقدم فترة دعم بعد الإطلاق، ويمكنك الاستمرار معنا في صيانة المنتج وتطويره.",
      },
    ],
    contactTitle: "ابدأ مشروعك اليوم",
    contactSub: "املأ النموذج وسنتواصل معك لتحديد موعد جلسة الاكتشاف.",
    whatsapp: "واتساب:",
    fName: "الاسم",
    fNameP: "مثال: أحمد محمود",
    fPhone: "رقم الموبايل",
    fService: "الخدمة المطلوبة",
    fServiceP: "اختر الخدمة",
    options: [
      { value: "web", label: "مواقع ومنصات الويب" },
      { value: "mobile", label: "تطبيقات الموبايل" },
      { value: "store", label: "المتاجر الإلكترونية" },
      { value: "erp", label: "أنظمة إدارة الأعمال" },
      { value: "automation", label: "أتمتة واتساب وفيسبوك" },
      { value: "other", label: "أخرى" },
    ],
    fMsg: "عن مشروعك",
    fMsgH: "اكتب نبذة قصيرة، وهذا الحقل اختياري.",
    send: "أرسل الطلب",
    sentTitle: "تم إرسال طلبك",
    sentText: "سنتواصل معك قريباً.",
    errRequired: "هذا الحقل مطلوب.",
    errPhone: "أدخل رقم موبايل صحيحاً.",
    errTitle: "تعذر إرسال الطلب",
    errText: "حدث خطأ. حاول مرة أخرى بعد قليل.",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundText: "الرابط الذي فتحته غير صحيح أو تم نقل الصفحة.",
    backHome: "العودة للرئيسية",
    footText: "شريك تقني للشركات الصغيرة والمتوسطة.",
    copy: "© 2026 تجارتك. جميع الحقوق محفوظة.",
  },
  en: {
    brand: "Tijaratk",
    navLabel: "Main navigation",
    menuLabel: "Menu",
    nav: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "How we work", href: "#process" },
      { label: "Our work", href: "#work" },
      { label: "Contact", href: "#contact" },
    ],
    toolsLabel: "Free tools",
    llmsLabel: "llms.txt",
    switchLabel: "عربي",
    pageTitle: "Tijaratk — Reliable digital products that grow your business",
    metaDescription:
      "Tijaratk builds websites, mobile apps, online stores and WhatsApp & Facebook automation for small and medium businesses. Free discovery session.",
    description:
      "Tijaratk is a tech partner for small and medium businesses: websites, mobile apps, online stores, management systems, and WhatsApp & Facebook automation. Free discovery session.",
    ogAlt: "Tijaratk — your tech partner for small and medium businesses",
    locale: "en_US",
    about: {
      title: "About us",
      paragraphs: [
        "Tijaratk is a tech partner for small and medium businesses. We design and build websites, mobile apps, online stores and business management systems, and automate customer conversations on WhatsApp and Facebook.",
        "We start by understanding your business before writing any code, deliver in short stages you can try, and stay with you after launch.",
      ],
      points: [
        "Free discovery session",
        "Written offer with scope, price and timeline",
        "Delivery in short stages",
        "Support after launch",
      ],
    },
    badge: "Your tech partner for small and medium businesses",
    heroTitle: "Reliable digital products that grow your business",
    heroLead:
      "We design and build websites, mobile apps and management systems that help your small or medium company grow.",
    cta1: "Start your project",
    cta2: "See our work",
    trust: [
      "Free discovery session",
      "Delivery in short stages",
      "Support after launch",
    ],
    servicesTitle: "Services that cover what your business needs",
    servicesSub: "Pick one service or combine them in a single project.",
    more: "Learn more",
    services: [
      {
        icon: "code",
        title: "Websites and web platforms",
        text: "Fast, secure company websites and platforms, ready for search engines.",
        tags: ["Company site", "Dashboard"],
      },
      {
        icon: "mobile",
        title: "Mobile apps",
        text: "iOS and Android apps with a smooth experience that brings you closer to customers.",
        tags: ["iOS", "Android"],
      },
      {
        icon: "cart",
        title: "Online stores",
        text: "A store that takes orders and connects payment and shipping, instead of manual follow-up.",
        tags: ["Online payment", "Shipping"],
      },
      {
        icon: "layers",
        title: "Business management systems",
        text: "Invoices, inventory and accounts in one system that fits how your company works.",
        tags: ["Inventory", "Invoices"],
      },
      {
        icon: "chat",
        title: "WhatsApp & Facebook automation",
        text: "Auto-replies, chatbots, and order and booking flows on WhatsApp Business and Messenger, so you answer customers at any hour.",
        tags: ["WhatsApp", "Messenger", "Chatbot"],
      },
    ],
    processTitle: "From idea to launch in four steps",
    steps: [
      {
        no: "1",
        title: "Discovery session",
        text: "We learn about your business and goals, then set scope and budget.",
      },
      {
        no: "2",
        title: "Design",
        text: "We show you the design before any code, for your approval.",
      },
      {
        no: "3",
        title: "Staged development",
        text: "You receive something you can try at the end of every stage.",
      },
      {
        no: "4",
        title: "Launch and support",
        text: "We launch the product and stay with you to fix any issue.",
      },
    ],
    workTitle: "Our work",
    workSub: "Examples of the kind of projects we build.",
    cases: [
      {
        logo: "/images/almutesim.png",
        client: "Online store",
        title: "Almuetasim",
        text: "An online store selling water filters and water systems.",
        tags: ["Store", "Web"],
      },
      {
        logo: "/images/booklnk.jpeg",
        client: "Booking platform",
        title: "BookLnk",
        text: "Automated booking and appointment scheduling that connects service providers with clients, turning every booking into a seamless brand experience and every workflow into a growth engine.",
        tags: ["Booking", "SaaS"],
      },
      {
        logo: "/images/mit-cv.jpeg",
        client: "Job-seeker tool",
        title: "MIT CV",
        text: "A CV builder that saves you a lot of effort and helps you invest your time and double your chances of getting a job.",
        tags: ["CV builder", "Web"],
      },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "How is the project price decided?",
        a: "After the discovery session we send a written offer with the scope, price and timeline.",
      },
      {
        q: "Can I start with a small version?",
        a: "Yes. We start with the most important features and add the rest in stages, based on your budget.",
      },
      {
        q: "Can you automate replies to WhatsApp and Facebook customers?",
        a: "Yes. We set up auto-replies, chatbots, and order and booking flows on WhatsApp Business and Messenger, handing the conversation to your team when needed.",
      },
      {
        q: "What happens after delivery?",
        a: "We provide a support period after launch, and you can continue with us to maintain and develop the product.",
      },
    ],
    contactTitle: "Start your project today",
    contactSub:
      "Fill in the form and we will contact you to book the discovery session.",
    whatsapp: "WhatsApp:",
    fName: "Name",
    fNameP: "e.g. Ahmed Mahmoud",
    fPhone: "Mobile number",
    fService: "Service needed",
    fServiceP: "Choose a service",
    options: [
      { value: "web", label: "Websites and web platforms" },
      { value: "mobile", label: "Mobile apps" },
      { value: "store", label: "Online stores" },
      { value: "erp", label: "Business management systems" },
      { value: "automation", label: "WhatsApp & Facebook automation" },
      { value: "other", label: "Other" },
    ],
    fMsg: "About your project",
    fMsgH: "Write a short summary. This field is optional.",
    send: "Send request",
    sentTitle: "Request sent",
    sentText: "We will contact you soon.",
    errRequired: "This field is required.",
    errPhone: "Enter a valid mobile number.",
    errTitle: "Could not send your request",
    errText: "Something went wrong. Please try again shortly.",
    notFoundTitle: "Page not found",
    notFoundText: "The link may be wrong, or the page has moved.",
    backHome: "Back to home",
    footText: "A tech partner for small and medium businesses.",
    copy: "© 2026 Tijaratk. All rights reserved.",
  },
};
