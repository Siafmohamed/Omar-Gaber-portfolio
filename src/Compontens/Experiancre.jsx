import React, { useState, useEffect, useRef } from 'react';
import './Experience.css';
import { useTheme } from './useTheme';
import BeReady from '../assets/BeReady.jpg';
import Depi from '../assets/Depi.jpeg';
import Lio from '../assets/Caritas Alexandria & ILO.png';
import EYMS from '../assets/Eoys.png';
import Uni from '../assets/UNICEF.png';
import Ra2eda from '../assets/Ra2eda.png';
import Khair from '../assets/(Khair and Baraka Organization.jpg';
import Soyd from '../assets/Soyd.jpg';
import DAWWIE from '../assets/DAWWIE.jpg';
import UNFPA from '../assets/UNFPA.png';
import KAYANI from '../assets/KAYANI.jpg';
import SIYB from '../assets/SIYB (Start and Improve Your Business).jpeg';
import CBE from '../assets/CBE.jpeg';
import Meshwary from '../assets/Meshwary.jpeg';


const ExperienceSection = ({ isArabic = false }) => {
   const [currentIsArabic, setCurrentIsArabic] = useState(isArabic);
 
  const [expandedCard, setExpandedCard] = useState(null);
   const { theme } = useTheme(); 
  const [counts, setCounts] = useState({
    beneficiaries: 0,
    governorates: 0,
    projects: 0,
    yearsExperience: 0
  });
  const impactRef = useRef(null);
  const hasCounted = useRef(false);

   useEffect(() => {
      const handleLanguageChange = (event) => {
        setCurrentIsArabic(event.detail.isArabic);
      };
    
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);




  // Animation counter effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasCounted.current) {
            hasCounted.current = true;
            animateCounts();
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the element is visible
    );

    if (impactRef.current) {
      observer.observe(impactRef.current);
    }

    return () => {
      if (impactRef.current) {
        observer.unobserve(impactRef.current);
      }
    };
  }, []);

  const animateCounts = () => {
    const targets = {
      beneficiaries: 20000, // 20K+
      governorates: 23,
      projects: 15, // 15+
      yearsExperience: 10 // 10+
    };

    const duration = 1000; // Reduced from 2000ms to 1000ms (1 second)
    const frameDuration = 1000 / 60; // ~60fps
    const totalFrames = Math.round(duration / frameDuration);

    const increment = {
      beneficiaries: targets.beneficiaries / totalFrames,
      governorates: targets.governorates / totalFrames,
      projects: targets.projects / totalFrames,
      yearsExperience: targets.yearsExperience / totalFrames
    };

    let currentFrame = 0;
    const timer = setInterval(() => {
      currentFrame++;
      
      setCounts({
        beneficiaries: Math.min(Math.ceil(increment.beneficiaries * currentFrame), targets.beneficiaries),
        governorates: Math.min(Math.ceil(increment.governorates * currentFrame), targets.governorates),
        projects: Math.min(Math.ceil(increment.projects * currentFrame), targets.projects),
        yearsExperience: Math.min(Math.ceil(increment.yearsExperience * currentFrame), targets.yearsExperience)
      });

      if (currentFrame === totalFrames) {
        clearInterval(timer);
        // Ensure final values are exact
        setCounts(targets);
      }
    }, frameDuration);
  };

  const translations = {
    en: {
      experienceTitle: 'Professional Experience',
      experienceSubtitle: '10+ Years of Excellence in Training, Coaching & Development',
      present: 'Present',
      beneficiaries: 'Beneficiaries',
      governorates: 'Governorates',
      projects: 'Projects',
      viewMore: 'View Details',
      viewLess: 'View Less',
      keyAchievements: 'Key Achievements',
      impactTitle: 'Career Impact Summary',
      yearsExperience: 'Years Experience'
    },
    ar: {
      experienceTitle: 'الخبرة المهنية',
      experienceSubtitle: 'أكثر من 10 سنوات من التميز في التدريب والتوجيه والتطوير',
      present: 'حتى الآن',
      beneficiaries: 'المستفيدين',
      governorates: 'المحافظات',
      projects: 'المشاريع',
      viewMore: 'عرض التفاصيل',
      viewLess: 'عرض أقل',
      keyAchievements: 'الإنجازات الرئيسية',
      impactTitle: 'ملخص تأثير المسيرة المهنية',
      yearsExperience: 'سنوات الخبرة'
    }
  };
  const currentLang = currentIsArabic ? 'ar' : 'en';
  const t = translations[currentLang]; 
    useEffect(() => {
      setCurrentIsArabic(isArabic);
    }, [isArabic]);


  const experiences = [
    {
      id: 1,
      title: isArabic ? 'مدرب - مبادرة "كن مستعداً" الرئاسية' : 'Trainer – Presidential "Be Ready" Initiative',
      organization: isArabic ? 'جامعة المنصورة' : 'Mansoura University',
      period: 'Aug 2025 - Present',
      image: BeReady,
      description: isArabic ? 'تدريب الشباب على التوجيه المهني وال alfability المالية لتحضيرهم لمسارات مهنية مستقبلية وتطوير مهني.' : 'Trained youth on career guidance and financial literacy to prepare them for future career paths and professional development.',
      achievements: isArabic ? ['تدريب التوجيه المهني', 'جلسات alfability المالية', 'مهارات التواصل', 'ورش كتابة السيرة الذاتية'] : ['Career Guidance Training', 'Financial Literacy Sessions', 'Communication Skills', 'CV Writing Workshops'],
      color: '#3b82f6',
      fullDescription: isArabic ? 'تدريب الشباب على التوجيه المهني وال alfability المالية لتحضيرهم لمسارات مهنية مستقبلية وتطوير مهني. تركز هذه المبادرة على تمكين الشباب من المهارات والمعرفة اللازمة للملاحة في رحلتهم المهنية بنجاح. تتضمن البرنامج وحدات شاملة حول التخطيط المهني وإدارة المالية والتطوير الشخصي.' : 'Trained youth on career guidance and financial literacy to prepare them for future career paths and professional development. This initiative focuses on empowering young individuals with the skills and knowledge needed to navigate their professional journey successfully. The program includes comprehensive modules on career planning, financial management, and personal development.'
    },
    {
      id: 2,
      title: isArabic ? 'مدرب - مبادرة رواد مصر الرقمية (DEPI)' : 'Trainer – Digital Egypt Pioneers Initiative (DEPI)',
      organization: isArabic ? 'وزارة الاتصالات' : 'Ministry of Communications',
      period: 'Jul 2024 - Present',
      image: Depi,
      description: isArabic ? 'دعم الشباب في التخطيط المهني من خلال برامج تدريبية شاملة وممارسات تطوير مهني.' : 'Supported youth in career planning through comprehensive training programs and professional development initiatives.',
      achievements: isArabic ? ['بناء العلامة الشخصية', 'المقترحات التقنية', 'مهارات التفاوض', 'تطوير المحفظة'] : ['Personal Branding', 'Technical Proposals', 'Negotiation Skills', 'Portfolio Development'],
      color: '#10b981',
      fullDescription: isArabic ? 'دعم الشباب في التخطيط المهني من خلال برامج تدريبية شاملة وممارسات تطوير مهني. تهدف برنامج DEPI إلى سد الفجوة بين التعليم والتوظيف من خلال توفير مهارات عملية وخبرة في العالم الحقيقي. يتلقى المشاركون التوجيه والتدريب التقني والتوجيه المهني لتعزيز قابليتهم للتوظيف في الاقتصاد الرقمي.' : 'Supported youth in career planning through comprehensive training programs and professional development initiatives. The DEPI program aims to bridge the gap between education and employment by providing practical skills and real-world experience. Participants receive mentorship, technical training, and career guidance to enhance their employability in the digital economy.'
    },
    {
      id: 3,
      title: isArabic ? 'مدرب DYB' : 'DYB Trainer',
      organization: isArabic ? 'كاريتاس الإسكندرية، منظمة العمل الدولية' : 'Caritas Alex, ILO',
      period: 'Sep 2024 - Present',
      image: Lio,
      description: isArabic ? 'تدريب 103 رائد أعمال ومالك شركة صغيرة على رقمنة الأعمال واستراتيجيات النمو عبر الإنترنت.' : 'Trained 103 entrepreneurs and small business owners on business digitalization and online growth strategies.',
      achievements: isArabic ? ['تدريب 103 رائد أعمال', 'حلول الأعمال الرقمية', 'برنامج SIYB العالمي', 'استراتيجيات النمو عبر الإنترنت'] : ['103 Entrepreneurs Trained', 'Digital Business Solutions', 'SIYB Global Program', 'Online Growth Strategies'],
      color: '#8b5cf6',
      fullDescription: isArabic ? 'تدريب 103 رائد أعمال ومالك شركة صغيرة على رقمنة الأعمال واستراتيجيات النمو عبر الإنترنت. يركز هذا البرنامج على مساعدة الشركات التقليدية على التكيف مع المشهد الرقمي من خلال توفير التدريب على التجارة الإلكترونية والتسويق الرقمي ومشاركة العملاء عبر الإنترنت. يتعلم المشاركون كيفية الاستفادة من التكنولوجيا لتوسيع نطاق وصولهم وزيادة الإيرادات.' : 'Trained 103 entrepreneurs and small business owners on business digitalization and online growth strategies. This program focuses on helping traditional businesses adapt to the digital landscape by providing training on e-commerce, digital marketing, and online customer engagement. Participants learn how to leverage technology to expand their reach and increase revenue.'
    },
    {
      id: 4,
      title: isArabic ? 'مدرب ريادة الأعمال' : 'Entrepreneurship Trainer',
      organization: isArabic ? 'اليونيسيف، EOYS' : 'UNICEF, EOYS',
      period: 'Jul 2024 - Sep 2024',
      image: EYMS,
      description: isArabic ? 'تدريب 300 مشارك شاب في محافظة الدقهلية على تصميم المشاريع البيئية وحلول تغير المناخ.' : 'Trained 300 young participants in Dakahlia Governorate on environmental project design and climate solutions.',
      achievements: isArabic ? ['تدريب 300 شاب', 'حلول تغير المناخ', 'التفكير التصميمي', 'مسابقة تحدي الشباب'] : ['300 Youth Trained', 'Climate Change Solutions', 'Design Thinking', 'Youth Challenge Competition'],
      color: '#f59e0b',
      fullDescription: isArabic ? 'تدريب 300 مشارك شاب في محافظة الدقهلية على تصميم المشاريع البيئية وحلول تغير المناخ. تمكن هذه المبادرة الشباب ليصبحوا قادة بيئيين من خلال تعليمهم منهجيات التفكير التصميمي وممارسات التنمية المستدامة. يعمل المشاركون على تحديات بيئية في العالم الحقيقي ويطورون حلولًا مبتكرة لمعالجة تغير المناخ في مجتمعاتهم.' : 'Trained 300 young participants in Dakahlia Governorate on environmental project design and climate solutions. This initiative empowers youth to become environmental leaders by teaching them design thinking methodologies and sustainable development practices. Participants work on real-world environmental challenges and develop innovative solutions to address climate change in their communities.'
    },
    {
      id: 5,
      title: isArabic ? 'المدرب الرئيسي والاستشاري' : 'Master Trainer and Consultant',
      organization: isArabic ? 'اليونيسيف، GIZ' : 'UNICEF, GIZ',
      period: 'Jun 2024 - Present',
      image: Uni,
      description: isArabic ? 'تدريب المدربين على التعليم التقني القائم على الكفاءات وبرامج تطوير مهارات التدريب.' : 'Training trainers on competency-based technical education and training skills development programs.',
      achievements: isArabic ? ['تدريب المدربين', 'التعليم القائم على الكفاءات', 'المهارات التقنية', 'بناء القدرات'] : ['Train the Trainers', 'Competency-Based Education', 'Technical Skills', 'Capacity Building'],
      color: '#ef4444',
      fullDescription: isArabic ? 'تدريب المدربين على التعليم التقني القائم على الكفاءات وبرامج تطوير مهارات التدريب. تركز هذه المبادرة لبناء القدرات على تعزيز مهارات المعلمين والمدربين لتقديم تعليم تقني عالي الجودة. يركز البرنامج على منهجيات التعلم العملي والتطبيقية وتطوير المهارات ذات الصلة بالصناعة لإعداد المتعلمين لسوق العمل الحديث.' : 'Training trainers on competency-based technical education and training skills development programs. This capacity-building initiative focuses on enhancing the skills of educators and trainers to deliver high-quality technical education. The program emphasizes practical, hands-on learning approaches and industry-relevant skills development to prepare learners for the modern workforce.'
    },
    {
      id: 6,
      title: isArabic ? 'مدرب ريادة الأعمال' : 'Entrepreneurship Trainer',
      organization: isArabic ? 'مشروع رaeda - المجلس القومي للنساء' : 'Ra2da Project - National Council for Women',
      period: '2022 - Present',
      image: Ra2eda,
      description: isArabic ? 'مساعدة أكثر من 800 امرأة على بدء مشاريعهن من خلال منهجية نموذج العمل التجاري.' : 'Helped more than 800 women start their businesses through Business Model Canvas methodology.',
      achievements: isArabic ? ['800+ رائد أعمال نسائي', 'تدريب نموذج BMC', 'تمكين المرأة', 'تطوير الأعمال'] : ['800+ Women Entrepreneurs', 'BMC Model Training', 'Women Empowerment', 'Business Development'],
      color: '#ec4899',
      fullDescription: isArabic ? 'مساعدة أكثر من 800 امرأة على بدء مشاريعهن من خلال منهجية نموذج العمل التجاري. يقدم هذا البرنامج تمكين المرأة تدريب ريادة الأعمال الشامل، مع التركيز على التخطيط التجاري وإدارة المالية والوصول إلى السوق. يتلقى المشاركون التوجيه والدعم المستمر لمساعدتهم على إنشاء وتنمية أعمال ناجحة، مما يساهم في التنمية الاقتصادية والمساواة بين الجنسين.' : 'Helped more than 800 women start their businesses through Business Model Canvas methodology. This women empowerment program provides comprehensive entrepreneurship training, focusing on business planning, financial management, and market access. Participants receive mentorship and ongoing support to help them establish and grow successful businesses, contributing to economic development and gender equality.'
    },
    {
      id: 7,
      title: isArabic ? 'مدرب ريادة الأعمال' : 'Entrepreneurship Trainer',
      organization: isArabic ? 'منظمة خير وبركة، مؤسسة بنك مصر' : 'Khair and Baraka Organization, Banque Misr Foundation',
      period: 'Aug 2024 - Present',
      image: Khair,
      description: isArabic ? 'تدريب 18 رائد أعمال في محافظة القاهرة حول كيفية إدارة أعمالهم بعد ترشحهم' : 'Trained 18 entrepreneurs in Cairo Governorate on how to manage their businesses after their nomination',
      achievements: isArabic ? ['18 رائد أعمال مدرّب', '17 مستفيد حصلوا على التمويل', 'تقييم المشاريع', 'لجنة التمويل'] : ['18 Trained Entrepreneurs', '17 Beneficiaries Funded', 'Project Evaluation', 'Funding Committee'],
      color: '#f97316',
      fullDescription: isArabic ? 'تدريب 18 رائد أعمال في محافظة القاهرة حول كيفية إدارة أعمالهم بعد ترشحهم لجنة تقييم المشاريع، وحصل 17 مستفيدًا على التمويل. يركز هذا البرنامج على تطوير مهارات إدارة الأعمال للناشئين وتقديم الدعم التقني اللازم لنجاح مشاريعهم.' : 'Trained 18 entrepreneurs in Cairo Governorate on how to manage their businesses after their nomination to the project evaluation committee, 17 beneficiaries received their funding. This program focuses on developing business management skills for startups and providing the necessary technical support for their project success.'
    },
    {
      id: 8,
      title: isArabic ? 'المدرب الرئيسي والاستشاري' : 'Master trainer and Consultant',
      organization: isArabic ? 'اليونيسيف، GIZ' : 'UNICEF, GIZ',
      period: 'Jun 2024 - Present',
      image: Uni,
      description: isArabic ? 'تدريب المدربين على مهارات التدريب والتعليم الفني القائم على الكفاءات' : 'Train the trainers on training skills and technical education based on competency organization',
      achievements: isArabic ? ['تطوير مهارات المدربين', 'التعليم القائم على الكفاءات', 'التدريب التقني', 'بناء القدرات'] : ['Train the Trainers', 'Competency-Based Education', 'Technical Training', 'Capacity Building'],
      color: '#06b6d4',
      fullDescription: isArabic ? 'تدريب المدربين على مهارات التدريب والتعليم الفني القائم على الكفاءات التنظيمية. يركز هذا البرنامج على تعزيز قدرات المدربين من خلال توفير مهارات متقدمة في التدريب والتعليم الفني.' : 'Train the trainers on training skills and technical education based on competency organization. This program focuses on enhancing trainers\' capacities by providing advanced skills in training and technical education.'
    },
    {
      id: 9,
      title: isArabic ? 'مدرب ريادة الأعمال' : 'Entrepreneurship Trainer',
      organization: isArabic ? 'SYOB- IECD' : 'SYOB- IECD',
      period: 'Feb 2024 - Present',
      image: Soyd,
      description: isArabic ? 'تدريب رواد الأعمال على دراسة الجدوى وكيفية إدارة أعمالهم بأدوات فعالة' : 'Train entrepreneurs on a feasibility study and how to manage their business with effective tools',
      achievements: isArabic ? ['دراسة الجدوى', 'أدوات إدارة الأعمال', 'التخطيط الاستراتيجي', 'التمويل'] : ['Feasibility Study', 'Business Management Tools', 'Strategic Planning', 'Financing'],
      color: '#8b5cf6',
      fullDescription: isArabic ? 'تدريب رواد الأعمال على دراسة الجدوى وكيفية إدارة أعمالهم بأدوات فعالة. يوفر هذا البرنامج مهارات عملية للناشئين لمساعدتهم في تطوير خطط عمل قوية ومدروسة.' : 'Train entrepreneurs on a feasibility study and how to manage their business with effective tools. This program provides practical skills for entrepreneurs to help them develop strong and well-researched business plans.'
    },
    {
      id: 10,
      title: isArabic ? 'مدرب المدربين' : 'Trainer of Trainers',
      organization: isArabic ? 'DAWWIE- EMYS' : 'DAWWIE- EMYS',
      period: '2023 - Present',
      image: DAWWIE,
      description: isArabic ? 'تدريب المدربين من وزارات الشباب والرياضة والsolidarity الاجتماعية' : 'Train the trainers from the ministry of youth and sports (EMYS) and the ministry of social solidarity (MOSS) on DAWWIE program',
      achievements: isArabic ? ['برنامج DAWWIE', 'وزارة الشباب', 'وزارة solidarity الاجتماعية', 'تطوير المدربين'] : ['DAWWIE Program', 'Ministry of Youth', 'Ministry of Social Solidarity', 'Trainer Development'],
      color: '#ec4899',
      fullDescription: isArabic ? 'تدريب المدربين من وزارات الشباب والرياضة والsolidarity الاجتماعية على برنامج DAWWIE. يركز هذا البرنامج على تطوير مهارات المدربين في مجال ريادة الأعمال والتدريب.' : 'Train the trainers from the ministry of youth and sports (EMYS) and the ministry of social solidarity (MOSS) on DAWWIE program. This program focuses on developing trainers\' skills in entrepreneurship and training.'
    },
    {
      id: 12,
      title: isArabic ? 'مدرب قضايا السكان' : 'Population Issues Trainer',
      organization: isArabic ? 'صندوق الأمم المتحدة للسكان' : 'UNDPF',
      period: '2021 - Present',
      image: UNFPA,
      description: isArabic ? 'رفع الوعي لدى الشباب من خلال 30 جلسة تدريبية حول قضايا السكان والمجتمعية' : 'Raise youth awareness through 30 training sessions on population and societal issues: harassment, FGM, gender-based violence and child marriage',
      achievements: isArabic ? ['30 جلسة تدريبية', 'قضايا السكان', 'العنف القائم على النوع', 'زواج الأطفال'] : ['30 Training Sessions', 'Population Issues', 'Gender-Based Violence', 'Child Marriage'],
      color: '#f59e0b',
      fullDescription: isArabic ? 'رفع الوعي لدى الشباب من خلال 30 جلسة تدريبية حول قضايا السكان والمجتمعية مثل التحرش، والختان، والعنف القائم على النوع والجنس، وزواج الأطفال. يهدف هذا البرنامج إلى تعزيز الوعي المجتمعي حول القضايا المهمة.' : 'Raise youth awareness through 30 training sessions on population and societal issues: harassment, FGM, gender-based violence and child marriage. This program aims to enhance community awareness on important issues.'
    },
    {
      id: 13,
      title: isArabic ? 'مستشار رواد الأعمال' : 'Entrepreneurs Consultant',
      organization: isArabic ? 'منصة كياني، مكتب رئيس الوزراء' : 'KAYANI platform, Prime Minister\'s Office',
      period: '2021 - Present',
      image: KAYANI,
      description: isArabic ? 'الرد على الاستفسارات المتعلقة بالريادة وشركات الأعمال الصغيرة' : 'Respond to inquiries related to entrepreneurship and small business',
      achievements: isArabic ? ['الاستشارات', 'الريادة', 'الأعمال الصغيرة', 'الدعم الفني'] : ['Consulting', 'Entrepreneurship', 'Small Business', 'Technical Support'],
      color: '#ef4444',
      fullDescription: isArabic ? 'الرد على الاستفسارات المتعلقة بالريادة وشركات الأعمال الصغيرة. يقدم هذا البرنامج دعماً فنياً وконсультات للمشروعات الناشئة.' : 'Respond to inquiries related to entrepreneurship and small business. This program provides technical support and consultations for startups.'
    },
    {
      id: 14,
      title: isArabic ? 'مدرب ريادة الأعمال المعتمد' : 'Certified Entrepreneurship Trainer',
      organization: isArabic ? 'SIYB- ILO' : 'SIYB- ILO',
      period: '2019 - Present',
      image: SIYB,
      description: isArabic ? 'تدريب أكثر من 300 رائد أعمال على برنامجين: إنشاء مشروعك، بدء مشروعك' : 'Trained more than 300 male and female entrepreneurs on 2 program; generate your business (GYB), start your business ( SYB) Reached many success stories from beneficiaries',
      achievements: isArabic ? ['300+ رائد أعمال', 'برنامج GYB', 'برنامج SYB', 'قصص نجاح'] : ['300+ Entrepreneurs', 'GYB Program', 'SYB Program', 'Success Stories'],
      color: '#3b82f6',
      fullDescription: isArabic ? 'تدريب أكثر من 300 رائد أعمال ذكور وإناث على برنامجين: إنشاء مشروعك (GYB)، بدء مشروعك (SYB). حقق البرنامج العديد من قصص النجاح من المستفيدين.' : 'Trained more than 300 male and female entrepreneurs on 2 program; generate your business (GYB), start your business ( SYB) Reached many success stories from beneficiaries.'
    },
    {
      id: 15,
      title: isArabic ? 'مدرب المدربين' : 'Trainer of trainers at EMYS, UNICEF',
      period: '2019 - Present',
      organization: isArabic ? 'EOYS اليونيسيف' : 'EOYS, UNICEF',
      image: EYMS,
      description: isArabic ? 'تدريب المدربين في محافظات شمال سيناء، دمياط، بني سويف، المنيا، المنوفية والقليوبية على المهارات اللينة' : 'Train trainers in the governorates of north Sinai, Damietta, Beni suef, Minya, Menoufia and Qalyubia on soft skills',
      achievements: isArabic ? ['6 محافظات', 'المهارات اللينة', 'تطوير المدربين', 'التدريب المتعدد المحافظات'] : ['6 Governorates', 'Soft Skills', 'Trainer Development', 'Multi-Governorate Training'],
      color: '#8b5cf6',
      fullDescription: isArabic ? 'تدريب المدربين في محافظات شمال سيناء، دمياط، بني سويف، المنيا، المنوفية والقليوبية على المهارات اللينة. يهدف هذا البرنامج إلى تطوير قدرات المدربين في عدة محافظات.' : 'Train trainers in the governorates of north Sinai, Damietta, Beni suef, Minya, Menoufia and Qalyubia on soft skills. This program aims to develop trainers\' capacities in multiple governorates.'
    },
    {
      id: 16,
      title: isArabic ? 'مدرب معتمد' : 'Certified Trainer',
      organization: isArabic ? 'البنك المركزي المصري' : 'Central Bank of Egypt',
      period: '2017 - Present',
      image: CBE,
      description: isArabic ? 'تدريب رواد الأعمال على الأعمال الصغيرة وتقديم الدعم الفني لهم' : 'Train entrepreneurs on a small business and provide technical support for them',
      achievements: isArabic ? ['الأعمال الصغيرة', 'الدعم الفني', 'ريادة الأعمال', 'التدريب المتخصص'] : ['Small Business', 'Technical Support', 'Entrepreneurship', 'Specialized Training'],
      color: '#f97316',
      fullDescription: isArabic ? 'تدريب رواد الأعمال على الأعمال الصغيرة وتقديم الدعم الفني لهم. يوفر هذا البرنامج تدريباً متخصصاً ودعماً فنياً للناشئين في مجال الأعمال الصغيرة.' : 'Train entrepreneurs on a small business and provide technical support for them. This program provides specialized training and technical support for startups in the small business sector.'
    },
    {
      id: 17,
      title: isArabic ? 'مهارات لينة، مهارات القابلية للتوظيف وريادة الأعمال المدرب' : 'Soft Skills, Employability Skills and Entrepreneurship Trainer',
      organization: isArabic ? 'مشوار في EOYS' : 'Meshwary at EOYS',
      period: '2015 - Present',
      image: EYMS,
      description: isArabic ? 'تدريب حوالي 9000 مستفيد في المهارات اللينة، مهارات القابلية للتوظيف وريادة الأعمال' : 'Approx. 9000 beneficiaries have been trained in soft skills, employability skills and entrepreneurship skills in this program so far',
      achievements: isArabic ? ['9000 مستفيد', 'المهارات اللينة', 'قابلية التوظيف', 'ريادة الأعمال'] : ['9000 Beneficiaries', 'Soft Skills', 'Employability Skills', 'Entrepreneurship'],
      color: '#10b981',
      fullDescription: isArabic ? 'تدريب حوالي 9000 مستفيد في المهارات اللينة، مهارات القابلية للتوظيف وريادة الأعمال في هذا البرنامج حتى الآن. يهدف هذا البرنامج الطموح إلى تطوير المهارات الأساسية للشباب.' : 'Approx. 9000 beneficiaries have been trained in soft skills, employability skills and entrepreneurship skills in this program so far. This ambitious program aims to develop core skills for youth.'
    },
    {
      id: 18,
      title: isArabic ? 'مدرب مهني' : 'Career coach',
      organization: isArabic ? 'برنامج مشوار في EMYS' : 'Meshwary Program at EMYS',
      period: '2015 - Present',
      image: Meshwary,
      description: isArabic ? 'مساعدة حوالي 6000 مستفيد لمعرفة مسارهم المهني الصحيح من خلال جلسات فردية' : 'Helped approx. 6000 beneficiaries know their right career path through one to one session, used John Holland, wheel of life, motivation skills, self and labor market awareness tools',
      achievements: isArabic ? ['6000 مستفيد', 'John Holland', 'عجلة الحياة', 'مهارات التحفيز'] : ['6000 Beneficiaries', 'John Holland', 'Wheel of Life', 'Motivation Skills'],
      color: '#06b6d4',
      fullDescription: isArabic ? 'مساعدة حوالي 6000 مستفيد لمعرفة مسارهم المهني الصحيح من خلال جلسات فردية، باستخدام أدوات John Holland، وعجلة الحياة، ومهارات التحفيز، والوعي الذاتي وأدوات الوعي بسوق العمل.' : 'Helped approx. 6000 beneficiaries know their right career path through one to one session, used John Holland, wheel of life, motivation skills, self and labor market awareness tools.'
    }
  ];



  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  // Format numbers with K+ notation
  const formatNumber = (num) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K+`;
    }
    return num.toString();
  };

  return (
    <section id="experience"  className={`experience-section ${theme}`} dir={currentIsArabic ? 'rtl' : 'ltr'}>
      <div className="experience-container">
        {/* Section Header */}
        <div className="experience-header">
          <h2 className="experience-title">{t.experienceTitle}</h2>
          <p className="experience-subtitle">{t.experienceSubtitle}</p>
        </div>

        {/* Experience Grid */}
        <div className="experience-grid">
          {experiences.map((exp) => (
            <div key={exp.id} className="experience-card">
              <div className="card-image-container">
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="card-image"
                  loading="lazy"
                />
                <div className="card-overlay"></div>
                <div className="period-badge">
                  {exp.period.includes('Present') ? 
                    exp.period.replace('Present', t.present) : 
                    exp.period
                  }
                </div>
              </div>
              
              <div className="card-content">
                <h3 className="card-title">{exp.title}</h3>
                
                <div className="card-organization">
                  <svg width="20" height="20" className="org-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-4v2h4v-2zm0 4h-4v2h4v-2z"/>
                  </svg>
                  {exp.organization}
                </div>
                
                <p className="card-description">
                  {expandedCard === exp.id ? exp.fullDescription : exp.description}
                </p>
                
                
                
                <button className="view-details-btn" onClick={() => toggleExpand(exp.id)}>
                  {expandedCard === exp.id ? t.viewLess : t.viewMore}
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" style={{ marginLeft: '0.5rem', transform: expandedCard === exp.id ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Summary */}
        <div className="impact-summary" ref={impactRef}>
          <h3 className="impact-title">{t.impactTitle}</h3>
          <div className="impact-grid">
            <div className="impact-item">
              <div className="impact-number">{formatNumber(counts.beneficiaries)}</div>
              <p className="impact-label">{t.beneficiaries}</p>
            </div>
            <div className="impact-item">
              <div className="impact-number">{counts.governorates}</div>
              <p className="impact-label">{t.governorates}</p>
            </div>
            <div className="impact-item">
              <div className="impact-number">{counts.projects}+</div>
              <p className="impact-label">{t.projects}</p>
            </div>
            <div className="impact-item">
              <div className="impact-number">{counts.yearsExperience}+</div>
              <p className="impact-label">{t.yearsExperience}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;