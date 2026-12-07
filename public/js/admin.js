// Amana - dispatcher panel checks

// Approve / Deny needs a reason.
document.querySelectorAll('.decision-form').forEach((form) => {
    validateForm(form, {
        reason: (v) => (v ? '' : 'Select a reason first.'),
    });
});

// Remove / Delete buttons ask first.
document.querySelectorAll('form[data-confirm]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        if (!confirm(form.dataset.confirm)) event.preventDefault();
    });
});

// Create-account form: the same rules as registration (AccountRules comes from auth.js).
// The license fields only matter for pilots, so they are hidden for other roles.
const userForm = document.getElementById('user-form');
if (userForm) {
    const licenseFields = document.getElementById('license-fields');
    const showLicense = () => {
        licenseFields.hidden = userForm.elements.role.value !== 'pilot';
    };
    userForm.elements.role.addEventListener('change', showLicense);
    showLicense();
    validateForm(userForm, AccountRules);
}

validateForm(document.getElementById('fleet-form'), {
    serial_no: (v) => (/^[A-Za-z0-9-]{3,30}$/.test(v) ? '' : 'Serial number: 3 to 30 letters, numbers or dashes.'),
    model: (v) => (v.length >= 2 ? '' : 'Enter the drone model.'),
});
