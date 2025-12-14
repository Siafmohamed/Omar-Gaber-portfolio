import React, { useState, useEffect } from 'react';
import { useTheme } from './useTheme'; // Add this import
import { NavLink } from 'react-router-dom'; // Add this import for routing

const Footer = ({ isArabic: initialIsArabic }) => { // Remove isDarkMode prop
  const { theme } = useTheme(); // Use the theme hook
  const isDarkMode = theme === 'dark'; // Determine if dark mode is active
  const [isArabic, setIsArabic] = useState(initialIsArabic || false);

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
      getInTouch: 'Get In Touch',
      tagline: 'Empowering careers through professional training and coaching',
      phone: 'Phone',
      email: 'Email',
      followMe: 'Follow Me',
      quickLinks: 'Quick Links',
      about: 'About',
      education: 'Education',
      experience: 'Experience',
      certifications: 'Certifications',
      contact: 'Contact',
      resources: 'Resources',
      blog: 'Blog',
      portfolio: 'Portfolio',
      testimonials: 'Testimonials',
      faq: 'FAQ',
      rights: 'All rights reserved.',
      developed: 'Crafted with',
      by: 'Omar Gaber',
      location: 'Mansoura, Dakahlia, Egypt'
    },
    ar: {
      getInTouch: 'تواصل معي',
      tagline: 'تمكين المسيرات المهنية من خلال التدريب والتوجيه الاحترافي',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      followMe: 'تابعني',
      quickLinks: 'روابط سريعة',
      about: 'نبذة عني',
      education: 'التعليم',
      experience: 'الخبرة',
      certifications: 'الشهادات',
      contact: 'التواصل',
      resources: 'الموارد',
      blog: 'المدونة',
      portfolio: 'الأعمال',
      testimonials: 'الآراء',
      faq: 'الأسئلة الشائعة',
      rights: 'جميع الحقوق محفوظة.',
      developed: 'صُنع بـ',
      by: 'Saif Naguib',
      location: 'المنصورة، الدقهلية، مصر'
    }
  };

  const currentLang = isArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  const footerClasses = `footer-section ${isDarkMode ? 'footer-dark' : 'footer-light'}`;

  const quickLinks = [
    { name: t.about, to: '/aboutUs' },
    { name: t.education, to: '/education' },
    { name: t.experience, to: '/experience' },
    { name: t.certifications, to: '/trainings' },
    { name: t.contact, to: '/contact' }
  ];

  // Updated social links - removed duplicate LinkedIn, added WhatsApp
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
          <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
        </svg>
      ),
    href: 'https://www.linkedin.com/in/omar-gaber1491?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      color: '#0077b5'
    },
    {
      name: 'Facebook - Omar Gaber',
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
          <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
        </svg>
      ),
    href: 'https://www.facebook.com/share/1HBwDeasjj/',
      color: '#1877f2'
    },
   
    {
      name: 'WhatsApp',
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      href: 'https://wa.me/201069166774',
      color: '#25D366'
    }
  ];

  return (
    <footer id="contact" className={footerClasses} dir={isArabic ? 'rtl' : 'ltr'} style={{
      backgroundColor: isDarkMode ? '#0f172a' : 'white',
      color: isDarkMode ? '#e0e0e0' : '#333',
      borderTop: `1px solid ${isDarkMode ? '#334155' : '#dee2e6'}`
    }}>
      <div className="footer-main">
        <div className="container py-5">
          <div className="row g-5">
            {/* Brand Column */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-brand-section">
                <div className="brand-header mb-4">
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #007bff, #0056b3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                    boxShadow: '0 4px 15px rgba(0,123,255,0.3)'
                  }}>
                    <span style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>OG</span>
                  </div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#007bff' }}>
                    Omar Gaber
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: isDarkMode ? '#b0b0b0' : '#6c757d', marginBottom: 0 }}>
                    Career Coach & Entrepreneurship Trainer
                  </p>
                </div>
                
                <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: isDarkMode ? '#b0b0b0' : '#6c757d', marginBottom: '1.5rem' }}>
                  {t.tagline}
                </p>
                
                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', fontSize: '0.9rem', color: isDarkMode ? '#b0b0b0' : '#6c757d' }}>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" style={{ marginRight: '0.5rem' }}>
                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" fillRule="evenodd"/>
                  </svg>
                  <span>{t.location}</span>
                </div>

                <div>
                  <h6 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1rem' }}>{t.followMe}</h6>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: '45px',
                          height: '45px',
                          borderRadius: '10px',
                          backgroundColor: isDarkMode ? '#1e293b' : 'white',
                          color: social.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textDecoration: 'none',
                          transition: 'all 0.3s ease',
                          border: `1px solid ${isDarkMode ? '#334155' : '#e0e0e0'}`,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                          position: 'relative'
                        }}
                        className="social-link-footer"
                        title={social.name}
                        aria-label={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-3 col-md-6 col-6">
              <h5 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>{t.quickLinks}</h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {quickLinks.map((link, index) => (
                  <li key={index} style={{ marginBottom: '0.75rem' }}>
                    <NavLink 
                      to={link.to}
                      style={{
                        color: isDarkMode ? '#b0b0b0' : '#6c757d',
                        textDecoration: 'none',
                        fontSize: '0.95rem',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      className="footer-link-item"
                      onClick={() => {
                        // Close any mobile menu if open
                        const mobileMenu = document.querySelector('.mobile-menu');
                        if (mobileMenu && mobileMenu.classList.contains('open')) {
                          mobileMenu.classList.remove('open');
                        }
                      }}
                    >
                      <span style={{ marginRight: isArabic ? '0' : '0.5rem', marginLeft: isArabic ? '0.5rem' : '0', color: '#007bff' }}>→</span>
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-5 col-md-6">
              <h5 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>{t.getInTouch}</h5>
              
              <div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  marginBottom: '1.5rem',
                  padding: '1rem',
                  borderRadius: '10px',
                  backgroundColor: isDarkMode ? '#1e293b' : 'white',
                  border: `1px solid ${isDarkMode ? '#334155' : '#e0e0e0'}`
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: '#28a74515',
                    color: '#28a745',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: isArabic ? '0' : '1rem',
                    marginLeft: isArabic ? '1rem' : '0',
                    flexShrink: 0
                  }}>
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: isDarkMode ? '#888' : '#999', marginBottom: '0.25rem' }}>
                      {t.phone}
                    </div>
                    <a href="tel:+201069166774" style={{ display: 'block', color: isDarkMode ? '#e0e0e0' : '#333', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                      01069166774
                    </a>
                    <a href="tel:+201010948446" style={{ display: 'block', color: isDarkMode ? '#e0e0e0' : '#333', textDecoration: 'none', fontSize: '0.95rem' }}>
                      01010948446
                    </a>
                  </div>
                </div>

                {/* WhatsApp Contact */}
               

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start',
                  padding: '1rem',
                  borderRadius: '10px',
                  backgroundColor: isDarkMode ? '#1e293b' : 'white',
                  border: `1px solid ${isDarkMode ? '#334155' : '#e0e0e0'}`
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: '#dc354515',
                    color: '#dc3545',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: isArabic ? '0' : '1rem',
                    marginLeft: isArabic ? '1rem' : '0',
                    flexShrink: 0
                  }}>
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: isDarkMode ? '#888' : '#999', marginBottom: '0.25rem' }}>
                      {t.email}
                    </div>
                    <a href="mailto:omargaber1491@gmail.com" style={{ color: isDarkMode ? '#e0e0e0' : '#333', textDecoration: 'none', fontSize: '0.95rem', wordBreak: 'break-all' }}>
                      omargaber1491@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={{
        borderTop: `1px solid ${isDarkMode ? '#334155' : '#dee2e6'}`,
        padding: '1.5rem 0'
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
              <p style={{ margin: 0, fontSize: '0.9rem', color: isDarkMode ? '#888' : '#6c757d' }}>
                © {new Date().getFullYear()} <strong style={{ color: '#007bff' }}>Omar Gaber</strong>. {t.rights}
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p style={{ margin: 0, fontSize: '0.9rem', color: isDarkMode ? '#888' : '#6c757d' }}>
                {t.developed} <span style={{ color: '#dc3545', fontSize: '1.1rem' }}>❤️</span> {t.by}
              </p>
              {/* Updated developer information - fixed typo */}
              <p style={{ margin: '5px 0 0 0', fontSize: '0.8rem', color: isDarkMode ? '#888' : '#6c757d' }}>
                Developer: <a href="https://www.linkedin.com/in/sief-nageeb-805483291/" target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>Saif Naguib</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;