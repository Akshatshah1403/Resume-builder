export interface ResumeFormData {
  name: string;
  email: string;
  phone: string;
  summary?: string;

  education: Array<{ institution: string; degree: string; start: string; end: string }>;
  workExperience: Array<{
    company: string;
    position: string;
    start: string;
    end: string;
    responsibilities: string[];
  }>;
  skills: string[];
}

export function validateContact(email: string, phone: string) {
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRe = /^\+?[0-9 \-()]{7,25}$/;
  return {
    email: emailRe.test(email),
    phone: phoneRe.test(phone),
  };
}

