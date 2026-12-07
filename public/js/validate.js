// Akib - shared form-checking helpers. Every member's script uses these.

// Show an error message under a field, or clear it when the message is empty.
function setError(input, message) {
    let el = input.parentElement.querySelector('.field-error');
    if (!el) {
        el = document.createElement('small');
        el.className = 'field-error';
        input.insertAdjacentElement('afterend', el);
    }
    el.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
}

// rules = { fieldName: (value, form) => 'error message' or '' }
// Turns off the browser's own pop-ups so these messages show instead.
function validateForm(form, rules) {
    if (!form) return;
    form.noValidate = true;
    const check = (name) => {
        const input = form.elements[name];
        if (!input) return true;
        const value = input.type === 'password' ? input.value : input.value.trim();
        const message = rules[name](value, form) || '';
        setError(input, message);
        return !message;
    };
    form.addEventListener('submit', (event) => {
        const ok = Object.keys(rules).map(check).every(Boolean);
        if (!ok) {
            event.preventDefault();
            form.querySelector('.invalid')?.focus();
        }
    });
    // Check a field again as soon as the user changes it.
    for (const name of Object.keys(rules)) {
        form.elements[name]?.addEventListener('change', () => check(name));
    }
}

// True for a 'YYYY-MM-DD' date after today.
function isFutureDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(value + 'T00:00:00') > today;
}
