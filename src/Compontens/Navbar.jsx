import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { useTheme } from './useTheme';
import { NavLink ,Link } from 'react-router-dom';
import omarImg from "../assets/OmarGaber.jpg";
const Navbar = () => {
  const [isArabic, setIsArabic] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  
  // Use the theme hook instead of local state
  const { theme, toggle } = useTheme();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Language change effect
  useEffect(() => {
    // Emit language change event for other components
    const event = new CustomEvent('languageChange', {
      detail: { isArabic }
    });
    window.dispatchEvent(event);
  }, [isArabic]);

  

  const translations = {
    en: {
      brand: 'Omar Gaber',
      about: 'About',
      education: 'Education',
      experience: 'Experience',
      projects: 'Projects',
      certifications: 'Certifications',
      contact: 'Contact',
      services: 'Services',
      portfolio: 'Portfolio',
      // Dropdown items
      personalInfo: 'Personal Info',
      skills: 'Skills',
      achievements: 'Achievements',
      webDevelopment: 'Web Development',
      mobileApps: 'Mobile Apps',
      consulting: 'Consulting'
    },
    ar: {
      brand: 'عمر جابر',
      about: 'نبذة عني',
      education: 'التعليم',
      experience: 'الخبرة',
      projects: 'المشاريع',
      certifications: 'الشهادات',
      contact: 'التواصل',
      services: 'الخدمات',
      portfolio: 'الأعمال',
      // Dropdown items
      personalInfo: 'المعلومات الشخصية',
      skills: 'المهارات',
      achievements: 'الإنجازات',
      webDevelopment: 'تطوير المواقع',
      mobileApps: 'تطبيقات الجوال',
      consulting: 'الاستشارات'
    }
  };

  const currentLang = isArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  // Menu structure with dropdowns
  const menuItems = [

    { label: t.education, href: '/education' },
    { label: t.experience, href: '/experience' },
    { 
      label: t.projects, 
      href: '/projects',
    },
    { label: t.certifications, href: '/trainings' }
  ];

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const closeAllDropdowns = () => {
    setActiveDropdown(null);
    setIsMenuOpen(false);
  };

  // Removed the duplicate useTheme call

  return (
    <nav 
      className={`navbar_${theme} ${scrolled ? 'scrolled' : ''}`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="nav-container">
  {/* Brand */}
  <Link to="/" className="brand">
    <img className="brand-icon" src={omarImg}></img>
    <span className="brand-text">{t.brand}</span>
  </Link>
  <ul className="nav-links desktop-only">

  <li>
    <NavLink 
      to="/education" 
      className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
    >
      {t.education}
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/experience" 
      className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
    >
      {t.experience}
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/projects" 
      className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
    >
      {t.projects}
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/trainings" 
      className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
    >
      {t.certifications}
    </NavLink>
  </li>
</ul>

        {/* Action Buttons */}
        <div className="nav-actions">
          <Link to="/contact" className="contact-btn desktop-only">{t.contact}</Link>
          
          <button
            onClick={() => {
              console.log("Current theme before toggle:", theme);
              toggle();
              console.log("Theme toggle triggered");
            }}
            aria-label={`التبديل إلى ${theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}`}
            aria-pressed={theme === "dark"}
            className="icon-btn theme-toggle"
            style={{ cursor: "pointer" }}
          >
            {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
          </button>
          <button
            className={`icon-btn lang-btn ${isArabic ? 'arabic-text' : ''}`}
            onClick={() => setIsArabic(!isArabic)}
            aria-label="Toggle language"
          >
            {isArabic ? 'EN' : 'عربي'}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle mobile-only"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {menuItems.map((item, index) => (
            <li key={index} className="mobile-nav-item">
              {item.dropdown ? (
                <>
                  <button
                    className="mobile-nav-dropdown-toggle"
                    onClick={() => toggleDropdown(index)}
                    aria-expanded={activeDropdown === index}
                  >
                    <span>{item.label}</span>
                    <svg 
                      className={`dropdown-arrow ${activeDropdown === index ? 'rotated' : ''}`}
                      width="16" 
                      height="16" 
                      fill="currentColor" 
                      viewBox="0 0 16 16"
                    >
                      <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                    </svg>
                  </button>
                  <div className={`mobile-dropdown ${activeDropdown === index ? 'open' : ''}`}>
                    <ul className="mobile-dropdown-list">
                      {item.dropdown.map((subItem, subIndex) => (
                        <li key={subIndex}>
                          <a 
                            href={subItem.href} 
                            onClick={closeAllDropdowns}
                            className="mobile-dropdown-link"
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <a 
                  href={item.href} 
                  onClick={closeAllDropdowns}
                  className="mobile-nav-link"
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
          <li className="mobile-nav-item">
            <a href="#contact" onClick={closeAllDropdowns} className="mobile-contact">
              {t.contact}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;