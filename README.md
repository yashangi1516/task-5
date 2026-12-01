# FlowSpace — Single Page Application Simulation

## Run the project
1. Extract the ZIP file.
2. Open the `week5_spa_project` folder in VS Code.
3. Open `index.html` in a browser. For the best local routing experience, run it with the VS Code Live Server extension.
4. Use the navigation links and browser Back/Forward buttons to test the routes.

## Folder structure
- `index.html` — single application shell and shared layout
- `css/style.css` — responsive styling, cards, navigation and transitions
- `js/app.js` — route templates, History API, DOM rendering and form feedback
- `REPORT.docx` — project documentation

## Routes
`/`, `/features`, `/about`, `/contact`

The app uses the History API (`pushState` and `popstate`) and does not reload the document when internal navigation links are selected. When deploying to a web server, configure fallback/rewrite rules so direct requests to routes such as `/features` serve `index.html`.
