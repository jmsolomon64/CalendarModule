
/** This is just a fucking test */
function test() {
    console.log("Hello World");
}

class Calendar {
    static months = {
        jan: 'January',
        feb: 'February',
        mar: 'March',
        apr: 'April', 
        may: 'May',
        jun: 'June',
        jul: 'July',
        aug: 'August',
        sep: 'September',
        oct: 'October',
        nov: 'November',
        dec: 'December'
    };

    static days = {
        mon: 'Monday',
        tue: 'Tuesday',
        wed: 'Wednesday',
        thu: 'Thursday',
        fri: 'Friday',
        sat: 'Saturday',
        sun: 'Sunday'
    };

    static thirtyDays = [
        this.months.apr,
        this.months.jun,
        this.months.sep,
        this.months.nov
    ];

    static thirtyOneDays = [
        this.months.jan,
        this.months.mar,
        this.months.may,
        this.months.jul,
        this.months.aug,
        this.months.oct,
        this.months.dec
    ];

    #renderMonth(monthName, yearNum) {
        const placeHolder = this.placeHolder
        console.log(this.placeHolder);
        const mainDiv = document.createElement('div');
        const list = document.createElement('ul');
        const prev = document.createElement('li');
        const next = document.createElement('li');
        const month = document.createElement('li');
        const br = document.createElement('br');
        const year = createNewElement({
            element: 'span',
            isInnerHtml: false,
            text: yearNum,
            classes: ['test', 'testTwo'],
            styles: { fontSize: '18px', fontStyle: 'bold' }
        });

        mainDiv.classList.add('month');
        mainDiv.classList.add('calendarList');

        prev.classList.add('prev');
        prev.innerHTML = '&#10094;';

        next.classList.add('next');
        next.innerHTML = '&#10095;';

        month.textContent = monthName;
        
        //year.style.fontSize = '18px';
        //year.textContent = yearNum;

        month.appendChild(br);
        month.appendChild(year);

        list.appendChild(prev);
        list.appendChild(next);
        list.appendChild(month);

        mainDiv.appendChild(list);

        placeHolder.appendChild(mainDiv);
    } 

    #renderWeekdays() {
        const placeHolder = this.placeHolder
        const list = document.createElement('ul');

        for(let weekday in Calendar.days) {
            const listItem = document.createElement('li');
            listItem.textContent = Calendar.days[weekday];
            listItem.id = weekday;
            list.appendChild(listItem);
        }

        list.classList.add('weekdays');
        list.classList.add('calendarList');

        placeHolder.appendChild(list);
    }

    #renderDays(monthName, dates) {
        const days = Calendar.thirtyOneDays.includes(monthName) ? 31 : 
                   Calendar.thirtyDays.includes(monthName) ? 30 : 28;
        const sortedDays = this.#sortDays(dates);
        const list = document.createElement('ul');
        list.classList.add('days');
        list.classList.add('calendarList');

        for(let i = 1; i < days; i++) {
            // const listItem = createNewElement({
            //     element: 'li',
            //     isInnerHtml: false,
            //     text: i,
            //     classes: ['test'],
            //     style:
            // })
            const listItem = document.createElement('li');
            if(sortedDays[i] !== undefined) {
                const day = document.createElement('span');
                const desc = document.createElement('span');
                
                day.classList.add('active');
                day.textContent = i;
                desc.textContent = sortedDays[i].description;

                listItem.appendChild(day);
                listItem.appendChild(document.createElement('br'));
                listItem.appendChild(desc);
            } else {
                listItem.textContent = i;
            }
            list.appendChild(listItem);
        }

        this.placeHolder.appendChild(list);
    }

    #sortDays(dates) {
        let datesByDay = {};
        for(let date in dates) {
            let day = parseInt(dates[date].date.substring(8,10));
            datesByDay[day] = dates[date];
        }
        return datesByDay;
    }


    renderCalendar(monthName, year, dates) {
        this.#renderMonth(monthName, year);
        this.#renderWeekdays();
        this.#renderDays(monthName, dates);
        console.log(this.#sortDays(dates));
    }

    constructor(placeholderDiv) {
        this.placeHolder = document.getElementById(placeholderDiv);
        console.log('I have made something : ', this.placeHolder);
    }
}

class Day {
    #createElement() {
        const listItem = document.createElement('li');
        const day = document.createElement('span');
        day.classList.add('active');
        day.textContent = this.Number;
        listItem.appendChild(day);
        
        const desc = document.createElement('span');
        desc.textContent = this.Description;

        listItem.appendChild(document.createElement('br'));
        listItem.appendChild(desc);

        return listItem;
    }

    constructor(number, description, isEvent) {
        this.Number = number;
        this.Description = description;
        this.Html = this.#createElement();
    }
}

let testJson = {
    text: 'Hello World',
    isInnerHtml: false,
    classes: [
        'test',
        'anotherTest',
        'aThirdTest'
    ],
    element: 'h1'
}

function createNewElement(htmlData) {
    const html = document.createElement(htmlData.element);

    if(htmlData.isInnerHtml) 
        html.innerHTML = htmlData.text;
    else 
        html.textContent = htmlData.text;

    for(const htmlClass in htmlData.classes) 
        html.classList.add(htmlClass);

    for(const style in htmlData.styles)
        html.style[style] = htmlData.styles[style];

    return html;
}



export { test, Calendar }