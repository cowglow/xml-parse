function parseElement(element: Element): any {
    const childNodes = Array.from(element.childNodes)

    // collect non-whitespace text nodes
    const textNodes = childNodes.filter(
        node =>
            node.nodeType === Node.TEXT_NODE &&
            node.textContent &&
            node.textContent.trim() !== ''
    )

    // collect element children
    const elementChildren = childNodes.filter(
        node => node.nodeType === Node.ELEMENT_NODE
    ) as Element[]

    // case 1: text-only node
    if (elementChildren.length === 0 && textNodes.length > 0) {
        return textNodes[0].textContent!.trim()
    }

    // case 2: element children exist
    const result: Record<string, any> = {}

    for (const child of elementChildren) {
        const childName = child.nodeName
        const childValue = parseElement(child)

        if (result[childName] === undefined) {
            result[childName] = childValue
        } else if (Array.isArray(result[childName])) {
            result[childName].push(childValue)
        } else {
            result[childName] = [result[childName], childValue]
        }
    }

    return result
}

export async function readXMLFile(file: File) {
    const fileContent = await file.text()

    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(fileContent, "application/xml")

    const parserError = xmlDoc.querySelector('parsererror')
    if (parserError) {
        return 'ERROR: Invalid XML!'
    }

    const root = xmlDoc.documentElement
    return {
        [root.nodeName]: parseElement(root)
    }
}