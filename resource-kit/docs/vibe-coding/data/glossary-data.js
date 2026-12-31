/**
 * Vibe Coder Glossary Data
 * Plain-english definitions for technical terms beginners encounter.
 * Terms that the general glossary also defines come from /assets/glossary-data.js,
 * which must load first.
 */

const VIBE_GLOSSARY = {
  // ===== Development Environment =====
  "env-variables": {
    term: ".env / Environment Variables",
    category: "Development Environment",
    short: "Settings stored outside your code",
    full: "Environment variables are configuration values (like API keys, passwords, database URLs) stored separately from your code. A .env file holds these locally. This helps keep secrets out of your codebase, as long as you do not commit an unencrypted .env file to Git. Different environments (development, production) can have different values.",
    source: { title: "dotenv README", url: "https://github.com/motdotla/dotenv" }
  },
  "localhost": {
    term: "localhost",
    category: "Development Environment",
    short: "A name that points back to your own computer",
    full: "When you run a website locally for testing, it's served at 'localhost' (for example, localhost:3000 or localhost:8000). It's your machine talking to itself. Other devices cannot use your localhost address, but some dev servers also listen on an address that your network can reach. The number after the colon is the port, like different doors into the same building.",
    source: { title: "MDN: Set up a local testing server", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server" }
  },
  "npm": {
    term: "npm",
    category: "Development Environment",
    short: "The app store for JavaScript code",
    full: "npm is a tool to download and manage JavaScript libraries. Instead of copying code files manually, you run 'npm install package-name' and it downloads everything you need. Its lockfile records exact versions so everyone on a project can install the same code. It comes installed with Node.js.",
    source: { title: "npm CLI README", url: "https://github.com/npm/cli/blob/latest/README.md" }
  },
  "node-modules": {
    term: "node_modules",
    category: "Development Environment",
    short: "The folder where downloaded packages live",
    full: "When you run npm install, all the downloaded code goes into this folder. It can get huge (hundreds of megabytes) because packages have their own dependencies. You normally do not edit files here or commit the folder to Git, because npm can rebuild it from package.json and package-lock.json.",
    source: { title: "npm Docs: package-lock.json", url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json" }
  },
  "package-json": {
    term: "package.json",
    category: "Development Environment",
    short: "Your project's recipe card",
    full: "A JSON file that describes your JavaScript project: its name, version, what packages it needs (dependencies), and what commands it can run (scripts). When someone clones your project, they run 'npm install' and this file tells npm what to download.",
    source: { title: "npm Docs: package.json", url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-json" }
  },
  "dependencies": {
    term: "dependencies / devDependencies",
    category: "Development Environment",
    short: "Code your code needs to work",
    full: "Dependencies are packages your app needs to run (like React or Express). devDependencies are only needed during development (like testing tools or build tools). In package.json, they're listed separately. npm skips devDependencies when the NODE_ENV setting is 'production', which keeps the install smaller.",
    source: { title: "npm Docs: npm install", url: "https://docs.npmjs.com/cli/v12/commands/npm-install" }
  },
  "npm-scripts": {
    term: "npm run dev / npm run build",
    category: "Development Environment",
    short: "Shortcuts for common commands",
    full: "Scripts defined in package.json that you run with 'npm run [name]'. 'npm run dev' typically starts a local development server with hot reloading. 'npm run build' usually creates optimized production files. These are just shortcuts for longer commands that would be tedious to type.",
    source: { title: "Vite: Getting started", url: "https://vite.dev/guide/" }
  },
  "terminal": { ...GLOSSARY["terminal"], category: "Development Environment" },
  "cli": { ...GLOSSARY["cli"], category: "Development Environment" },
  "ide": { ...GLOSSARY["ide"], category: "Development Environment" },
  "port": {
    term: "port",
    category: "Development Environment",
    short: "A numbered channel for network connections",
    full: "When your computer runs a server, it listens on a specific port number. localhost:3000 means port 3000. localhost:8080 means port 8080. Different apps use different ports so they don't conflict. If you see 'port already in use,' another program is using that port—either stop it or use a different port.",
    source: { title: "MDN: Port", url: "https://developer.mozilla.org/en-US/docs/Glossary/Port" }
  },
  "nodejs": {
    term: "Node.js",
    category: "Development Environment",
    short: "JavaScript that runs outside the browser",
    full: "JavaScript started in web browsers and was mostly used there for years. Node.js lets you run JavaScript on servers and your local machine. This is why you can build backends in JavaScript, run build tools, and use npm. When you install Node.js, you usually get both the 'node' command and npm.",
    source: { title: "Node.js: Introduction to Node.js", url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs" }
  },
  "legacy-peer-deps": {
    term: "--legacy-peer-deps",
    category: "Development Environment",
    short: "Flag that ignores peer dependency conflicts",
    full: "When npm install fails with peer dependency errors, this flag tells npm to install anyway using older, more lenient rules. Use it when packages fight over versions: npm install --legacy-peer-deps. It's a workaround, not a fix—the underlying version conflict still exists, and npm does not recommend the flag.",
    source: { title: "npm Docs: Config", url: "https://docs.npmjs.com/cli/v12/using-npm/config" }
  },
  "hot-reload": {
    term: "hot reload / HMR",
    category: "Development Environment",
    short: "Auto-updating your app when you save",
    full: "Hot Module Replacement. When you edit code and save, your running app can update without a full page refresh. It tries to keep your current state, such as form inputs, but some edits still cause a full reload. This is why 'npm run dev' is different from opening an HTML file directly—many dev servers provide hot reload.",
    source: { title: "webpack: Hot Module Replacement", url: "https://webpack.js.org/concepts/hot-module-replacement/" }
  },
  "linter": {
    term: "linter / ESLint",
    category: "Development Environment",
    short: "Tool that catches code problems automatically",
    full: "A linter scans your code for errors, bad practices, and style inconsistencies without running it. ESLint is a widely used linter for JavaScript. It catches things like unused variables or potentially buggy patterns. Plugins add more checks, such as rules for React. Red/yellow squiggles in your editor are often from a linter.",
    source: { title: "ESLint: Core concepts", url: "https://eslint.org/docs/latest/use/core-concepts/" }
  },
  "typescript": {
    term: "TypeScript",
    category: "Development Environment",
    short: "JavaScript with type checking",
    full: "A language that adds type annotations to JavaScript: instead of just 'let x = 5', you can write 'let x: number = 5'. The TypeScript compiler can catch type errors before your code runs. Files usually end in .ts or .tsx instead of .js. It compiles to regular JavaScript. In Stack Overflow's 2026 developer survey, 43.8% of the people who answered the language question had done extensive work in it in the past year.",
    source: { title: "TypeScript Handbook: Everyday types", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" }
  },
  "json": { ...GLOSSARY["json"], category: "Development Environment" },
  "console-log": {
    term: "console.log()",
    category: "Development Environment",
    short: "Prints output for debugging",
    full: "The most basic debugging tool. console.log('hello') prints 'hello' to the browser console or terminal. Use it to see what values your variables have at different points: console.log('user is:', user). Check browser DevTools (F12 on Windows, Command+Option+I in Chrome on a Mac) or your terminal to see the output.",
    source: { title: "MDN: console.log()", url: "https://developer.mozilla.org/en-US/docs/Web/API/console/log_static" }
  },

  // ===== Git & Version Control =====
  "git": { ...GLOSSARY["git"], category: "Git & Version Control" },
  "repository": {
    term: "repository (repo)",
    category: "Git & Version Control",
    short: "A project folder tracked by Git",
    full: "A folder containing your project files plus a hidden .git folder that stores all the version history. When you 'initialize a repo', Git creates that .git folder. You then add the files that you want Git to track. A remote repo is usually hosted on a service such as GitHub or GitLab; a local repo is on your computer.",
    source: { title: "Pro Git: Getting a Git repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository" }
  },
  "commit": {
    term: "commit",
    category: "Git & Version Control",
    short: "A saved snapshot of your code",
    full: "When you commit, you're saving the changes that you staged, with a message describing them. It's like a checkpoint in a video game. You can go back to earlier commits. Good commit messages ('Fix login bug') help you understand the project history later.",
    source: { title: "Git documentation: git-commit", url: "https://git-scm.com/docs/git-commit" }
  },
  "push-pull": {
    term: "push / pull",
    category: "Git & Version Control",
    short: "Syncing code between your computer and a remote repository",
    full: "Push sends your local commits to a remote repository, often on GitHub. Pull downloads new commits from the remote and tries to add them to your current branch. If both sides have new commits, Git may stop and ask you how to combine them.",
    source: { title: "Git documentation: git-pull", url: "https://git-scm.com/docs/git-pull" }
  },
  "branch": {
    term: "branch",
    category: "Git & Version Control",
    short: "A parallel version of your code",
    full: "A branch lets you work on changes without affecting the main code. Create a branch called 'new-feature', make your changes there, and when it works, merge it back. The main branch (often called 'main' or 'master') usually holds the official version.",
    source: { title: "Pro Git: Branches in a nutshell", url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell" }
  },
  "gitignore": {
    term: ".gitignore",
    category: "Git & Version Control",
    short: "A list of files Git should not track",
    full: "A file that tells Git what to ignore: things like node_modules (too big), .env (contains secrets), and OS files like .DS_Store. Git skips new files that match the list. A file that Git already tracks stays tracked until you run git rm --cached on it.",
    source: { title: "Git documentation: gitignore", url: "https://git-scm.com/docs/gitignore" }
  },
  "clone": {
    term: "clone",
    category: "Git & Version Control",
    short: "Copying a repository to your computer",
    full: "When you 'git clone' a repository, you download the project to your computer, by default with all its history. It's how you get a copy of someone else's project to work on. You will not get files that were never committed, such as an ignored .env file.",
    source: { title: "Pro Git: Getting a Git repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository" }
  },
  "staging": {
    term: "staging / git add",
    category: "Git & Version Control",
    short: "Selecting which changes to include in a commit",
    full: "Before committing, you 'stage' files with git add. Staging lets you choose which changes go into the next commit. git add . stages all changes in the current folder and its subfolders, except ignored files. git add filename.js stages one file. Think of it as putting items in a shopping cart before checkout—staged changes are ready to commit.",
    source: { title: "Git documentation: git-add", url: "https://git-scm.com/docs/git-add" }
  },
  "pull-request": {
    term: "pull request / PR",
    category: "Git & Version Control",
    short: "Asking to merge your changes into another branch",
    full: "A PR is a request to merge your branch into another (usually main). On GitHub, you create a PR, others review your code, leave comments, and approve or request changes. When the PR is ready, someone with permission merges it. Many teams use PRs to review code before it goes live.",
    source: { title: "GitHub Docs: About pull requests", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" }
  },
  "merge": {
    term: "merge",
    category: "Git & Version Control",
    short: "Bringing changes from one branch into another",
    full: "Merging takes changes from one branch and adds them to another. In a standard merge of a feature branch into main, all the commits from the feature branch become part of main. Git usually handles this automatically, but sometimes you get merge conflicts.",
    source: { title: "Git documentation: git-merge", url: "https://git-scm.com/docs/git-merge" }
  },
  "conflict": {
    term: "merge conflict",
    category: "Git & Version Control",
    short: "When Git can't automatically combine changes",
    full: "A conflict happens when two branches change the same lines of code differently, or when one edits a file that the other deletes. Git doesn't know which version to keep. When both sides changed the same lines, it marks them in the file with <<<<<<<, =======, and >>>>>>>. You manually choose which code to keep, remove all the markers, stage the file, then commit. If one side deleted the file, you choose to keep it or delete it.",
    source: { title: "Pro Git: Basic branching and merging", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging" }
  },
  "origin": {
    term: "origin",
    category: "Git & Version Control",
    short: "The default name for your remote repository",
    full: "When you clone a repo, Git names the remote 'origin' by default. If you started the repo on your own computer, you add the remote and choose its name yourself. 'git push origin main' means push to the main branch on the origin remote. It's just a name, and you can change it with git remote rename.",
    source: { title: "Pro Git: Working with remotes", url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes" }
  },
  "readme": {
    term: "README.md",
    category: "Git & Version Control",
    short: "The front page documentation for a project",
    full: "A markdown file that explains what a project does, how to install it, and how to use it. GitHub displays it automatically on the repo's homepage. It is often the first thing that a visitor sees. The .md extension means it's written in Markdown format.",
    source: { title: "GitHub Docs: About READMEs", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" }
  },
  "fork": {
    term: "fork",
    category: "Git & Version Control",
    short: "Your own copy of someone else's repository",
    full: "Forking creates a copy of a repository under your GitHub account. You can make changes to your fork without affecting the original. It's a common way to contribute to open source: fork the repo, make changes, then submit a pull request to the original.",
    source: { title: "GitHub Docs: Fork a repository", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo" }
  },

  // ===== UI/Frontend =====
  "div": {
    term: "div",
    category: "UI/Frontend",
    short: "A generic container box in HTML",
    full: "Short for 'division.' It's the most basic building block in HTML—a rectangular box that can contain text, images, or other elements. By itself it shows no border or background and only sits on its own line, but you use CSS to give it size, color, borders, and layout. Modern HTML has more semantic options (header, nav, section) but div is still everywhere.",
    source: { title: "MDN: <div>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div" }
  },
  "component": {
    term: "component",
    category: "UI/Frontend",
    short: "A reusable piece of UI",
    full: "In frameworks like React or Vue, a component is a self-contained piece of interface—like a button, card, or navigation bar. You build it once, then use it anywhere. Components can contain other components. A page might be: Header component + several Card components + Footer component.",
    source: { title: "React: Your first component", url: "https://react.dev/learn/your-first-component" }
  },
  "modal": {
    term: "modal",
    category: "UI/Frontend",
    short: "A popup box that demands attention",
    full: "A dialog box that appears on top of the page, usually dimming the background. It 'traps' focus—you have to deal with it before continuing. Common uses: confirmation dialogs ('Are you sure?'), login forms, or detailed views. You usually close it with a button or the Esc key, and some modals also close when you click the background.",
    source: { title: "Nielsen Norman Group: Modal and nonmodal dialogs", url: "https://www.nngroup.com/articles/modal-nonmodal-dialog/" }
  },
  "card": {
    term: "card",
    category: "UI/Frontend",
    short: "A contained box of related content",
    full: "A UI pattern: a rectangular container with distinct boundaries (usually borders or shadows) that groups related information. Think of social media posts, product listings, or dashboard widgets. Cards work well when people browse mixed content. Lists are easier to scan when people look for a specific item.",
    source: { title: "Nielsen Norman Group: Cards", url: "https://www.nngroup.com/articles/cards-component/" }
  },
  "props": {
    term: "props",
    category: "UI/Frontend",
    short: "Data passed into a component",
    full: "Short for 'properties.' In React/Vue, props are how you pass data from a parent component to a child. Like function arguments: <UserCard name='Alex' role='Editor' />. The UserCard component receives these props and uses them to display the right content.",
    source: { title: "React: Passing props to a component", url: "https://react.dev/learn/passing-props-to-a-component" }
  },
  "state": {
    term: "state",
    category: "UI/Frontend",
    short: "Data that changes over time in your UI",
    full: "State is data that can change and, when it does, the UI updates to reflect it. Is a dropdown open or closed? What has the user typed in a form? What items are in the cart? That's all state. Storing the same state in two places is a common source of bugs.",
    source: { title: "React: State, a component's memory", url: "https://react.dev/learn/state-a-components-memory" }
  },
  "render": {
    term: "render",
    category: "UI/Frontend",
    short: "Turning code into visible UI",
    full: "Rendering is when your code gets converted into what users actually see. When React 'renders' a component, it runs your code to work out what should be on screen. In a second step called the commit, React updates the parts of the page (the DOM) that changed. When state changes, components re-render to show the new data. Slow rendering can make a page feel laggy.",
    source: { title: "React: Render and commit", url: "https://react.dev/learn/render-and-commit" }
  },
  "dom": {
    term: "DOM",
    category: "UI/Frontend",
    short: "The browser's live model of your page",
    full: "Document Object Model—the browser's internal representation of your HTML page as a tree of objects. JavaScript manipulates the DOM to change what's displayed: adding elements, hiding things, updating text. When you see a page change without reloading, that's usually JavaScript modifying the DOM.",
    source: { title: "MDN: Introduction to the DOM", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction" }
  },

  // ===== Backend/Data =====
  "api": { ...GLOSSARY["api"], category: "Backend/Data" },
  "endpoint": {
    term: "endpoint",
    category: "Backend/Data",
    short: "A specific URL your API responds to",
    full: "Each URL in an API is an endpoint. GET /users might return all users. GET /users/123 returns user #123. POST /users creates a new user. The URL says what you are working with. The method (GET or POST) says what to do with it.",
    source: { title: "Swagger: Paths and operations", url: "https://swagger.io/docs/specification/v3_0/paths-and-operations/" }
  },
  "database": {
    term: "database / DB",
    category: "Backend/Data",
    short: "Organized storage for your data",
    full: "Software for storing and retrieving data reliably. Unlike files, databases let you query data efficiently ('find all orders over $100'), handle multiple users at once, and help keep data consistent. Common types: SQL databases (PostgreSQL, MySQL) store data in tables; NoSQL databases (MongoDB) often let records have different fields.",
    source: { title: "MDN: Database", url: "https://developer.mozilla.org/en-US/docs/Glossary/Database" }
  },
  "schema": {
    term: "schema",
    category: "Backend/Data",
    short: "The structure definition for your data",
    full: "A schema defines what your data looks like: what fields exist, what types they are, which are required. A user schema might say: name (text, required), email (text, unique), age (number, optional). It's like a blueprint. Many databases can use it to reject data that breaks the rules.",
    source: { title: "Wikipedia: Database schema", url: "https://en.wikipedia.org/wiki/Database_schema" }
  },
  "sql": { ...GLOSSARY["sql"], category: "Backend/Data" },
  "query": {
    term: "query",
    category: "Backend/Data",
    short: "A question you ask a database",
    full: "When you want data from a database, you send a query—a structured request for specific information. 'Get all articles from 2024' or 'Count users by country' are queries. The database processes the query and returns results. Writing efficient queries is important for performance.",
    source: { title: "PostgreSQL: Queries overview", url: "https://www.postgresql.org/docs/current/queries-overview.html" }
  },
  "crud": {
    term: "CRUD",
    category: "Backend/Data",
    short: "The four basic database operations",
    full: "Create, Read, Update, Delete—the four fundamental things you do with data. Many apps are built around them: create new records, read/display them, update when things change, delete when needed. When you hear 'build a CRUD API,' it means endpoints for these four operations.",
    source: { title: "MDN: CRUD", url: "https://developer.mozilla.org/en-US/docs/Glossary/CRUD" }
  },
  "rest": {
    term: "REST / RESTful API",
    category: "Backend/Data",
    short: "A common design style for web APIs",
    full: "REST is a set of design constraints for networked software that Roy Fielding defined in 2000. In everyday use, a REST API follows a few conventions. Use HTTP methods meaningfully: GET to read, POST to create, PUT/PATCH to update, DELETE to remove. Use nouns for URLs (/users, /posts). Return appropriate status codes. Many APIs that are called RESTful do not follow every REST constraint.",
    source: { title: "MDN: REST", url: "https://developer.mozilla.org/en-US/docs/Glossary/REST" }
  },
  "http-methods": {
    term: "HTTP methods (GET, POST, PUT, DELETE)",
    category: "Backend/Data",
    short: "Different types of web requests",
    full: "GET retrieves data and should not change anything. POST sends data, often to create something new. PUT replaces a whole record, or creates it. PATCH changes part of a record. DELETE removes data. When you visit a URL, that's a GET request. A form that creates or changes something usually uses POST. Some APIs use only one or two of these.",
    source: { title: "MDN: HTTP request methods", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods" }
  },
  "cors": {
    term: "CORS",
    category: "Backend/Data",
    short: "How a server lets scripts from other origins read its responses",
    full: "Cross-Origin Resource Sharing. For security, browsers by default stop scripts on one origin (scheme, domain, and port) from reading responses from another. CORS lets a server allow exceptions. If your frontend at localhost:3000 calls an API at localhost:8000, you'll get a CORS error unless the API explicitly allows it. The fix is usually on the server side, not the client.",
    source: { title: "MDN: Cross-Origin Resource Sharing (CORS)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" }
  },
  "server": {
    term: "server",
    category: "Backend/Data",
    short: "A computer that responds to requests",
    full: "A server is software (or the computer running it) that listens for requests and sends responses. Web servers serve web pages. API servers serve data. Database servers handle data storage. In many web projects, 'npm run dev' starts a local development server on your machine.",
    source: { title: "MDN: What is a web server?", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server" }
  },
  "client": {
    term: "client",
    category: "Backend/Data",
    short: "The thing making requests (usually the browser)",
    full: "In web development, the client is typically the user's browser. It makes requests to servers and displays responses. 'Client-side' code runs in the browser (JavaScript). 'Server-side' code runs on the server. The client-server model is how the web works.",
    source: { title: "MDN: Client-server overview", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview" }
  },
  "frontend-backend": {
    term: "frontend vs backend",
    category: "Backend/Data",
    short: "What users see vs what runs on servers",
    full: "Frontend is the part that the user interacts with: HTML, CSS, JavaScript in the browser, the visual interface. Backend is the part that works behind the scenes, usually on a server: databases, business logic, APIs, authentication. Some developers specialize in one; fullstack developers do both.",
    source: { title: "Wikipedia: Frontend and backend", url: "https://en.wikipedia.org/wiki/Frontend_and_backend" }
  },
  "orm": {
    term: "ORM",
    category: "Backend/Data",
    short: "Tool that lets you use objects instead of SQL",
    full: "Object-Relational Mapping. Instead of writing SQL queries, you work with objects in your code: User.findAll() instead of SELECT * FROM users. Prisma, Sequelize, and SQLAlchemy are examples of ORMs. They often reduce the code you write, but they can hide what the database is doing, so you should still understand basic SQL.",
    source: { title: "Wikipedia: Object-relational mapping", url: "https://en.wikipedia.org/wiki/Object%E2%80%93relational_mapping" }
  },
  "status-codes": {
    term: "status codes (200, 404, 500)",
    category: "Backend/Data",
    short: "Numbers that indicate request results",
    full: "Every HTTP response has a status code. 200 means success. 201 means created. 400 means bad request (your fault). 401 is named Unauthorized, but it means that you have not logged in or sent valid credentials. 404 means not found. 500 means server error (their fault). Check the status code first when debugging API calls.",
    source: { title: "MDN: HTTP response status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" }
  },

  // ===== Authentication =====
  "auth": {
    term: "auth",
    category: "Authentication",
    short: "Short for authentication/authorization",
    full: "Authentication is verifying who someone is (logging in). Authorization is checking what they're allowed to do (permissions). 'Auth' often refers to both. Building auth from scratch is complex and risky—services like Auth0, Firebase Auth, and Clerk provide it ready-made.",
    source: { title: "Auth0 docs: Authentication vs. authorization", url: "https://auth0.com/docs/get-started/identity-fundamentals/authentication-and-authorization" }
  },
  "session": {
    term: "session",
    category: "Authentication",
    short: "A site's temporary record of a visitor",
    full: "When you log in, many sites create a session: a temporary record that you're authenticated. Sites can also create sessions for visitors who have not logged in. Your browser gets a session ID (usually in a cookie) that it sends with every request. The server checks this ID to know who you are without requiring login every time.",
    source: { title: "OWASP: Session management cheat sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" }
  },
  "token-jwt": {
    term: "token / JWT",
    category: "Authentication",
    short: "A digital proof of identity or permission",
    full: "A token is a string that shows a server who you are or what you're allowed to do. JWT (JSON Web Token) is a common format: it contains encoded information, often about the user, and can be signed so the server can detect changes. Tokens are sent with API requests to prove authorization. A JWT can carry an expiry time, but the standard makes it optional.",
    source: { title: "RFC 7519: JSON Web Token", url: "https://www.rfc-editor.org/rfc/rfc7519.html" }
  },
  "user-auth": {
    term: "user authentication",
    category: "Authentication",
    short: "Proving you are who you claim to be",
    full: "The process of verifying a user's identity, typically via username/password, but also through social login (Google, GitHub), magic links (emailed links that log you in), or biometrics. It's the 'log in' part of an app. Getting it wrong has serious security implications.",
    source: { title: "Auth0 docs: Passwordless authentication", url: "https://auth0.com/docs/authenticate/passwordless" }
  },
  "cookies": {
    term: "cookies",
    category: "Authentication",
    short: "Small data stored in your browser",
    full: "Cookies are small pieces of data that websites store in your browser. They're commonly used to remember you're logged in, save preferences, or—controversially—track you across sites for advertising. HTTP-only cookies can't be accessed by JavaScript, making them more secure for auth.",
    source: { title: "MDN: Using HTTP cookies", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies" }
  },

  // ===== General =====
  "build": {
    term: "build",
    category: "General",
    short: "Preparing your code for production",
    full: "The build process transforms your source code into optimized files ready for deployment. It might: combine multiple files into one, minify code (remove whitespace), compile TypeScript to JavaScript, optimize images. The output folder depends on the tool: by default, Vite uses 'dist' and Next.js uses '.next'. In many JavaScript projects, 'npm run build' starts it.",
    source: { title: "Wikipedia: Software build", url: "https://en.wikipedia.org/wiki/Software_build" }
  },
  "deploy": {
    term: "deploy",
    category: "General",
    short: "Putting your code on a live server",
    full: "Deployment is making your application available for people to use, often on the internet. You send your code to a hosting service (Vercel, Netlify, AWS) and it becomes accessible at a URL. Many platforms automate this: when you push to the production branch in Git, the live site updates.",
    source: { title: "Vercel docs: Deployments", url: "https://vercel.com/docs/deployments" }
  },
  "prod-dev": {
    term: "production vs development",
    category: "General",
    short: "The live version vs the version you work on",
    full: "Development is where you write and test code, on your computer or in the cloud, often with test data and detailed error messages. Production is live: it serves real users, and it should hide error details from them. Code can behave differently between the two, and environment variables often control the settings that differ. Test in an environment similar to production before deploying.",
    source: { title: "Wikipedia: Deployment environment", url: "https://en.wikipedia.org/wiki/Deployment_environment" }
  },
  "bug-debug": {
    term: "bug / debug",
    category: "General",
    short: "An error in code / finding and fixing it",
    full: "A bug is when code doesn't work as intended—wrong output, crashes, or unexpected behavior. Debugging is the detective work of finding and fixing bugs. It can involve reading error messages, printing values (console.log in JavaScript), using debugger tools, and methodically narrowing down where things go wrong.",
    source: { title: "Wikipedia: Debugging", url: "https://en.wikipedia.org/wiki/Debugging" }
  },
  "error-message": {
    term: "error message",
    category: "General",
    short: "The computer telling you what went wrong",
    full: "When code fails, you often get an error message explaining what happened. Reading them carefully is a crucial skill: they often tell you the error type, where it occurred, and why. When you ask an AI tool for help with a bug, paste the full error message into your prompt, but first remove passwords, keys, and private data.",
    source: { title: "MDN: What went wrong? Troubleshooting JavaScript", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong" }
  },
  "stack-trace": {
    term: "stack trace",
    category: "General",
    short: "The path your code took to an error",
    full: "When an error occurs, the stack trace shows you the sequence of function calls that led to it—like breadcrumbs. It usually lists files and line numbers. The order depends on the language: JavaScript puts the most recent call at the top, and Python puts it at the bottom, just above the error message.",
    source: { title: "Wikipedia: Stack trace", url: "https://en.wikipedia.org/wiki/Stack_trace" }
  },
  "hardcoding": {
    term: "hardcoding",
    category: "General",
    short: "Putting fixed values directly in code",
    full: "Writing specific values directly in your code instead of reading them from outside it, such as from a configuration file. Hardcoding 'http://localhost:3000' instead of using an environment variable is bad because it usually breaks in production. Hardcoding your API key is dangerous because it can be exposed. Keep settings in environment variables, and keep keys in a secrets manager if you have one.",
    source: { title: "Wikipedia: Hard coding", url: "https://en.wikipedia.org/wiki/Hard_coding" }
  },
  "refactor": {
    term: "refactor",
    category: "General",
    short: "Improving code without changing what it does",
    full: "Refactoring is reorganizing or cleaning up code while keeping the same functionality. You might rename variables to be clearer, break a long function into smaller ones, or remove duplicate code. AI tools can suggest refactors. Work in small steps and test after each one to check that nothing broke.",
    source: { title: "Martin Fowler: Refactoring", url: "https://refactoring.com/" }
  },
  "boilerplate": {
    term: "boilerplate / starter",
    category: "General",
    short: "Template code to start a project",
    full: "Pre-written code that handles common setup so you don't start from scratch. A Next.js starter might include auth, database setup, and styling already configured. 'npx create-next-app' generates boilerplate. Boilerplate also means any code that is repeated in many places with little change.",
    source: { title: "Wikipedia: Boilerplate code", url: "https://en.wikipedia.org/wiki/Boilerplate_code" }
  },
  "framework-vs-library": {
    term: "framework vs library",
    category: "General",
    short: "Tools that call you vs tools you call",
    full: "A library is code you call when you need it (like Lodash for utilities). A framework calls your code—it's in control and you fill in the pieces (like Next.js or Django). You use libraries. Frameworks use you. Both help you avoid reinventing the wheel.",
    source: { title: "Martin Fowler: Inversion of control", url: "https://martinfowler.com/bliki/InversionOfControl.html" }
  },
  "syntax": { ...GLOSSARY["syntax"], category: "General" },
  "runtime": {
    term: "runtime",
    category: "General",
    short: "When your code actually executes",
    full: "Runtime is when your code is running, as opposed to when it's being written or compiled. 'Runtime error' means something went wrong while the program was executing. Node.js is a JavaScript runtime—the environment that executes JavaScript code.",
    source: { title: "Wikipedia: Execution (computing)", url: "https://en.wikipedia.org/wiki/Execution_(computing)" }
  },
  "async": {
    term: "async / await",
    category: "General",
    short: "Handling operations that take time",
    full: "Some operations take time: fetching data, reading files, waiting for user input. Async code lets your program do other things while waiting. In JavaScript, 'await' pauses only the function it is in until an operation completes. A slow operation that isn't async can freeze a web page until it finishes.",
    source: { title: "MDN: await", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await" }
  },
  "callback": {
    term: "callback",
    category: "General",
    short: "A function passed to another function",
    full: "A callback is a function you give to another function to call, either right away or later. In 'button.addEventListener(\"click\", handleClick)', handleClick is a callback—it gets called when the button is clicked. JavaScript uses callbacks to respond to events. Many newer asynchronous features use promises.",
    source: { title: "MDN: Callback function", url: "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function" }
  },

  // ===== Programming Basics =====
  "variable": { ...GLOSSARY["variable"], category: "Programming Basics" },
  "function": { ...GLOSSARY["function"], category: "Programming Basics" },
  "string": { ...GLOSSARY["string"], category: "Programming Basics" },
  "array": {
    term: "array",
    category: "Programming Basics",
    short: "An ordered list of items",
    full: "An array holds multiple values in order. ['apple', 'banana', 'cherry'] is an array of three strings. In JavaScript and many other languages, positions start at 0: array[0] is 'apple'. JavaScript arrays have methods like .map(), .filter(), and .forEach() to work with their contents.",
    source: { title: "MDN: Array", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" }
  },
  "object": {
    term: "object",
    category: "Programming Basics",
    short: "A collection of key-value pairs",
    full: "In JavaScript, an object stores related data as named properties. {name: 'Alex', age: 30} is an object with two properties. Access them with dot notation (user.name) or brackets (user['name']). Objects can contain other objects, arrays, functions—anything.",
    source: { title: "MDN: Working with objects", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects" }
  },
  "import-export": {
    term: "import / export",
    category: "Programming Basics",
    short: "Sharing code between files",
    full: "In JavaScript, export makes code available to other files: 'export function helper() {}'. Import brings it in: 'import { helper } from \"./utils.js\"'. This is how you organize code into modules. 'export default' exports one main thing. Named exports let you export multiple things.",
    source: { title: "MDN: import", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import" }
  },
  "boolean": { ...GLOSSARY["boolean"], category: "Programming Basics" },
  "null-undefined": {
    term: "null / undefined",
    category: "Programming Basics",
    short: "Values representing 'nothing'",
    full: "In JavaScript, both mean 'no value' but differ in intent. undefined means a variable hasn't been assigned a value, or an object has no property with that name. null means intentionally set to 'nothing'. Check for both when handling missing data: if (value == null) catches both.",
    source: { title: "MDN: undefined", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined" }
  }
};

// Category order for display
const GLOSSARY_CATEGORIES = [
  "Development Environment",
  "Git & Version Control",
  "UI/Frontend",
  "Backend/Data",
  "Authentication",
  "Programming Basics",
  "General"
];
