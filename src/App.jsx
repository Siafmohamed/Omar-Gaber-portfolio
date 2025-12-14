// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import './App.css';
import './utils/global.css';

import AboutSection from './Compontens/Aboutme';
import ContactSection from './Compontens/contact';
import EducationSection from './Compontens/Education';
import ExperienceSection from './Compontens/Experiancre';
import Footer from './Compontens/Footer';
import Navbar from './Compontens/Navbar';
import TrainingsSection from './Compontens/Trainings';
import ProjectsSection from './Compontens/Projects';
import ProjectDetails from './Compontens/ProjectDetails';
import ScrollToTop from './Compontens/ScrollToTop';
import ScrollToTopButton from './Compontens/ScrollToTopButton';
import EducationSections from './Compontens/EducationSection';

function HomePage({isArabic = false }) {
  const [currentIsArabic, setCurrentIsArabic] = useState(isArabic);

  // Listen for language changes from navbar
  useEffect(() => {
    const handleLanguageChange = (event) => {
      setCurrentIsArabic(event.detail.isArabic);
    };
    
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  // Update state when prop changes
  useEffect(() => {
    setCurrentIsArabic(isArabic);
  }, [isArabic]);

  return (
    <div className="App">
      <AboutSection isArabic={currentIsArabic} />
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>404 — الصفحة غير موجودة</h1>
      <p>الرجوع إلى <a href="/">الصفحة الرئيسية</a></p>
    </div>
  );
}

function App() {
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      setIsArabic(event.detail.isArabic);
    };
    
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <ScrollToTopButton />
      <Routes>
        <Route path="/" element={<HomePage isArabic={isArabic} />} />
        <Route path="/aboutUs" element={<div><AboutSection isArabic={isArabic} /></div>} />
        <Route path="/education" element={<div><EducationSection isArabic={isArabic} /></div>} />
        <Route path="/experience" element={<div><ExperienceSection isArabic={isArabic} /></div>} />
        <Route path="/trainings" element={<div><TrainingsSection isArabic={isArabic} /></div>} />
        <Route path="/projects" element={<div><ProjectsSection isArabic={isArabic} /></div>} />
        <Route path="/project/:id" element={<div><ProjectDetails isArabic={isArabic} /></div>} />
        <Route path="/education-details/:id" element={<div><EducationSections isArabic={isArabic} /></div>} />
        <Route path="/contact" element={<div><ContactSection isArabic={isArabic} /></div>} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer isArabic={isArabic} />
    </>
  );
}

export default App;