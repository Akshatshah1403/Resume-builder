"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateContact = void 0;
function validateContact(email, phone) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+?[0-9 \-()]{7,25}$/;
    return {
        email: emailRe.test(email),
        phone: phoneRe.test(phone),
    };
}
exports.validateContact = validateContact;
