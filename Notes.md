WEB SERVICES AND EXPRESS
---
1. Create the repo in GitHub (gitignore: Node)
2. Clone the repo in VSCode
3. Run npm init. Entry point: server.js (not index.js). Type: module (not commonjs).
4. Run npm install express
5. Run npm install --save-dev nodemon
6. Add the start and dev scripts in package.json:
``` js
    "start": "node --env-file=.env server.js",
    "dev": "nodemon --env-file=.env server.js",
```
7. Create a .env file. Add a variable named PORT and set it to 3000. Add .env to gitignore, if not already.
8. Create a new app.js file and server.js file.

Coding Standards and ESLint
---
1. Install eslint: 
``` bash
    npm install --save-dev eslint
```
2. Add lint and lint:fix scripts in package.json:
``` js
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
```
3. Create the ESLint configuration file: eslint.config.js in the root folder.
```
Course Standards:
    - Use ESM syntax: import and export.
    - Do not use CommonJS syntax: require or module.exports.
    - Use arrow functions and explicit return where needed.
    - Use async/await with try/catch instead of .then() and .catch().
    - Use const by default. Use let only when a variable must be reassigned. Do not use var.
    - Return after sending an Express response, such as return res.status(404).json({ message: 'Book not found' });.
    - Keep route handlers focused on request and response work. Move database access or larger logic into helper, model, or service functions when the code starts to grow.
    - Use consistent JSON error response shapes, such as { "message": "Book not found" }.
    - Do not show full error details to API clients. Log useful details on the server, but return safe messages in the response.
    - Use clear names for HTTP and data concepts. Conventional Express handlers may use req and res, but other variables should use descriptive names such as requestedId, book, books, or database.
    - Validate required environment variables when the app starts so missing configuration fails clearly.
    ```
4. Run `npm run lint`. Some lint problems are safe to fix automatically with `npm run lint:fix`. Some problems will require manual fixes. Before every commit or pull request, make sure your lint check passes.
Deploy Your Application
---
1. Push your code to GitHub.
2. Log in to Render and create a new Web Service. Connect your GitHub repo and select the main branch. Set the build command to npm install and the start command to node server.js. Select the free plan and click Create Web Service. 