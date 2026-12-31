# Technical glossary for journalists

Plain-language definitions of technical terms you'll encounter when working with AI coding assistants.

---

## Programming languages

### Python
**In brief:** A beginner-friendly programming language

A programming language designed to be readable and approachable. It reads almost like English and is a popular choice for data analysis, web scraping, and automation. You write instructions in a text file, then run that file to execute the commands.

Source: [Python.org: What is Python? Executive summary](https://www.python.org/doc/essays/blurb/)

### JavaScript
**In brief:** The language that makes web pages interactive

A programming language that runs in web browsers and also on servers. Interactive charts and clickable maps usually rely on it, and developers use it to add custom checks to forms. It's how you add behavior to web pages.

Source: [MDN: What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)

### R
**In brief:** A language built for statistics

A programming language created by statisticians for statistical work and graphics. It's excellent when you need to run statistical tests, create publication-quality charts, or do academic-style data analysis. Popular in research and data journalism.

Source: [The R Project: What is R?](https://www.r-project.org/about.html)

### SQL
**In brief:** The language for talking to databases

Stands for 'Structured Query Language.' It's how you ask questions of databases, such as 'show me all donations of more than $1000.' SELECT * FROM users WHERE age > 21 gets all users older than 21. Most relational databases use SQL, with some differences between them. Some other databases, such as MongoDB, have their own query language.

Source: [Wikipedia: SQL](https://en.wikipedia.org/wiki/SQL)

### Bash
**In brief:** Commands you type in the terminal

A language for the command line (that black window with text). Bash commands let you rename hundreds of files at once, move things around, or chain tools together. Most Linux systems include it. Macs include it too, but new Mac accounts have used a similar shell called zsh by default since macOS 10.15. Windows uses PowerShell, and the concept is similar.

Source: [GNU: Bash reference manual](https://www.gnu.org/software/bash/manual/bash.html)

---

## Tools and libraries

### pandas
**In brief:** Python's spreadsheet superpower

A Python library that lets you work with data like you would in Excel, but with code. You can load CSVs, filter rows, merge files, calculate totals—many of the things you'd do in a spreadsheet, but automated and repeatable.

Source: [pandas: Comparison with spreadsheets](https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html)

### BeautifulSoup
**In brief:** A tool for extracting data from web pages

A Python library that reads HTML (web page code) and lets you pull out specific pieces—like all the links, or a table of data, or specific text. It can handle messy, imperfect HTML. The name comes from a song in 'Alice's Adventures in Wonderland' and refers to 'tag soup,' a term for badly structured HTML.

Source: [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)

### Playwright
**In brief:** A robot that controls a web browser

A tool that lets your code control a real web browser—clicking buttons, filling forms, waiting for pages to load. Useful when websites require JavaScript to display their content, which simpler scraping tools can't handle.

Source: [Playwright: Getting started with the library](https://playwright.dev/python/docs/library)

### D3.js
**In brief:** Professional-grade data visualization

A JavaScript library for creating custom, interactive visualizations. It gives you detailed control over the design, which means it's powerful but has a steeper learning curve. Its makers recommend it for custom graphics at news organizations such as The New York Times and The Pudding.

Source: [D3: What is D3?](https://d3js.org/what-is-d3)

### ggplot2
**In brief:** R's beautiful chart maker

An R package for creating publication-quality charts and graphs. It uses a 'grammar of graphics'—you describe what you want (data, axes, colors) and it figures out how to draw it. Produces clean, professional visuals.

Source: [ggplot2: Overview](https://ggplot2.tidyverse.org/)

### GitHub Copilot
**In brief:** AI that suggests code as you type

An AI tool that integrates into your code editor and suggests completions as you type—like autocomplete on steroids. It can write entire functions based on a comment describing what you want. As of December 2026, there is a limited free plan, and paid plans for individuals cost $10 to $100 a month.

Source: [GitHub: Copilot plans and pricing](https://github.com/features/copilot/plans)

---

## Core concepts

### Vibe coding
**In brief:** Describe what you want, let AI write the code

A term coined by Andrej Karpathy in February 2025 for a way of programming: you describe what you want in plain English, and AI writes the code. In the original meaning, you accept the code without reading it closely and judge it by the results. Some people now use the term for any coding with AI.

Source: [Simon Willison: Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/)

### LLM
**In brief:** AI that processes and generates text

Stands for 'Large Language Model.' These are AI models trained on massive amounts of text. Chatbots such as Claude, ChatGPT, and Gemini run on them. They can answer questions, write code, explain concepts, and have conversations. 'Large' refers to the number of parameters, often in the billions, but there is no fixed minimum.

Source: [Wikipedia: Large language model](https://en.wikipedia.org/wiki/Large_language_model)

### API
**In brief:** A way for programs to talk to each other

Stands for 'Application Programming Interface.' It's a set of features and rules that lets programs communicate. It's like a menu at a restaurant: it tells you what you can ask for and how to ask for it. When you want data from X (formerly Twitter), a weather service, or a stock price service, you ask its API. Some APIs are free, and others, including the X API, charge for use.

Source: [MDN: API](https://developer.mozilla.org/en-US/docs/Glossary/API)

### Prompt
**In brief:** The instruction you give to an AI

The text you type to tell an AI what you want. A good prompt is specific, includes context, and explains the desired output. 'Write me some code' is a weak prompt. 'Write a Python script that reads sales.csv and calculates monthly totals' is better.

Source: [Claude docs: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

### Script
**In brief:** A file of code that does a task

A text file containing code that performs a specific task when you run it. Unlike applications with buttons and windows, many scripts run from the command line, do their job, and finish. Web pages also use scripts. Think of it as a recipe the computer follows.

Source: [Wikipedia: Scripting language](https://en.wikipedia.org/wiki/Scripting_language)

### Library
**In brief:** Pre-written code you can use

A collection of code that you can reuse in your projects, usually written by someone else. Instead of writing everything from scratch, you import a library and use its functions. pandas, Beautiful Soup, and D3 are all libraries.

Source: [Wikipedia: Library (computing)](https://en.wikipedia.org/wiki/Library_%28computing%29)

### Debugging
**In brief:** Finding and fixing errors in code

The process of figuring out why code isn't working and fixing it. Engineers used 'bug' for a defect as early as the 1870s. A popular story credits a moth found in a Harvard computer in about 1947, but the word is older. Debugging involves reading error messages, testing assumptions, and systematically narrowing down the problem.

Source: [Wikipedia: Bug (engineering)](https://en.wikipedia.org/wiki/Bug_%28engineering%29)

### Iteration
**In brief:** Repeating a process to improve it

The cycle of trying something, seeing the result, and trying again with improvements. In vibe coding, you iterate by running code, seeing errors, asking AI for fixes, and repeating until it works. Expect many iterations.

Source: [Wikipedia: Iterative and incremental development](https://en.wikipedia.org/wiki/Iterative_and_incremental_development)

---

## Data formats

### CSV
**In brief:** A simple spreadsheet format

Stands for 'Comma-Separated Values.' It's a simple way to store tabular data—just text with commas between columns and line breaks between rows. Common spreadsheet programs such as Excel and LibreOffice Calc can open CSVs, and they're easy for code to read.

Source: [RFC 4180: Common format for CSV files](https://www.rfc-editor.org/rfc/rfc4180)

### JSON
**In brief:** A format for structured data

Stands for 'JavaScript Object Notation.' It's a text format for data that both humans and computers can read, such as {"name": "Alex", "age": 30}. It uses curly braces {} and square brackets [] to organize information, and keys must be in double quotes. Many APIs send data as JSON, and config files such as package.json use it.

Source: [JSON.org: Introducing JSON](https://www.json.org/json-en.html)

---

## Development environment

### Terminal
**In brief:** The text-based command interface

The application where you type commands instead of clicking buttons. On Mac it's called Terminal. On Windows 11 it's Windows Terminal, which runs PowerShell or Command Prompt. Developers use it to run servers, install packages, and use Git. It can look intimidating, but it's another way to tell your computer what to do.

Source: [MDN: Command line crash course](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line)

### CLI
**In brief:** A way to control programs by typing commands

Stands for 'Command Line Interface.' It lets you control a program by typing commands rather than clicking. The main alternative is a GUI (Graphical User Interface). Git, npm, and Claude Code all have CLIs. Claude Code also runs in code editors, a desktop app, and the browser.

Source: [Wikipedia: Command-line interface](https://en.wikipedia.org/wiki/Command-line_interface)

### IDE
**In brief:** A code editor with extra features

Stands for 'Integrated Development Environment.' It's a code editor that includes helpful features like error highlighting, autocomplete, and debugging tools. PyCharm and RStudio are IDEs. VS Code is a code editor that many developers use as an IDE. VS Code is free. JetBrains sells IDEs, and some of them, such as WebStorm, are free for non-commercial use.

Source: [MDN: IDE](https://developer.mozilla.org/en-US/docs/Glossary/IDE)

### VS Code
**In brief:** A popular free code editor

Visual Studio Code—a free code editor made by Microsoft. You can customize it and add thousands of extensions. It was the most used development environment in Stack Overflow's 2025 developer survey. Good for beginners and experts alike.

Source: [VS Code: Frequently asked questions](https://code.visualstudio.com/docs/supporting/faq)

### Git
**In brief:** A system for tracking code changes

Version control software that records the changes you commit (save) to your code. It lets you go back to previous versions, see who changed what and when, and collaborate without overwriting each other's work. Git is the tool. GitHub is a website that hosts Git projects.

Source: [Pro Git: What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F)

### Environment
**In brief:** The setup where your code runs

The combination of operating system, installed software, and settings that affect how code runs. 'It works on my machine' is a common problem—code might work in one environment but fail in another due to different versions or configurations.

Source: [Wikipedia: Deployment environment](https://en.wikipedia.org/wiki/Deployment_environment)

### Dependency
**In brief:** Code your code needs to work

A library or package that your code requires. If your script uses pandas, then pandas is a dependency. Installing the right versions matters, because two projects may need different versions of the same package.

Source: [The Twelve-Factor App: Dependencies](https://12factor.net/dependencies)

---

## Automation and workflows

### Web scraping
**In brief:** Automatically extracting data from websites

Using code to visit web pages and pull out specific data—like copying a table, but automated. A scraper can collect large sets of records that would take a long time to copy by hand. Useful when data exists on the web but isn't downloadable.

Source: [Wikipedia: Web scraping](https://en.wikipedia.org/wiki/Web_scraping)

### Cron job
**In brief:** A task that runs automatically on schedule

A way to schedule scripts to run at specific times—every hour, every day at midnight, every Monday. Named after the Unix 'cron' scheduler. Useful for automation: check for updates, send reports, refresh data.

Source: [Wikipedia: Cron](https://en.wikipedia.org/wiki/Cron)

### Regex
**In brief:** Pattern matching for text

Short for 'Regular Expression.' A mini-language for describing text patterns—like 'find all phone numbers' or 'find email addresses.' Looks cryptic (^[a-z]+@) but extremely powerful for finding and extracting specific text.

Source: [Python documentation: Regular expression HOWTO](https://docs.python.org/3/howto/regex.html)

### Changelog
**In brief:** A record of what changed and when

A document that records what you modified, when, and sometimes why. Useful for remembering what you did, explaining it to others, and debugging when something breaks. Software projects usually list the notable changes in each version, with dates.

Source: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)

---

## Programming fundamentals

### Function
**In brief:** A reusable block of code

A block of code, usually with a name, that does a specific task. You define it once, then call it whenever you need that task done. Functions can take inputs (arguments), do something, and often return an output. In JavaScript, 'function add(a, b) { return a + b }' defines a function, and 'add(2, 3)' calls it and returns 5.

Source: [MDN: Function](https://developer.mozilla.org/en-US/docs/Glossary/Function)

### Variable
**In brief:** A named container for data

A name that refers to a piece of data. Like labeling a box: 'total = 100' means 'total' now refers to the number 100. You can usually change what's in the box, use it in calculations, or pass it to functions. In JavaScript, use 'const' for names you won't reassign and 'let' for names you will.

Source: [MDN: Variable](https://developer.mozilla.org/en-US/docs/Glossary/Variable)

### String
**In brief:** Text data in code

How programmers refer to text. A string is a sequence of characters: 'Hello world' is a string, and so is "123" in quotes, which is text and not a number. Strings are usually wrapped in quotes to distinguish them from code. In JavaScript, backticks let you insert a variable: `Hello ${name}`.

Source: [MDN: String](https://developer.mozilla.org/en-US/docs/Glossary/String)

### Boolean
**In brief:** True or false values

A data type with only two possible values: true or false. Named after mathematician George Boole. Used for conditions and logic: 'Is this file empty?' returns a boolean, and so does a comparison such as '5 > 3'. Code often branches based on boolean values.

Source: [MDN: Boolean](https://developer.mozilla.org/en-US/docs/Glossary/Boolean)

### Loop
**In brief:** Code that repeats

A structure that runs the same code multiple times. 'For each file in this folder, do X' is a loop. Loops let you process thousands of items with a few lines of code instead of writing the same thing over and over.

Source: [MDN: Loop](https://developer.mozilla.org/en-US/docs/Glossary/Loop)

### Conditional
**In brief:** Code that runs only if something is true

An if/then structure: 'If the amount is over 1000, flag it.' Conditionals let code make decisions and behave differently based on the data it encounters. Conditionals are one of the basic building blocks of programs.

Source: [MDN: Making decisions in your code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals)

### Syntax
**In brief:** The grammar rules of a programming language

The rules for how code must be written: where to put parentheses, how to end statements, which words are reserved. JavaScript uses curly braces { } for blocks, and Python uses indentation. Leaving out a closing bracket or misspelling a keyword usually causes a syntax error, and the code won't run.

Source: [MDN: Syntax](https://developer.mozilla.org/en-US/docs/Glossary/Syntax)

### Runtime error
**In brief:** An error that happens when code runs

An error that occurs while your code is executing, not when it's first read. The syntax is correct, but something goes wrong during execution—like dividing by zero in Python, or accessing a file that doesn't exist.

Source: [Python tutorial: Errors and exceptions](https://docs.python.org/3/tutorial/errors.html)

---

## Claude Code

### Claude Code
**In brief:** Anthropic's AI coding assistant that works in your project files

A coding tool from Anthropic that runs in your terminal, in code editors, in a desktop app, and in the browser. It can read your project files, run commands, and edit code. Its permission settings control what it can do without asking you.

Source: [Claude Code docs: Overview](https://code.claude.com/docs/en/overview)

### Hook
**In brief:** Code that runs automatically at specific moments

In Claude Code, hooks can be shell commands, web requests, or AI prompts that run at specific points in a session—like when a tool is used, when a session starts, or when it ends. For example, a PreToolUse hook can validate changes before they're made, while a PostToolUse hook can run tests after code is edited.

Source: [Claude Code docs: Hooks reference](https://code.claude.com/docs/en/hooks)

### Skill
**In brief:** Reusable instructions for Claude Code

A folder with a SKILL.md file that gives Claude Code instructions for a specific task. Skills often live in the .claude/skills folder. Claude can use one when it is relevant, or you can invoke it with a slash command. They're like teaching Claude a new specialty—such as 'Amditis theme expert' or 'JSON validator'.

Source: [Claude Code docs: Skills](https://code.claude.com/docs/en/skills)

### MCP Server
**In brief:** A program that gives Claude new tools

Model Context Protocol (MCP) is an open standard for connecting AI apps to other systems. MCP servers give Claude Code and other AI apps extra tools. An MCP server might connect to your database, manage API calls, or provide specialized functions. A server can run as a separate process on your computer or as a remote service that Claude Code reaches over the internet.

Source: [Claude Code docs: MCP](https://code.claude.com/docs/en/mcp)

### Claude Memory (CLAUDE.md)
**In brief:** A file that tells Claude about your project

A markdown file, usually in your project root, that provides Claude Code with persistent context about your codebase—architecture, conventions, what to avoid, common commands. It's read at the start of every session so Claude remembers your project's specifics.

Source: [Claude Code docs: Memory](https://code.claude.com/docs/en/memory)

### Forked Context
**In brief:** Running a skill in its own separate context

A Claude Code setting, added in version 2.1.0, that runs a skill in a separate subagent. You add 'context: fork' to the top of the skill file. The subagent cannot see your conversation, so the skill must contain all the instructions it needs. It does the work in its own context, then reports back.

Source: [Claude Code docs: Skills](https://code.claude.com/docs/en/skills)

### Agent
**In brief:** Claude operating autonomously on tasks

When Claude Code works as an 'agent,' it autonomously plans, executes, and iterates on tasks, and asks for approval when its permission settings require it. It can read files, run commands, make edits, and verify results on its own. You describe the goal; the agent figures out the steps.

Source: [Claude Code docs: How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works)

### Plan Mode
**In brief:** Claude plans before coding

A Claude Code mode where Claude first explores your codebase and writes a plan for you to approve. Edits are usually blocked until then, but a shell command can still change files. Start it with 'claude --permission-mode plan'. Shift+Tab and /plan also work, except in sessions where /plan opens a sidebar. It's ideal for complex features where you want to review the approach before implementation.

Source: [Claude Code docs: Permission modes](https://code.claude.com/docs/en/permission-modes)

### Session
**In brief:** A single Claude Code conversation

A saved conversation with Claude Code, tied to a project folder. Sessions can be named (with /rename), resumed later (with --resume), and have their own history. Resuming a session lets you continue earlier work with its conversation history.

Source: [Claude Code docs: Manage sessions](https://code.claude.com/docs/en/sessions)

### Background Task
**In brief:** Commands that run while you keep working

Claude Code can run long-running commands in the background while you continue the conversation. Press Ctrl+B to move all running tasks to the background (press it twice in tmux). Useful for running test suites, build processes, or monitoring scripts without blocking your workflow.

Source: [Claude Code docs: Interactive mode](https://code.claude.com/docs/en/interactive-mode)

---

*Created for the [Center for Cooperative Media](https://centerforcooperativemedia.org) AI Tools Resource Kit*
