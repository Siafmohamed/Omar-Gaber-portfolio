import React, { useState, useEffect } from 'react';
import './Projects.css';
import { useTheme } from './useTheme';
import { useNavigate } from 'react-router-dom';

// === استورد الصور هنا (بدون require) ===
import ProjectImg from '../assets/Porject.jpg';
import Project2Img from '../assets/Project2.jpg';
import Project3Img from '../assets/project3.jpg';
import Project4Img from '../assets/Project4.jpg';
import Project5Img from '../assets/Project5.jpg';
import Project7Img from '../assets/Project7.jpg';

const ProjectsSection = ({ isArabic = false }) => {
  const navigate = useNavigate();
  const { theme } = useTheme(); 
  const [currentIsArabic, setCurrentIsArabic] = useState(isArabic);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      if (event && event.detail && typeof event.detail.isArabic === 'boolean') {
        setCurrentIsArabic(event.detail.isArabic);
      }
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  useEffect(() => {
    setCurrentIsArabic(isArabic);
  }, [isArabic]);

  const images = {
    Project: ProjectImg,
    Project2: Project2Img,
    Project3: Project3Img,
    Project4: Project4Img,
    Project5: Project5Img,
   Project6: Project7Img,
  };

  const translations = {
    en: {
      pageTitle: 'Projects & Achievements',
      viewDetails: 'View Details',
      viewCertificate: 'View Certificate',
      projects: [
        { id: 1, title: "Honored by the Ministry of Youth and Sports and UNICEF in recognition of my 10-year journey as a Master Trainer in the Meshwary Program.", subtitle: "Ministry of Youth and Sports & UNICEF",category: "Recognition", imageKey: 'Project' },
        { id: 2, title: "Certified Training of Trainers (ToT) by the International Labour Organization (ILO)", subtitle: "Mansoura unviversity ",  category: "Certification", imageKey: 'Project2' },
        { id: 3, title: "Delivered a speech at the Employment Forum of the Faculty of Tourism and Hotels – Mansoura University, and was honored as a distinguished alumnus of my home faculty.", subtitle: "Mansoura University", category: "Speaking", imageKey: 'Project3' },
        { id: 4, title: "Seminar on Presentation and Public Speaking Skills at Mansoura University – Creativa Innovation Hub", subtitle: "Creativa – Mansoura University", category: "Training", imageKey: 'Project4' },
        { id: 5, title: "The role of the (Career Week) camp in training youth on the importance of career guidance – Cairo", subtitle: "Cairo", category: "Training", imageKey: 'Project5' },
        {id: 6, 
  title: "The First Arab Conference on Career Development – Alexandria, Egypt", 
  subtitle: "Alexandria", 
  category: "Conference", 
  imageKey: 'Project6' }
      ],
    },
    ar: {
      pageTitle: 'المشاريع والإنجازات',
      viewDetails: 'عرض التفاصيل',
      viewCertificate: 'عرض الشهادة',
      projects: [
        { id: 1, title: "تكريم من وزارة الشباب والرياضة ومنظمة اليونيسف تقديراً لمسيرتي الممتدة لأكثر من عشر سنوات كمدرب رئيسي في برنامج مشواري.  ", subtitle: "وزارة الشباب والرياضة و اليونيسف", period: "2014-2024", category: "تقدير", imageKey: 'Project' },
        { id: 2, title: " تدريب مدربين معتمد من منظمة العمل الدولية (ILO)", subtitle: "منظمة العمل الدولية", period: "مستمر", category: "شهادة", imageKey: 'Project2' },
        { id: 3 , title:  " إلقاء كلمة في ملتقى التوظيف بكلية السياحة والفنادق – جامعة المنصورة، وتكريمي كخريج متميز من الكلية التي أنتمي إليها.", subtitle: "جامعة المنصورة", period: "2023", category: "محاضرات", imageKey: 'Project3' },
        {id: 4, title: "  دوة حول مهارات العرض والتقديم بجامعة المنصورة – مركز كريتيفا للإبداع التكنولوجي", subtitle: "كرياتيفا – جامعة المنصورة", period: "2022", category: "تدريب", imageKey: 'Project4' },
        { id: 5, title: "دور معسكر (أسبوع المسار المهني) في تدريب الشباب على أهمية التوجيه المهني – القاهرة", subtitle: "القاهرة", period: "2021", category: "تدريب", imageKey: 'Project5' },
        { 
  id: 6, 
  title: "المؤتمر العربي الأول للتطوير المهني – الإسكندرية، مصر", 
  subtitle: "الإسكندرية", 
  category: "مؤتمر", 
   imageKey: 'Project6'
},
      ],
    },
  };

  const currentLang = currentIsArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  const getImageSrc = (key) => {
    if (!key) return images.Project;
    return images[key] || images.Project;
  };

  const handleAction = (project) => {
    // Navigate to the project details page
    navigate(`/project/${project.id}`);
  };

  return (
    <section
      id="projects"
      className={`projects-section ${theme}`}
      dir={currentIsArabic ? 'rtl' : 'ltr'}
      aria-labelledby="projects-heading"
    >
      <div className="projects-container">
        <header className="projects-header">
          <h2 id="projects-heading" className="projects-title">{t.pageTitle}</h2>
        </header>

        <div className="projects-grid" role="list">
          {t.projects.map((p) => (
            <article
              key={p.id}
              className="project-card"
              role="listitem"
              tabIndex={0}
              aria-label={`${p.title} — ${p.subtitle}`}
            >
              <div className="project-image-wrapper">
                <div className="project-image" aria-hidden="true">
                  <img
                    src={getImageSrc(p.imageKey)}
                    alt={p.title}
                    loading="lazy"
                    className="project-thumb"
                  />
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category" aria-label={`${t.category}: ${p.category}`}>
                    {p.category}
                  </span>
                  <span className="project-period" aria-label={`${t.period}: ${p.period}`}>
                    {p.period}
                  </span>
                </div>

                <h3 className="project-name">{p.title}</h3>
                <p className="project-sub">{p.subtitle}</p>

                <div className="project-footer">
                  <button
                    className="project-action-btn"
                    onClick={() => handleAction(p)}
                    aria-label={p.category === 'شهادة' || p.category === 'Certification' ? t.viewCertificate : t.viewDetails}
                  >
                    <span className="btn-text">
                      {p.category === 'شهادة' || p.category === 'Certification' ? t.viewCertificate : t.viewDetails}
                    </span>
                    <span className="btn-icon" aria-hidden="true">
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;