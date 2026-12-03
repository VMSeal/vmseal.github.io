// Yes, we could simply just use `innerHTML`, but using it is inefficient compared to
// directly accessing the DOM and not going through the step of parsing the HTML.
const BOOTSTRAP_ICONS = {
    checkmark: () => {
        const svg = createSVGElement()
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttributeNS(null, 'd', 'M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0')

        svg.appendChild(path)
        return svg
    },
    link: () => {
        const svg = createSVGElement()
        const pathA = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        const pathB = document.createElementNS('http://www.w3.org/2000/svg', 'path')

        pathA.setAttributeNS(null, "d", "M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1 1 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4 4 0 0 1-.128-1.287z")
        pathB.setAttributeNS(null, "d", "M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243z")

        svg.append(pathA, pathB)
        return svg
    }
}

export function createSVGElement() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttributeNS(null, "width", "16");
    svg.setAttributeNS(null, "height", "16");
    svg.setAttributeNS(null, "viewBox", "0 0 16 16");
    svg.setAttributeNS(null, "fill", "currentColor");

    return svg;
}

export class ElementProvider {
    static shared = new ElementProvider()

    #elements = {
        navbar: document.getElementById('navbar'),
        content: document.getElementById('content'),
        overview: document.getElementById('_overview'),
    }

    constructor(elements=null) {
        if (elements !== null) {
            this.#elements = elements;
        }
    }

    get(key) {
        return this.#elements?.[key];
    }
}

export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function setIconOf(element, icon) {
    if (icon in BOOTSTRAP_ICONS) {
        const svg = BOOTSTRAP_ICONS[icon]()
        element.replaceChildren(svg)
    }
}
