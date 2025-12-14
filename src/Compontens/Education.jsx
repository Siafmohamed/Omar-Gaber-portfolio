import React, { useState, useEffect } from 'react';
import Mansoura from "../assets/Mansoura University.jpeg";
import './Education.css';
import { useTheme } from './useTheme';
import { useNavigate } from 'react-router-dom';

// Import certificate images
import certificate1 from "../assets/WhatsApp Image 2025-10-28 at 22.34.41_df5ad286.jpg";
import certificate2 from "../assets/Certifact 2.jpg";

const EducationSection = ( {isArabic = false}) => {
  const { theme } = useTheme();
  const [currentIsArabic, setCurrentIsArabic] = useState(isArabic);
  const navigate = useNavigate();
  const [showCertificate, setShowCertificate] = useState(null);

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

  const translations = {
    en: {
      educationTitle: 'Education',
      educationSubtitle: 'Academic Journey & Qualifications',
      university: 'Mansoura University',
      faculty: 'Faculty of Tourism and Hotels',
      preMasters: 'Pre-Masters in Tourism Guidance',
      bachelor: "Bachelor's Degree in Tourism Guidance",
      excellentHonors: 'Excellent with Honors',
      duration1: 'Sep 2013 - May 2014',
      duration2: 'Sep 2008 - May 2012',
      years4: '4 Years',
      years1: '1 Year',
      academicExcellence: 'Academic Excellence',
      honorsStudent: 'Honors Student',
      duration: 'Duration',
      achievement: 'Achievement',
      program: 'Program',
      viewDetails: 'View Details',
      viewCertificate: 'View Certificate'
    },
    ar: {
      educationTitle: 'التعليم',
      educationSubtitle: 'الرحلة الأكاديمية و المؤهلات',
      university: 'جامعة المنصورة',
      faculty: 'كلية السياحة والفنادق',
      preMasters: 'تمهيدي ماجستير في الإرشاد السياحي',
      bachelor: 'درجة البكالوريوس في الإرشاد السياحي',
      excellentHonors: 'ممتاز مع مرتبة الشرف',
      duration1: 'سبتمبر 2013 - مايو 2014',
      duration2: 'سبتمبر 2008 - مايو 2012',
      years4: '4 سنوات',
      years1: 'سنة واحدة',
      academicExcellence: 'التفوق الأكاديمي',
      honorsStudent: 'طالب متفوق',
      duration: 'المدة',
      achievement: 'الإنجاز',
      program: 'البرنامج',
      viewDetails: 'عرض التفاصيل',
      viewCertificate: 'عرض الشهادة'
    }
  };

  const currentLang = currentIsArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  // Add certificate images to education data
  const educationData = [
    {
      id: 1,
      degree: t.preMasters,
      duration: t.duration1,
      years: t.years1,
      level: 'Masters',
      certificateImage: certificate1,
      title: t.preMasters
    },
    {
      id: 2,
      degree: t.bachelor,
      duration: t.duration2,
      years: t.years4,
      level: 'Bachelor',
      certificateImage: certificate2,
      title: t.bachelor
    }
  ];

const handleViewCertificate = () => {
  setShowCertificate(educationData[0]);
};


  const handleCloseCertificate = () => {
    setShowCertificate(null);
  };

  return (
    <section id="education" className={`education-section ${theme}`} dir={currentIsArabic ? 'rtl' : 'ltr'}>
      <div className="education-container">
        <div className="education-header">
          <h2 className="education-title">{t.educationTitle}</h2>
          <p className="education-subtitle">{t.educationSubtitle}</p>
        </div>

        <div className="education-content">
          <div className="university-profile">
            <div className="university-image-container">
              <img src={Mansoura} alt={t.university} className="university-image" />
            </div>
            <h3 className="university-name">{t.university}</h3>
            <p className="faculty-name">{t.faculty}</p>
          </div>

          <div className="timeline-section">
            <div className="timeline-line"></div>
            <div className="timeline-items">
<button 
  className="education-action-btn bg-gradient-to-r from-green-500 to-teal-600 
             hover:from-green-600 hover:to-teal-700 text-white font-semibold 
             py-1.5 px-3
 rounded-xl transition-all duration-300 
             shadow-md hover:shadow-lg transform hover:-translate-y-0.5 
             ml-2 active:scale-95"
  onClick={handleViewCertificate}
>
  {t.viewCertificate}
</button>


              {educationData.map((edu) => (
                <div key={edu.id} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="degree-header">
                      <div className="degree-info">
                        <h3>{edu.degree}</h3>
                        <p className="degree-faculty">{t.faculty}</p>
                        <p className="degree-university">{t.university}</p>
                      </div>
                      <div className="duration-badge">{edu.years}</div>
                    </div>

                    <div className="degree-details">
                      <div className="detail-item">
                        <div className="detail-content">
                          <p className="detail-label">{t.duration}</p>
                          <p className="detail-value">{edu.duration}</p>
                        </div>
                      </div>

                      <div className="detail-item">
                        <div className="detail-content">
                          <p className="detail-label">{t.achievement}</p>
                          <p className="detail-value grade-value">{t.excellentHonors}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="education-footer">
                      <button 
                        className="education-action-btn bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        onClick={() => navigate(`/education-details/${edu.id}`)}
                      >
                        {t.viewDetails}
                      </button>
                
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
              {showCertificate.title} - Certificate
            </h2>
            
            <img 
              src={showCertificate.certificateImage} 
              alt={`${showCertificate.title} Certificate`}
              className="certificate-image"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default EducationSection;