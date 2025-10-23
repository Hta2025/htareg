const coursesUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTQghOdUAW_v2svTLHGwZWpWU2x7tdsE24m8LPOGKFZNlef2q91JD88aEoMF5psdDbJzYZV4TmhoWig/pub?gid=0&single=true&output=csv';

async function loadCourses() {
    try {
        const response = await fetch(coursesUrl);
        const data = await response.text();
        const rows = data.split('\n').map(r => r.split(','));

        const selector = document.getElementById('course-selector');
        selector.innerHTML = '<option value="">اختر الدورة</option>';

        rows.slice(1).forEach(row => {
            const option = document.createElement('option');
            option.value = row[0];
            option.textContent = row[0];
            selector.appendChild(option);
        });

        document.getElementById('loading-spinner').style.display = 'none';
    } catch (error) {
        document.getElementById('loading-spinner').innerHTML = '<p class="text-danger">فشل تحميل قائمة الدورات. يرجى إعادة المحاولة لاحقًا.</p>';
    }
}

loadCourses();

document.getElementById('course-selector').addEventListener('change', function () {
    const selectedCourse = this.value;
    const detailsSection = document.getElementById('course-details');
    const fields = document.querySelector('.registration-fields');

    if (selectedCourse) {
        detailsSection.innerHTML = `<div class='alert alert-success'>تم اختيار دورة: <strong>${selectedCourse}</strong></div>`;
        fields.style.display = 'block';
    } else {
        detailsSection.innerHTML = '';
        fields.style.display = 'none';
    }
});

document.getElementById('course-registration-form').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('تم إرسال التسجيل بنجاح! سيتم التواصل معك قريبًا.');
});
