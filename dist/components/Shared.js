"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_RESUME_DATA = exports.validatePhoneNumber = exports.validateEmail = void 0;
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
exports.validateEmail = validateEmail;
function validatePhoneNumber(phone) {
    const re = /^\+?[1-9]\d{1,14}$/;
    return re.test(phone);
}
exports.validatePhoneNumber = validatePhoneNumber;
exports.DEFAULT_RESUME_DATA = {
    name: '',
    email: '',
    phone: '',
    education: [],
    workExperience: []
};
