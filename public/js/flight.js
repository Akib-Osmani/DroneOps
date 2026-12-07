// Akib - flight plan checks
const COORD_RE = /^-?\d{1,3}(\.\d{1,6})?$/;

validateForm(document.getElementById('flight-form'), {
    drone_id: (v) => (v ? '' : 'Select a drone.'),
    start_time: (v) => {
        if (!v) return 'Pick a start date and time.';
        return new Date(v) > new Date() ? '' : 'The flight must be in the future.';
    },
    duration_min: (v) => {
        const n = Number(v);
        return v !== '' && Number.isInteger(n) && n >= 15 && n <= 240 ? '' : 'Duration must be 15 to 240 minutes.';
    },
    latitude: (v) =>
        COORD_RE.test(v) && Math.abs(v) <= 90 ? '' : 'Latitude: a number from -90 to 90, e.g. 23.822350.',
    longitude: (v) =>
        COORD_RE.test(v) && Math.abs(v) <= 180 ? '' : 'Longitude: a number from -180 to 180, e.g. 90.427160.',
    purpose: (v) => (v.length >= 5 ? '' : 'Describe the purpose (at least 5 characters).'),
});
