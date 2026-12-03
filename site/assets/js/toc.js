import {ElementProvider} from "./util.js";
import {SectionProvider} from "./section.js";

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

    render() {
        const fragment = new DocumentFragment()
        fragment.append(this.list)

        for (const section of SectionProvider.shared.array) {
            const li = document.createElement("li")
            const a = document.createElement("a")

            a.textContent = section.headingText
            a.href = section.hyperlink

            a.onclick = e => {
                e.preventDefault()
                section.scroll()
            }

            li.append(a)
            this.list.append(li)
        }

        this.wrapper.append(this.heading, fragment)

        ElementProvider.shared.get("overview")
            .append(this.wrapper)
    }
}