// Akib - login, registration and profile checks
const EMAIL_RE = /^[A-Za-z0-9._%+-]+@(student\.)?aiub\.edu$/i;
const LICENSE_RE = /^DRN-\d{6}$/i;

// Forms without a role field (registration, pilot profile) are for pilots.
const isPilot = (form) => !form.elements.role || form.elements.role.value === 'pilot';

function passwordError(value) {
    if (value.length < 8) return 'Password needs at least 8 characters.';
    if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Password needs a letter and a number.';
    return '';
}

// Also used by admin.js for the dispatcher's "Create account" form.
const AccountRules = {
    name: (v) => (v.length >= 2 ? '' : 'Enter a full name (at least 2 characters).'),
    email: (v) => (EMAIL_RE.test(v) ? '' : 'Use a university email: @aiub.edu or @student.aiub.edu.'),
    password: passwordError,
    confirm: (v, form) => (v === form.elements.password.value ? '' : 'Passwords do not match.'),
    license_no: (v, form) => (!isPilot(form) || LICENSE_RE.test(v) ? '' : 'License number looks like DRN-123456.'),
    license_expiry: (v, form) => (!isPilot(form) || isFutureDate(v) ? '' : 'License expiry must be a future date.'),
};

validateForm(document.getElementById('login-form'), {
    email: (v) => (v ? '' : 'Enter your email.'),
    password: (v) => (v ? '' : 'Enter your password.'),
});

validateForm(document.getElementById('register-form'), AccountRules);

validateForm(document.getElementById('profile-form'), {
    ...AccountRules,
    email: () => '', // the email can't be changed
    password: (v) => (v === '' ? '' : passwordError(v)),
});
