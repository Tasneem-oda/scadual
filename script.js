document.addEventListener('DOMContentLoaded', function () {
    const calendarBody = document.getElementById('calendarBody');
    const monthYear = document.getElementById('monthYear');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const saveBtn = document.getElementById('saveBtn');
    const eventInput = document.getElementById('eventInput');
    const today = new Date();

    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    let selectedDayElement = null; // تغيير اسم المتغير ليكون أكثر وضوحًا
    let events = {}; // استخدام كائن لتخزين الأحداث

    function renderCalendar() {
        calendarBody.innerHTML = '';
        selectedDayElement = null; // إعادة تعيين اليوم المحدد عند تغيير الشهر

        monthYear.textContent = new Date(currentYear, currentMonth).toLocaleDateString('default', {
            month: 'long',
            year: 'numeric'
        });

        const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
        const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

        // إضافة أيام الأسبوع
        const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        daysOfWeek.forEach(dayName => {
            const dayNameElement = document.createElement('div');
            dayNameElement.classList.add('day-name');
            dayNameElement.textContent = dayName;
            calendarBody.appendChild(dayNameElement);
        });

        for (let i = 0; i < firstDayOfMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day', 'empty-day');
            calendarBody.appendChild(dayElement);
        }

        for (let i = 1; i <= totalDaysInMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day');
            dayElement.textContent = i;
            dayElement.dataset.day = i;

            // تمييز اليوم الحالي
            if (i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
                dayElement.classList.add('today');
            }

            // عرض الحدث المخزن
            const eventKey = `${currentYear}-${currentMonth}-${i}`;
            if (events[eventKey]) {
                dayElement.classList.add('event');
                dayElement.dataset.event = events[eventKey];
            }

            dayElement.addEventListener('click', function () {
                selectDay(this);
            });
            calendarBody.appendChild(dayElement);
        }
    }

    function selectDay(dayElement) {
        if (selectedDayElement) {
            selectedDayElement.classList.remove('selected');
        }
        selectedDayElement = dayElement;
        selectedDayElement.classList.add('selected');

        // عرض الحدث الموجود في حقل الإدخال
        const eventKey = `${currentYear}-${currentMonth}-${dayElement.dataset.day}`;
        eventInput.value = events[eventKey] || '';
    }

    saveBtn.addEventListener('click', function () {
        if (!selectedDayElement || selectedDayElement.classList.contains('empty-day')) {
            alert('الرجاء اختيار يوم صالح أولاً.');
            return;
        }

        const eventText = eventInput.value.trim();
        const day = selectedDayElement.dataset.day;
        const eventKey = `${currentYear}-${currentMonth}-${day}`;

        if (eventText) {
            events[eventKey] = eventText;
            selectedDayElement.classList.add('event');
            selectedDayElement.dataset.event = eventText;
        } else {
            // حذف الحدث إذا كان حقل الإدخال فارغًا
            delete events[eventKey];
            selectedDayElement.classList.remove('event');
            delete selectedDayElement.dataset.event;
        }

        eventInput.value = '';
    });

    renderCalendar();

    prevBtn.addEventListener('click', function () {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextBtn.addEventListener('click', function () {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });
});