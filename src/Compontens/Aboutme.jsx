import React, { useState, useEffect, useRef } from 'react';
import omarImg from "../assets/OmarGaber.jpg";
import CV1 from "../assets/cv1.png";
import CV2 from "../assets/cv2.png";
import CV3 from "../assets/cv3.png";
import { Link } from "react-router-dom";
import './Aboutme.css';
import { useTheme } from './useTheme';

const AboutSection = ({isArabic = false }) => {
   const [currentIsArabic, setCurrentIsArabic] = useState(isArabic);
  const [counts, setCounts] = useState({
    experience: 0,
    beneficiaries: 0,
    governorates: 0,
    institutions: 0
  });
  const [showCV, setShowCV] = useState(false);
  const { theme } = useTheme();
  const statsRef = useRef(null);
  const hasCounted = useRef(false);

  // Listen for language changes from navbar
  useEffect(() => {
      const handleLanguageChange = (event) => {
        setCurrentIsArabic(event.detail.isArabic);
      };
    
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);
 useEffect(() => {
      setCurrentIsArabic(isArabic);
    }, [isArabic]);

  // Listen for theme changes and apply styles like navbar
  useEffect(() => {
    const root = document.documentElement.style;
    
    // Apply theme styles similar to navbar
    if (theme === 'dark') {
      // Dark theme styles
      root.setProperty('--about-bg', '#0f172a');
      root.setProperty('--about-text', '#f8fafc');
      root.setProperty('--about-card-bg', '#1e293b');
      root.setProperty('--about-border', '#334155');
      root.setProperty('--about-skill-bg', 'rgba(59, 130, 246, 0.1)');
      root.setProperty('--about-skill-hover', 'rgba(59, 130, 246, 0.2)');
      root.setProperty('--about-stat-label', '#cbd5e1');
    } else {
      // Light theme styles
      root.setProperty('--about-bg', '#f8fafc');
      root.setProperty('--about-text', '#0f172a');
      root.setProperty('--about-card-bg', '#ffffff');
      root.setProperty('--about-border', '#e2e8f0');
      root.setProperty('--about-skill-bg', 'rgba(59, 130, 246, 0.1)');
      root.setProperty('--about-skill-hover', 'rgba(59, 130, 246, 0.2)');
      root.setProperty('--about-stat-label', '#64748b');
    }
  }, [theme]);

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
      experience: 10,
      beneficiaries: 20000,
      governorates: 23,
      institutions: 11
    };

    const duration = 1000; // 1 second
    const frameDuration = 1000 / 60; // ~60fps
    const totalFrames = Math.round(duration / frameDuration);

    const increment = {
      experience: targets.experience / totalFrames,
      beneficiaries: targets.beneficiaries / totalFrames,
      governorates: targets.governorates / totalFrames,
      institutions: targets.institutions / totalFrames
    };

    let currentFrame = 0;
    const timer = setInterval(() => {
      currentFrame++;
      
      setCounts({
        experience: Math.min(Math.ceil(increment.experience * currentFrame), targets.experience),
        beneficiaries: Math.min(Math.ceil(increment.beneficiaries * currentFrame), targets.beneficiaries),
        governorates: Math.min(Math.ceil(increment.governorates * currentFrame), targets.governorates),
        institutions: Math.min(Math.ceil(increment.institutions * currentFrame), targets.institutions)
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
      aboutTitle: 'About Me',
      name: 'Omar Gaber',
      title: 'Certified Career Coach & Entrepreneurship Trainer',
      description: 'Professional with 10 years of experience in training. Helping 11 ministries, government institutions and INGO\'s to enhance their outcomes. Trained approx. 20,000 beneficiaries from 23 governorates on small and micro enterprises, financial inclusion and soft skills. Skilled in coaching, training, facilitation, public relation and expert in applying learning principles. Seeking a chance to inspire and enhance the potential young people.',
      experience: '10+ Years Experience',
      beneficiaries: '20K+ Beneficiaries Trained',
      governorates: '23 Governorates Covered',
      institutions: '11 Ministries & INGOs',
      skills: 'Core Expertise',
      skillsList: [
        {name:'Career Coaching ', path:'/experience'},
        {name:'Entrepreneurship Training', path:'/experience'},
        {name:'Financial Inclusion', path:'/experience'},
        {name:'Soft Skills Development', path:'/experience'},
        {name:'Public Relations', path:'/experience'},
        {name:'Learning Facilitation', path:'/experience'}
      ],
      viewCV: 'View CV'
    },
    ar: {
      aboutTitle: 'نبذة عني',
      name: 'عمر جابر',
      title: 'مدرب معتمد للتطوير المهني وريادة الأعمال',
      description: 'محترف بخبرة 10 سنوات في التدريب. ساعدت 11 وزارة ومؤسسة حكومية ومنظمة دولية غير حكومية لتعزيز نتائجهم. درّبت حوالي 20,000 مستفيد من 23 محافظة على المشاريع الصغيرة والمتناهية الصغر والشمول المالي والمهارات الناعمة. ماهر في التدريب والتيسير والعلاقات العامة وخبير في تطبيق مبادئ التعلم. أسعى للحصول على فرصة لإلهام وتعزيز إمكانات الشباب.',
      experience: '+10 سنوات خبرة',
      beneficiaries: '+20 ألف متدرب',
      governorates: '23 محافظة',
      institutions: '11 وزارة ومنظمة',
      skills: 'الخبرات الأساسية',
      skillsList: [
        {name:'التدريب المهني', path:'/experience'},
        {name:'تدريب ريادة الأعمال', path:'/experience'},
        {name:'الشمول المالي', path:'/experience'},
        {name:'تطوير المهارات الناعمة', path:'/experience'},
        {name:'العلاقات العامة', path:'/experience'},
        {name:'تيسير التعلم', path:'/experience'}
      ],
      viewCV: 'عرض السيرة الذاتية'
    }
  };
 const currentLang = currentIsArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  // Format numbers with K+ notation
  const formatNumber = (num) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K+`;
    }
    return num.toString();
  };

  const statsData = [
    {
      number: counts.experience > 0 ? `${counts.experience}+` : '0',
      label: t.experience,
      color: 'primary'
    },
    {
      number: counts.beneficiaries > 0 ? `${formatNumber(counts.beneficiaries)}` : '0',
      label: t.beneficiaries,
      color: 'success'
    },
    {
      number: counts.governorates > 0 ? `${counts.governorates}` : '0',
      label: t.governorates,
      color: 'warning'
    },
    {
      number: counts.institutions > 0 ? `${counts.institutions}` : '0',
      label: t.institutions,
      color: 'info'
    }
  ];

  const getSkillIcon = (index) => {
    const icons = [
      // Career Coaching
      <svg key="0" width="24" height="24" className="skill-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
      </svg>,
      // Entrepreneurship Training
      <svg key="1" width="24" height="24" className="skill-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z"/>
      </svg>,
      // Financial Inclusion
      <svg key="2" width="24" height="24" className="skill-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V19h-2.67v-.91c-1.44-.23-2.79-.79-3.91-1.64l1.88-1.88c.66.49 1.42.86 2.23.98v-2.45c-.82-.15-1.58-.53-2.23-.98l-1.88 1.88c1.12-.85 2.47-1.41 3.91-1.64V9.91c-1.44.23-2.79.79-3.91 1.64l1.88 1.88c.66.49 1.42.86 2.23.98v2.45c-.82-.15-1.58-.53-2.23-.98l1.88-1.88c-1.12.85-2.47 1.41-3.91 1.64V5h2.67v.91c1.44.23 2.79.79 3.91 1.64l-1.88 1.88c.66.49 1.42.86 2.23.98v2.45c-.82-.15-1.58-.53-2.23-.98l1.88-1.88c1.12-.85 2.47-1.41 3.91-1.64V9.91c1.44-.23 2.79-.79 3.91-1.64l1.88 1.88c-.66.49-1.42.86-2.23.98v2.45c.82-.15 1.58-.53 2.23-.98l1.88 1.88c-1.12.85-2.47 1.41-3.91 1.64V19h-2.67v-.91c-1.44-.23-2.79-.79-3.91-1.64l1.88-1.88c.66.49 1.42.86 2.23.98v2.45c-.82-.15-1.58-.53-2.23-.98l-1.88-1.88c1.12-.85 2.47-1.41 3.91-1.64z"/>
      </svg>,
      // Soft Skills Development
      <svg key="3" width="24" height="24" className="skill-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm0-12H4V6h16v2z"/>
      </svg>,
      // Public Relations
      <svg key="4" width="24" height="24" className="skill-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-1 14H5V8h14v10z"/>
        <circle cx="12" cy="13" r="1"/>
        <circle cx="16" cy="13" r="1"/>
        <circle cx="8" cy="13" r="1"/>
      </svg>,
      // Learning Facilitation
      <svg key="5" width="24" height="24" className="skill-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
      </svg>
    ];
    return icons[index] || icons[0];
  };

  return (
    <section id="about" className={`about-section ${theme}`} dir={currentIsArabic ? 'rtl' : 'ltr'}>
      <div className="about-container">
        <div className="section-header fade-in-up">
          <h2 className="section-title">{t.aboutTitle}</h2>
        </div>
        <div className="about-content">
          {/* Profile Section */}
          <div className="profile-section fade-in-left">
            <div className="profile-image-container">
              <img 
                src={omarImg}
                alt={t.name}
                className="profile-image"
              />
              <div className="status-badge">
                <svg width="20" height="20" fill="white" viewBox="0 0 16 16">
                  <path d="M10.067.87a2.89 2.89 0 0 0-4.134 0l-.622.638-.89-.011a2.89 2.89 0 0 0-2.924 2.924l.01.89-.636.622a2.89 2.89 0 0 0 0 4.134l.637.622-.011.89a2.89 2.89 0 0 0 2.924 2.924l.89-.01.622.636a2.89 2.89 0 0 0 4.134 0l.622-.637.89.011a2.89 2.89 0 0 0 2.924-2.924l-.01-.89.636-.622a2.89 2.89 0 0 0 0-4.134l-.637-.622.011-.89a2.89 2.89 0 0 0-2.924-2.924l-.89.01-.622-.636zm.287 5.984-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7 8.793l2.646-2.647a.5.5 0 0 1 .708.708z"/>
                </svg>
              </div>
            </div>
            <h3 className="profile-name">{t.name}</h3>
            <p className="profile-title">{t.title}</p>
            <button className="view-cv-btn" onClick={() => setShowCV(true)}>
              {t.viewCV}
            </button>
          </div>

          {/* Content Section */}
          <div className="content-section fade-in-right">
            <p className="description">
              {t.description}
            </p>

            {/* Stats Grid */}
            <div className="stats-grid" ref={statsRef}>
              {statsData.map((stat, index) => (
                <div key={index} className={`stat-card ${theme}`}>
                  <div className="stat-number">{stat.number}</div>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className={`skills-card ${theme}`}>
              <h5 className="skills-title">{t.skills}</h5>
              <div className="skills-grid">
                {t.skillsList.map((skill, index) => (
                  <Link key={index} 
                   to={skill.path}
                   className={`skill-item ${theme}`}>
                    {getSkillIcon(index)}
                    <span className="skill-text">{skill.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CV Modal */}
      {showCV && (
        <div className="cv-modal-overlay" onClick={() => setShowCV(false)}>
          <div className="cv-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowCV(false)}>×</button>
            <h2 className="cv-title">{t.name} - CV </h2>
            <div className="cv-images">
              <div className="cv-image-container">
                <div className="cv-image-placeholder">
                 <img src={CV1} alt="CV Page 1" className="cv-image" />
                </div>
              </div>
              <div className="cv-image-container">
                <div className="cv-image-placeholder">
                 <img src={CV2} alt="CV Page 2" className="cv-image" />
                </div>
              </div>
              <div className="cv-image-container">
                <div className="cv-image-placeholder">
                 <img src={CV3} alt="CV Page 3" className="cv-image" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSection;