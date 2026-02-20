import { test, Calendar }from './calendar.js'

const testJson = [
    {
        date: '2025-04-09',
        description: 'Jacob\'s Birthday'
    },
    {
        date: '2025-04-01',
        description: 'April Fool\'s Day'
    }
];

test();
document.addEventListener('DOMContentLoaded', function(event) {
    let cal = new Calendar('calendarDiv');
    cal.renderCalendar(Calendar.months.jan, 2025, testJson);
});