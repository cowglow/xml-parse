# XML-Parser (XML to JSON)

A simple frontend tool to parse XML files into JSON in the browser.  
No server, no backend — just drag & drop or click to select an XML file, and instantly view the JSON output.

---

## Features

- Drag & drop or click to select XML files
- Parses XML into a clean JSON object
    - Ignores attributes
    - Collapses repeated tags into arrays
    - Ignores whitespace-only text nodes
- Pure frontend solution (works entirely in the browser)
- Minimal and modular TypeScript code
- Pretty-printed JSON output

---

## Demo

1. Open `index.html` in a modern browser
2. Drag an XML file onto the dropzone **or** click the dropzone to browse
3. The parsed JSON will appear below in a `<pre>` block

---

## Project Structure

```
├── index.html # Main HTML file
├── style.css # Minimal styles for dropzone and output
├── src/
│ ├── main.ts # Event handling, dropzone and file input wiring
│ └── readXMLFile.ts # XML file reading and parsing logic
├── package.json # Optional, if using a bundler/dev server
```

## Usage

1. Clone or download the repository
2. Serve the files with a dev server (e.g., Vite, Live Server, or any static server)
3. Open `index.html` in your browser
4. Drag & drop an XML file or click to select it
5. View the parsed JSON instantly

---

## Example

**XML input:**

```xml
<weather>
  <city>Berlin</city>
  <temperature>7</temperature>
  <forecast>
    <day>Mon</day>
    <day>Tue</day>
  </forecast>
</weather>
```

**JSON output:**

```JSON
{
  "weather": {
    "city": "Berlin",
    "temperature": "7",
    "forecast": {
      "day": ["Mon", "Tue"]
    }
  }
}
```

## Development Notes

- The parser is pure and modular:
  - readXMLFile.ts handles reading files and parsing XML
  - parseElement is a recursive function converting XML nodes into JSON
- Drag & drop events are attached to the dropzone <label>
- Click events trigger the hidden <input type="file"> textContent is used for JSON output to preserve formatting
- The project is written in TypeScript for type safety and maintainability

## Styling

- Dropzone highlights on hover (:hover) and during file drag via .active class
- Minimal, clean CSS for accessibility and clarity
- JSON output displayed in a <pre> block for readability

## Future Improvements

- Multi-file support
- Type coercion (convert numeric/boolean values)
- Validation against XML schema
- Keyboard accessibility for the dropzone

## License

MIT License © @cowglow