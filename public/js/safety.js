// Rafisa - safety and compliance checks

// Send-a-notice form: every field is needed, with sensible lengths.
validateForm(document.getElementById('notice-form'), {
    recipient_id: (v) => (v ? '' : 'Select who receives the notice.'),
    notice_type: (v) => (v ? '' : 'Select a category.'),
    subject: (v) => (v.length >= 3 && v.length <= 200 ? '' : 'Subject: 3 to 200 characters.'),
    message: (v) => (v.length >= 5 && v.length <= 1000 ? '' : 'Message: 5 to 1000 characters.'),
});

// The "Issue notice" links on the other safety pages open this page as notices.html?recipient_id=3:
// choose that person in the list straight away.
const noticeForm = document.getElementById('notice-form');
if (noticeForm) {
    const wanted = new URLSearchParams(location.search).get('recipient_id');
    if (wanted) noticeForm.elements.recipient_id.value = wanted;
}

// Incident updates: clearing a drone needs a written reason.
document.querySelectorAll('.incident-form').forEach((form) => {
    validateForm(form, {
        safety_notes: (v, f) =>
            f.elements.safety_status.value === 'Resolved / Cleared' && v.length < 5
                ? 'Write why the drone is cleared (at least 5 characters).'
                : '',
    });
});

// Archive buttons ask first.
document.querySelectorAll('form[data-confirm]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        if (!confirm(form.dataset.confirm)) event.preventDefault();
    });
});
