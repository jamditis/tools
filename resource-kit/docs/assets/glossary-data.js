/**
 * General glossary data. The glossary page, the tooltips and the vibe coding
 * glossary read it, and scripts/build-glossary-download.js writes
 * downloads/glossary.md from it.
 *
 * Each entry has a term, a category, a short and a full definition, and a
 * source ({ title, url }, or null when no source was found).
 */
const GLOSSARY = {
  // Programming languages
  "python": {
    term: "Python",
    category: "Programming languages",
    short: "A beginner-friendly programming language",
    full: "A programming language designed to be readable and approachable. It reads almost like English and is a popular choice for data analysis, web scraping, and automation. You write instructions in a text file, then run that file to execute the commands.",
    source: { title: "Python.org: What is Python? Executive summary", url: "https://www.python.org/doc/essays/blurb/" }
  },
  "javascript": {
    term: "JavaScript",
    category: "Programming languages",
    short: "The language that makes web pages interactive",
    full: "A programming language that runs in web browsers and also on servers. Interactive charts and clickable maps usually rely on it, and developers use it to add custom checks to forms. It's how you add behavior to web pages.",
    source: { title: "MDN: What is JavaScript?", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript" }
  },
  "r": {
    term: "R",
    category: "Programming languages",
    short: "A language built for statistics",
    full: "A programming language created by statisticians for statistical work and graphics. It's excellent when you need to run statistical tests, create publication-quality charts, or do academic-style data analysis. Popular in research and data journalism.",
    source: { title: "The R Project: What is R?", url: "https://www.r-project.org/about.html" }
  },
  "sql": {
    term: "SQL",
    category: "Programming languages",
    short: "The language for talking to databases",
    full: "Stands for 'Structured Query Language.' It's how you ask questions of databases, such as 'show me all donations of more than $1000.' SELECT * FROM users WHERE age > 21 gets all users older than 21. Most relational databases use SQL, with some differences between them. Some other databases, such as MongoDB, have their own query language.",
    source: { title: "Wikipedia: SQL", url: "https://en.wikipedia.org/wiki/SQL" }
  },
  "bash": {
    term: "Bash",
    category: "Programming languages",
    short: "Commands you type in the terminal",
    full: "A language for the command line (that black window with text). Bash commands let you rename hundreds of files at once, move things around, or chain tools together. Most Linux systems include it. Macs include it too, but new Mac accounts have used a similar shell called zsh by default since macOS 10.15. Windows uses PowerShell, and the concept is similar.",
    source: { title: "GNU: Bash reference manual", url: "https://www.gnu.org/software/bash/manual/bash.html" }
  },

  // Tools and libraries
  "pandas": {
    term: "pandas",
    category: "Tools and libraries",
    short: "Python's spreadsheet superpower",
    full: "A Python library that lets you work with data like you would in Excel, but with code. You can load CSVs, filter rows, merge files, calculate totals—many of the things you'd do in a spreadsheet, but automated and repeatable.",
    source: { title: "pandas: Comparison with spreadsheets", url: "https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html" }
  },
  "beautifulsoup": {
    term: "BeautifulSoup",
    category: "Tools and libraries",
    short: "A tool for extracting data from web pages",
    full: "A Python library that reads HTML (web page code) and lets you pull out specific pieces—like all the links, or a table of data, or specific text. It can handle messy, imperfect HTML. The name comes from a song in 'Alice's Adventures in Wonderland' and refers to 'tag soup,' a term for badly structured HTML.",
    source: { title: "Beautiful Soup documentation", url: "https://www.crummy.com/software/BeautifulSoup/bs4/doc/" }
  },
  "playwright": {
    term: "Playwright",
    category: "Tools and libraries",
    short: "A robot that controls a web browser",
    full: "A tool that lets your code control a real web browser—clicking buttons, filling forms, waiting for pages to load. Useful when websites require JavaScript to display their content, which simpler scraping tools can't handle.",
    source: { title: "Playwright: Getting started with the library", url: "https://playwright.dev/python/docs/library" }
  },
  "d3": {
    term: "D3.js",
    category: "Tools and libraries",
    short: "Professional-grade data visualization",
    full: "A JavaScript library for creating custom, interactive visualizations. It gives you detailed control over the design, which means it's powerful but has a steeper learning curve. Its makers recommend it for custom graphics at news organizations such as The New York Times and The Pudding.",
    source: { title: "D3: What is D3?", url: "https://d3js.org/what-is-d3" }
  },
  "ggplot2": {
    term: "ggplot2",
    category: "Tools and libraries",
    short: "R's beautiful chart maker",
    full: "An R package for creating publication-quality charts and graphs. It uses a 'grammar of graphics'—you describe what you want (data, axes, colors) and it figures out how to draw it. Produces clean, professional visuals.",
    source: { title: "ggplot2: Overview", url: "https://ggplot2.tidyverse.org/" }
  },
  "github-copilot": {
    term: "GitHub Copilot",
    category: "Tools and libraries",
    short: "AI that suggests code as you type",
    full: "An AI tool that integrates into your code editor and suggests completions as you type—like autocomplete on steroids. It can write entire functions based on a comment describing what you want. As of December 2026, there is a limited free plan, and paid plans for individuals cost $10 to $100 a month.",
    source: { title: "GitHub: Copilot plans and pricing", url: "https://github.com/features/copilot/plans" }
  },

  // Core concepts
  "vibe-coding": {
    term: "Vibe coding",
    category: "Core concepts",
    short: "Describe what you want, let AI write the code",
    full: "A term coined by Andrej Karpathy in February 2025 for a way of programming: you describe what you want in plain English, and AI writes the code. In the original meaning, you accept the code without reading it closely and judge it by the results. Some people now use the term for any coding with AI.",
    source: { title: "Simon Willison: Not all AI-assisted programming is vibe coding", url: "https://simonwillison.net/2025/Mar/19/vibe-coding/" }
  },
  "llm": {
    term: "LLM",
    category: "Core concepts",
    short: "AI that processes and generates text",
    full: "Stands for 'Large Language Model.' These are AI models trained on massive amounts of text. Chatbots such as Claude, ChatGPT, and Gemini run on them. They can answer questions, write code, explain concepts, and have conversations. 'Large' refers to the number of parameters, often in the billions, but there is no fixed minimum.",
    source: { title: "Wikipedia: Large language model", url: "https://en.wikipedia.org/wiki/Large_language_model" }
  },
  "api": {
    term: "API",
    category: "Core concepts",
    short: "A way for programs to talk to each other",
    full: "Stands for 'Application Programming Interface.' It's a set of features and rules that lets programs communicate. It's like a menu at a restaurant: it tells you what you can ask for and how to ask for it. When you want data from X (formerly Twitter), a weather service, or a stock price service, you ask its API. Some APIs are free, and others, including the X API, charge for use.",
    source: { title: "MDN: API", url: "https://developer.mozilla.org/en-US/docs/Glossary/API" }
  },
  "prompt": {
    term: "Prompt",
    category: "Core concepts",
    short: "The instruction you give to an AI",
    full: "The text you type to tell an AI what you want. A good prompt is specific, includes context, and explains the desired output. 'Write me some code' is a weak prompt. 'Write a Python script that reads sales.csv and calculates monthly totals' is better.",
    source: { title: "Claude docs: Prompting best practices", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" }
  },
  "script": {
    term: "Script",
    category: "Core concepts",
    short: "A file of code that does a task",
    full: "A text file containing code that performs a specific task when you run it. Unlike applications with buttons and windows, many scripts run from the command line, do their job, and finish. Web pages also use scripts. Think of it as a recipe the computer follows.",
    source: { title: "Wikipedia: Scripting language", url: "https://en.wikipedia.org/wiki/Scripting_language" }
  },
  "library": {
    term: "Library",
    category: "Core concepts",
    short: "Pre-written code you can use",
    full: "A collection of code that you can reuse in your projects, usually written by someone else. Instead of writing everything from scratch, you import a library and use its functions. pandas, Beautiful Soup, and D3 are all libraries.",
    source: { title: "Wikipedia: Library (computing)", url: "https://en.wikipedia.org/wiki/Library_%28computing%29" }
  },
  "debugging": {
    term: "Debugging",
    category: "Core concepts",
    short: "Finding and fixing errors in code",
    full: "The process of figuring out why code isn't working and fixing it. Engineers used 'bug' for a defect as early as the 1870s. A popular story credits a moth found in a Harvard computer in about 1947, but the word is older. Debugging involves reading error messages, testing assumptions, and systematically narrowing down the problem.",
    source: { title: "Wikipedia: Bug (engineering)", url: "https://en.wikipedia.org/wiki/Bug_%28engineering%29" }
  },
  "iteration": {
    term: "Iteration",
    category: "Core concepts",
    short: "Repeating a process to improve it",
    full: "The cycle of trying something, seeing the result, and trying again with improvements. In vibe coding, you iterate by running code, seeing errors, asking AI for fixes, and repeating until it works. Expect many iterations.",
    source: { title: "Wikipedia: Iterative and incremental development", url: "https://en.wikipedia.org/wiki/Iterative_and_incremental_development" }
  },

  // Data formats
  "csv": {
    term: "CSV",
    category: "Data formats",
    short: "A simple spreadsheet format",
    full: "Stands for 'Comma-Separated Values.' It's a simple way to store tabular data—just text with commas between columns and line breaks between rows. Common spreadsheet programs such as Excel and LibreOffice Calc can open CSVs, and they're easy for code to read.",
    source: { title: "RFC 4180: Common format for CSV files", url: "https://www.rfc-editor.org/rfc/rfc4180" }
  },
  "json": {
    term: "JSON",
    category: "Data formats",
    short: "A format for structured data",
    full: "Stands for 'JavaScript Object Notation.' It's a text format for data that both humans and computers can read, such as {\"name\": \"Alex\", \"age\": 30}. It uses curly braces {} and square brackets [] to organize information, and keys must be in double quotes. Many APIs send data as JSON, and config files such as package.json use it.",
    source: { title: "JSON.org: Introducing JSON", url: "https://www.json.org/json-en.html" }
  },

  // Development environment
  "terminal": {
    term: "Terminal",
    category: "Development environment",
    short: "The text-based command interface",
    full: "The application where you type commands instead of clicking buttons. On Mac it's called Terminal. On Windows 11 it's Windows Terminal, which runs PowerShell or Command Prompt. Developers use it to run servers, install packages, and use Git. It can look intimidating, but it's another way to tell your computer what to do.",
    source: { title: "MDN: Command line crash course", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line" }
  },
  "cli": {
    term: "CLI",
    category: "Development environment",
    short: "A way to control programs by typing commands",
    full: "Stands for 'Command Line Interface.' It lets you control a program by typing commands rather than clicking. The main alternative is a GUI (Graphical User Interface). Git, npm, and Claude Code all have CLIs. Claude Code also runs in code editors, a desktop app, and the browser.",
    source: { title: "Wikipedia: Command-line interface", url: "https://en.wikipedia.org/wiki/Command-line_interface" }
  },
  "ide": {
    term: "IDE",
    category: "Development environment",
    short: "A code editor with extra features",
    full: "Stands for 'Integrated Development Environment.' It's a code editor that includes helpful features like error highlighting, autocomplete, and debugging tools. PyCharm and RStudio are IDEs. VS Code is a code editor that many developers use as an IDE. VS Code is free. JetBrains sells IDEs, and some of them, such as WebStorm, are free for non-commercial use.",
    source: { title: "MDN: IDE", url: "https://developer.mozilla.org/en-US/docs/Glossary/IDE" }
  },
  "vs-code": {
    term: "VS Code",
    category: "Development environment",
    short: "A popular free code editor",
    full: "Visual Studio Code—a free code editor made by Microsoft. You can customize it and add thousands of extensions. It was the most used development environment in Stack Overflow's 2025 developer survey. Good for beginners and experts alike.",
    source: { title: "VS Code: Frequently asked questions", url: "https://code.visualstudio.com/docs/supporting/faq" }
  },
  "git": {
    term: "Git",
    category: "Development environment",
    short: "A system for tracking code changes",
    full: "Version control software that records the changes you commit (save) to your code. It lets you go back to previous versions, see who changed what and when, and collaborate without overwriting each other's work. Git is the tool. GitHub is a website that hosts Git projects.",
    source: { title: "Pro Git: What is Git?", url: "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F" }
  },
  "environment": {
    term: "Environment",
    category: "Development environment",
    short: "The setup where your code runs",
    full: "The combination of operating system, installed software, and settings that affect how code runs. 'It works on my machine' is a common problem—code might work in one environment but fail in another due to different versions or configurations.",
    source: { title: "Wikipedia: Deployment environment", url: "https://en.wikipedia.org/wiki/Deployment_environment" }
  },
  "dependency": {
    term: "Dependency",
    category: "Development environment",
    short: "Code your code needs to work",
    full: "A library or package that your code requires. If your script uses pandas, then pandas is a dependency. Installing the right versions matters, because two projects may need different versions of the same package.",
    source: { title: "The Twelve-Factor App: Dependencies", url: "https://12factor.net/dependencies" }
  },

  // Automation and workflows
  "web-scraping": {
    term: "Web scraping",
    category: "Automation and workflows",
    short: "Automatically extracting data from websites",
    full: "Using code to visit web pages and pull out specific data—like copying a table, but automated. A scraper can collect large sets of records that would take a long time to copy by hand. Useful when data exists on the web but isn't downloadable.",
    source: { title: "Wikipedia: Web scraping", url: "https://en.wikipedia.org/wiki/Web_scraping" }
  },
  "cron": {
    term: "Cron job",
    category: "Automation and workflows",
    short: "A task that runs automatically on schedule",
    full: "A way to schedule scripts to run at specific times—every hour, every day at midnight, every Monday. Named after the Unix 'cron' scheduler. Useful for automation: check for updates, send reports, refresh data.",
    source: { title: "Wikipedia: Cron", url: "https://en.wikipedia.org/wiki/Cron" }
  },
  "regex": {
    term: "Regex",
    category: "Automation and workflows",
    short: "Pattern matching for text",
    full: "Short for 'Regular Expression.' A mini-language for describing text patterns—like 'find all phone numbers' or 'find email addresses.' Looks cryptic (^[a-z]+@) but extremely powerful for finding and extracting specific text.",
    source: { title: "Python documentation: Regular expression HOWTO", url: "https://docs.python.org/3/howto/regex.html" }
  },
  "changelog": {
    term: "Changelog",
    category: "Automation and workflows",
    short: "A record of what changed and when",
    full: "A document that records what you modified, when, and sometimes why. Useful for remembering what you did, explaining it to others, and debugging when something breaks. Software projects usually list the notable changes in each version, with dates.",
    source: { title: "Keep a Changelog", url: "https://keepachangelog.com/en/1.1.0/" }
  },

  // Programming fundamentals
  "function": {
    term: "Function",
    category: "Programming fundamentals",
    short: "A reusable block of code",
    full: "A block of code, usually with a name, that does a specific task. You define it once, then call it whenever you need that task done. Functions can take inputs (arguments), do something, and often return an output. In JavaScript, 'function add(a, b) { return a + b }' defines a function, and 'add(2, 3)' calls it and returns 5.",
    source: { title: "MDN: Function", url: "https://developer.mozilla.org/en-US/docs/Glossary/Function" }
  },
  "variable": {
    term: "Variable",
    category: "Programming fundamentals",
    short: "A named container for data",
    full: "A name that refers to a piece of data. Like labeling a box: 'total = 100' means 'total' now refers to the number 100. You can usually change what's in the box, use it in calculations, or pass it to functions. In JavaScript, use 'const' for names you won't reassign and 'let' for names you will.",
    source: { title: "MDN: Variable", url: "https://developer.mozilla.org/en-US/docs/Glossary/Variable" }
  },
  "string": {
    term: "String",
    category: "Programming fundamentals",
    short: "Text data in code",
    full: "How programmers refer to text. A string is a sequence of characters: 'Hello world' is a string, and so is \"123\" in quotes, which is text and not a number. Strings are usually wrapped in quotes to distinguish them from code. In JavaScript, backticks let you insert a variable: `Hello ${name}`.",
    source: { title: "MDN: String", url: "https://developer.mozilla.org/en-US/docs/Glossary/String" }
  },
  "boolean": {
    term: "Boolean",
    category: "Programming fundamentals",
    short: "True or false values",
    full: "A data type with only two possible values: true or false. Named after mathematician George Boole. Used for conditions and logic: 'Is this file empty?' returns a boolean, and so does a comparison such as '5 > 3'. Code often branches based on boolean values.",
    source: { title: "MDN: Boolean", url: "https://developer.mozilla.org/en-US/docs/Glossary/Boolean" }
  },
  "loop": {
    term: "Loop",
    category: "Programming fundamentals",
    short: "Code that repeats",
    full: "A structure that runs the same code multiple times. 'For each file in this folder, do X' is a loop. Loops let you process thousands of items with a few lines of code instead of writing the same thing over and over.",
    source: { title: "MDN: Loop", url: "https://developer.mozilla.org/en-US/docs/Glossary/Loop" }
  },
  "conditional": {
    term: "Conditional",
    category: "Programming fundamentals",
    short: "Code that runs only if something is true",
    full: "An if/then structure: 'If the amount is over 1000, flag it.' Conditionals let code make decisions and behave differently based on the data it encounters. Conditionals are one of the basic building blocks of programs.",
    source: { title: "MDN: Making decisions in your code", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals" }
  },
  "syntax": {
    term: "Syntax",
    category: "Programming fundamentals",
    short: "The grammar rules of a programming language",
    full: "The rules for how code must be written: where to put parentheses, how to end statements, which words are reserved. JavaScript uses curly braces { } for blocks, and Python uses indentation. Leaving out a closing bracket or misspelling a keyword usually causes a syntax error, and the code won't run.",
    source: { title: "MDN: Syntax", url: "https://developer.mozilla.org/en-US/docs/Glossary/Syntax" }
  },
  "runtime-error": {
    term: "Runtime error",
    category: "Programming fundamentals",
    short: "An error that happens when code runs",
    full: "An error that occurs while your code is executing, not when it's first read. The syntax is correct, but something goes wrong during execution—like dividing by zero in Python, or accessing a file that doesn't exist.",
    source: { title: "Python tutorial: Errors and exceptions", url: "https://docs.python.org/3/tutorial/errors.html" }
  },

  // Claude Code
  "claude-code": {
    term: "Claude Code",
    category: "Claude Code",
    short: "Anthropic's AI coding assistant that works in your project files",
    full: "A coding tool from Anthropic that runs in your terminal, in code editors, in a desktop app, and in the browser. It can read your project files, run commands, and edit code. Its permission settings control what it can do without asking you.",
    source: { title: "Claude Code docs: Overview", url: "https://code.claude.com/docs/en/overview" }
  },
  "hook": {
    term: "Hook",
    category: "Claude Code",
    short: "Code that runs automatically at specific moments",
    full: "In Claude Code, hooks can be shell commands, web requests, or AI prompts that run at specific points in a session—like when a tool is used, when a session starts, or when it ends. For example, a PreToolUse hook can validate changes before they're made, while a PostToolUse hook can run tests after code is edited.",
    source: { title: "Claude Code docs: Hooks reference", url: "https://code.claude.com/docs/en/hooks" }
  },
  "skill": {
    term: "Skill",
    category: "Claude Code",
    short: "Reusable instructions for Claude Code",
    full: "A folder with a SKILL.md file that gives Claude Code instructions for a specific task. Skills often live in the .claude/skills folder. Claude can use one when it is relevant, or you can invoke it with a slash command. They're like teaching Claude a new specialty—such as 'Amditis theme expert' or 'JSON validator'.",
    source: { title: "Claude Code docs: Skills", url: "https://code.claude.com/docs/en/skills" }
  },
  "mcp-server": {
    term: "MCP Server",
    category: "Claude Code",
    short: "A program that gives Claude new tools",
    full: "Model Context Protocol (MCP) is an open standard for connecting AI apps to other systems. MCP servers give Claude Code and other AI apps extra tools. An MCP server might connect to your database, manage API calls, or provide specialized functions. A server can run as a separate process on your computer or as a remote service that Claude Code reaches over the internet.",
    source: { title: "Claude Code docs: MCP", url: "https://code.claude.com/docs/en/mcp" }
  },
  "claude-memory": {
    term: "Claude Memory (CLAUDE.md)",
    category: "Claude Code",
    short: "A file that tells Claude about your project",
    full: "A markdown file, usually in your project root, that provides Claude Code with persistent context about your codebase—architecture, conventions, what to avoid, common commands. It's read at the start of every session so Claude remembers your project's specifics.",
    source: { title: "Claude Code docs: Memory", url: "https://code.claude.com/docs/en/memory" }
  },
  "forked-context": {
    term: "Forked Context",
    category: "Claude Code",
    short: "Running a skill in its own separate context",
    full: "A Claude Code setting, added in version 2.1.0, that runs a skill in a separate subagent. You add 'context: fork' to the top of the skill file. The subagent cannot see your conversation, so the skill must contain all the instructions it needs. It does the work in its own context, then reports back.",
    source: { title: "Claude Code docs: Skills", url: "https://code.claude.com/docs/en/skills" }
  },
  "agent": {
    term: "Agent",
    category: "Claude Code",
    short: "Claude operating autonomously on tasks",
    full: "When Claude Code works as an 'agent,' it autonomously plans, executes, and iterates on tasks, and asks for approval when its permission settings require it. It can read files, run commands, make edits, and verify results on its own. You describe the goal; the agent figures out the steps.",
    source: { title: "Claude Code docs: How Claude Code works", url: "https://code.claude.com/docs/en/how-claude-code-works" }
  },
  "plan-mode": {
    term: "Plan Mode",
    category: "Claude Code",
    short: "Claude plans before coding",
    full: "A Claude Code mode where Claude first explores your codebase and writes a plan for you to approve. Edits are usually blocked until then, but a shell command can still change files. Start it with 'claude --permission-mode plan'. Shift+Tab and /plan also work, except in sessions where /plan opens a sidebar. It's ideal for complex features where you want to review the approach before implementation.",
    source: { title: "Claude Code docs: Permission modes", url: "https://code.claude.com/docs/en/permission-modes" }
  },
  "session": {
    term: "Session",
    category: "Claude Code",
    short: "A single Claude Code conversation",
    full: "A saved conversation with Claude Code, tied to a project folder. Sessions can be named (with /rename), resumed later (with --resume), and have their own history. Resuming a session lets you continue earlier work with its conversation history.",
    source: { title: "Claude Code docs: Manage sessions", url: "https://code.claude.com/docs/en/sessions" }
  },
  "background-task": {
    term: "Background Task",
    category: "Claude Code",
    short: "Commands that run while you keep working",
    full: "Claude Code can run long-running commands in the background while you continue the conversation. Press Ctrl+B to move all running tasks to the background (press it twice in tmux). Useful for running test suites, build processes, or monitoring scripts without blocking your workflow.",
    source: { title: "Claude Code docs: Interactive mode", url: "https://code.claude.com/docs/en/interactive-mode" }
  }
};
