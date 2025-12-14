import React, { useState, useEffect, useRef } from 'react';
import './Trainings.css'; // Import the CSS file
import { useTheme } from './useTheme';
import certificate1 from "../assets/Certifact 1.jpg";
import certificate2 from "../assets/Certifact 2.jpg";
import certificate3 from "../assets/Certifact 3.jpg";
import certificate5 from "../assets/Certifact 5.jpg";
import certificate6 from "../assets/Certifact 6.jpg";
import certificate7 from "../assets/Certifact 7.jpg";
import certificate8 from "../assets/Certifact 8.jpg";
import certificate9 from "../assets/Certifact 9.jpg";
import certificate10 from "../assets/Certifact 10.jpg";
import certificate11 from "../assets/Certifact 11.jpg";
import certificate12 from "../assets/Certifact 12.jpg";
import certificate13 from "../assets/cert13.jpg";
import certificate14 from "../assets/Certifact 14.jpg";
import certificate15 from "../assets/Certifact 15.jpg";


const TrainingsSection = ({ isArabic: initialIsArabic }) => {
  const [isArabic, setIsArabic] = useState(initialIsArabic || false);
  const [selectedTag, setSelectedTag] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);
  const [showCertificate, setShowCertificate] = useState(null); // For certificate modal
  const { theme } = useTheme();
  const [counts, setCounts] = useState({
    trainings: 0,
    hours: 0,
    certifications: 0
  });
  const statsRef = useRef(null);
  const hasCounted = useRef(false);

  // Listen for language changes from navbar
  useEffect(() => {
    const handleLanguageChange = (event) => {
      setIsArabic(event.detail.isArabic);
    };
    
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  // Update state when prop changes
  useEffect(() => {
    setIsArabic(initialIsArabic || false);
  }, [initialIsArabic]);

  const translations = {
    en: {
      trainingsTitle: 'Professional Training & Certifications',
      subtitle: 'Continuous Learning & Professional Development',
      filterAll: 'All',
      hours: 'Hours',
      organization: 'Organization',
      period: 'Period',
      viewMore: 'View Certificate',
      loadMore: 'Load More',
      showLess: 'Show Less',
      totalTrainings: 'Trainings',
      totalHours: 'Hours',
      certifications: 'Certifications'
    },
    ar: {
      trainingsTitle: 'التدريبات والشهادات المهنية',
      subtitle: 'التعلم المستمر والتطوير المهني',
      filterAll: 'الكل',
      hours: 'ساعة',
      organization: 'المؤسسة',
      period: 'الفترة',
      viewMore: 'عرض الشهادة',
      loadMore: 'عرض المزيد',
      showLess: 'عرض أقل',
      totalTrainings: 'التدريبات',
      totalHours: 'الساعات',
      certifications: 'الشهادات'
    }
  };

  const trainings = [
    {
      id: "t01",
      title: isArabic ? "تدريب المدربين (TOT) - رقمنة عملك" : "Training of Trainers (TOT) — Digitalize Your Business",
      organization: isArabic ? "منظمة العمل الدولية" : "ILO",
      date: "2024-06-01",
      period: isArabic ? "1–6 يونيو 2024" : "1–6 June 2024",
      hours: 50,
      tags: isArabic ? ["TOT", "الرقمنة", "ريادة الأعمال"] : ["TOT","Digitalization","Entrepreneurship"],
      notes: isArabic ? "تدريب المدربين على أدوات الأعمال الرقمية واستراتيجيات النمو عبر الإنترنت." : "Train the trainers on digital business tools and online growth strategies.",
      certificateImage: certificate1 ,
      color: "#3b82f6"
    },
    {
      id: "t02",
      title: isArabic ? "تدريب المدربين (SYOB & BMT)" : "Training of trainers (SYOB & BMT)",
      organization: isArabic ? "IECD" : "IECD",
      date: "2024-02-12",
      period: isArabic ? "12–15 فبراير 2024" : "12–15 Feb 2024",
      hours: 30,
      tags: isArabic ? ["TOT", "SYOB", "إدارة الأعمال"] : ["TOT","SYOB","Business Management"],
      notes: isArabic ? "مناهج ابدأ عملك الخاص وأساسيات الإدارة." : "Start Your Own Business curriculum & management basics.",
      certificateImage: certificate2,
      color: "#10b981"
    },
    {
      id: "t03",
      title: isArabic ? "تدريب ميسر نادي البحث عن عمل" : "Training for Facilitator of Job Search Club",
      organization: isArabic ? "منظمة العمل الدولية" : "ILO",
      date: "2023-01-01",
      period: "2023",
      hours: 40,
      tags: isArabic ? ["التسهيل", "قابلية التوظيف"] : ["Facilitation","Employability"],
      notes: isArabic ? "مهارات الميسر لنوادي البحث عن عمل." : "Facilitator skills for job search clubs.",
      certificateImage: null,
      color: "#06b6d4"
    },
    {
      id: "t04",
      title: isArabic ? "تدريب المدربين - برنامج الوعي السكاني" : "Training of Trainers — Population Awareness Program",
      organization: isArabic ? "UNFPA" : "UNFPA",
      date: "2022-01-01",
      period: "2022",
      hours: 35,
      tags: isArabic ? ["TOT", "الوعي السكاني"] : ["TOT","Population Awareness"],
      notes: isArabic ? "الوعي بالقضايا الاجتماعية: التحرش، ختان الإناث، زواج الأطفال." : "Awareness on social issues: harassment, FGM, child marriage.",
      certificateImage: certificate3,
      color: "#f59e0b"
    },
    {
      id: "t05",
      title: isArabic ? "TOT مجدد - GYB & SYB" : "TOT Refresher — GYB & SYB",
      organization: isArabic ? "منظمة العمل الدولية" : "ILO",
      date: "2021-12-01",
      period: isArabic ? "ديسمبر 2021" : "Dec 2021",
      hours: 25,
      tags: isArabic ? ["TOT", "GYB", "SYB"] : ["TOT","GYB","SYB"],
      notes: isArabic ? "دورة مجددة لإنشاء عملك / ابدأ عملك الخاص." : "Refresher for Generate Your Business / Start Your Business.",
      certificateImage: certificate5,
      color: "#ef4444"
    },
    {
      id: "t06",
      title: isArabic ? "تدريب المدربين - التوجيه المهني" : "Training of Trainers — Career Guidance",
      organization: isArabic ? "وزارة الشباب والرياضة - اليونيسيف" : "MOYS – UNICEF",
      date: "2019-01-01",
      period: "2019",
      hours: 45,
      tags: isArabic ? ["TOT", "التوجيه المهني"] : ["TOT","Career Guidance"],
      notes: isArabic ? "تدريب المدربين في المحافظات على التوجيه المهني." : "Training trainers across governorates on career guidance.",
      certificateImage: certificate6,
      color: "#8b5cf6"
    },
    {
      id: "t07",
      title: isArabic ? "تدريب المدربين الرئيسيين (المهارات الناعمة وريادة الأعمال)" : "Training for Master Trainers (Soft Skills & Entrepreneurship)",
      organization: isArabic ? "وزارة الشباب والرياضة - اليونيسيف" : "MOYS – UNICEF",
      date: "2019-01-01",
      period: "2019",
      hours: 60,
      tags: isArabic ? ["المدرب الرئيسي", "المهارات الناعمة"] : ["Master Trainer","Soft Skills"],
      notes: isArabic ? "برنامج المدرب الرئيسي للمهارات الناعمة وريادة الأعمال." : "Master trainer program for soft skills and entrepreneurship.",
      certificateImage: certificate7,
      color: "#14b8a6"
    },
    {
      id: "t08",
      title: isArabic ? "SIYB - ابدأ وطور عملك (TOT)" : "SIYB — Start and Improve Your Business (TOT)",
      organization: isArabic ? "منظمة العمل الدولية" : "ILO",
      date: "2019-01-01",
      period: isArabic ? "يناير 2019" : "Jan 2019",
      hours: 45,
      tags: isArabic ? ["TOT", "SIYB"] : ["TOT","SIYB"],
      notes: isArabic ? "تدريب المدربين لبدء وتطوير عملك." : "Start and Improve Your Business training of trainers.",
      certificateImage: certificate8,
      color: "#ec4899"
    },
    {
      id: "t09",
      title: isArabic ? "خدمات الدعم للمؤسسات الصغيرة والمتوسطة (TOT)" : "Support Services for SMEs (TOT)",
      organization: isArabic ? "المعهد المصرفي المصري" : "Egyptian Banking Institute",
      date: "2017-10-13",
      period: isArabic ? "13–14 أكتوبر 2017" : "13–14 Oct 2017",
      hours: 16,
      tags: isArabic ? ["TOT", "المؤسسات الصغيرة والمتوسطة"] : ["TOT","SMEs"],
      notes: isArabic ? "خدمات الدعم للمؤسسات الصغيرة والمتوسطة." : "Support services for small & medium enterprises.",
      certificateImage: certificate9,
      color: "#f97316"
    },
    {
      id: "t10",
      title: isArabic ? "خطة العمل (TOT)" : "Business Plan (TOT)",
      organization: isArabic ? "المعهد المصرفي المصري" : "Egyptian Banking Institute",
      date: "2017-04-28",
      period: isArabic ? "28 أبريل – 1 مايو 2017" : "28 Apr – 1 May 2017",
      hours: 32,
      tags: isArabic ? ["TOT", "خطة العمل"] : ["TOT","Business Plan"],
      notes: isArabic ? "إعداد وتقديم خطة العمل وتقييمها." : "Business plan preparation & evaluation.",
      certificateImage: certificate10,
      color: "#84cc16"
    },
    {
      id: "t11",
      title: isArabic ? "بناء منهج عملك التجاري" : "Build your Business curriculum",
      organization: isArabic ? "وزارة الشباب والرياضة - مايكروسوفت" : "MOYS – Microsoft",
      date: "2016-02-05",
      period: isArabic ? "5–9 فبراير 2016" : "5–9 Feb 2016",
      hours: 25,
      tags: isArabic ? ["ريادة الأعمال", "المنهج"] : ["Entrepreneurship","Curriculum"],
      notes: isArabic ? "تطوير منهج الأعمال بالشراكة مع مايكروسوفت." : "Business curriculum development with Microsoft partnership.",
      certificateImage: certificate11,
      color: "#06b6d4"
    },
    {
      id: "t12",
      title: isArabic ? "TOT (المهارات الناعمة وريادة الأعمال)" : "TOT (Soft Skills & Entrepreneurship)",
      organization: isArabic ? "وزارة الشباب والرياضة - اليونيسيف" : "MOYS – UNICEF",
      date: "2015-05-01",
      period: isArabic ? "مايو 2015" : "May 2015",
      hours: 108,
      tags: isArabic ? ["TOT", "المهارات الناعمة", "ريادة الأعمال"] : ["TOT","Soft Skills","Entrepreneurship"],
      notes: isArabic ? "تدريب مكثف للمهارات الناعمة وريادة الأعمال." : "Extensive training for soft skills and entrepreneurship.",
      certificateImage: certificate12,
      color: "#3b82f6"
    },
    {
      id: "t13",
      title: isArabic ? "دورة تطوير المهارات الإدارية والتقنية (الإدارات)" : "Course for Developing Admin & Technical Skills (Directorate)",
      organization: isArabic ? "وزارة الشباب والرياضة (مشروع التدريب الوطني)" : "MOYS (National Training Project)",
      date: "2014-01-01",
      period: "2014–2016",
      hours: 75,
      tags: isArabic ? ["إداري", "تقني"] : ["Admin","Technical"],
      notes: isArabic ? "مشروع متعدد السنوات لموظفي الإدارات." : "Multi-year project for directorate employees.",
      certificateImage: certificate13,
      color: "#64748b"
    },
    {
  id: "t14",
  title: isArabic 
    ? "تدريب المدربين (TOT) في برنامج ريادة الأعمال للنساء - رابحة" 
    : "Training of Trainers (TOT) on Rabeha’s Women’s Entrepreneurship Program, AUC",
  organization: isArabic 
    ? "الجامعة الأمريكية بالقاهرة (AUC)" 
    : "AUC",
  date: "2024-10-01",
  period: isArabic ? "أكتوبر 2024" : "October 2024",
  hours: 25,
  tags: isArabic ? ["TOT", "ريادة الأعمال", "رابحة"] : ["TOT", "Entrepreneurship", "Rabeha"],
  notes: isArabic 
    ? "برنامج لتدريب المدربين ضمن مبادرة رابحة لدعم رائدات الأعمال، بتنظيم من الجامعة الأمريكية بالقاهرة." 
    : "A training program under Rabeha’s initiative to empower women entrepreneurs, organized by AUC.",
  certificateImage: certificate14,
  color: "#3b82f6"
},
{
  id: "t15",
  title: isArabic 
    ? "اعتماد كممارس توجيه مهني من المنظمة العربية للتطوير المهني" 
    : "Certified Career Coaching Practitioner – Arab Professional Development Organization",
  organization: isArabic 
    ? "المنظمة العربية للتطوير المهني" 
    : "Arab Professional Development Organization",
  date: "2024-06-01",
  period: isArabic ? "يونيو 2024" : "June 2024",
  hours: 50,
  tags: isArabic ? ["توجيه مهني", "تنمية مهنية"] : ["Career Coaching", "Professional Development"],
  notes: isArabic 
    ? "اعتماد رسمي كممارس توجيه مهني بعد إتمام برنامج تدريبي مكثف في الإرشاد والتطوير المهني." 
    : "Official certification as a Career Coaching Practitioner after completing an intensive professional development program.",
  certificateImage: certificate15,
  color: "#10b981"
}

  
  ];

  const currentLang = isArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  const allTags = ['All', ...new Set(trainings.flatMap(training => training.tags))];
  
  const filteredTrainings = selectedTag === 'All' 
    ? trainings 
    : trainings.filter(training => training.tags.includes(selectedTag));
  
  const visibleTrainings = filteredTrainings.slice(0, visibleCount);
  
  const totalHours = trainings.reduce((sum, training) => sum + (training.hours || 0), 0);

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

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  const animateCounts = () => {
    const targets = {
      trainings: trainings.length,
      hours: totalHours,
      certifications: trainings.length
    };

    const duration = 1000; // 1 second
    const frameDuration = 1000 / 60; // ~60fps
    const totalFrames = Math.round(duration / frameDuration);

    const increment = {
      trainings: targets.trainings / totalFrames,
      hours: targets.hours / totalFrames,
      certifications: targets.certifications / totalFrames
    };

    let currentFrame = 0;
    const timer = setInterval(() => {
      currentFrame++;
      
      setCounts({
        trainings: Math.min(Math.ceil(increment.trainings * currentFrame), targets.trainings),
        hours: Math.min(Math.ceil(increment.hours * currentFrame), targets.hours),
        certifications: Math.min(Math.ceil(increment.certifications * currentFrame), targets.certifications)
      });

      if (currentFrame === totalFrames) {
        clearInterval(timer);
        // Ensure final values are exact
        setCounts(targets);
      }
    }, frameDuration);
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, filteredTrainings.length));
  };

  const handleShowLess = () => {
    setVisibleCount(6);
  };

  const handleViewCertificate = (training) => {
    setShowCertificate(training);
  };

  return (
    <section className={`trainings-section ${theme}`} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="container">
        <div className="header-wrapper">
          <h2 className="main-title">{t.trainingsTitle}</h2>
          <p className="subtitle">{t.subtitle}</p>
          
          <div className="stats-wrapper" ref={statsRef}>
            <div className="stat-box">
              <span className="stat-value">{counts.trainings}</span>
              <span className="stat-text">{t.totalTrainings}</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{counts.hours}+</span>
              <span className="stat-text">{t.totalHours}</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{counts.certifications}</span>
              <span className="stat-text">{t.certifications}</span>
            </div>
          </div>
        </div>

        <div className="filter-section">
          <div className="filter-grid">
            {allTags.map((tag) => (
              <button
                key={tag}
                className={`filter-btn ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                {tag === 'All' ? t.filterAll : tag}
              </button>
            ))}
          </div>
        </div>

        <div className="cards-grid">
          {visibleTrainings.map((training) => (
            <div 
              key={training.id} 
              className="training-card"
              style={{ '--card-accent': training.color }}
            >
              <div className="card-top">
                <div className="card-content">
                  <h3 className="card-title">{training.title}</h3>
                  <div className="card-org">{training.organization}</div>
                  <div className="card-period">
                    <svg width="16" height="16" fill="currentColor" className="period-icon" viewBox="0 0 16 16" style={{ marginRight: '0.5rem', verticalAlign: 'text-bottom' }}>
                      <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" fillRule="evenodd"/>
                    </svg>
                    {training.period}
                  </div>
                </div>
                <div className="card-badge">
                  {training.hours && (
                    <div className="hours-tag">
                      {training.hours} {t.hours}
                    </div>
                  )}
                </div>
              </div>

              <p className="card-desc">{training.notes}</p>
              
              <div className="tags-row">
                {training.tags.map((tag, idx) => (
                  <span key={idx} className="tag-item">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="card-footer">
                <button className="cert-btn" onClick={() => handleViewCertificate(training)}>
                  {t.viewMore}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTrainings.length > visibleCount && (
          <div className="load-section">
            <button className="load-btn" onClick={handleLoadMore}>
              {t.loadMore}
            </button>
          </div>
        )}

        {visibleCount > 6 && filteredTrainings.length <= visibleCount && (
          <div className="load-section">
            <button className="load-btn" onClick={handleShowLess}>
              {t.showLess}
            </button>
          </div>
        )}
      </div>

      {/* Certificate Modal */}
     {showCertificate && (
  <div 
    className="certificate-modal-overlay" 
    onClick={() => setShowCertificate(null)}
  >
    <div 
      className="certificate-modal-content" 
      onClick={(e) => e.stopPropagation()}
      dir={isArabic ? "rtl" : "ltr"} // دعم اللغة العربية
    >
      <button 
        className="close-btn" 
        onClick={() => setShowCertificate(null)}
      >
        ×
      </button>

      <h2 className="certificate-title">{showCertificate.title}</h2>

      <div className="certificate-details">
        <p><strong>{t.organization}:</strong> {showCertificate.organization}</p>
        <p><strong>{t.period}:</strong> {showCertificate.period}</p>
        <p><strong>{t.hours}:</strong> {showCertificate.hours}</p>
      </div>

      <div className="certificate-placeholder">
        {showCertificate.certificateImage ? (
          <img 
            src={showCertificate.certificateImage} 
            alt={showCertificate.title} 
            className="certificate-image"
          />
        ) : (
          <div className="certificate-image-placeholder">
            <p>{isArabic ? "الشهادة غير متوفرة" : "Certificate not available"}</p>
          </div>
        )}
      </div>
    </div>
  </div>
)}

    </section>
  );
};

export default TrainingsSection;