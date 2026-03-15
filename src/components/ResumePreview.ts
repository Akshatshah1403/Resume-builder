/**
 * This file is intentionally minimal.
 * All rendering is handled on the client side in `src/public/app.js`.
 */

export interface ResumePreviewData {
  name: string;
  email?: string;
  phone?: string;
  summary?: string;
  education?: Array<{ institution: string; degree: string; start: string; end: string }>;
  workExperience?: Array<{
    company: string;
    position: string;
    start: string;
    end: string;
    responsibilities: string[];
  }>;
  skills?: string[];
}
