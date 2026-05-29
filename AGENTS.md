# Agent Instructions - No1 Portfolio

## Tech Stack
- Vanilla HTML5, CSS3, and JavaScript (ES6+).
- No build system, no dependencies, no Node.js/NPM.
- Fonts: Google Fonts (Kanit, Sarabun).

## Architecture & Logic
- **Content Editing**: The UI uses `contenteditable="true"` on most text elements.
- **Persistence**: `script.js` saves edited content and the profile image to `localStorage` when the "บันทึกข้อมูล" (Save) button is clicked.
- **Permanent Changes**: To make changes persist across different browsers or after clearing cache, edit `index.html` directly.
- **Dynamic Mapping**: `script.js` maps elements to `localStorage` keys using IDs. If an ID is missing, it falls back to index-based mapping (fragile).

## Development Workflow
- **Verification**: Open `index.html` directly in a browser. There are no automated tests or dev servers.
- **Styling**: All styles are in `style.css`.
- **Interactivity**: All logic is in `script.js`.

## Constraints & Quirks
- **Language**: The site is in **Thai** (`lang="th"`). Ensure text changes respect the existing language and tone.
- **Image Upload**: Images are converted to Data URLs and stored in `localStorage`. Large images may fail to save due to `localStorage` size limits.
- **Editable Elements**: When adding new editable sections, prefer giving them unique IDs to ensure reliable persistence mapping.
