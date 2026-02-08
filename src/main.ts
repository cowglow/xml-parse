import {readXMLFile} from "./readXMLFile.ts";

const fileInput = document.querySelector('#fileInput')! as HTMLInputElement;
const jsonOutput = document.querySelector('#jsonOutput')!

const handleFileInput = async (event: Event) => {
    const input = event.target as HTMLInputElement
    if (!input.files || input.files.length === 0) {
        console.log("No file selected")
        return
    }

    const file = input.files[0]
    if (!file.name.toLowerCase().endsWith('.xml')) {
        console.error("Selected file is not an XML file");
        return;
    }

    if (jsonOutput) {
        jsonOutput.textContent = 'Reading XML file...'
    }

    try {
        const xmlContent = await readXMLFile(file)
        jsonOutput.innerHTML = JSON.stringify(xmlContent, null, 2)
    } catch (error) {
        console.error("Error reading file:", error)
        jsonOutput.textContent = 'Failed to read XML file'

    }
}

function preventDefaults(event: Event) {
    event.preventDefault()
}

function highlight() {
    fileInput?.classList.add('active')
}

function unhighlight() {
    fileInput?.classList.remove('active')
}

if (fileInput) {
    fileInput.addEventListener('change', handleFileInput)
    fileInput.addEventListener('dragover', preventDefaults)
    fileInput.addEventListener('dragenter', highlight)
    fileInput.addEventListener('dragover', highlight)
    fileInput.addEventListener('dragleave', unhighlight)
    fileInput.addEventListener('drop', async (event) => {
        const dragEvent = event as DragEvent
        preventDefaults(dragEvent)

        if (!dragEvent.dataTransfer) return

        const files = dragEvent.dataTransfer.files
        if (files.length === 0) return

        fileInput.files = files

        // trigger the same change handler
        fileInput.dispatchEvent(new Event('change', {bubbles: true}))
    })
}

if (jsonOutput) {
    jsonOutput.innerHTML = "Waiting on xml to be loaded ..."
}
