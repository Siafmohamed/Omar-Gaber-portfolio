import React, { useState, useEffect } from 'react';
import { sendContactEmail } from '../utils/email';
import './Contact.css';
import { useTheme } from './useTheme';

const ContactSection = ({isArabic = false }) => {
const [currentIsArabic, setCurrentIsArabic] = useState(isArabic);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
const { theme } = useTheme();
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

  const translations = {
    en: {
      contactTitle: 'Get In Touch',
      subtitle: 'Let\'s discuss your training and development needs',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'Enter your email address',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'Enter your phone number',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'What is this regarding?',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me more about your requirements...',
      sendButton: 'Send Message',
      sendingButton: 'Sending...',
      successMessage: 'Message sent successfully! I\'ll get back to you soon.',
      errorMessage: 'Failed to send message. Please try again.',
      contactInfo: 'Contact Information',
      emailInfo: 'Email Address',
      responseTime: 'Response Time',
      responseTimeValue: 'Within 24 hours',
      availability: 'Availability',
      availabilityValue: 'Monday - Friday, 9 AM - 6 PM',
      location: 'Location',
      locationValue: 'Mansoura',
      requiredField: 'This field is required',
      invalidEmail: 'Please enter a valid email address'
    },
    ar: {
      contactTitle: 'تواصل معي',
      subtitle: 'دعنا نناقش احتياجاتك في التدريب والتطوير',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: 'أدخل رقم هاتفك',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'ما هو الغرض من التواصل؟',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'أخبرني المزيد عن متطلباتك...',
      sendButton: 'إرسال الرسالة',
      sendingButton: 'جاري الإرسال...',
      successMessage: 'تم إرسال الرسالة بنجاح! سأتواصل معك قريباً.',
      errorMessage: 'فشل في إرسال الرسالة. حاول مرة أخرى.',
      contactInfo: 'معلومات التواصل',
      emailInfo: 'البريد الإلكتروني',
      responseTime: 'وقت الاستجابة',
      responseTimeValue: 'خلال 24 ساعة',
      availability: 'التوفر',
      availabilityValue: 'الاثنين - الجمعة، 9 ص - 6 م',
      location: 'الموقع',
      locationValue: 'المنصورة',
      requiredField: 'هذا الحقل مطلوب',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح'
    }
  };
  const currentLang = currentIsArabic ? 'ar' : 'en';
  const t = translations[currentLang];

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t.requiredField;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.requiredField;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t.invalidEmail;
    }

    if (!formData.subject.trim()) {
      newErrors.subject = t.requiredField;
    }

    if (!formData.message.trim()) {
      newErrors.message = t.requiredField;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };


  return (
    <section id="contact" className={`contact-section ${theme}`}  dir={currentIsArabic ? 'rtl' : 'ltr'}>
      <div className="contact-container">
        <div className="contact-header fade-in-up">
          <h2 className="contact-title">{t.contactTitle}</h2>
          <p className="contact-subtitle">{t.subtitle}</p>
        </div>

        <div className="contact-content">
          <div className="contact-form-container fade-in-left">
            <div className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    {t.nameLabel} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder={t.namePlaceholder}
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  {errors.name && <div className="error-message">{errors.name}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    {t.emailLabel} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder={t.emailPlaceholder}
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && <div className="error-message">{errors.email}</div>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder={t.phonePlaceholder}
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">
                    {t.subjectLabel} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className={`form-input ${errors.subject ? 'error' : ''}`}
                    placeholder={t.subjectPlaceholder}
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                  {errors.subject && <div className="error-message">{errors.subject}</div>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  {t.messageLabel} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'error' : ''}`}
                  placeholder={t.messagePlaceholder}
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                ></textarea>
                {errors.message && <div className="error-message">{errors.message}</div>}
              </div>

              <button 
                className="submit-button"
                disabled={isSubmitting}
                onClick={handleSubmit}
              >
                {isSubmitting && <div className="loading-spinner"></div>}
                {isSubmitting ? t.sendingButton : t.sendButton}
              </button>

              {submitStatus === 'success' && (
                <div className="status-message success">
                  {t.successMessage}
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="status-message error">
                  {t.errorMessage}
                </div>
              )}
            </div>
          </div>

          <div className="contact-info-container fade-in-right">
            <div className="contact-info">
              <h3 className="contact-info-title">{t.contactInfo}</h3>
              
              <div className="info-item">
                <div className="info-label">
                  {t.emailInfo}
                </div>
                <div className="info-value">
                  <a href="mailto:omargaber1491@gmail.com" className="email-link">
                    omargaber1491@gmail.com
                  </a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-label">
                  {t.responseTime}
                </div>
                <div className="info-value">{t.responseTimeValue}</div>
              </div>

              <div className="info-item">
                <div className="info-label">
                  {t.availability}
                </div>
                <div className="info-value">{t.availabilityValue}</div>
              </div>

              <div className="info-item">
                <div className="info-label">
                  {t.location}
                </div>
                <div className="info-value">{t.locationValue}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;