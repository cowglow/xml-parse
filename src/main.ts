import '../public/style.css'
import {readXMLFile} from "./readXMLFile.ts";

const fileInput = document.querySelector('#fileInput')!
const jsonOutput = document.querySelector('#jsonOutput')!

if (fileInput) {
    fileInput.addEventListener('change', async event => {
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
            jsonOutput.innerHTML = `${JSON.stringify(xmlContent, null, 2)}            `
        } catch (error) {
            console.error("Error reading file:", error)
            jsonOutput.textContent = 'Failed to read XML file'

        }
    })
}

if (jsonOutput) {
    jsonOutput.innerHTML = "Waiting on xml to be loaded ..."
}
