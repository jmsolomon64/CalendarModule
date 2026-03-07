import { createNewElement } from "./htmlEssentials.js";

/** Contains data specific to the day of the year */
class Day {
    // ===== HTML Data Objects =====
    static #dayListData(number) {
        return {
            element: 'li',
            id: `day${number}`
        };
    }
    static #dayNumberData(number, isEvent)  {
        const classes = isEvent ? ['active'] : [];
        return {
            element: 'span',
            text: number,
            classes: classes
        };
    }
    static #descriptionData(description) {
        return {
            element: 'span',
            text: description
        };
    }

    // ===== Public Methods =====
    /**
     * Creates instance of Day
     * @param {int} dayOfMonth 
     * @param {boolean} isEvent 
     * @param {string} description 
     */
    constructor(dayOfMonth, isEvent, description) {
        this.Number = dayOfMonth;
        this.IsEvent = isEvent;
        this.Description = description === undefined ?
            '' : description;
    }
    /**
     * Renders Html for specific Day
     * @returns {HTMLElement}
     */
    RenderDay() {
        const listItem = createNewElement(Day.#dayListData(this.Number));
        listItem.appendChild(createNewElement(Day.#dayNumberData(this.Number, this.IsEvent)));
        listItem.appendChild(document.createElement('br'));
        listItem.appendChild(createNewElement(Day.#descriptionData(this.Description)));
        return listItem;
    }
    /** @returns {string} Id of Day list item */
    GetDayId() { return Day.#dayListData(this.Number).id };
}

/** Contains all objects for days within a given month */
class Month {
    // ===== HTML Data Objects =====
    // === Month Label Components
    static #divData = { 
        element: 'div',
        classes: [ 'month', 'calendarList' ]
    };
    static #prevBtnData = {
        element: 'li',
        isInnerHtml: true,
        text: '&#10094;',
        classes: ['prev'],
        id: 'calendarPrevBtn'
    };
    static #nextBtnData = {
        element: 'li',
        isInnerHtml: true,
        text: '&#10095;',
        classes: ['next'],
        id: 'calendarNextBtn'
    };
    static #monthLblData(month) {
        return {
            element: 'li',
            text: month
        };
    }
    static #yearLblData(year) {
        return {
            element: 'span',
            text: year,
            styles: { fontSize: '18px', fontStyle: 'bold' }
        };
    }
    // === Weekday Components
    static #weekdayListData = {
        element: 'ul',
        classes: ['weekdays', 'calendarList']
    };
    static #weekdayData(day) {
        return {
            element: 'li',
            text: day,
            id: day
        };
    }
    // === Day Components
    static #dayListData = {
        element: 'ul',
        classes: ['days', 'calendarList']
    };

    // ===== Other Static Members =====
    //static prevBtnId = ;
    static weekDays = {
        mon: 'Monday',
        tue: 'Tuesday',
        wed: 'Wednesday',
        thu: 'Thursday',
        fri: 'Friday',
        sat: 'Saturday',
        sun: 'Sunday'
    };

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

    // ===== Private Methods =====
    /** Renders buttons and label for top of calendar */
    #createMontLabelElement() {
        const month = createNewElement(Month.#monthLblData(this.Month));
        month.appendChild(document.createElement('br'));
        month.appendChild(createNewElement(Month.#yearLblData(this.Year)));
        
        const list = document.createElement('ul');
        list.appendChild(createNewElement(Month.#prevBtnData));
        list.appendChild(createNewElement(Month.#nextBtnData));
        list.appendChild(month);
        
        const div = createNewElement(Month.#divData);
        div.appendChild(list);

        return div;
    }
    /** Render Html that displays weekdays on calendar */
    #createWeekdaysElement() {
        const list = createNewElement(Month.#weekdayListData);
        for(const day in Month.weekDays) 
            list.appendChild(createNewElement(Month.#weekdayData(Month.weekDays[day])));
        return list;
    }
    /** Renders all Html for the Month's Days */
    #createDaysElement() {
        const list = createNewElement(Month.#dayListData);
        for(const day in this.Days) 
            list.appendChild(this.Days[day].RenderDay());
        return list;
    }
    /** Constructs all Day instances for the Month */
    #createDays(data) {
        let days = [];
        for(let i = 1; i < this.NumberOfDays + 1; i++) {
            if(data != null) {
                let index = i < 10 ? `0${i}` : i;
                if(data[index] !== undefined) {
                    days.push(new Day(i, true, data[index][0].description));
                    continue;
                }
            }
            days.push(new Day(i, false, ''));
        }
        return days;
    }

    // ===== Public Methods =====
    /**
     * Creates instance of Month
     * @param {string} month 
     * @param {int} numberOfDays 
     * @param {int} year 
     * @param {Object} data 
     */
    constructor(month, numberOfDays, year, data) {
        this.Month = month;
        this.NumberOfDays = numberOfDays;
        this.Year = year;
        this.Days = this.#createDays(data);
    }
    /**
     * Renders HTML for the Month and all its Days
     * @returns {HTMLDivElement}
     */
    RenderMonth() {
        const month = document.createElement('div');
        month.appendChild(this.#createMontLabelElement());
        month.appendChild(this.#createWeekdaysElement());
        month.appendChild(this.#createDaysElement());
        return month;
    }
    /** @returns {string} Previous button element's Id */
    static GetPrevBtnId() { return Month.#prevBtnData.id; }
    /** @returns {string} Next button element's Id */
    static GetNextBtnId() { return Month.#nextBtnData.id; }
}

/** Contains all objects for UI elements of calendar */
class Calendar {
    // ===== Static Properties =====
    static #thirtyDays = [
        Month.months.apr,
        Month.months.jun,
        Month.months.sep,
        Month.months.nov
    ];
    static #thirtyOneDays = [
        Month.months.jan,
        Month.months.mar,
        Month.months.may,
        Month.months.jul,
        Month.months.aug,
        Month.months.oct,
        Month.months.dec
    ];

    // ===== Private Methods =====
    /** Gets number of month and if it is < 10, it will prepend a '0' to it */
    static #getMonthIndex(monthName) {
        let index = 1;
        for(const month in Month.months) {
            if(Month.months[month] === monthName) break;
            index++;
        }
        return index;
    }
    static #getMonthName(monthNum) {
        let i = 1;
        for(const month in Month.months) {
            if(i == monthNum) return Month.months[month];
            i++;
        }
    }
    /** Determines how many days this month contains */
    static #getDaysForMonth(month) {
        return Calendar.#thirtyOneDays.includes(month) ? 31 
             : Calendar.#thirtyDays.includes(month) ? 30 : 28;
    }
    /** Sorts dates by checking the substring to group data
     *  The substring used for grouping is depended on type param
     */
    static #sortDateData(data, type) {
        let substringRng = type == 'year' ? [0, 4] 
            : type == 'month' ? [5, 7]
            : type == 'day' ? [8, 10] : [];

        let sortedData = {};
        for(const item in data) {
            const key = data[item].date.substring(substringRng[0], substringRng[1]);
            if(sortedData[key] === undefined)
                sortedData[key] = [];
            sortedData[key].push(data[item]);
        }
        return sortedData;
    }
    /** 
     * Creates all data into a hierarchy of Year -> Month -> Day -> array of events for day
     * Each property is set up to be the number of the year, month or day
     * Day properties will have the prepended 0 if the date is < 10
     */
    static #prepareData(data) {
        return new Promise(function (resolve, reject) {
            let sortedData = {};
            const yearlyData = Calendar.#sortDateData(data, 'year');
            for(const yearData in yearlyData) {
                if(sortedData[yearData] === undefined)
                    sortedData[yearData] = {};

                const monthlyData = Calendar.#sortDateData(yearlyData[yearData], 'month');
                for(const monthData in monthlyData) {
                    if(sortedData[yearData][monthData] === undefined) 
                        sortedData[yearData][monthData] = {};

                    const dailyData = Calendar.#sortDateData(monthlyData[monthData], 'day');
                    for(const dayData in dailyData) {
                        if(sortedData[yearData][monthData][dayData] === undefined)
                            sortedData[yearData][monthData][dayData] = [];
                        for(const event in dailyData[dayData])
                            sortedData[yearData][monthData][dayData].push(dailyData[dayData][event]);
                    }
                } 
            }
            resolve(sortedData);
        });
    }

    #checkSortedData(month, year) {
        if(this.SortedData[year] !== undefined) 
            if(this.SortedData[year][month] !== undefined) 
                return true;
        return false;
    }

    #prevButtonEvent() {
        document.getElementById(Month.GetPrevBtnId())
        .addEventListener('click',() => {
            let year = this.Month.Year;
            let month = Calendar.#getMonthIndex(this.Month.Month);

            if(month == 1) {
                month = 12;
                year -= 1;
            } else month -= 1;
            
            this.RenderCalendar(year, Calendar.#getMonthName(month));
        });
    }

    #nextButtonEvent() {
        document.getElementById(Month.GetNextBtnId())
        .addEventListener('click',() => {
            let year = this.Month.Year;
            let month = Calendar.#getMonthIndex(this.Month.Month);
            
            if(month == 12) {
                month = 1;
                year += 1;
            } else month += 1;
            
            this.RenderCalendar(year, Calendar.#getMonthName(month));
        });
    }

    /** Associates calendar data for month/year combo
     *  Clears current calendar HTML
     *  Renders out new month
     */
    #renderCalendar(year, month) {
        let data = {};
        let monthIndex = Calendar.#getMonthIndex(month);
        monthIndex = monthIndex < 10 ? `0${monthIndex}` : monthIndex;
        // if(this.SortedData[year] !== undefined) {
        //     if(this.SortedData[year][monthIndex] !== undefined) 
        //         data = this.SortedData[year][monthIndex];
        //     else data = null;
        // }

        if(this.#checkSortedData(monthIndex, year))
            data = this.SortedData[year][monthIndex];
        else data = null;
        
        this.PlaceHolder.innerHTML = '';
        /** @type {Month} */
        this.Month = new Month(month, Calendar.#getDaysForMonth(month), year, data, data);
        this.PlaceHolder.appendChild(this.Month.RenderMonth());
        this.#prevButtonEvent();
        this.#nextButtonEvent();
    }

    // ===== Public Methods =====
    /**
     * Construct instance of Calendar
     * @param {string} placeHolderDiv 
     * @param {Object[]} data Calendar data
     * @param {string} data[].date string date in yyyy-MM-dd
     * @param {string} date[].description 
     */
    constructor(placeHolderDiv, data) {
        this.PlaceHolder = document.getElementById(placeHolderDiv)
        this.SortedData = null;
        this.Data = data;
        this.Month = {};
    }

    /**
     * Render all Html necessary for calendar
     * @param {int} year Year that month resides in
     * @param {string} month Month name 
     */
    RenderCalendar(year, month) {
        if(this.SortedData === null) {
            Calendar.#prepareData(this.Data).then((data) => {
                this.SortedData = data;
                this.#renderCalendar(year, month)
            });
        }
        else this.#renderCalendar(year, month);
    }
}

export { Day, Month, Calendar }