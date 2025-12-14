import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProjectDetails.css';
import { useTheme } from './useTheme';

// Import images
import ProjectImg from '../assets/Porject.jpg';
import Project2Img from '../assets/Project2.jpg';
import Project3Img from '../assets/project3.jpg';
import Project4Img from '../assets/Project4.jpg';
import Project5Img from '../assets/Project5.jpg';
import Project7Img from '../assets/Project7.jpg';

const ProjectDetails = ({ isArabic = false }) => {
  const { id } = useParams();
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

  // Scoped theme variables for light mode
  const lightTheme = {
    '--bg-color': '#f8fafc',
    '--text-color': '#0f172a',
    '--card-bg': '#ffffff',
    '--border-color': '#e2e8f0',
    '--text-secondary': '#64748b',
    '--text-muted': '#94a3b8',
    '--primary-color': '#3b82f6',
    '--card-shadow': '0 10px 25px rgba(16, 24, 40, 0.08)',
    '--hover-shadow': '0 20px 40px rgba(16, 24, 40, 0.12)',
    '--btn-gradient': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    '--btn-hover': 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)'
  };

  // Scoped theme variables for dark mode
  const darkTheme = {
    '--bg-color': '#071128',
    '--text-color': '#e6eef8',
    '--card-bg': '#0f172a',
    '--border-color': '#1e293b',
    '--text-secondary': '#94a3b8',
    '--text-muted': '#64748b',
    '--primary-color': '#60a5fa',
    '--card-shadow': '0 15px 35px rgba(2, 6, 23, 0.4)',
    '--hover-shadow': '0 20px 40px rgba(2, 6, 23, 0.6)',
    '--btn-gradient': 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
    '--btn-hover': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)'
  };

  // Apply theme variables to the component
  useEffect(() => {
    const root = document.documentElement;
    const themeVariables = theme === 'dark' ? darkTheme : lightTheme;
    
    Object.keys(themeVariables).forEach(property => {
      root.style.setProperty(property, themeVariables[property]);
    });
    
    // Cleanup function to reset variables when component unmounts
    return () => {
      Object.keys(themeVariables).forEach(property => {
        root.style.removeProperty(property);
      });
    };
  }, [theme]);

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
      backToProjects: 'Back to Projects',
      projectDetails: 'Project Details',
      category: 'Category',
      period: 'Period',
      viewCertificate: 'View Certificate',
      viewDetails: 'View Details',
      projects: [
        { 
          id: "1", 
          title: "Honored by the Ministry of Youth and Sports and UNICEF in recognition of my 10-year journey as a Master Trainer in the Meshwary Program.", 
          subtitle: "Ministry of Youth and Sports & UNICEF",
          category: "Recognition", 
          period: "2014-2024",
          description: "Recognition for 10 years of dedicated service as a Master Trainer in the Meshwary Program, contributing to youth development and career guidance across Egypt.",
          imageKey: 'Project',
          longDescription: "This recognition was awarded by the Ministry of Youth and Sports in collaboration with UNICEF to acknowledge my decade-long commitment to the Meshwary Program. As a Master Trainer, I have trained hundreds of young Egyptians in career development, entrepreneurship, and life skills. This program has been instrumental in helping youth make informed decisions about their education and career paths, ultimately contributing to Egypt's economic development."
        },
        { 
          id: "2", 
          title: "Certified Training of Trainers (ToT) by the International Labour Organization (ILO)",
          subtitle: "Mansoura University",  
          category: "Certification", 
          period: "Ongoing",
          description: "Certified Training of Trainers program by the International Labour Organization, focusing on modern pedagogical methods and adult learning principles.",
          imageKey: 'Project2',
          longDescription: "The ILO Training of Trainers certification program equipped me with advanced methodologies for adult education and professional development. This comprehensive program covered topics such as curriculum design, facilitation techniques, assessment methods, and the integration of technology in training. The certification has enabled me to deliver more effective and engaging training sessions to diverse audiences across various sectors."
        },
        { 
          id: "3", 
          title: "Delivered a speech at the Employment Forum of the Faculty of Tourism and Hotels – Mansoura University, and was honored as a distinguished alumnus of my home faculty.",
          subtitle: "Mansoura University",
          period: "2023",
          category: "Speaking", 
          description: "Keynote speech at the Employment Forum highlighting career development strategies for tourism graduates.",
          imageKey: 'Project3',
          longDescription: "I was invited to deliver a keynote speech at the annual Employment Forum organized by the Faculty of Tourism and Hotels at Mansoura University. My presentation focused on emerging career opportunities in the tourism sector, the importance of continuous learning, and practical advice for recent graduates. I was also honored as a Distinguished Alumnus, recognizing my contributions to the field of tourism education and youth development."
        },
        { 
          id: "4", 
          title: "Seminar on Presentation and Public Speaking Skills at Mansoura University – Creativa Innovation Hub",
          subtitle: "Creativa – Mansoura University",
          period: "2022",
          category: "Training", 
          description: "Conducted a seminar on presentation and public speaking skills for university students and faculty members.",
          imageKey: 'Project4',
          longDescription: "At the invitation of Creativa Innovation Hub at Mansoura University, I conducted a comprehensive seminar on presentation and public speaking skills. The workshop covered essential topics such as structuring presentations, voice modulation, body language, handling Q&A sessions, and overcoming stage fright. Participants included both students and faculty members who gained practical skills to enhance their academic and professional presentations."
        },
        { 
          id: "5", 
          title: "The role of the (Career Week) camp in training youth on the importance of career guidance – Cairo",
          subtitle: "Cairo",
          period: "2021",
          category: "Training", 
          description: "Led Career Week camp sessions focusing on career guidance for youth in Cairo.",
          imageKey: 'Project5',
          longDescription: "I led multiple sessions during the Career Week camp organized in Cairo, targeting young people from various educational backgrounds. The camp focused on helping participants understand the importance of career planning, identify their strengths and interests, and develop actionable career development plans. Through interactive workshops and one-on-one counseling sessions, we helped over 200 young people gain clarity about their future career paths."
        },
        { 
          id: "6", 
          title: "The First Arab Conference on Career Development – Alexandria, Egypt", 
          subtitle: "Alexandria", 
          category: "Conference", 
          period: "2020",
          description: "Participated as a speaker at the First Arab Conference on Career Development, sharing insights on youth career development.",
          imageKey: 'Project6',
          longDescription: "I had the privilege of participating as a keynote speaker at the First Arab Conference on Career Development held in Alexandria. My presentation focused on innovative approaches to career guidance in the Arab world, drawing from my decade of experience in youth development programs. The conference brought together experts, educators, and policymakers from across the Arab region to discuss strategies for improving career development services and opportunities for young people."
        }
      ],
    },
    ar: {
      backToProjects: 'العودة إلى المشاريع',
      projectDetails: 'تفاصيل المشروع',
      category: 'الفئة',
      period: 'الفترة',
      viewCertificate: 'عرض الشهادة',
      viewDetails: 'عرض التفاصيل',
      projects: [
        { 
          id: "1", 
          title: "تكريم من وزارة الشباب والرياضة ومنظمة اليونيسف تقديراً لمسيرتي الممتدة لأكثر من عشر سنوات كمدرب رئيسي في برنامج مشواري.  ", 
          subtitle: "وزارة الشباب والرياضة و اليونيسف",
          period: "2014-2024",
          category: "تقدير", 
          description: "تقدير لعشر سنوات من الخدمة المخلصة كمدرب رئيسي في برنامج مشواري، والمساهمة في تطوير الشباب وتوجيههم المهني في جميع أنحاء مصر.",
          imageKey: 'Project',
          longDescription: "تم تقديم هذا التقدير من قبل وزارة الشباب والرياضة بالتعاون مع اليونيسف للاعتراف بالالتزام طوال عقد من الزمن تجاه برنامج مشواري. كمدرب رئيسي، درّبت مئات الشباب المصري في تطوير المهارات المهنية، ريادة الأعمال، والمهارات الحياتية. كان لهذا البرنامج دور كبير في مساعدة الشباب على اتخاذ قرارات مدروسة بشأن مساراتهم التعليمية والمهنية، مما ساهم في النهاية في التنمية الاقتصادية لمصر."
        },
        { 
          id: "2", 
          title: " تدريب مدربين معتمد من منظمة العمل الدولية (ILO)",
          subtitle: "منظمة العمل الدولية",
          period: "مستمر",
          category: "شهادة", 
          description: "برنامج تدريب المدربين المعتمد من منظمة العمل الدولية، يركز على الأساليب التربوية الحديثة وممارسات تعلم الكبار.",
          imageKey: 'Project2',
          longDescription: "زودني برنامج اعتماد تدريب المدربين من منظمة العمل الدولية بمنهجيات متقدمة لتعليم الكبار والتطوير المهني. غطى هذا البرنامج الشامل موضوعات مثل تصميم المناهج، تقنيات التيسير، طرق التقييم، ودمج التكنولوجيا في التدريب. وقد مكنني الاعتماد من تقديم جلسات تدريب أكثر فعالية وجاذبية للجماهير المتنوعة في مختلف القطاعات."
        },
        { 
          id: "3", 
          title: "إلقاء كلمة في ملتقى التوظيف بكلية السياحة والفنادق – جامعة المنصورة، وتكريمي كخريج متميز من الكلية التي أنتمي إليها.",
          subtitle: "جامعة المنصورة",
          period: "2023",
          category: "محاضرات", 
          description: "كلمة رئيسية في ملتقى التوظيف تسلط الضوء على استراتيجيات تطوير المهارات المهنية لخريجي السياحة.",
          imageKey: 'Project3',
          longDescription: "تمت دعوتي لإلقاء كلمة رئيسية في ملتقى التوظيف السنوي الذي تنظمه كلية السياحة والفنادق بجامعة المنصورة. ركزت كلمتي على فرص العمل الناشئة في قطاع السياحة، وأهمية التعلم المستمر، ونصائح عملية لخريجي السنوات الأخيرة. كما تم تكريمي كخريج متميز، مما يعكس مساهماتي في مجال تعليم السياحة وتطوير الشباب."
        },
        { 
          id: "4", 
          title: "دورة حول مهارات العرض والتقديم بجامعة المنصورة – مركز كريتيفا للإبداع التكنولوجي",
          subtitle: "كرياتيفا – جامعة المنصورة",
          period: "2022",
          category: "تدريب", 
          description: "إجراء دورة حول مهارات العرض والتقديم لطلاب وأعضاء هيئة التدريس بالجامعة.",
          imageKey: 'Project4',
          longDescription: "بناءً على دعوة من مركز كريتيفا للإبداع التكنولوجي بجامعة المنصورة، أجريت دورة شاملة حول مهارات العرض والتقديم. غطت الورشة موضوعات أساسية مثل هيكلة العروض التقديمية، تعديل الصوت، لغة الجسد، والتعامل مع جلسات الأسئلة والأجوبة، والتغلب على خوف المسرح. شارك في البرنامج كل من الطلاب وأعضاء هيئة التدريس الذين اكتسبوا مهارات عملية لتحسين عروضهم الأكاديمية والمهنية."
        },
        { 
          id: "5", 
          title: "دور معسكر (أسبوع المسار المهني) في تدريب الشباب على أهمية التوجيه المهني – القاهرة",
          subtitle: "القاهرة",
          period: "2021",
          category: "تدريب", 
          description: "قيادة جلسات معسكر أسبوع المسار المهني، مع التركيز على التوجيه المهني للشباب في القاهرة.",
          imageKey: 'Project5',
          longDescription: "قمت بقيادة جلسات متعددة خلال معسكر أسبوع المسار المهني المنظم بالقاهرة، والذي استهدف شباباً من خلفيات تعليمية متنوعة. ركز المعسكر على مساعدة المشاركين على فهم أهمية التخطيط المهني، وتحديد نقاط القوة والاهتمامات، وتطوير خطط عملية لتطوير المسار المهني. من خلال ورش عمل تفاعلية وجلسات إرشاد فردية، ساعدنا أكثر من 200 شاب على اكتساب الوضوح بشأن مساراتهم المهنية المستقبلية."
        },
        { 
          id: "6", 
          title: "المؤتمر العربي الأول للتطوير المهني – الإسكندرية، مصر", 
          subtitle: "الإسكندرية", 
          category: "مؤتمر", 
          period: "2020",
          description: "المشاركة كمتحدث في المؤتمر العربي الأول للتطوير المهني، ومشاركة الرؤى حول تطوير مسارات الشباب المهنية.",
          imageKey: 'Project6',
          longDescription: "كانت لي فرصة المشاركة كمتحدث رئيسي في المؤتمر العربي الأول للتطوير المهني الذي عُقد بالإسكندرية. ركزت كلمتي على الأساليب المبتكرة لتوجيه المسارات المهنية في العالم العربي، مستنداً إلى عقد من الخبرة في برامج تطوير الشباب. جمع المؤتمر الخبراء والمربين والصانعي سياسات من جميع أنحاء المنطقة العربية لمناقشة استراتيجيات تحسين خدمات وفرص التطوير المهني للشباب."
        }
      ],
    },
  };

  const currentLang = currentIsArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  // Find the project by ID
  const project = t.projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className={`project-details-section ${theme}`} dir={currentIsArabic ? 'rtl' : 'ltr'}>
        <div className="project-details-container">
          <div className="project-not-found">
            <h2>{currentLang === 'en' ? 'Project Not Found' : 'المشروع غير موجود'}</h2>
            <button 
              className="back-button"
              onClick={() => navigate('/projects')}
            >
              {t.backToProjects}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getImageSrc = (key) => {
    if (!key) return images.Project;
    return images[key] || images.Project;
  };



  return (
    <section className={`project-details-section ${theme}`} dir={currentIsArabic ? 'rtl' : 'ltr'}>
      <div className="project-details-container">
        <button 
          className="back-button"
          onClick={() => navigate('/projects')}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
          </svg>
          {t.backToProjects}
        </button>

        <div className="project-details-card">
          <div className="project-details-image-wrapper">
            <img
              src={getImageSrc(project.imageKey)}
              alt={project.title}
              className="project-details-image"
            />
          </div>

          <div className="project-details-content">
            <div className="project-details-header">
              <h1 className="project-details-title">{project.title}</h1>
              <p className="project-details-subtitle">{project.subtitle}</p>
            </div>

            <div className="project-details-meta">
              <div className="meta-item">
                <span className="meta-label">{t.category}:</span>
                <span className="meta-value">{project.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">{t.period}:</span>
                <span className="meta-value">{project.period}</span>
              </div>
            </div>

            <div className="project-details-body">
              <h2 className="section-title">{t.projectDetails}</h2>
              <p className="project-description">{project.longDescription}</p>
            </div>

            <div className="project-details-footer">
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;