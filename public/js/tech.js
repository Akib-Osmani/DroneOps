// Nashid - maintenance form checks and confirmations
validateForm(document.getElementById('maintenance-form'), {
    drone_id: (v) => (v ? '' : 'Select a drone.'),
    description: (v) => (v.length >= 5 ? '' : 'Describe the work done (at least 5 characters).'),
    cycles_added: (v) => {
        const n = Number(v);
        return v !== '' && Number.isInteger(n) && n >= 0 && n <= 1000 ? '' : 'Battery cycles: a whole number from 0 to 1000.';
    },
    status: (v, form) =>
        form.elements.damage.checked && v === 'Active' ? 'A damaged drone must be set to Grounded.' : '',
});

// Ask before grounding or clearing a drone.
document.querySelectorAll('form[data-confirm]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        if (!confirm(form.dataset.confirm)) event.preventDefault();
    });
});
