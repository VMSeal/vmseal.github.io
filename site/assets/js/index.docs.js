import {SectionProvider} from "./section.js"
import {TableOfContents} from "./toc.js";
import {ElementProvider} from "./util.js";

function autoscroll() {
    // Override default scroll-to-hash browser behaviour

    if (!window.location.hash) {
        return
    }

    const id = window.location.hash.slice(1)

    setTimeout(() => window.scrollTo(0, 0), 0);
    setTimeout(() => SectionProvider.shared.accessById(id)?.scroll(), 0)
}

document.addEventListener("DOMContentLoaded", async () => {
    SectionProvider.shared.populate()
    SectionProvider.shared.populateTree()
    autoscroll()

    const toc = new TableOfContents(SectionProvider.shared.array)
    toc.render()

    ElementProvider.shared.get("content")
        .classList.remove("noscript")

    SectionProvider.shared.array.forEach(x => x.update())
})