/**
 * Quickly creates a basic Html element using DOM
 * @param {Object} htmlData
 * @param {string} htmlData.element
 * @param {string} htmlData.id  
 * @param {boolean} htmlData.isInnerHtml
 * @param {string} htmlData.text
 * @param {string[]} htmlData.classes
 * @param {Object[]} htmlData.styles
 * @returns {HTMLElement} built using data from argument 
 */
function createNewElement(htmlData) {
    const html = document.createElement(htmlData.element);

    if(htmlData.id !== undefined)
        html.id = htmlData.id;

    if(htmlData.isInnerHtml) 
        html.innerHTML = htmlData.text;
    else 
        html.textContent = htmlData.text;

    for(const htmlClass in htmlData.classes) 
        html.classList.add(htmlData.classes[htmlClass]);

    for(const style in htmlData.styles)
        html.style[style] = htmlData.styles[style];

    return html;
}

export { createNewElement }