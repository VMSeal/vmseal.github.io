import { ElementProvider } from "./util.js"
import { SectionProvider } from "./section.js"

export class TableOfContents {
    sections
    wrapper
    heading
    list

    constructor(sections) {
        this.sections = sections

        this.heading = document.createElement("h2")
        this.heading.textContent = "Table of Contents"

        this.list = document.createElement("ul")

        this.wrapper = document.createElement("section")
        this.wrapper.classList.add("table-of-contents")
    }

    #renderList(list = this.list, sections = SectionProvider.shared.tree) {
        for (const section of sections) {
            const li = document.createElement("li")
            const a = document.createElement("a")

            a.textContent = section.headingText
            a.href = section.hyperlink

            a.onclick = e => {
                e.preventDefault()
                section.scroll()
            }

            li.append(a)

            if (section.element.querySelectorAll("& > section").length > 0) {
                const nestedList = document.createElement("ul")
                this.#renderList(nestedList, section.children)
                li.append(nestedList)
            }

            list.append(li)
        }
    }

    render() {
        const fragment = new DocumentFragment()
        fragment.append(this.list)

        this.#renderList()
        this.wrapper.append(this.heading, fragment)

        ElementProvider.shared.get("overview")
            .append(this.wrapper)
    }
}