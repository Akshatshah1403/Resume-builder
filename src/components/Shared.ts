export function validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

export function validatePhoneNumber(phone: string): boolean {
    const re = /^\+?[1-9]\d{1,14}$/;
    return re.test(phone);
}

export const DEFAULT_RESUME_DATA = {
    name: '',
    email: '',
    phone: '',
    education: [],
    workExperience: []
};