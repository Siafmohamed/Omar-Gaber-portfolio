import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from './useTheme';

// Import certificate images
import certificate1 from '../assets/Certifact 1.jpg';
import certificate2 from '../assets/Certifact 2.jpg';

const EducationDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const { theme } = useTheme();
  const selectedId = Number(id) || 2; 
  const [showCertificate, setShowCertificate] = useState(false);
const [isArabic, setIsArabic] = useState(() => {
  const savedLang = localStorage.getItem('isArabic');
  return savedLang === 'true';
});


  useEffect(() => {
    const handleLanguageChange = (event) => {
      setIsArabic(event.detail.isArabic);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const translations = {
    en: {
      educationTitle: "Education Details",
      educationSubtitle: "Academic Journey & Qualifications",
      backToEducation: "Back to Education",
      program: "PROGRAM:",
      duration: "DURATION:",
      achievement: "ACHIEVEMENT:",
      faculty: "Faculty of Tourism and Hotels",
      university: "Mansoura University",
      educationDetailsTitle: "Education Details",
      viewCertificate: "View Certificate",

      educations: [
        {
          id: 1,
          title: "Pre-Masters in Tourism Guidance",
          degree: "Pre-Masters in Tourism Guidance",
          duration: "Sep 2013 - May 2014",
          specialization: "Ancient Egyptian Religion",
          achievementText: "Excellent",
          faculty: "Faculty of Tourism and Hotels",
          university: "Mansoura University",
          certificateImage: certificate1,
          description: `I completed my studies in the field of Tourism Guidance, specializing in Ancient Egyptian Religion.

During my academic journey, I gained an in-depth understanding of the beliefs, rituals, and deities of ancient Egypt, as well as their influence on art, architecture, and daily life. My studies also included learning hieroglyphic writing, translating ancient Egyptian texts and papyri, and exploring the cultural and spiritual aspects of Egyptian civilization through different historical periods.

This specialization allowed me to develop a strong ability to interpret and explain Egypt's rich heritage to others, both academically and practically. I was able to combine theoretical knowledge with practical experience by visiting archaeological sites and providing guided explanations.`
        },
        {
          id: 2,
          title: "Bachelor's Degree in Tourism Guidance",
          degree: "Bachelor's Degree in Tourism Guidance",
          duration: "Sep 2008 - May 2012",
          specialization: "Egyptian Civilization",
          achievementText: "Excellent with Honors",
          faculty: "Faculty of Tourism and Hotels",
          university: "Mansoura University",
          certificateImage: certificate2,
          description: `My university studies focused on Egyptian civilization from the earliest periods to modern times. They covered ancient Egyptian civilization, Greek and Roman history, Islamic history, and modern history, as well as a comprehensive study of Egypt's monuments from all eras.

I learned to write in hieroglyphics, studied ancient Egyptian religion, and translated many ancient Egyptian texts and papyri.

I visited around 50 archaeological sites across Egypt and gave explanations at several of them.

My graduation project was about the archaeological sites in Dakahlia Governorate, for which I received an Excellent grade.`
        }
      ]
    },
    ar: {
      educationTitle: "تفاصيل التعليم",
      educationSubtitle: "الرحلة الأكاديمية والمؤهلات",
      backToEducation: "العودة إلى التعليم",
      program: "البرنامج:",
      duration: "المدة:",
      achievement: "الإنجاز:",
      faculty: "كلية السياحة والفنادق",
      university: "جامعة المنصورة",
      educationDetailsTitle: "تفاصيل التعليم",
      viewCertificate: "عرض الشهادة",

      educations: [
        {
          id: 1,
          title: "ما قبل الماجستير في إرشاد السياحي",
          degree: "ما قبل الماجستير في إرشاد السياحي",
          duration: "سبتمبر 2013 - مايو 2014",
          specialization: "الدين المصري القديم",
          achievementText: "ممتاز",
          faculty: "كلية السياحة والفنادق",
          university: "جامعة المنصورة",
          certificateImage: certificate1,
          description: `أكملت دراستي في مجال الإرشاد السياحي، متخصصة في الديانة المصرية القديمة.

خلال رحلتي الأكاديمية، اكتسبت فهماً عميقاً للمعتقدات والطقوس والآلهة في مصر القديمة، وكذلك تأثيرها على الفن والعمارة والحياة اليومية. كما تضمنت دراستي تعلم الكتابة الهيروغليفية وترجمة النصوص والبرديات المصرية القديمة، واستكشاف الجوانب الثقافية والروحية للحضارة المصرية عبر فترات تاريخية مختلفة.

سمح لي هذا التخصص بتطوير قدرة قوية على تفسير وتوضيح التراث المصري الغني للآخرين، سواء أكاديمياً أو عملياً. تمكنت من الجمع بين المعرفة النظرية والخبرة العملية من خلال زيارة المواقع الأثرية وتقديم شروحات مرشدة.`
        },
        {
          id: 2,
          title: "درجة البكالوريوس في الإرشاد السياحي",
          degree: "درجة البكالوريوس في الإرشاد السياحي",
          duration: "سبتمبر 2008 - مايو 2012",
          specialization: "الحضارة المصرية",
          achievementText: "ممتاز مع مرتبة الشرف",
          faculty: "كلية السياحة والفنادق",
          university: "جامعة المنصورة",
          certificateImage: certificate2,
          description: `ركّزت دراستي الجامعية على الحضارة المصرية من الفترات الأولى حتى العصر الحديث. وتناولت الحضارة المصرية القديمة وتاريخ اليونان والرومان وتاريخ الإسلام والتاريخ الحديث، بالإضافة إلى دراسة شاملة لآثار مصر من جميع العصور.

تعلمت الكتابة بالهيروغليفية، ودرست الديانة المصرية القديمة، وترجمت العديد من النصوص والبرديات المصرية القديمة.

قمت بزيارة حوالي 50 موقعاً أثرياً في جميع أنحاء مصر وأعطيت شروحات في عدة منها.

كان مشروعي للتخرج حول المواقع الأثرية في محافظة الدقهلية، والذي حصلت عليه على تقدير ممتاز.`
        }
      ]
    }
  };

  const currentLang = isArabic ? 'ar' : 'en'; // Updated to use isArabic
  const t = translations[currentLang];
  const education = t.educations.find(edu => edu.id === selectedId);

  const handleBack = () => {
    navigate('/education');
  };

  const handleCloseCertificate = () => {
    setShowCertificate(false);
  };

  // If education not found, redirect to education section
  if (!education) {
    navigate('/education');
    return null;
  }

  return (
    <div className={`education-section ${theme}`} dir={isArabic ? 'rtl' : 'ltr'}>
      <style>{`
        * {
          box-sizing: border-box;
        }

      .container {
      min-height: auto; 
      padding: 1rem;
}

        .container.light {
          background: linear-gradient(to bottom right, #eff6ff, #e0e7ff);
        }

        .container.dark {
          background: #111827;
        }

        .content-wrapper {
          max-width: 80rem;
          margin: 0 auto;
          padding: 2rem;
        }

        .back-button {
          display: inline-flex;
          align-items: center;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(to right, #2563eb, #9333ea);
          color: white;
          font-weight: 500;
          border: none;
          border-radius: 9999px;
          cursor: pointer;
          margin-bottom: 1rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .back-button:hover {
          background: linear-gradient(to right, #1d4ed8, #7e22ce);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }

        .back-button svg {
          width: 1.25rem;
          height: 1.25rem;
          margin-right: 0.5rem;
        }

        .card {
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .card.light {
          background: white;
        }

        .card.dark {
          background: #1f2937;
        }

        .header-section {
          text-align: center;
          padding: 1rem 2rem;
        }

        .header-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: #2563eb;
          margin-bottom: 1rem;
        }

        .header-subtitle {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
        }

        .header-subtitle.light {
          color: #4b5563;
        }

        .header-subtitle.dark {
          color: #d1d5db;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          padding: 1rem;
          border-top: 1px solid;
          border-bottom: 1px solid;
        }

        .info-grid.light {
          border-color: #e5e7eb;
        }

        .info-grid.dark {
          border-color: #374151;
        }

        @media (min-width: 768px) {
          .info-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .info-item-label {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }

        .info-item-label.light {
          color: #6b7280;
        }

        .info-item-label.dark {
          color: #9ca3af;
        }

        .info-item-value {
          font-weight: 500;
        }

        .info-item-value.blue {
          color: #2563eb;
        }

        .info-item-value.light {
          color: #111827;
        }

        .info-item-value.dark {
          color: white;
        }

        .content-section {
          padding: 1rem;
        }

        .content-layout {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .content-layout {
            flex-direction: row;
          }
        }

        .image-container {
          flex-shrink: 0;
        }

        @media (min-width: 768px) {
          .image-container {
            width: 33.333%;
          }
        }

        .education-details-body {
          margin: auto;
          padding: 2rem;
          margin: 1rem auto;
          width: 900px;
          border-radius: 1rem;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(147, 51, 234, 0.1));
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .education-details-body.light {
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(147, 51, 234, 0.1));
        }

        .education-details-body.dark {
          background: linear-gradient(135deg, rgba(55, 65, 81, 0.5), rgba(31, 41, 55, 0.5));
        }

        .section-title {
          font-size: 1.75rem;
          font-weight: bold;
          color: #2563eb;
          margin-bottom: 1.5rem;
          text-align: center;
          position: relative;
          display: inline-block;
          left: 50%;
          transform: translateX(-50%);
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -0.5rem;
          left: 50%;
          transform: translateX(-50%);
          width: 50%;
          height: 3px;
          background: linear-gradient(to right, #2563eb, #9333ea);
          border-radius: 2px;
        }

        .education-description {
          white-space: pre-line;
          line-height: 1.75;
          font-size: 1.1rem;
          text-align: left;
          width: 90%;
          margin: 0 auto;
          padding: 1rem;
        }

        .education-description.light {
          color: #374151;
        }

        .education-description.dark {
          color: #d1d5db;
        }

        .view-certificate-btn {
          display: inline-flex;
          align-items: center;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(to right, #10b981, #059669);
          color: white;
          font-weight: 500;
          border: none;
          border-radius: 9999px;
          cursor: pointer;
          margin: 1.5rem 0;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .view-certificate-btn:hover {
          background: linear-gradient(to right, #059669, #047857);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }

        .bottom-button-container {
          margin-top: 1rem;
          text-align: center;
        }

        .bottom-button {
          display: inline-flex;
          align-items: center;
          padding: 1rem 2rem;
          background: linear-gradient(to right, #2563eb, #9333ea);
          color: white;
          font-weight: 500;
          border: none;
          border-radius: 9999px;
          cursor: pointer;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .bottom-button:hover {
          background: linear-gradient(to right, #1d4ed8, #7e22ce);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .bottom-button svg {
          width: 1.25rem;
          height: 1.25rem;
          margin-right: 0.5rem;
        }
      `}</style>

      <div className="education-container">
        <div className="content-wrapper">
          {/* Only one back button at the top */}
          <button className="back-button" onClick={handleBack}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t.backToEducation}
          </button>

          <div className="education-details-card">
            {/* Header Section */}
            <div className="education-details-header">
              <h1 className="education-details-title">
                {education.title}
              </h1>
              <p className="education-details-subtitle">
                {education.faculty}
              </p>
              <p className="education-details-university">
                {education.university}
              </p>
            </div>

          

            {/* Info Grid */}
            <div className="education-details-meta">
              <div>
                <p className="detail-label">
                  {t.program}
                </p>
                <p className="detail-value" style={{ color: '#2563eb' }}>
                  {education.degree}
                </p>
              </div>
              <div>
                <p className="detail-label">
                  {t.duration}
                </p>
                <p className="detail-value">
                  {education.duration}
                </p>
              </div>
              <div>
                <p className="detail-label">
                  {t.achievement}
                </p>
                <p className="detail-value" style={{ color: '#10b981' }}>
                  {education.achievementText}
                </p>
              </div>
            </div>

            {/* Content Section */}
            <div className="education-details-body">
              <h2 className="section-title">
                {t.educationDetailsTitle}
              </h2>
              <div className="education-description">
                {education.description}
              </div>
             
            </div>
          </div>
          
          {/* Only one back button at the bottom */}
          <div className="bottom-button-container">
            
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <div 
          className="certificate-modal-overlay" 
          onClick={handleCloseCertificate}
        >
          <div 
            className={`certificate-modal-content ${theme}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="close-btn" 
              onClick={handleCloseCertificate}
            >
              ×
            </button>
            
            <h2 className={`certificate-title ${theme}`}>
              {education.title} - Certificate
            </h2>
            
            <img 
              src={education.certificateImage} 
              alt={`${education.title} Certificate`}
              className="certificate-image"
            />
          </div>
        </div>
      )}
      
    </div>
  );
};

export default EducationDetail;