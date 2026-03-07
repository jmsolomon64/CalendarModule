//import { test, Calendar }from './calendar.js'
//import { Calendar } from './calendar.js';
import { Day, Month, Calendar } from './calendar1.js'

const testJson = [
    {
        date: '2025-04-09',
        description: 'Jacob\'s Birthday'
    },
    {
        date: '2025-04-01',
        description: 'April Fool\'s Day'
    },
    {
        date: '2025-12-25',
        decription: 'Chrimmas'
    },
    {
        date: '2025-04-24',
        description: 'Caden\'s Birthday'
    }
];

//test();
document.addEventListener('DOMContentLoaded', function(event) {
    // let day = new Day(64, true, 'Test Day');
    // console.log('day: ', day);
    let doc = document.getElementById('calendarDiv');
    // console.log('div: ', doc); 
    // let list = document.createElement('ul');
    // list.classList.add('calendarList');
    // list.classList.add('days');
    // doc
    // .appendChild(list)
    // .appendChild(day.RenderDay());

    let calendar = new Calendar('calendarDiv', testJson);
    calendar.RenderCalendar(2025, Month.months.apr);
    // let month = new Month(Month.months.apr, 31, 2026, null);
    // doc.appendChild(month.RenderMonth());
    //let cal = new Calendar('calendarDiv');
    //cal.renderCalendar(Calendar.months.jan, 2025, testJson);
});