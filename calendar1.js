// Each of these are their own class so that I can access them via hierarchy
// I have chosen this approach for the following reasons:
// - I don't know any better
// - I can allow for many months or even years worth of data to be ready
// - I can handle interactions for each UI element separetaly 
// - Separations of concern for better readability

/** Contains all objects for UI elements of calendar */
class Calendar {
    // ===== HTML Data Objects =====

    // ===== Private Methods =====
    #sortDateData(data) {
        let datesByDay = {};
        for(let date in data) {
            let day = parseInt(data[date].date.substring(8,10));
            datesByDay[day] = data[date];
        }
        return datesByDay;
    }

    // ===== Public Methods =====
    constructor(placeHolderDiv) {
        this.PlaceHolder = document.getElementById(placeHolderDiv)
    }
}

/** Contains all objects for days within a given month */
class Month {
    // ===== HTML Data Objects =====
    #divData = { 
        element: 'div',
        classes: [ 'month', 'calendarList' ]
    };
    #prevBtnData = {
        element: 'li',
        isInnerHtml: true,
        text: '&#10094;',
        classes: ['prev']
    };
    #nextBtnData = {
        element: 'li',
        isInnerHtml: true,
        text: '&#10095;',
        classes: ['next']
    };
    #monthLblData = {
        element: 'li',
        text: this.Month
    };
    #yearLblData = {
        element: 'span',
        isInnerHtml: false,
        text: this.Year,
        classes: ['test', 'testTwo'],
        styles: { fontSize: '18px', fontStyle: 'bold' }
    }

    // ===== Private Methods =====
    #createMonthElement() {
        const div = createNewElement(this.#divData);
        const list = createNewElement(document.createElement('ul'));
        const month = createNewElement(this.#monthLblData);

        month.appendChild(document.createElement('br'));
        month.appendChild(createNewElement(this.#yearLblData));

        list.appendChild(createNewElement(this.#prevBtnData));
        list.appendChild(createNewElement(this.#nextBtnData));
        list.appendChild(month);

        div.appendChild(list);

        return div;
    }

    #createDays(data) {
        let days = [];
        for(let i = 1; i > this.NumberOfDays; i++) {
            const event = data[i];
            if(event !== undefined)
                days.push(new Day(i, true, event.description));
            else 
                days.push(new Day(i, false));
        }
        return days;
    }

    // ===== Public Methods =====
    constructor(month, numberOfDays, year, data) {
        this.Month = month;
        this.NumberOfDays = numberOfDays;
        this.Year = year;
        this.Html = this.#createMonthElement();
        this.Days = this.#createDays();
    }

    RenderMonth(placeHolder) {
        for(const day in This.Days) 
            this.Html.appendChild(this.Days[day].Html);
        placeHolder.appendChild(this.Html);
    }
}

/** Contains data specific to the day of the year */
class Day {
    // ===== HTML Data Objects =====
    #listItemData = {
            element: 'li',
            text: this.Description
    };
    #dayNumberData = {
        element: 'span',
        text: this.Number,
        classes: [(this.IsEvent ? 'active' : '')]
    };
    #descriptionData = {
        element: 'span',
        text: this.Description
    }

    // ===== Private Methods =====
    #createDayElement() {
        const listItem = createNewElement(this.#listItemData);
        listItem.appendChild(createNewElement(this.#dayNumberData));
        listItem.appendChild(createNewElement(this.#descriptionData));
        return listItem;
    }

    // ===== Public Methods =====
    constructor(dayOfMonth, isEvent, description) {
        this.Number = dayOfMonth;
        this.IsEvent = isEvent;
        this.Description = description === undefined ?
            '' : description;
        this.Html = this.#createDayElement();
    }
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