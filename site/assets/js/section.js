import {setIconOf, sleep, ElementProvider} from "./util.js";

const CURRENT_BASE_URL = window.location.origin + window.location.pathname

function sectionElementHasValidIdentifier(id) {
    return id && id?.[0] !== "_"
}

class SectionAnchor {
    heading
    link
    anchor

    constructor(heading, link) {
        this.heading = heading;
        this.link = link;

        this.anchor = null
    }

    beforeRender() {
        this.anchor = document.createElement("button")
        this.anchor.classList.add("anchor");
        const label = `Copy link for the "${this.heading}" section`
        this.anchor.ariaLabel = label
        this.anchor.title = label

        setIconOf(this.anchor, "link")

        this.anchor.addEventListener("click", e => this.onClick(e));
    }

    async onClick() {
        await navigator.clipboard.writeText(this.link)

        this.anchor.classList.add("did-copy")
        setIconOf(this.anchor, "checkmark")

        await sleep(900)

        this.anchor.classList.remove("did-copy")
        setIconOf(this.anchor, "link")
    }
}

export class SectionProvider {
    static shared = new SectionProvider()

    #map
    #array
    #tree

    constructor() {
        this.#map = new Map()
        this.#array = []
        this.#tree = []
    }

    #allSectionElements() {
        return ElementProvider.shared.get("content")
            .getElementsByTagName("section")
    }

    get array() {
        return this.#array
    }

    get tree() {
        return this.#tree
    }

    #treeNode(parentElement) {
        const childSectionElements = parentElement.querySelectorAll("& > section")

        const nodes = []

        for (const childSectionElement of childSectionElements) {
            const section = new Section(childSectionElement, this.#treeNode(childSectionElement))
            nodes.push(section)
        }

        return nodes
    }

    accessById(id) {
        return this.#map.get(id)
    }

    populate() {
        if (this.#array.length > 0) {
            return
        }

        const elements = this.#allSectionElements()

        for (const element of elements) {
            const id = element.id

            if (sectionElementHasValidIdentifier(id)) {
                const section = new Section(element, [])

                this.#array.push(section)
                this.#map.set(id, section)
            }
        }
    }

    populateTree() {
        const rootSections = this.#array
            .filter(element => element.element.parentElement.id === ElementProvider.shared.get("content").id)

        for (const rootSection of rootSections) {
            rootSection.children = this.#treeNode(rootSection.element)
        }

        this.#tree.push(...rootSections)
    }
}

export class Section {
    element
    heading
    id
    parent
    children
    anchor

    #headingText

    constructor(element, children) {
        this.element = element
        this.heading = this.element.firstElementChild
        this.id = this.element.id
        this.children = children
        this.parent = ElementProvider.shared.get("content")

        this.#headingText = this.heading.textContent

        this.anchor = sectionElementHasValidIdentifier(this.id)
            ? new SectionAnchor(this.#headingText, this.hyperlink)
            : null
    }

    update() {
        if (this.anchor) {
            this.anchor.beforeRender(this.heading.textContent)
            this.heading.appendChild(this.anchor.anchor)
        }
    }

    scroll() {
        const navbar = document.getElementById("navbar")

        window.scrollTo({
            top: this.heading.offsetTop - navbar.offsetHeight,
            left: 0,
            behavior: 'smooth'
        })

        this.heading.classList.add('scrolled-into-view')

        // Used for removing the hash in the URL, if any, to ensure
        // the hash is not unintentionally included if the user decides
        // to copy the current address.
        const onScrollAway = function () {
            const updatedURL = window.location.origin + window.location.pathname

            window.history.replaceState({}, document.title, updatedURL)
            window.removeEventListener('scrollend', onScrollAway)
        }

        window.addEventListener("scroll", onScrollAway)
    }

    get headingText() {
        return this.#headingText
    }

    get hyperlink() {
        return CURRENT_BASE_URL + `#${this.id}`
    }
}