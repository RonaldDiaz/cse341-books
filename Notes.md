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
2. Log in to Render and create a new Web Service. Connect your GitHub repo and select the main branch. Set the build command to npm install and the start command to node server.js (do not use npm start, because we are using --env-file=.env there and Render will not find it). Select the free plan and click Create Web Service.
Create a MongoDB Atlas Cluster
---
1. Go to https://www.mongodb.com/cloud/atlas and create an account.
2. Create a new cluster and name it "books-cluster". Select the free tier, AWS as the provider, and the same region as the Render server.
3. Click on "Connect" and copy the connection string to the .env file, in a variable named MONGODB_URI. Replace the <password> with the one created.
4. In the mongodb atlas menu, go to Database -> Data Explorer and create a new database and a collection. Then, click on Add Data -> Insert Document.

Connect to MongoDB Atlas from Your Application
---
1. Install the MongoDB Node.js driver:
``` bash
    npm install mongodb
```
2. Create the src folder, and the db subfolder. Create the file connect.js, which connnects to the database using the .env variable.
3. In server.js, import the connect function and call it before starting the Express server.

ACTIVITIES WORKFLOW
---
1. Develop a detailed specification
- Understand the feature and its requirements.
- Research the feature area: Learn abbout the technical aspects of the feature, for example, API endpoints, JSON responses, HTTP status codes, etc.
- Develop the first version of the spec. Include: Purpose, Data Model (entities, attributes, relationships), API Endpoints (HTTP methods, URL paths, request and response formats), Error Handling (error messages, status codes), and any other relevant information.
- Evaluate the first version of the spec, looking for bugs, security issues, ambiguities.
- Develop the final version of the spec, incorporating feedback and improvements.
2. Create the Plan
- Break down the feature into smaller tasks.
- Confirm task order and size.
- Create the issues in GitHub for each task, including the spec and any relevant information.
- Evalate the issues.
3. Implement the Plan.
- Create a new branch for the feature:
``` bash
    git switch -c feature-name
```
- Implement the tasks in the order specified in the issue.
- Commit the changes with clear messages:
``` bash
    git add .
    git commit -m "feature description"
```
- Push the branch to GitHub:
``` bash
    git push origin feature-name
```
- Create a pull request in GitHub. In the description, include "Resolves/Closes/Fixes #issue number" for each issue that is resolved by the pull request. Include a summary of the changes made and the steps taken to verify them (can copy from the issue)
- Merge the pull request in GitHub.
- Delete the branch after the pull request is merged:
``` bash
    git switch main
    git pull origin main
    git branch -d feature-name
```

Adding Routes Workflow
---
1. Create the model function, calling the database, accessing the collection, and performing the operation. Return the result.
2. Create the controller function with req and res parameters. Call the model function using a try/catch block. Return the result with the status code and JSON response. Return a safe error message in the catch block.
3. Create the route in the router file, importing the controller function and adding it to the router with the appropriate HTTP method and URL path.