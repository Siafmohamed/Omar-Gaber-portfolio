// src/utils/email.js
import { send } from "@emailjs/browser";

const SERVICE_ID = "service_3g749os";
const TEMPLATE_ID = "template_nahn5kd";
const PUBLIC_KEY = "-JwTnq4TP2hcGuWuz";

export function sendContactEmail(data = {}) {
  const {
    name = '',
    email = '',
    phone = '',
    subject = '',
    message = '',
    locale = 'en-US'
  } = data;

  // صيغة وقت قابلة للعرض
  const time = new Date().toLocaleString(locale, {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true
  });

  const templateParams = {
    // duplicate keys so القالب يقبل أي اسم متوقع
    name: name || '-',           // for templates using {{name}}
    from_name: name || '-',      // for templates using {{from_name}}

    email: email || '-',         // for templates using {{email}}
    from_email: email || '-',    // for templates using {{from_email}}

    phone: phone || '-',
    subject: subject || '(no subject)',
    message: message || '',

    // time variants
    time,                        // for templates using {{time}}
    timestamp: time,             // for templates using {{timestamp}}
    sent_at: time,               // for templates using {{sent_at}}

    // useful for reply-to behavior
    reply_to: email || ''
  };

  console.log('EmailJS templateParams:', templateParams); // optional debug
  return send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
}
