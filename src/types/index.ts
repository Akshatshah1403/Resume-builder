export interface ResumeData {
    name: string;
    email: string;
    phone: string;
    education: Education[];
    workExperience: WorkExperience[];
}

export interface Education {
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
}

export interface WorkExperience {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    responsibilities: string[];
}