const GLOSSARY_META = {
    title: "Frontend engineering glossary",
    description: "From hydration to CRDT — the deep vocabulary of modern browser, framework, and web platform engineering.",
    categories: [
        { id: "rendering", label: "Rendering & hydration", icon: "monitor" },
        { id: "state",     label: "State management",     icon: "layers" },
        { id: "browser",   label: "Browser internals",    icon: "cpu" },
        { id: "performance", label: "Performance & vitals", icon: "zap" },
        { id: "bundling",  label: "Bundling & modules",   icon: "package" },
        { id: "data",      label: "Data & caching",       icon: "database" },
        { id: "security",  label: "Security & policies",  icon: "shield" },
        { id: "architecture", label: "Architecture patterns", icon: "git-branch" }
    ]
};

const TERMS = [

// ── Rendering & hydration (12) ────────────────────────────────────────────────

{
    id: "hydration",
    term: "Hydration",
    tagline: "Attaching event listeners to server-rendered HTML to make it interactive",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes drop{0%{opacity:0;transform:translateY(-8px)}60%{opacity:1}100%{opacity:0;transform:translateY(28px)}}</style><rect x="20" y="65" width="80" height="38" rx="4" fill="var(--diagram-ink)" opacity=".18" stroke="var(--diagram-ink)" stroke-width="2"/><ellipse cx="40" cy="32" rx="5" ry="7" fill="var(--diagram-ink)" style="animation:drop 1.8s 0s infinite"/><ellipse cx="60" cy="22" rx="5" ry="7" fill="var(--diagram-ink)" style="animation:drop 1.8s .5s infinite"/><ellipse cx="80" cy="32" rx="5" ry="7" fill="var(--diagram-ink)" style="animation:drop 1.8s 1s infinite"/></svg>`,
    definition: `Hydration is the process by which a JS framework takes over a server-rendered HTML document and attaches event listeners, making static markup interactive. The browser receives fully-formed HTML immediately, then downloads and executes the JS bundle which traverses the existing DOM to wire up the component tree.\n\nHydration cost is easy to underestimate. Even though no new DOM nodes are created, a framework such as React re-runs the render logic of the components it hydrates to match them with the existing markup. On large pages this work can keep the page from responding to input after the content is already visible.`,
    analogy: `Think of a mannequin dressed in real clothes (server HTML). Hydration is the process of replacing the mannequin's rigid arms with articulated ones — the outfit looks the same the whole time, but only once the swap is done can the arms actually move.`,
    examples: [
        { title: "ReactDOM.hydrateRoot", text: "hydrateRoot(container, <App />) tells React to reuse server-rendered markup rather than creating fresh nodes. Mismatches between server and client output cause hydration errors." },
        { title: "Next.js first page load", text: "Next.js ships pre-rendered HTML so content appears before JS loads, then hydrates the page enabling client-side navigation and event handling." }
    ],
    useCases: ["SSR frameworks (Next.js, React Router, Nuxt)", "Static site generators with interactive widgets", "Progressive enhancement scenarios"],
    tradeoffs: {
        pros: ["Faster first contentful paint", "SEO-friendly server-rendered HTML", "Content visible before JS executes"],
        cons: ["Double rendering cost — server generates HTML, client traverses it again", "Hydration mismatches can cause hard-to-debug errors", "JS bundle must download before the page is fully interactive"]
    },
    related: ["partial-hydration", "selective-hydration", "streaming-ssr", "server-components"],
    source: { title: "React: hydrateRoot", url: "https://react.dev/reference/react-dom/client/hydrateRoot" }
},

{
    id: "partial-hydration",
    term: "Partial hydration",
    tagline: "Hydrating only the components that actually need interactivity",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes glow{0%,100%{opacity:.35}50%{opacity:1}}</style><rect x="10" y="15" width="45" height="40" rx="3" fill="var(--diagram-ink)" style="animation:glow 2s infinite"/><rect x="65" y="15" width="45" height="40" rx="3" fill="var(--diagram-ink)" opacity=".18" stroke="var(--diagram-ink)" stroke-width="1.5"/><rect x="10" y="65" width="45" height="40" rx="3" fill="var(--diagram-ink)" opacity=".18" stroke="var(--diagram-ink)" stroke-width="1.5"/><rect x="65" y="65" width="45" height="40" rx="3" fill="var(--diagram-ink)" style="animation:glow 2s .9s infinite"/></svg>`,
    definition: `Partial hydration hydrates only the components that require client-side interactivity, leaving the rest as inert server-rendered HTML. Components like a search bar or carousel receive JS; static sections like article text or a footer do not. This avoids traversing and wiring up components that will never receive user input.\n\nFrameworks implement this via explicit annotations (Astro's client:load directive) or compiler analysis that finds the interactive code (Marko 5). On a mostly static page, the result is less JS to download and less main-thread work on page load.`,
    analogy: `Installing electricity in a historic building: you only run wires to the rooms that need outlets. The unelectrified rooms still look fine and serve their purpose — wiring everything would just waste material and time.`,
    examples: [
        { title: "Astro client directives", text: "<Counter client:load /> hydrates immediately while <ArticleBody /> stays as static HTML. Only the Counter component downloads and executes JavaScript." },
        { title: "Marko compiler", text: "Marko's compiler finds the parts of a template that depend on state and ships JS for those parts, with no manual annotation required." }
    ],
    useCases: ["Content-heavy pages with a few interactive widgets", "Marketing sites with a single CTA", "News articles with an embedded comments section"],
    tradeoffs: {
        pros: ["Less JS shipped to client", "Less main-thread work during page load", "Static sections incur zero hydration cost"],
        cons: ["Requires framework support or explicit annotations", "Inter-component communication across hydrated/non-hydrated boundary is complex", "Debugging can be harder when components behave differently based on hydration status"]
    },
    related: ["hydration", "islands-architecture", "selective-hydration", "server-components"],
    source: { title: "Astro docs: Islands architecture", url: "https://docs.astro.build/en/concepts/islands/" }
},

{
    id: "islands-architecture",
    term: "Islands architecture",
    tagline: "Interactive component islands surrounded by static HTML oceans",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}</style><rect x="5" y="72" width="110" height="42" rx="4" fill="var(--diagram-ink)" opacity=".12" stroke="var(--diagram-ink)" stroke-width="1.5"/><ellipse cx="30" cy="68" rx="20" ry="11" fill="var(--diagram-ink)" opacity=".7" style="animation:bob 3s ease-in-out infinite"/><ellipse cx="90" cy="65" rx="24" ry="13" fill="var(--diagram-ink)" style="animation:bob 3s 1.1s ease-in-out infinite"/><ellipse cx="60" cy="70" rx="13" ry="7" fill="var(--diagram-ink)" opacity=".3"/></svg>`,
    definition: `Islands architecture describes a page structure where interactive "islands" (hydrated components) are embedded in a sea of static, non-interactive HTML. Coined by Katie Sylor-Miller and popularized by Astro, each island is independently hydrated and can have its own loading priority. Content outside the islands is plain HTML that needs no framework JS.\n\nUnlike SPAs, there is no app-level runtime connecting all components. Each island is isolated — it communicates with other islands through custom browser events or shared state such as a URL parameter, localStorage, or a global store. This isolation is both the key benefit (each island loads and becomes interactive without waiting for the others) and the key constraint.`,
    analogy: `A printed magazine with interactive QR codes: the page itself is static, but each QR code links to a small, self-contained interactive experience. The magazine as a whole requires no special reader software — only the QR code scanner needs to run.`,
    examples: [
        { title: "Astro islands", text: "A single Astro page can host a React <SearchBar client:load />, a Vue <Carousel client:visible />, and a Svelte <Newsletter client:idle /> — three frameworks on one page, and each island loads the JS it needs." },
        { title: "Fresh (Deno)", text: "Fresh ships zero JS by default. You opt individual components into interactivity by placing them in the islands/ directory." }
    ],
    useCases: ["Documentation sites with a search widget", "E-commerce pages with an add-to-cart island", "Multi-framework migrations (strangler fig pattern)"],
    tradeoffs: {
        pros: ["Near-zero JS for static content", "Independent island loading priorities", "Some tools, such as Astro, can mix UI frameworks on one page"],
        cons: ["No shared component tree — inter-island communication is awkward", "Different mental model from SPA development", "Potential duplication if multiple islands need the same shared logic"]
    },
    related: ["partial-hydration", "hydration", "micro-frontends", "server-components"],
    source: { title: "Astro docs: Islands architecture", url: "https://docs.astro.build/en/concepts/islands/" }
},

{
    id: "streaming-ssr",
    term: "Streaming SSR",
    tagline: "Sending HTML to the browser in progressive chunks as it's generated",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes flow{0%{stroke-dashoffset:80}100%{stroke-dashoffset:0}}.ln{stroke:var(--diagram-ink);stroke-width:2.5;fill:none;stroke-dasharray:80;stroke-linecap:round;animation:flow 1.6s linear infinite}</style><path class="ln" d="M10 30 Q40 30 110 30"/><path class="ln" d="M10 50 Q40 50 110 50" style="animation-delay:.35s"/><path class="ln" d="M10 70 Q40 70 110 70" style="animation-delay:.7s"/><path class="ln" d="M10 90 Q40 90 110 90" style="animation-delay:1.05s"/></svg>`,
    definition: `Streaming SSR sends HTML to the browser incrementally as the server generates it, rather than waiting for the entire page before transmitting. The browser can start parsing and rendering the document top while the server is still computing the bottom, which can reduce the time to first byte when some data is slow.\n\nReact 18's renderToPipeableStream integrates with Suspense: when a component suspends waiting for data, React sends a placeholder and continues streaming the rest of the page. Once the data resolves, React streams the finished HTML and a small inline script that swaps it in for the placeholder. The swap does not wait for React to load in the browser.`,
    analogy: `A restaurant that brings each course as it's ready, rather than waiting until the entire meal is plated. You start eating bread while the chef finishes the main course.`,
    examples: [
        { title: "React renderToPipeableStream", text: "Wrapping a slow data-fetching component in <Suspense fallback={<Spinner/>}> lets React stream the rest of the page and flush that section later when data arrives." },
        { title: "Next.js App Router loading.tsx", text: "loading.tsx files render as Suspense fallbacks — Next.js can send the layout and navigation first while slower page content is still loading." }
    ],
    useCases: ["Pages with data-dependent sections that load at different speeds", "Improving perceived performance on content-heavy SSR pages", "Reducing TTFB for large document responses"],
    tradeoffs: {
        pros: ["Browser starts rendering before full page is ready", "Better perceived performance on slow pages", "Works with HTTP/1.1 chunked transfer encoding"],
        cons: ["Complicates error handling — headers are committed before errors in streamed sections", "In React, slow sections need Suspense boundaries to stream separately", "Status codes must be set before streaming begins"]
    },
    related: ["hydration", "selective-hydration", "suspense-boundaries", "server-components"],
    source: { title: "Next.js docs: Streaming", url: "https://nextjs.org/docs/app/guides/streaming" }
},

{
    id: "concurrent-rendering",
    term: "Concurrent rendering",
    tagline: "Interruptible, prioritized rendering that keeps the UI responsive",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes pulse{0%,100%{opacity:.25}50%{opacity:.9}}</style><rect x="10" y="20" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s 0s infinite"/><rect x="10" y="44" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s .3s infinite"/><rect x="10" y="68" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s .6s infinite"/><rect x="10" y="92" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s .9s infinite"/><rect x="68" y="20" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s .15s infinite"/><rect x="68" y="44" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s .45s infinite"/><rect x="68" y="68" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s .75s infinite"/><rect x="68" y="92" width="42" height="14" rx="2" fill="var(--diagram-ink)" style="animation:pulse 1.4s 1.05s infinite"/></svg>`,
    definition: `Concurrent rendering (React 18+) allows React to prepare multiple versions of the UI simultaneously and to pause, interrupt, or abandon in-progress renders when higher-priority work arrives. Updates that use a concurrent feature can be interrupted. By default, other updates still render in one uninterrupted pass, as they did before React 18.\n\nWork marked as a transition (startTransition or useTransition) can be interrupted if user input arrives mid-render. React abandons the in-progress work, responds to the input first, and restarts the transition when the thread is free. This helps the UI stay responsive during expensive re-renders.`,
    analogy: `A chef who can pause a complex sauce mid-preparation to handle a fire alarm, deal with the emergency, and then return to the sauce or start it again. The sauce is interruptible work; the alarm is urgent input.`,
    examples: [
        { title: "startTransition", text: "Update the search box as usual, and wrap the separate update to the results list in startTransition. Typing can stay responsive while the list renders. A transition cannot control the text input itself." },
        { title: "useDeferredValue", text: "useDeferredValue(query) returns a lagged copy — the expensive results list renders with the old value while React prepares the new list in the background." }
    ],
    useCases: ["Search-as-you-type with expensive result rendering", "Tab switching between heavy views", "Keeping controls responsive during data-driven re-renders"],
    tradeoffs: {
        pros: ["UI stays responsive during expensive renders", "Urgent and non-urgent work are explicitly prioritized", "Foundation for time slicing and selective hydration"],
        cons: ["Requires React 18+ and concurrent-compatible libraries", "Render functions must be pure — they may be invoked multiple times", "State updates inside transitions behave differently from synchronous updates"]
    },
    related: ["time-slicing", "fiber-architecture", "scheduler-priorities", "tearing"],
    source: { title: "React blog: React v18.0", url: "https://react.dev/blog/2022/03/29/react-v18" }
},

{
    id: "time-slicing",
    term: "Time slicing",
    tagline: "Splitting render work into small chunks spread across multiple frames",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes rotate{100%{transform:rotate(360deg)}}</style><circle cx="60" cy="60" r="44" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity=".25"/><path d="M60 60 L60 16 A44 44 0 0 1 98 82 Z" fill="var(--diagram-ink)" opacity=".55"/><path d="M60 60 L98 82 A44 44 0 0 1 27 93 Z" fill="var(--diagram-ink)" opacity=".3"/><path d="M60 60 L27 93 A44 44 0 0 1 60 16 Z" fill="var(--diagram-ink)" opacity=".15"/></svg>`,
    definition: `Time slicing breaks a large computation into small units of work and runs them in short slices (about 5ms in React). Between slices, control is yielded back to the browser to handle input events and animations. React's internal scheduler implements time slicing when concurrent features are used.\n\nThe browser event loop processes tasks serially — a 200ms JS task blocks all other main-thread work for 200ms. Time slicing can convert that into about 40 slices of 5ms interleaved with the browser's own work. The page can respond to input during a long render because the browser gets regular chances to run other work. One slow component can still hold the main thread, since React only pauses between components.`,
    analogy: `Mowing a large lawn by cutting one row at a time and pausing after each to check for urgent messages, rather than pushing nonstop for two hours. Each row is a time slice. You can respond to an urgent call between rows without losing your place.`,
    examples: [
        { title: "React scheduler", text: "React's scheduler uses MessageChannel to yield after each ~5ms work loop, checking for higher-priority tasks (user events) before continuing with the render." },
        { title: "Manual slicing with generators", text: "Custom implementations can use generator functions and requestIdleCallback to process large arrays in chunks, yielding between iterations to stay within frame budgets." }
    ],
    useCases: ["Rendering large lists incrementally", "Heavy computation without blocking the main thread", "Complex canvas drawing broken into steps"],
    tradeoffs: {
        pros: ["Input remains responsive during heavy work", "Enables prioritization — urgent events can run between slices", "Can be combined with memoization to skip unchanged work"],
        cons: ["Total work can take longer than uninterrupted execution", "Shared mutable state between slices can cause consistency issues", "Requires careful design to avoid visible partial-render artifacts"]
    },
    related: ["concurrent-rendering", "fiber-architecture", "scheduler-priorities", "event-loop-tasks"],
    source: { title: "React source code: Scheduler", url: "https://raw.githubusercontent.com/facebook/react/main/packages/scheduler/src/forks/Scheduler.js" }
},

{
    id: "reconciliation-algorithm",
    term: "Reconciliation algorithm",
    tagline: "How React determines what DOM updates to make after a state change",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes dash{0%{stroke-dashoffset:20}100%{stroke-dashoffset:0}}.dc{stroke:var(--diagram-ink);stroke-width:1.5;fill:none;stroke-dasharray:20;animation:dash 1.5s linear infinite}</style><circle cx="30" cy="28" r="11" fill="var(--diagram-ink)" opacity=".6"/><circle cx="90" cy="28" r="11" fill="var(--diagram-ink)" opacity=".3"/><circle cx="15" cy="76" r="8" fill="var(--diagram-ink)" opacity=".6"/><circle cx="45" cy="76" r="8" fill="var(--diagram-ink)" opacity=".6"/><circle cx="75" cy="76" r="8" fill="var(--diagram-ink)" opacity=".3"/><circle cx="105" cy="76" r="8" fill="var(--diagram-ink)" opacity=".6"/><line class="dc" x1="30" y1="39" x2="15" y2="68"/><line class="dc" x1="30" y1="39" x2="45" y2="68" style="animation-delay:.3s"/><line class="dc" x1="90" y1="39" x2="75" y2="68" style="animation-delay:.6s"/><line class="dc" x1="90" y1="39" x2="105" y2="68" style="animation-delay:.9s"/></svg>`,
    definition: `React's reconciliation algorithm determines which DOM operations will update the UI after a state change. Finding the minimum set of changes between two arbitrary trees is O(n³), but React uses a heuristic O(n) algorithm based on two assumptions: elements of different types produce entirely different trees, and keyed list items can be matched across renders.\n\nWhen a component's type changes at a position in the tree, React unmounts the old subtree and mounts the new one from scratch. When the type, position, and key stay the same, React updates the existing instance. The key prop is critical for lists — without stable keys, React matches items by position, so a reorder can make it update items that did not change.`,
    analogy: `A moving company that inventories both apartments before the move. Rather than transporting every item, they compare the lists, move only what changed rooms, and leave the rest in place. The comparison (diffing) is what makes it efficient.`,
    examples: [
        { title: "Key prop on lists", text: "Without a key, reordering a list can make React update every item. With stable keys, React matches old nodes to new positions and moves them instead of rewriting their contents." },
        { title: "Type mismatch unmount", text: "Changing from <Input /> to <Select /> at the same tree position triggers a full unmount/remount — all Input state is lost." }
    ],
    useCases: ["Understanding performance of large dynamic lists", "Diagnosing unexpected component resets", "Optimizing component tree structure"],
    tradeoffs: {
        pros: ["O(n) complexity via heuristics makes it practical", "Existing component instances are reused when their type, position, and key stay the same", "Keys allow efficient list reordering"],
        cons: ["Performance suffers when elements at the same position change type frequently", "Using the array index as a key can cause state bugs on reordering", "Work still grows with the number of elements in the tree"]
    },
    related: ["vdom-diffing", "fiber-architecture", "structural-sharing", "referential-equality"],
    source: { title: "React legacy docs: Reconciliation", url: "https://legacy.reactjs.org/docs/reconciliation.html" }
},

{
    id: "fiber-architecture",
    term: "Fiber architecture",
    tagline: "React's linked-list work unit model that makes rendering interruptible",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes weave{0%{stroke-dashoffset:100}100%{stroke-dashoffset:0}}.wv{stroke:var(--diagram-ink);stroke-width:2;fill:none;stroke-dasharray:100;stroke-linecap:round;animation:weave 2.5s linear infinite}</style><path class="wv" d="M15 20 Q35 55 15 90"/><path class="wv" d="M38 20 Q58 55 38 90" style="animation-delay:.5s"/><path class="wv" d="M61 20 Q81 55 61 90" style="animation-delay:1s"/><path class="wv" d="M84 20 Q104 55 84 90" style="animation-delay:1.5s"/><path class="wv" d="M107 20 Q107 55 107 90" style="animation-delay:2s" opacity=".3"/></svg>`,
    definition: `React Fiber is the reconciler rewrite introduced in React 16. Each component instance maps to a "fiber" — a JS object with pointers to its parent, child, and sibling fibers. This linked list structure allows React to pause traversal, resume it later, and work on different subtrees in different priority lanes.\n\nBefore Fiber, React's recursive call stack approach meant a render ran until the entire component tree was evaluated — it could not be interrupted. Fiber decouples the render phase (pure computation, can be abandoned) from the commit phase (DOM mutations, runs to completion), which is the structural prerequisite for all concurrent features.`,
    analogy: `Replacing a stack of to-do cards you must process top-to-bottom (old reconciler) with a web of indexed cards where any card can pause itself and hand off to a higher-priority card. Each card remembers exactly where it left off via pointers.`,
    examples: [
        { title: "Work loop with shouldYield", text: "During concurrent rendering, React's work loop calls performUnitOfWork on one fiber at a time, checks shouldYield() to see if its time slice has run out, and yields back to the browser if so." },
        { title: "Two-phase commit", text: "The render phase traverses fibers and flags the ones that need changes; the commit phase applies DOM mutations for the flagged fibers in a single synchronous pass, preventing partial renders." }
    ],
    useCases: ["Understanding how React 16 and later schedule rendering work", "Understanding React DevTools Profiler output", "Building custom React renderers (react-three-fiber, ink)"],
    tradeoffs: {
        pros: ["Enables interruptible, prioritized rendering", "Separates computation (pure) from mutation (committed)", "Supports priority lanes for fine-grained scheduling"],
        cons: ["React may repeat or discard render work before it commits", "Side effects do not belong in the render phase, which may run more than once", "Render functions must be pure, and Strict Mode renders twice in development to find code that is not"]
    },
    related: ["reconciliation-algorithm", "concurrent-rendering", "time-slicing", "scheduler-priorities"],
    source: { title: "Andrew Clark: React Fiber architecture", url: "https://github.com/acdlite/react-fiber-architecture" }
},

{
    id: "vdom-diffing",
    term: "Virtual DOM diffing complexity",
    tagline: "The algorithmic cost of comparing two virtual trees to produce a DOM patch",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes scan{0%{transform:translateY(0);opacity:0}40%{opacity:.9}100%{transform:translateY(70px);opacity:0}}.sc{animation:scan 2s ease-in-out infinite}</style><rect x="12" y="18" width="38" height="84" rx="3" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity=".45"/><rect x="70" y="18" width="38" height="84" rx="3" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity=".45"/><rect class="sc" x="15" y="18" width="32" height="3" rx="1" fill="var(--diagram-ink)"/><rect class="sc" x="73" y="18" width="32" height="3" rx="1" fill="var(--diagram-ink)" style="animation-delay:.3s"/><line x1="50" y1="60" x2="70" y2="60" stroke="var(--diagram-ink)" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`,
    definition: `Finding the smallest set of changes between two arbitrary trees is slow. React's documentation describes general algorithms that take O(n³) time, so 1,000 elements would need about one billion comparisons. React uses an O(n) approach with two heuristics: same type at the same position means update in place, and keyed list items are matched by key not by position.\n\nFrameworks like Svelte and Solid.js avoid the virtual DOM entirely by compiling templates to direct DOM mutations at build time. For small updates this can be faster since there's no diff step. The trade-off is that these frameworks normally need a compile step. Both can also target platforms other than the browser through custom renderers, although that feature is still experimental in Svelte.`,
    analogy: `Comparing two sorted phone books simultaneously (O(n)) versus reading every entry in one against every entry in the other (O(n²)). The heuristic assumption — same type, same position — is the sorting key that makes the linear scan possible.`,
    examples: [
        { title: "Key-based list matching", text: "When list items change order, React builds a Map of the remaining old items by key, then looks up each new item's key. This lets React move existing items instead of rewriting every item whose position changed." },
        { title: "Svelte vs React for simple updates", text: "A Svelte counter compiles to code that writes the new value straight to one text node. React reconciles through a vdom tree first. For small updates, the compiled approach can do less work." }
    ],
    useCases: ["Understanding when memo() and useMemo() pay off", "Benchmarking framework choices for specific workloads", "Evaluating compiler-based vs. runtime-based frameworks"],
    tradeoffs: {
        pros: ["O(n) heuristic makes virtual DOM practical at scale", "Enables cross-platform renderers (web, native, terminal)", "Centralizes mutation — easier to batch and optimize"],
        cons: ["Each render creates new objects that the browser must later clean up", "Same-position type changes trigger expensive remount", "Small updates can need more work than in a framework without a virtual DOM"]
    },
    related: ["reconciliation-algorithm", "fiber-architecture", "structural-sharing", "memoization-pitfalls"],
    source: { title: "React legacy docs: Reconciliation", url: "https://legacy.reactjs.org/docs/reconciliation.html" }
},

{
    id: "selective-hydration",
    term: "Selective hydration",
    tagline: "Prioritizing hydration of the component the user is currently interacting with",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes spotlight{0%,100%{r:12;opacity:.5}50%{r:18;opacity:.9}}</style><rect x="8" y="8" width="104" height="104" rx="5" fill="var(--diagram-ink)" opacity=".08" stroke="var(--diagram-ink)" stroke-width="1.5"/><rect x="20" y="20" width="34" height="34" rx="3" fill="var(--diagram-ink)" opacity=".18"/><rect x="66" y="20" width="34" height="34" rx="3" fill="var(--diagram-ink)" opacity=".18"/><rect x="20" y="66" width="34" height="34" rx="3" fill="var(--diagram-ink)" opacity=".18"/><rect x="66" y="66" width="34" height="34" rx="3" fill="var(--diagram-ink)" opacity=".15" stroke="var(--diagram-ink)" stroke-width="1.5"/><circle cx="83" cy="83" r="12" fill="var(--diagram-ink)" style="animation:spotlight 2s ease-in-out infinite"/></svg>`,
    definition: `Selective hydration (React 18) lets React interrupt background hydration to prioritize the component a user just interacted with. Before this, React had to hydrate the whole page before any component could respond to a click.\n\nWith selective hydration, React hydrates the clicked component immediately, while the click event is still being processed, so the component can respond. React then resumes background hydration of the remaining tree. The code for the clicked component must already have loaded. Parts of the page can become interactive before the rest of the JS has loaded.`,
    analogy: `A hotel check-in where one desk processes rooms sequentially (background hydration) and another can fast-track a specific guest who is standing and waiting (selective hydration on click). The waiting guest doesn't have to stand in line.`,
    examples: [
        { title: "Click during hydration", text: "With hydrateRoot, clicking a <Button> inside a Suspense boundary before hydration completes causes React to hydrate that boundary synchronously, so the button can handle the click." },
        { title: "Multiple Suspense trees", text: "Separate <Suspense> boundaries let React hydrate each subtree independently and pick the highest-priority one based on where user attention lands." }
    ],
    useCases: ["Large SSR pages where hydration takes a noticeable time", "Pages with critical CTAs that may be clicked before full hydration", "Reducing time-to-interactive for above-the-fold content"],
    tradeoffs: {
        pros: ["A clicked component can respond during hydration if its code has loaded", "Hydration order adapts to user behavior", "Works with streaming SSR"],
        cons: ["Requires React 18 or later, hydrateRoot, and Suspense boundaries", "Clicks are still lost if the code for the component has not loaded", "Understanding hydration order becomes more complex"]
    },
    related: ["hydration", "partial-hydration", "streaming-ssr", "suspense-boundaries"],
    source: { title: "React 18 working group: New Suspense SSR architecture", url: "https://github.com/reactwg/react-18/discussions/37" }
},

{
    id: "server-components",
    term: "Server components",
    tagline: "Components that execute only on the server and never ship JS to the client",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes send{0%{transform:translateX(0);opacity:1}80%{opacity:1}100%{transform:translateX(44px);opacity:0}}.ar{animation:send 1.6s ease-in infinite}</style><rect x="5" y="32" width="52" height="56" rx="5" fill="var(--diagram-ink)" opacity=".7"/><text x="22" y="67" font-size="22" fill="white" font-family="monospace" opacity=".9">S</text><rect x="68" y="32" width="47" height="56" rx="5" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity=".45"/><g class="ar"><line x1="57" y1="60" x2="70" y2="60" stroke="var(--diagram-ink)" stroke-width="2"/><polygon points="68,56 75,60 68,64" fill="var(--diagram-ink)"/></g></svg>`,
    definition: `React Server Components (RSC) execute only on the server (or at build time) and send their rendered output to the client in a serialized format called the RSC payload. Unlike SSR, server components are never hydrated — their code is never included in the client bundle. They can directly access databases, file systems, and secrets without an API layer.\n\nServer and client components coexist in the same tree. The boundary is explicit: files marked "use client", and the files they import, become client code. Other components are server components by default. Client components cannot import server components (that would pull server-only code into the bundle), but can receive server components as children via prop composition.`,
    analogy: `A restaurant that prints the menu in the kitchen (server component) and sends it as a physical card. The customer sees the menu but never needs the kitchen's recipe database. The interactive parts — ordering via a waiter — are client-side. The printed card needs no JS.`,
    examples: [
        { title: "Direct database access", text: "A server component calls db.query() directly and passes results as props to a client component. It needs no API route and no useEffect. A Suspense boundary can show a loading state if the query is slow." },
        { title: "Zero bundle impact", text: "A server component importing a 500KB date formatting library adds zero bytes to the client bundle — that library only runs on the server." }
    ],
    useCases: ["Data-fetching layouts that don't need interactivity", "Content that uses backend secrets or direct DB access", "Navigation, sidebars, and static sections of a page"],
    tradeoffs: {
        pros: ["No client bundle cost for server-only code", "Direct data access — no intermediate API layer", "Can compose with client components via children prop"],
        cons: ["Cannot use most hooks (such as useState and useEffect), browser APIs, or event listeners", "Cannot hold client-side state", "The server/client boundary adds conceptual overhead"]
    },
    related: ["hydration", "streaming-ssr", "selective-hydration", "islands-architecture"],
    source: { title: "React: use client", url: "https://react.dev/reference/rsc/use-client" }
},

{
    id: "suspense-boundaries",
    term: "Suspense boundaries",
    tagline: "Declarative loading states for async component subtrees",
    category: "rendering",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes spin{100%{transform:rotate(360deg)}}</style><circle cx="60" cy="60" r="38" fill="none" stroke="var(--diagram-ink)" stroke-width="2.5" opacity=".18"/><path d="M60 22 A38 38 0 0 1 98 60" fill="none" stroke="var(--diagram-ink)" stroke-width="3" stroke-linecap="round" style="transform-origin:60px 60px;animation:spin 1.1s linear infinite"/><circle cx="60" cy="60" r="5" fill="var(--diagram-ink)" opacity=".4"/></svg>`,
    definition: `Suspense boundaries let you declaratively specify a loading fallback for a subtree of components that aren't ready to render. A component suspends when it is not ready, for example when it passes a pending Promise to React's use() function. React then shows the fallback of the nearest Suspense boundary and retries the component when the Promise resolves.\n\nIn React 18, Suspense integrates with streaming SSR, selective hydration, and concurrent rendering. Suspense boundaries define the unit of "async readiness" — how coarsely or finely you wrap them determines how granular loading states are and how independently different sections of a page can stream and hydrate.`,
    analogy: `An automatic door that opens when someone approaches (pending Promise) and closes again once they've passed (data resolved). The door shows the fallback; the approach triggers it; the resolved data clears it.`,
    examples: [
        { title: "Code splitting with React.lazy", text: "const LazyChart = React.lazy(() => import('./Chart')). Wrapping it in <Suspense fallback={<Skeleton/>}> shows a skeleton while the chunk downloads and executes." },
        { title: "React 19 use() function", text: "use(promise) reads a Promise inside render. If it's pending, React suspends the component at the nearest boundary and shows the fallback until the Promise resolves." }
    ],
    useCases: ["Code-split route boundaries", "Data-dependent components with async reads", "Nested loading states with different granularity"],
    tradeoffs: {
        pros: ["Collocates loading state with the component that needs it", "Composes — nest Suspense boundaries for granular control", "Works with streaming SSR and selective hydration"],
        cons: ["Fetching data during render can cause request waterfalls, so start requests before rendering", "Error handling requires separate ErrorBoundary components", "Does not detect data fetched inside an Effect or event handler"]
    },
    related: ["streaming-ssr", "selective-hydration", "concurrent-rendering", "render-waterfalls"],
    source: { title: "React: Suspense", url: "https://react.dev/reference/react/Suspense" }
},
// ── State management (10) ──────────────────────────────────────────────────

{
    id: "structural-sharing",
    term: "Structural sharing",
    tagline: "Reuse unchanged parts of data structures across versions",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .node { fill: var(--diagram-ink); }
    .edge { stroke: var(--diagram-ink); stroke-width: 2; fill: none; }
    .shared { fill: var(--diagram-ink); opacity: 0.45; }
    .new-node { fill: var(--diagram-ink); opacity: 1; }
    @keyframes highlight { 0%,100% { opacity: 1 } 50% { opacity: 0.5 } }
    .pulse { animation: highlight 2s ease-in-out infinite; }
  </style>
  <circle class="node pulse" cx="30" cy="20" r="8"/>
  <line class="edge" x1="30" y1="28" x2="18" y2="52"/>
  <line class="edge" x1="30" y1="28" x2="42" y2="52"/>
  <circle class="shared" cx="18" cy="60" r="8"/>
  <circle class="shared" cx="42" cy="60" r="8"/>
  <circle class="new-node" cx="90" cy="20" r="8"/>
  <line class="edge" x1="90" y1="28" x2="78" y2="52"/>
  <line class="edge" x1="90" y1="28" x2="42" y2="52" stroke-dasharray="4 2"/>
  <circle class="new-node" cx="78" cy="60" r="8"/>
  <line class="edge" x1="50" y1="60" x2="56" y2="60" marker-end="url(#arr)"/>
  <defs>
    <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <text x="8" y="95" font-size="9" fill="var(--diagram-ink)">old</text>
  <text x="82" y="95" font-size="9" fill="var(--diagram-ink)">new</text>
  <text x="30" y="110" font-size="8" fill="var(--diagram-ink)" opacity="0.7">shared subtree</text>
</svg>`,
    definition: `Structural sharing is a technique where a new version of a data structure reuses unchanged subtrees from the previous version instead of copying them. Only the nodes along the path of the mutation are replaced; everything else is aliased by reference.\n\nThis makes immutable updates memory-efficient. An update copies the changed path, not the entire object tree. In a balanced tree, that takes about O(log n) work. Copying a large array or a wide object costs more. Libraries like Immer and Immutable.js rely on this to make immutability practical at scale.`,
    analogy: `Think of a Git commit. When you change one file, Git does not re-store every other file — it records a new tree object that points to the same blobs for unchanged files and only a new blob for the edited one. Whole repository history shares unchanged content, so it stays compact.`,
    examples: [
        { title: "Immer draft", text: "When you mutate a draft inside produce(), Immer copies only the nodes on the path to the changed property. Sibling subtrees remain the same object references as before." },
        { title: "Redux Toolkit slice", text: "createSlice wraps Immer, so reducers that touch state.user.name leave state.settings as the exact same reference — the change does not re-render components that only select settings." }
    ],
    useCases: [
        "Immutable state management in Redux or Zustand without full deep clones",
        "Undo/redo stacks where storing every historical state must stay affordable",
        "Persistent data structures in compilers and language runtimes"
    ],
    tradeoffs: {
        pros: [
            "Each new version reuses the memory of the unchanged parts",
            "Old and new versions can coexist without a full copy, as long as nothing mutates them",
            "Enables cheap equality checks: unchanged subtrees are referentially identical"
        ],
        cons: [
            "Pointer-heavy structures carry GC overhead compared to flat arrays",
            "Cache locality suffers because nodes are scattered across the heap",
            "Requires discipline or library support — easy to accidentally mutate shared nodes"
        ]
    },
    related: ["immutable-data", "referential-equality", "memoization-pitfalls"],
    source: { title: "Wikipedia: Persistent data structure", url: "https://en.wikipedia.org/wiki/Persistent_data_structure" }
},

{
    id: "immutable-data",
    term: "Immutable data patterns",
    tagline: "Treat state as values that are replaced, never mutated",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes cross-in { 0% { opacity: 0 } 100% { opacity: 1 } }
    .lock { fill: var(--diagram-ink); }
    .box { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .forbidden { stroke: var(--diagram-ink); stroke-width: 3; opacity: 0.7; }
  </style>
  <rect class="box" x="10" y="30" width="40" height="36" rx="4"/>
  <text x="18" y="53" font-size="10" fill="var(--diagram-ink)">{a:1}</text>
  <line x1="54" y1="48" x2="66" y2="48" stroke="var(--diagram-ink)" stroke-width="2"/>
  <line class="forbidden" x1="56" y1="42" x2="64" y2="54"/>
  <line class="forbidden" x1="64" y1="42" x2="56" y2="54"/>
  <rect class="box" x="70" y="30" width="40" height="36" rx="4"/>
  <text x="78" y="53" font-size="10" fill="var(--diagram-ink)">{a:2}</text>
  <rect class="lock" x="18" y="18" width="12" height="9" rx="2" opacity="0.8"/>
  <path d="M20,18 Q24,12 28,18" stroke="var(--diagram-ink)" stroke-width="2" fill="none"/>
  <text x="14" y="80" font-size="8" fill="var(--diagram-ink)">frozen</text>
  <text x="74" y="80" font-size="8" fill="var(--diagram-ink)">new copy</text>
  <text x="20" y="100" font-size="8" fill="var(--diagram-ink)" opacity="0.7">never mutate — always replace</text>
</svg>`,
    definition: `Immutable data patterns mean every state update produces a new value rather than modifying an existing one. The original object is never changed; consumers holding old references see a consistent snapshot.\n\nIn JavaScript, true immutability requires discipline (Object.freeze, Immer, or Immutable.js) because the language is mutable by default. The payoff is predictable change detection: if a reference is the same, the data is the same, and React can skip work that depends only on that data. A new reference signals a possible change.`,
    analogy: `A bank statement is immutable — when a transaction posts, the bank does not erase last month's balance and write a new one in the same cell. It appends a new record. The ledger grows; old entries are never touched. You can always audit any point in history.`,
    examples: [
        { title: "Object.freeze", text: "Object.freeze({count: 0}) prevents direct mutation. Any attempt to set a property silently fails in sloppy mode or throws in strict mode — so callers must create a new object, for example with spread syntax." },
        { title: "Immer produce", text: "produce(state, draft => { draft.count++ }) lets you write mutation-style code inside a draft proxy; Immer applies structural sharing and returns a new frozen object." }
    ],
    useCases: [
        "React state updates where reference equality drives re-render decisions",
        "Time-travel debugging where you need reliable snapshots of past state",
        "Concurrent rendering where multiple reads of the same snapshot must stay consistent"
    ],
    tradeoffs: {
        pros: [
            "Change detection reduces to a single reference comparison",
            "Avoids many bugs caused by shared mutable state",
            "Makes undo/redo and state snapshots simpler, and structural sharing reduces the memory they need"
        ],
        cons: [
            "Produces GC pressure from many short-lived intermediate objects",
            "Deep update syntax is verbose without a helper library",
            "Object.freeze is shallow — nested objects still need manual handling"
        ]
    },
    related: ["structural-sharing", "referential-equality", "tearing", "event-sourcing"],
    source: { title: "Immer docs: Introduction", url: "https://immerjs.github.io/immer/" }
},

{
    id: "referential-equality",
    term: "Referential equality",
    tagline: "Two objects are equal only if they are the same object in memory",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
    .eq { fill: var(--diagram-ink); }
    .box { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a2); }
  </style>
  <defs>
    <marker id="a2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="box" x="45" y="50" width="36" height="26" rx="3"/>
  <text x="52" y="67" font-size="9" fill="var(--diagram-ink)">{x:1}</text>
  <rect class="box" x="5" y="20" width="24" height="18" rx="2"/>
  <text x="10" y="33" font-size="9" fill="var(--diagram-ink)">ref A</text>
  <path class="arrow" d="M29,29 Q40,29 45,58"/>
  <rect class="box" x="5" y="56" width="24" height="18" rx="2"/>
  <text x="10" y="69" font-size="9" fill="var(--diagram-ink)">ref B</text>
  <path class="arrow" d="M29,65 L45,65"/>
  <text x="55" y="95" font-size="11" fill="var(--diagram-ink)" style="animation:blink 2s infinite">A===B</text>
  <text x="53" y="108" font-size="8" fill="var(--diagram-ink)" opacity="0.7">same address</text>
</svg>`,
    definition: `For objects, referential equality (===) checks whether two variables point to the same object in memory, not whether their contents are equivalent. Strings and numbers are compared by value. Two objects with identical properties are not referentially equal unless they are literally the same allocation.\n\nIn React, referential equality drives memoization decisions. By default, React.memo, useMemo, and useCallback reuse earlier results when their inputs pass an Object.is check, which gives the same answer as === for objects. Accidentally breaking referential stability — by recreating objects or functions on every render — silently defeats these optimizations.`,
    analogy: `Two printed copies of the same contract are content-equal but not referentially equal. If you write your signature on one, the other is unaffected. Referential equality is like checking whether both people are holding the exact same physical piece of paper, not whether the text matches.`,
    examples: [
        { title: "Broken React.memo", text: "Passing style={{color:'red'}} as a prop creates a new object literal every render. React.memo sees a new reference and re-renders the child, so the memoization has no effect. React Compiler can avoid this by caching the object." },
        { title: "Stable selector", text: "A Zustand selector that returns state.user avoids re-renders when other slices change because the user object reference stays the same until an update replaces it." }
    ],
    useCases: [
        "Deciding whether memoized components need to re-render in React",
        "Detecting changed dependencies in useEffect and useCallback dependency arrays",
        "Optimizing Redux selectors with reselect to avoid unnecessary recalculations"
    ],
    tradeoffs: {
        pros: [
            "O(1) equality check — no deep traversal needed",
            "React's memoization hooks use it to decide when to reuse a cached value",
            "Encourages stable data shapes that compose predictably"
        ],
        cons: [
            "Easy to break accidentally with inline object or array literals",
            "Content equality often requires a manual deep-equal or normalization step",
            "Over-memoizing to preserve references can add code complexity without benefit"
        ]
    },
    related: ["immutable-data", "structural-sharing", "memoization-pitfalls"],
    source: { title: "React: memo", url: "https://react.dev/reference/react/memo" }
},

{
    id: "memoization-pitfalls",
    term: "Memoization pitfalls",
    tagline: "Caching results for the same inputs — until the cache becomes the bug",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-3px)} 75%{transform:translateX(3px)} }
    .warn { fill: var(--diagram-ink); }
    .cache { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
  </style>
  <rect class="cache" x="20" y="30" width="80" height="40" rx="4"/>
  <text x="30" y="47" font-size="8" fill="var(--diagram-ink)">memo cache</text>
  <text x="30" y="60" font-size="8" fill="var(--diagram-ink)">key: [a, b] -&gt; val</text>
  <polygon class="warn" points="60,8 76,30 44,30" opacity="0.85" style="animation:shake 1.5s ease-in-out infinite"/>
  <text x="57" y="24" font-size="9" fill="white" font-weight="bold">!</text>
  <rect class="cache" x="28" y="78" width="64" height="18" rx="3"/>
  <text x="36" y="91" font-size="9" fill="var(--diagram-ink)">stale hit returned</text>
  <text x="22" y="112" font-size="7.5" fill="var(--diagram-ink)" opacity="0.7">wrong deps = wrong output</text>
</svg>`,
    definition: `Memoization caches a function's return value keyed on its inputs, returning the cached result when inputs repeat. The pitfall is that object and array inputs in JavaScript are usually checked by reference, not value — so a memoized selector or component may receive a semantically identical input but treat it as changed (or, worse, miss a real change because a stale reference survived).\n\nCommon failure modes: over-memoizing cheap functions adds cache lookup overhead; under-specifying dependencies causes stale returns; recreating dependency objects on every render makes the cache miss every time.`,
    analogy: `A memoized lookup is like a receptionist who checks a guest list by matching the exact ticket stub. If you reprinted the ticket with the same text, they would say "I have never seen you before" and re-do all the work. If you snuck in a guest whose stub is identical to someone already checked in, they would wave you through without checking.`,
    examples: [
        { title: "useMemo with missing dep", text: "useMemo(() => compute(props.id), []) does not run again when props.id changes. The memo can keep returning a value computed from the original id, with no error message." },
        { title: "reselect cache size 1", text: "Before version 5, Reselect's default cache held one result, so alternating between two inputs missed the cache every time. Version 5 changed the default to an effectively unlimited cache, which can use too much memory if inputs keep changing." }
    ],
    useCases: [
        "Caching expensive derived data in Redux selectors with reselect",
        "Stabilizing callback references with useCallback so that children wrapped in memo can skip re-renders",
        "Avoiding repeated regex compilation or data transformation inside render"
    ],
    tradeoffs: {
        pros: [
            "Avoids repeated computation in expensive pure functions",
            "Keeps references stable so that memoized children can skip renders",
            "Reduces CPU time in hot render paths when inputs genuinely repeat"
        ],
        cons: [
            "Cache comparisons add overhead that can exceed savings for cheap functions",
            "Stale closures inside memoized callbacks are a persistent source of bugs",
            "Increases cognitive load — developers must track all relevant dependencies"
        ]
    },
    related: ["referential-equality", "stale-closure", "structural-sharing"],
    source: { title: "Reselect docs: weakMapMemoize", url: "https://reselect.js.org/api/weakMapMemoize" }
},

{
    id: "stale-closure",
    term: "Stale closure problem",
    tagline: "A function keeps reading the state from the render that created it",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes fade-old { 0%,60%{opacity:1} 100%{opacity:0.25} }
    .box { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .val { fill: var(--diagram-ink); font-size: 10px; }
    .stale { fill: var(--diagram-ink); opacity: 0.35; }
  </style>
  <rect class="box" x="10" y="20" width="44" height="28" rx="3"/>
  <text class="val" x="16" y="36">count=0</text>
  <text class="val" x="16" y="46" font-size="8">render 1</text>
  <rect x="10" y="62" width="44" height="28" rx="3" fill="var(--diagram-ink)" opacity="0.12" stroke="var(--diagram-ink)" stroke-width="2"/>
  <text class="stale" x="14" y="78" font-size="9">fn() {</text>
  <text class="stale" x="14" y="89" font-size="9">  count=0</text>
  <line x1="34" y1="48" x2="34" y2="62" stroke="var(--diagram-ink)" stroke-width="1.5" marker-end="url(#a3)"/>
  <defs>
    <marker id="a3" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="box" x="66" y="20" width="44" height="28" rx="3"/>
  <text class="val" x="72" y="36">count=5</text>
  <text class="val" x="72" y="46" font-size="8">render 6</text>
  <text x="20" y="106" font-size="8" fill="var(--diagram-ink)" opacity="0.75">fn sees 0, state is 5</text>
</svg>`,
    definition: `A closure captures variables from its enclosing scope at the time it is created. In React, a function defined during render — an event handler, a useEffect callback, a setTimeout — closes over the state and props values from that render. If state updates later, the old function still references the old values.\n\nThis is the stale closure problem. A common cause is useEffect with an empty dependency array: the effect does not re-run when state changes, so its callback keeps reading the initial state.`,
    analogy: `Imagine writing yourself a note that says "call back at 555-0100." You read and follow the note a week later, but the number changed two days ago. The note captured the number at writing time, not at reading time. A stale closure is that outdated note inside your code.`,
    examples: [
        { title: "setInterval stale read", text: "setInterval(() => console.log(count), 1000) inside useEffect([]) always logs the initial count. The interval callback closed over count=0 and never got a fresh reference." },
        { title: "useRef as escape hatch", text: "Storing state in a ref (countRef.current = count) and reading the ref inside the callback solves staleness. Update the ref in an effect or event handler, not during render. React 19.2 added useEffectEvent, which lets an effect read the latest values without a ref." }
    ],
    useCases: [
        "Diagnosing event handlers that read outdated state despite state having changed",
        "Explaining why useEffect cleanup functions see the values at effect creation time",
        "Understanding why useCallback must list all state it reads in its dependency array"
    ],
    tradeoffs: {
        pros: [
            "Closures enable functional composition and clean encapsulation",
            "Predictable capture semantics simplify reasoning in short-lived functions",
            "React's exhaustive-deps ESLint rule flags missing dependencies that can cause stale closures"
        ],
        cons: [
            "Easy to miss in async callbacks, timers, and event listeners with long lifetimes",
            "useRef workarounds add indirection and can obscure data flow",
            "Dependencies that change on every render make effects re-subscribe too often"
        ]
    },
    related: ["memoization-pitfalls", "race-conditions"],
    source: { title: "React: Separating events from Effects", url: "https://react.dev/learn/separating-events-from-effects" }
},

{
    id: "race-conditions",
    term: "Race conditions in UI state",
    tagline: "Two async operations compete to write state, and the outdated one finishes last",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes move-a { 0%{transform:translateX(0)} 100%{transform:translateX(52px)} }
    @keyframes move-b { 0%{transform:translateX(0)} 60%{transform:translateX(62px)} 100%{transform:translateX(62px)} }
    .track { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; opacity: 0.3; }
    .req { fill: var(--diagram-ink); }
  </style>
  <line class="track" x1="10" y1="44" x2="110" y2="44"/>
  <line class="track" x1="10" y1="70" x2="110" y2="70"/>
  <circle class="req" cx="18" cy="44" r="8" style="animation:move-a 1.2s ease-in infinite alternate"/>
  <text x="12" y="47" font-size="7" fill="white">A</text>
  <circle class="req" cx="18" cy="70" r="8" opacity="0.55" style="animation:move-b 1.8s ease-in infinite alternate"/>
  <text x="12" y="73" font-size="7" fill="white">B</text>
  <rect x="90" y="30" width="24" height="52" rx="3" fill="none" stroke="var(--diagram-ink)" stroke-width="2"/>
  <text x="93" y="57" font-size="7" fill="var(--diagram-ink)">state</text>
  <text x="10" y="98" font-size="8" fill="var(--diagram-ink)">B sent later,</text>
  <text x="10" y="109" font-size="8" fill="var(--diagram-ink)">arrives last = stale</text>
</svg>`,
    definition: `A race condition in UI state occurs when two overlapping async operations (fetches, debounced inputs, concurrent effects) both try to commit results, and the outdated result arrives after the current one. The UI ends up displaying stale or mismatched data.\n\nThe classic case: a user types quickly into a search box, each keystroke fires a fetch, and the response to keystroke N-1 arrives after the response to keystroke N — overwriting the correct result with an outdated one.`,
    analogy: `An editor emails a correction to a story, then a second correction that replaces it. The first email is delayed and arrives last. A producer who applies each email as it arrives publishes the outdated version.`,
    examples: [
        { title: "AbortController cancel", text: "In useEffect, create an AbortController on each keystroke, pass its signal to fetch(), and call abort() in the cleanup function. Fetches still in progress from previous keystrokes reject with an AbortError, which your code should catch and ignore." },
        { title: "Request ID guard", text: "Track a monotonically increasing requestId in a ref. On fetch resolution, only commit state if the resolved request's id matches the current ref value — all older responses are discarded." }
    ],
    useCases: [
        "Search-as-you-type UIs where each character fires a network request",
        "Tab panels that lazy-load content and can be rapidly switched",
        "Concurrent state updates from WebSocket messages and optimistic UI writes"
    ],
    tradeoffs: {
        pros: [
            "AbortController is built into browsers and can cancel a fetch in progress",
            "Request ID guards work even for non-cancellable async operations",
            "SWR ignores outdated responses, and React Query can cancel a request if your fetch uses the signal it provides"
        ],
        cons: [
            "Without a data library, each fetching effect needs its own logic to cancel or ignore old results",
            "Error handling code must recognize and ignore AbortError",
            "Harder to detect in testing because timing depends on real or mocked latency"
        ]
    },
    related: ["stale-closure", "tearing", "optimistic-rollback", "abortcontroller"],
    source: { title: "React: Synchronizing with Effects", url: "https://react.dev/learn/synchronizing-with-effects" }
},

{
    id: "tearing",
    term: "Tearing in concurrent UI",
    tagline: "Different components read different versions of the same store in one frame",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .panel { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .val { fill: var(--diagram-ink); font-size: 11px; font-weight: bold; }
  </style>
  <rect class="panel" x="5" y="20" width="48" height="80" rx="4"/>
  <text class="val" x="18" y="58">v1</text>
  <text x="10" y="72" font-size="8" fill="var(--diagram-ink)">component A</text>
  <rect class="panel" x="67" y="20" width="48" height="80" rx="4"/>
  <text class="val" x="80" y="58">v2</text>
  <text x="72" y="72" font-size="8" fill="var(--diagram-ink)">component B</text>
  <path d="M60,15 Q57,40 62,60 Q57,80 60,105" stroke="var(--diagram-ink)" stroke-width="2.5" fill="none" stroke-dasharray="4 3" opacity="0.7"/>
  <text x="18" y="112" font-size="7.5" fill="var(--diagram-ink)" opacity="0.8">same store, two snapshots</text>
</svg>`,
    definition: `Tearing happens when React's concurrent rendering lets components that read the same external store see different values because the store was updated mid-render. In synchronous rendering this cannot happen; React commits atomically. But concurrent renders are interruptible, so a store write arriving during a paused render can be picked up by later components while earlier ones used the old value.\n\nThe fix is useSyncExternalStore, which makes React check the store again before it updates the page. If the store changed during the render, React starts the update again so the page shows one consistent value.`,
    analogy: `Imagine printing a spreadsheet while someone is editing it. The first page prints with the old totals, but by page 2 the values have been updated. The printed report has consistent-looking rows but the subtotals do not add up. Tearing is that inconsistency mid-document.`,
    examples: [
        { title: "Redux before React 18", text: "Legacy react-redux used context and subscriptions that could produce tearing in concurrent mode. React-redux v8 switched to useSyncExternalStore to solve this." },
        { title: "Zustand tearing risk", text: "Zustand's vanilla store can tear if components subscribe independently without useSyncExternalStore. The Zustand React adapter uses it internally to guarantee consistency." }
    ],
    useCases: [
        "Any external state store (Redux, Zustand, Jotai) consumed in a React 18+ concurrent app",
        "Custom store implementations that need to be safe under time-slicing",
        "Diagnosing UI inconsistencies where sibling components show different data"
    ],
    tradeoffs: {
        pros: [
            "useSyncExternalStore is a first-class React API designed exactly for this problem",
            "Awareness prevents subtle visual bugs that appear only when a store changes during a paused render",
            "React-Redux and Zustand already use it. Jotai does not, because the hook does not work with time slicing"
        ],
        cons: [
            "useSyncExternalStore forces synchronous renders, partially opting out of concurrent benefits",
            "Custom stores require extra implementation work to integrate it correctly",
            "Tearing bugs are non-deterministic and hard to reproduce in tests"
        ]
    },
    related: ["race-conditions", "immutable-data", "concurrent-rendering", "time-slicing"],
    source: { title: "React 18 working group: What is tearing?", url: "https://github.com/reactwg/react-18/discussions/69" }
},

{
    id: "finite-state-modeling",
    term: "Finite state modeling",
    tagline: "Represent UI as a fixed set of mutually exclusive states with defined transitions",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .state { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .active { fill: var(--diagram-ink); opacity: 0.15; stroke: var(--diagram-ink); stroke-width: 2; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a4); }
  </style>
  <defs>
    <marker id="a4" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <circle class="active" cx="24" cy="36" r="16"/>
  <text class="label" x="24" y="39">idle</text>
  <circle class="state" cx="96" cy="36" r="14"/>
  <text class="label" x="96" y="39">loading</text>
  <circle class="state" cx="24" cy="88" r="14"/>
  <text class="label" x="24" y="91">error</text>
  <circle class="state" cx="96" cy="88" r="14"/>
  <text class="label" x="96" y="91">success</text>
  <path class="arrow" d="M40,36 L82,36"/>
  <path class="arrow" d="M96,50 L96,74"/>
  <path class="arrow" d="M82,80 L38,80"/>
  <path class="arrow" d="M82,88 Q60,100 38,88"/>
</svg>`,
    definition: `Finite state modeling explicitly enumerates every valid state a UI component can be in and the transitions allowed between them. Rather than tracking multiple boolean flags (isLoading, isError, isSuccess) that can contradict each other, you define a single state machine where exactly one state is active at a time.\n\nThis eliminates impossible states like {isLoading: true, isSuccess: true}. Libraries like XState provide runtime machines; even a union of string literals ('idle' | 'loading' | 'error' | 'success') captures the core idea.`,
    analogy: `A traffic light has three possible states and strict rules about which transitions are legal: green to yellow to red to green. It cannot be both green and red. Finite state modeling applies the same discipline to UI: define the states up front and specify exactly what events move between them.`,
    examples: [
        { title: "String literal union", text: "type FetchState = 'idle'|'loading'|'success'|'error'. A single switch on this value renders the right UI for each phase, making it impossible to render a spinner and an error simultaneously." },
        { title: "XState machine", text: "An XState fetchMachine defines states, events (FETCH, RESOLVE, REJECT), and transitions. If an event has no transition from the current state, the machine ignores it and the state does not change." }
    ],
    useCases: [
        "Multi-step form wizards where each step has strict entry and exit conditions",
        "Network request lifecycle (idle to loading to success/error to retry)",
        "Authentication flows with distinct logged-out, authenticating, and logged-in states"
    ],
    tradeoffs: {
        pros: [
            "Eliminates impossible UI states caused by conflicting boolean flags",
            "Makes all valid transitions explicit and reviewable in one place",
            "Visual state charts generated from XState aid design and documentation"
        ],
        cons: [
            "More upfront modeling work than ad-hoc flags, especially for simple components",
            "XState's API surface is substantial — overkill for trivial toggle states",
            "Teams unfamiliar with state machine theory face a learning curve"
        ]
    },
    related: ["event-sourcing", "optimistic-rollback", "race-conditions", "deterministic-rendering"],
    source: { title: "Stately docs: Events and transitions", url: "https://stately.ai/docs/transitions" }
},

{
    id: "event-sourcing",
    term: "Event sourcing in frontend",
    tagline: "Derive current state by replaying an ordered log of past events",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes slide-in { 0%{opacity:0;transform:translateY(-6px)} 100%{opacity:1;transform:translateY(0)} }
    .ev { fill: none; stroke: var(--diagram-ink); stroke-width: 1.5; }
    .label { fill: var(--diagram-ink); font-size: 7.5px; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; marker-end: url(#a5); fill: none; }
  </style>
  <defs>
    <marker id="a5" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="ev" x="5" y="10" width="54" height="16" rx="2"/>
  <text class="label" x="10" y="21">ADD item A</text>
  <rect class="ev" x="5" y="30" width="54" height="16" rx="2"/>
  <text class="label" x="10" y="41">ADD item B</text>
  <rect class="ev" x="5" y="50" width="54" height="16" rx="2"/>
  <text class="label" x="10" y="61">REMOVE A</text>
  <rect class="ev" x="5" y="70" width="54" height="16" rx="2"/>
  <text class="label" x="10" y="81">UPDATE B</text>
  <path class="arrow" d="M59,52 L74,52"/>
  <rect fill="none" stroke="var(--diagram-ink)" stroke-width="2" x="74" y="36" width="42" height="38" rx="4"/>
  <text class="label" x="80" y="54">{B: v2}</text>
  <text class="label" x="80" y="65">current</text>
  <text x="15" y="100" font-size="7.5" fill="var(--diagram-ink)" opacity="0.8">replay log to get current state</text>
</svg>`,
    definition: `Event sourcing stores state as an append-only log of events rather than only as a mutable current value. The current state can be rebuilt by replaying events from the beginning (or from a snapshot). Redux uses a related idea: actions resemble events, and a reducer applies each one to the state. But a Redux store keeps the current state and does not save the actions.\n\nFrontend event sourcing is useful when you need undo/redo, audit trails, offline sync, or the ability to derive different projections from the same event history. Some CRDTs, the data types behind many collaborative editors, also work by sending operations between copies.`,
    analogy: `A bank account balance can be worked out from the transaction log. If you need the balance at any point in time, you replay transactions up to that date. The events are the truth; the current state is a computed view of them.`,
    examples: [
        { title: "Redux action log", text: "Redux DevTools records dispatched actions and can replay them during debugging. The tool works like event sourcing because it recomputes state from a log. Without it, the store keeps only the current state." },
        { title: "Offline-first sync", text: "An offline app stores user actions locally as events. When back online, it sends the event log to the server, which replays them in order to reconcile with the canonical state." }
    ],
    useCases: [
        "Undo/redo in collaborative editors by adding events that reverse or reapply a change",
        "Offline-first apps that queue local events and sync on reconnect",
        "Audit logs where regulators need a record of every state-changing action"
    ],
    tradeoffs: {
        pros: [
            "The event history supports time-travel debugging and audit logs",
            "Different projections of state can be derived from the same event log",
            "Append-only writes avoid the conflicts of updating the same record in place"
        ],
        cons: [
            "Replaying a large event log is slow, so apps often store snapshots",
            "Changes to the event format need a plan for reading old log entries",
            "More complex than direct state mutation — overkill for simple CRUD UIs"
        ]
    },
    related: ["finite-state-modeling", "optimistic-rollback", "immutable-data", "crdt", "offline-conflict"],
    source: { title: "Martin Fowler: Event sourcing", url: "https://martinfowler.com/eaaDev/EventSourcing.html" }
},

{
    id: "optimistic-rollback",
    term: "Optimistic UI rollback strategy",
    tagline: "Apply a state change immediately, then undo it if the server disagrees",
    category: "state",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes rollback { 0%,40%{transform:translateX(0)} 60%,100%{transform:translateX(-28px)} }
    .box { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .label { fill: var(--diagram-ink); font-size: 8px; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a6); }
  </style>
  <defs>
    <marker id="a6" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="box" x="5" y="28" width="38" height="26" rx="3"/>
  <text class="label" x="12" y="44">state A</text>
  <rect class="box" x="56" y="28" width="38" height="26" rx="3" opacity="0.5"/>
  <text class="label" x="60" y="44" opacity="0.5">state B*</text>
  <text x="60" y="72" font-size="16" fill="var(--diagram-ink)" opacity="0.75">&#10007;</text>
  <text class="label" x="54" y="86">server error</text>
  <path class="arrow" d="M56,42 Q40,20 22,42" stroke-dasharray="4 2"/>
  <text class="label" x="25" y="18">rollback</text>
  <text x="5" y="108" font-size="7.5" fill="var(--diagram-ink)" opacity="0.8">apply fast, revert if server rejects</text>
</svg>`,
    definition: `Optimistic UI applies a state change to the local UI immediately — before the server confirms it — giving the user instant feedback. If the server later rejects the operation, the app rolls back to the previous state and shows an error. If the server confirms, the app keeps the change or replaces it with the server's version.\n\nOne common method stores a snapshot of the earlier state and restores it on failure. React Query supports this with onMutate and onError callbacks. SWR uses the optimisticData and rollbackOnError options, and React's useOptimistic hook shows a temporary state that ends with the action.`,
    analogy: `A cafe that lets regulars take their coffee immediately and pay at the end of the month. Most of the time no one defaults, and the experience is frictionless. If a customer fails to pay, the cafe marks it as a loss and stops the arrangement. The optimistic trust makes service fast; the rollback handles the failure case.`,
    examples: [
        { title: "React Query mutation", text: "In onMutate, snapshot previousData from the query cache and update it optimistically. In onError, call queryClient.setQueryData with the snapshot to revert. In onSettled, invalidate to refetch." },
        { title: "Like button", text: "Increment the like count in local state on click. Fire the POST in the background. If it fails, decrement back to the original count and show a toast. The click feels instant either way." }
    ],
    useCases: [
        "Social interactions (likes, follows, reactions) where latency would feel sluggish",
        "Inline edits in tables or lists where waiting for round-trips breaks flow",
        "Drag-and-drop reordering that must feel immediate even over slow networks"
    ],
    tradeoffs: {
        pros: [
            "Perceived performance is near-instant regardless of network latency",
            "The user can keep working while the server responds, and a failed change is rolled back",
            "Standard libraries (React Query, SWR) provide the scaffolding out of the box"
        ],
        cons: [
            "Conflicts between concurrent optimistic updates require careful resolution logic",
            "Rollback UX (toast + visual revert) can confuse users if it happens frequently",
            "Stale optimistic state can compound with race conditions under poor connectivity"
        ]
    },
    related: ["race-conditions", "event-sourcing", "finite-state-modeling", "stale-while-revalidate", "offline-conflict"],
    source: { title: "TanStack Query docs: Optimistic updates", url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates" }
},

// ── Browser (13) ────────────────────────────────────────────────────────────

{
    id: "event-loop-tasks",
    term: "Event loop (macro vs microtasks)",
    tagline: "How the browser decides what to run and when between frames",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes spin { from{transform-origin:60px 60px;transform:rotate(0deg)} to{transform-origin:60px 60px;transform:rotate(360deg)} }
    .ring { fill: none; stroke: var(--diagram-ink); stroke-width: 3; }
    .dot { fill: var(--diagram-ink); }
    .label { fill: var(--diagram-ink); font-size: 7px; text-anchor: middle; }
  </style>
  <circle class="ring" cx="60" cy="60" r="44" stroke-dasharray="8 6" opacity="0.5"/>
  <circle class="ring" cx="60" cy="60" r="26" stroke-dasharray="4 3" opacity="0.85"/>
  <circle class="dot" cx="60" cy="60" r="6"/>
  <circle class="dot" cx="104" cy="60" r="5" opacity="0.5"/>
  <circle class="dot" cx="60" cy="16" r="5" opacity="0.5"/>
  <circle class="dot" cx="86" cy="35" r="4" opacity="0.8"/>
  <text class="label" x="60" y="114">macrotasks (setTimeout, I/O)</text>
  <text class="label" x="60" y="104">microtasks (Promise, queueMicrotask)</text>
</svg>`,
    definition: `The event loop processes tasks one at a time. Each iteration takes a macrotask (setTimeout callback, I/O event, MessageChannel) from a task queue, runs it to completion, then drains the entire microtask queue before the browser can render.\n\nMicrotasks (Promise.then, queueMicrotask, MutationObserver callbacks) always run before the next macrotask and before paint. This means a long chain of Promise callbacks can delay rendering just as much as a single long task — the browser cannot paint until the microtask queue is empty.`,
    analogy: `A server processes one table's order at a time (macrotask). Before seating the next party, the server handles all immediate requests from the current table — refills, condiments, the check — even if new parties keep arriving. Those immediate requests are microtasks: they run to exhaustion before moving on.`,
    examples: [
        { title: "setTimeout vs Promise ordering", text: "console.log('a'); Promise.resolve().then(()=>console.log('b')); setTimeout(()=>console.log('c'),0) prints a, b, c — Promise microtask runs before the 0ms timeout macrotask." },
        { title: "MutationObserver timing", text: "MutationObserver callbacks are microtasks. They run after the current script finishes and before the next macrotask — useful for batching DOM reads right after a write without yielding." }
    ],
    useCases: [
        "Understanding why Promise.then callbacks run before setTimeout with 0ms delay",
        "Scheduling low-priority work with setTimeout(0) or scheduler.postTask",
        "Diagnosing why a long async chain blocks rendering despite being non-blocking"
    ],
    tradeoffs: {
        pros: [
            "Deterministic ordering of microtasks enables predictable async sequencing",
            "Macrotask yielding allows the browser to paint between long operations when used correctly",
            "queueMicrotask() provides explicit control over micro-scheduling without Promises"
        ],
        cons: [
            "An uncapped microtask loop (recursive Promise chaining) starves rendering permanently",
            "Developers must know the difference between task queues and the microtask queue",
            "A browser can have several task queues and choose between them, so the order of unrelated tasks can vary"
        ]
    },
    related: ["task-starvation", "long-tasks", "scheduler-priorities", "mutationobserver-cost"],
    source: { title: "MDN: Using microtasks", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide" }
},

{
    id: "task-starvation",
    term: "Task starvation",
    tagline: "Lower-priority tasks never run because higher-priority work never yields",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes fill-bar { 0%{width:0} 100%{width:88px} }
    .bar-bg { fill: var(--diagram-ink); opacity: 0.15; }
    .bar-fg { fill: var(--diagram-ink); }
    .label { fill: var(--diagram-ink); font-size: 8px; }
    .waiting { fill: var(--diagram-ink); opacity: 0.35; }
  </style>
  <rect class="bar-bg" x="8" y="20" width="104" height="20" rx="3"/>
  <rect class="bar-fg" x="8" y="20" width="88" height="20" rx="3" style="animation:fill-bar 2s ease-out infinite"/>
  <text class="label" x="12" y="34">long task running...</text>
  <rect class="waiting" x="8" y="50" width="28" height="14" rx="2"/>
  <text x="11" y="61" font-size="7" fill="var(--diagram-ink)">task B</text>
  <rect class="waiting" x="42" y="50" width="28" height="14" rx="2"/>
  <text x="45" y="61" font-size="7" fill="var(--diagram-ink)">task C</text>
  <rect class="waiting" x="76" y="50" width="28" height="14" rx="2"/>
  <text x="79" y="61" font-size="7" fill="var(--diagram-ink)">task D</text>
  <text x="8" y="84" font-size="8" fill="var(--diagram-ink)">B, C, D wait indefinitely</text>
  <text x="8" y="96" font-size="7.5" fill="var(--diagram-ink)" opacity="0.7">paint also starved — UI freezes</text>
</svg>`,
    definition: `Task starvation occurs when the event loop is perpetually occupied with high-priority or continuous work, preventing lower-priority tasks from ever executing. In the browser, this shows up as a frozen UI: the rendering pipeline cannot paint because the main thread is never yielded.\n\nThe microtask queue is a common culprit — because it is fully drained before every paint, an unbounded microtask chain starves everything. A long synchronous task has the same effect until it ends. The solution is to explicitly yield via setTimeout, scheduler.yield(), or scheduler.postTask.`,
    analogy: `An emergency room that processes only critical patients can prevent stable patients from ever being seen. If new critical cases keep arriving faster than they resolve, everyone else waits forever. The system needs a policy that occasionally serves lower-priority patients even when higher-priority ones exist.`,
    examples: [
        { title: "Recursive microtask starvation", text: "function loop() { Promise.resolve().then(loop); } loop() starves the browser completely. The microtask queue is never empty, so the browser never paints and user input never fires." },
        { title: "Chunked work with yield", text: "Processing a 100,000-item array in chunks of 1,000 with await new Promise(r=>setTimeout(r,0)) between chunks yields to the browser between each chunk, allowing frames to paint." }
    ],
    useCases: [
        "Diagnosing frozen UIs where long synchronous loops block input handling",
        "Designing background data processing that respects the browser's render budget",
        "Understanding why unbounded Promise chains degrade perceived performance"
    ],
    tradeoffs: {
        pros: [
            "Explicit yielding via scheduler.yield() lets the browser respond between chunks and then resumes the work ahead of similar tasks",
            "Web Workers move computation off the main thread, which lowers the risk of a frozen page",
            "A setTimeout fallback works in browsers that lack scheduler.yield()"
        ],
        cons: [
            "Chunked work adds async complexity and state management between chunks",
            "Yielding too frequently increases overhead from task queue round-trips",
            "scheduler.postTask() has limited browser support, so code needs a fallback or a polyfill"
        ]
    },
    related: ["event-loop-tasks", "long-tasks", "scheduler-priorities", "workers-vs-service-workers", "time-slicing"],
    source: { title: "web.dev: Optimize long tasks", url: "https://web.dev/articles/optimize-long-tasks" }
},

{
    id: "shadow-dom",
    term: "Shadow DOM",
    tagline: "An isolated DOM subtree with its own scoped styles and event boundaries",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .host { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .shadow { fill: var(--diagram-ink); opacity: 0.1; stroke: var(--diagram-ink); stroke-width: 1.5; stroke-dasharray: 5 3; }
    .inner { fill: none; stroke: var(--diagram-ink); stroke-width: 1.5; }
    .label { fill: var(--diagram-ink); font-size: 8px; }
  </style>
  <rect class="host" x="10" y="10" width="100" height="100" rx="6"/>
  <text class="label" x="14" y="24">host element</text>
  <rect class="shadow" x="22" y="30" width="76" height="72" rx="4"/>
  <text class="label" x="26" y="44">shadow root</text>
  <rect class="inner" x="32" y="50" width="28" height="18" rx="2"/>
  <text class="label" x="36" y="62">slot</text>
  <rect class="inner" x="68" y="50" width="24" height="18" rx="2"/>
  <text class="label" x="72" y="62">style</text>
  <text class="label" x="26" y="106" opacity="0.7">styles scoped — outside CSS cannot leak in</text>
</svg>`,
    definition: `The Shadow DOM is an encapsulated DOM subtree attached to a host element. Styles defined inside a shadow root do not leak out to the document, and document selectors do not match elements inside it. Inherited properties such as color and font still pass in, as do CSS custom properties. The ::part selector can style elements that the component exposes. Events that cross the boundary appear to come from the host when observed outside. Custom events cross it only when they set composed:true.\n\nShadow DOM is the isolation layer for Web Components. The browser enforces the style scope at runtime, so no build step is needed.`,
    analogy: `A shadow DOM is like a stage set inside a theater. The theater audience sees the actor (the host element), but the rigging, props, and backstage lighting (shadow internals) are invisible from the house. The set's lighting will not spill into the audience's seats, and most house lighting will not reach the backstage area.`,
    examples: [
        { title: "Attaching a shadow root", text: "el.attachShadow({mode:'open'}) returns a shadow root. Appending a style tag and child elements to it gives scoped CSS, and document.querySelectorAll does not return the elements inside." },
        { title: "CSS custom property theming", text: "Page selectors cannot reach shadow internals, but custom properties (--primary-color) inherit across the boundary. The host defines custom properties; shadow internals consume them for theming without exposing full style control." }
    ],
    useCases: [
        "Web Component encapsulation where style isolation is required by design",
        "Embeddable third-party widgets that need protection from the host page's CSS selectors",
        "Design systems whose component styles must not clash with page selectors"
    ],
    tradeoffs: {
        pros: [
            "Genuine CSS scope enforcement without build-time hashing or naming conventions",
            "Prevents accidental global style conflicts in large codebases",
            "Slots provide flexible content projection without losing encapsulation"
        ],
        cons: [
            "Server-side rendering requires Declarative Shadow DOM syntax, which all major browsers have supported only since 2024",
            "ARIA attributes that point to an element by ID, such as aria-labelledby, do not work across the shadow boundary, except in browsers that support the newer referenceTarget feature",
            "Styling from outside requires deliberate ::part or custom property APIs — less flexible for theming"
        ]
    },
    related: ["custom-elements-lifecycle", "web-components-interop", "accessibility-tree", "css-containment"],
    source: { title: "web.dev: Shadow DOM v1", url: "https://web.dev/articles/shadowdom-v1" }
},

{
    id: "custom-elements-lifecycle",
    term: "Custom Elements lifecycle",
    tagline: "Methods that the browser calls as a custom element is added, changed, moved, or removed",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .node { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .dot { fill: var(--diagram-ink); }
    .label { fill: var(--diagram-ink); font-size: 7.5px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a7); }
  </style>
  <defs>
    <marker id="a7" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <circle class="node" cx="60" cy="16" r="12"/>
  <text class="label" x="60" y="20">ctor</text>
  <circle class="node" cx="24" cy="54" r="13"/>
  <text class="label" x="24" y="52">con-</text>
  <text class="label" x="24" y="62">nected</text>
  <circle class="node" cx="96" cy="54" r="13"/>
  <text class="label" x="96" y="52">attr</text>
  <text class="label" x="96" y="62">changed</text>
  <circle class="node" cx="60" cy="96" r="13"/>
  <text class="label" x="60" y="94">dis-</text>
  <text class="label" x="60" y="104">connected</text>
  <path class="arrow" d="M50,26 L33,42"/>
  <path class="arrow" d="M70,26 L87,42"/>
  <path class="arrow" d="M33,66 L51,84"/>
  <path class="arrow" d="M87,66 L69,84"/>
</svg>`,
    definition: `A custom element starts with its constructor (setup, must call super()). The browser then calls lifecycle callbacks: connectedCallback (element inserted into document), disconnectedCallback (element removed), and attributeChangedCallback (an observed attribute changed). adoptedCallback fires when the element moves to a new document. connectedMoveCallback, if defined, replaces the connect and disconnect callbacks when moveBefore() moves the element.\n\nFor most purposes these callbacks appear to run synchronously, but the HTML standard does not guarantee an order across different elements. connectedCallback is the right place to set up subscriptions and timers; disconnectedCallback must clean them up to avoid memory leaks.`,
    analogy: `A custom element lifecycle is like a hotel guest's journey: check-in (constructor), room entry (connectedCallback), room service requests (attributeChangedCallback), and check-out (disconnectedCallback). The hotel tracks each stage and has procedures for what happens at each step.`,
    examples: [
        { title: "Subscription cleanup", text: "In connectedCallback, subscribe to a store and store the unsubscribe function on this. In disconnectedCallback, call the stored unsubscribe to prevent memory leaks when the element leaves the DOM." },
        { title: "observedAttributes", text: "static get observedAttributes() {return ['src','disabled']} makes attributeChangedCallback fire only for those attributes. The callback receives name, oldValue, newValue." }
    ],
    useCases: [
        "Building framework-agnostic UI components that integrate anywhere HTML is valid",
        "Migrating legacy UI libraries to a standards-based component model",
        "Creating widgets with predictable setup and teardown for SPAs with frequent DOM changes"
    ],
    tradeoffs: {
        pros: [
            "Standardized lifecycle is portable — the core callbacks work in every modern browser without a framework",
            "disconnectedCallback gives a component a place to release resources in long-lived single-page apps",
            "Observed attributes bridge the declarative HTML attribute model to imperative JS"
        ],
        cons: [
            "Constructors must not read attributes or children, which may not exist yet. This trips up new developers",
            "Synchronous callbacks can cause layout thrashing if DOM reads follow DOM writes",
            "Server-rendering an element with a shadow root requires Declarative Shadow DOM"
        ]
    },
    related: ["shadow-dom", "web-components-interop", "detached-dom-nodes", "browser-memory-leaks"],
    source: { title: "MDN: Using custom elements", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements" }
},

{
    id: "web-components-interop",
    term: "Web Components interoperability",
    tagline: "Using native custom elements inside and alongside framework-managed trees",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .fw { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .wc { fill: var(--diagram-ink); opacity: 0.15; stroke: var(--diagram-ink); stroke-width: 2; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a8); }
  </style>
  <defs>
    <marker id="a8" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="fw" x="8" y="20" width="44" height="40" rx="4"/>
  <text class="label" x="30" y="38">React</text>
  <text class="label" x="30" y="50">component</text>
  <rect class="wc" x="68" y="20" width="44" height="40" rx="4"/>
  <text class="label" x="90" y="38">my-</text>
  <text class="label" x="90" y="50">widget</text>
  <path class="arrow" d="M52,32 L68,32"/>
  <text x="53" y="28" font-size="7" fill="var(--diagram-ink)">props</text>
  <path class="arrow" d="M68,46 L52,46"/>
  <text x="53" y="56" font-size="7" fill="var(--diagram-ink)">events</text>
  <text class="label" x="60" y="82" font-size="7.5">properties not attributes</text>
  <text class="label" x="60" y="93" font-size="7">for complex data</text>
</svg>`,
    definition: `Web Components interoperability covers the friction points between custom elements and JavaScript frameworks. HTML attributes hold only strings, so complex data (objects, arrays) usually goes through element properties. Custom events cross shadow boundaries only when they set composed:true. React 18 and earlier treated unknown props as attributes and did not listen for custom event names, so developers had to use a ref and addEventListener.\n\nThe Custom Elements Everywhere test suite documents framework-specific gaps. React 19, released in December 2024, passes all of its tests. React 19 sets a property when the element defines one and attaches listeners for props that start with "on".`,
    analogy: `Mixing web components into a framework is like installing a foreign-brand appliance in a kitchen designed for another brand's system. The electricity standard is shared, but the connectors may not match. You can make it work, but you need an adapter for each connection type — properties, events, styles.`,
    examples: [
        { title: "React ref for properties", text: "To pass an array to a web component in React 18 or earlier: useRef on the element, then in useEffect set ref.current.items = myArray. In React 19, <my-list items={myArray}> works if the element defines an items property." },
        { title: "Custom event in React", text: "In React 19, <my-element onmy-event={handler}> listens for the my-event event. In React 18 or earlier, call ref.current.addEventListener('my-event', handler) in useEffect and return a cleanup that calls removeEventListener." }
    ],
    useCases: [
        "Embedding web component design systems into React or Vue applications",
        "Gradually migrating a legacy web-component-based app toward a modern framework",
        "Sharing UI components across teams using different frameworks"
    ],
    tradeoffs: {
        pros: [
            "One web component can be used in several frameworks or with none",
            "Components that use shadow DOM avoid most style conflicts with the host page",
            "React 19 added first-class support for custom element properties and events"
        ],
        cons: [
            "Property and attribute differences require wrapper code in React 18 and earlier",
            "Server-rendering custom elements with shadow DOM requires Declarative Shadow DOM",
            "Custom events require manual listeners in React 18 and earlier"
        ]
    },
    related: ["shadow-dom", "custom-elements-lifecycle", "accessibility-tree"],
    source: { title: "React: React DOM components", url: "https://react.dev/reference/react-dom/components" }
},

{
    id: "workers-vs-service-workers",
    term: "Web Workers vs Service Workers",
    tagline: "Two off-main-thread APIs with completely different scopes and lifetimes",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .box { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .label { fill: var(--diagram-ink); font-size: 7.5px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a9); }
  </style>
  <defs>
    <marker id="a9" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="box" x="35" y="8" width="50" height="26" rx="3"/>
  <text class="label" x="60" y="24">page</text>
  <rect class="box" x="5" y="54" width="46" height="26" rx="3"/>
  <text class="label" x="28" y="65">web worker</text>
  <text class="label" x="28" y="74">CPU tasks</text>
  <rect class="box" x="69" y="54" width="46" height="26" rx="3"/>
  <text class="label" x="92" y="65">service</text>
  <text class="label" x="92" y="74">worker</text>
  <rect class="box" x="35" y="92" width="50" height="20" rx="3"/>
  <text class="label" x="60" y="105">network</text>
  <path class="arrow" d="M50,34 L28,54"/>
  <path class="arrow" d="M70,34 L92,54"/>
  <path class="arrow" d="M92,80 L78,92"/>
</svg>`,
    definition: `Web Workers run JavaScript on a background thread. They share no global scope with the page and communicate mainly via postMessage. The usual type, a dedicated worker, belongs to the script that created it.\n\nService Workers sit between the network and the pages in their scope, which is a path on one origin. They are installed and updated independently of any tab, can intercept requests from the pages they control, and remain registered even after all tabs close. The browser can stop an idle service worker and start it again for the next event. They power offline caching, push notifications, and background sync — use cases that span page lifecycle.`,
    analogy: `A Web Worker is a private assistant you hire to run errands while you work — they help you personally and leave when you do. A Service Worker is a building concierge who works for the entire building, intercepts all deliveries, caches packages, and can be called back to work even when you are not home.`,
    examples: [
        { title: "Web Worker for parsing", text: "Offload a 10MB JSON parse or a wasm computation to a Worker with new Worker('./worker.js'). The result comes back via postMessage, keeping the main thread free to handle user input." },
        { title: "Service Worker cache-first", text: "In the fetch handler: return cached response if present, else fetch and cache the response. The service worker then acts as a programmable cache in the visitor's browser." }
    ],
    useCases: [
        "Web Worker: CPU-intensive tasks (image processing, parsing, cryptography) off main thread",
        "Service Worker: offline-first caching, background sync, and push notification delivery",
        "Service Worker: intercepting and transforming network requests for A/B testing or monitoring"
    ],
    tradeoffs: {
        pros: [
            "Both run off the main thread, so their computation does not block the page",
            "Service Workers let a site work offline from cached files",
            "Web Workers can share memory with a cross-origin isolated page through SharedArrayBuffer"
        ],
        cons: [
            "No DOM access in either worker type — UI updates must still happen on the main thread",
            "Service Worker update lifecycle is nuanced and can cause stale-version bugs on deploy",
            "Tracking messages between threads and service worker updates adds steps to debugging"
        ]
    },
    related: ["sharedarraybuffer", "transferable-objects", "offscreencanvas", "service-worker-lifecycle", "task-starvation"],
    source: { title: "MDN: Service Worker API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API" }
},

{
    id: "sharedarraybuffer",
    term: "SharedArrayBuffer",
    tagline: "A raw binary buffer shared between the main thread and workers without copying",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes write-pulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
    .buf { fill: var(--diagram-ink); opacity: 0.15; stroke: var(--diagram-ink); stroke-width: 2; }
    .cell { fill: none; stroke: var(--diagram-ink); stroke-width: 1; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a10); }
  </style>
  <defs>
    <marker id="a10" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="buf" x="18" y="50" width="84" height="22" rx="2"/>
  <line class="cell" x1="39" y1="50" x2="39" y2="72"/>
  <line class="cell" x1="60" y1="50" x2="60" y2="72"/>
  <line class="cell" x1="81" y1="50" x2="81" y2="72"/>
  <text class="label" x="28" y="64" style="animation:write-pulse 1.5s infinite">42</text>
  <text class="label" x="49" y="64">7</text>
  <text class="label" x="70" y="64">99</text>
  <text class="label" x="91" y="64">0</text>
  <path class="arrow" d="M40,48 L40,30"/>
  <text class="label" x="40" y="24">main</text>
  <path class="arrow" d="M80,48 L80,30"/>
  <text class="label" x="80" y="24">worker</text>
  <text class="label" x="60" y="90">Atomics.add / load / store</text>
  <text class="label" x="60" y="102" font-size="7">requires COOP/COEP headers</text>
</svg>`,
    definition: `SharedArrayBuffer provides a raw binary buffer that multiple threads (main thread and Web Workers) can read and write simultaneously. A normal postMessage call copies an ArrayBuffer, and a transfer moves it to one thread. With SharedArrayBuffer, all threads use the same memory.\n\nBecause concurrent writes cause data races, SharedArrayBuffer is used with Atomics — a set of operations that cannot be interrupted halfway. It requires cross-origin isolation, usually through the COOP and COEP response headers, because Spectre-class attacks could exploit timing via a shared high-resolution timer.`,
    analogy: `SharedArrayBuffer is a shared whiteboard in a conference room that multiple people can write on at once. Without rules, people overwrite each other's work. Atomics is the convention of raising your hand before erasing — it serializes access so only one person touches a given spot at a time.`,
    examples: [
        { title: "Atomics.wait / notify", text: "A worker calls Atomics.wait(int32, 0, 0) to block until the main thread calls Atomics.notify(int32, 0) after writing new data — a coordination pattern for producer-consumer loops." },
        { title: "Parallel wasm workers", text: "WebAssembly modules compiled with WASM threads use SharedArrayBuffer for the wasm linear memory heap, letting multiple Web Workers run the same wasm module concurrently on separate thread stacks." }
    ],
    useCases: [
        "High-performance wasm applications (video codecs, physics engines) using multithreaded wasm",
        "Real-time audio processing shared between the main thread and AudioWorklet",
        "Zero-copy data pipelines between workers processing large binary datasets"
    ],
    tradeoffs: {
        pros: [
            "Avoids copying large binary data between threads",
            "Enables true parallelism for CPU-bound computation within the browser sandbox",
            "Atomics provides standard operations for coordinating access between threads"
        ],
        cons: [
            "The usual COOP and COEP headers can break third-party embeds and sign-in popups. Desktop Chrome 137 and later also accept Document-Isolation-Policy, which avoids this",
            "Data races are silent and hard to debug — incorrect Atomics usage corrupts data",
            "Not suitable for structured JavaScript objects — only raw bytes, read through typed arrays or DataView"
        ]
    },
    related: ["workers-vs-service-workers", "transferable-objects", "offscreencanvas"],
    source: { title: "MDN: SharedArrayBuffer", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" }
},

{
    id: "transferable-objects",
    term: "Transferable objects",
    tagline: "Move ownership of data between threads, often without copying it",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes move-buf { 0%{transform:translateX(0)} 60%{transform:translateX(48px)} 100%{transform:translateX(48px)} }
    @keyframes fade-out { 0%,50%{opacity:1} 80%,100%{opacity:0.15} }
    .box { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .buf { fill: var(--diagram-ink); opacity: 0.7; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 2; fill: none; marker-end: url(#a11); }
  </style>
  <defs>
    <marker id="a11" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="box" x="5" y="30" width="40" height="34" rx="3"/>
  <text class="label" x="25" y="50">main</text>
  <rect class="buf" x="12" y="36" width="26" height="10" rx="4" style="animation:move-buf 2s ease-in-out infinite; transform-origin:25px 41px"/>
  <path class="arrow" d="M45,47 L75,47"/>
  <rect class="box" x="75" y="30" width="40" height="34" rx="3"/>
  <text class="label" x="95" y="50">worker</text>
  <text class="label" x="25" y="80" font-size="7.5" style="animation:fade-out 2s ease-in-out infinite">detached</text>
  <text class="label" x="60" y="100">ArrayBuffer, MessagePort,</text>
  <text class="label" x="60" y="111">ImageBitmap, OffscreenCanvas</text>
</svg>`,
    definition: `Transferable objects are types whose ownership can move between threads via postMessage. For an ArrayBuffer, the browser moves the memory without a copy instead of cloning it. The sender's buffer is detached (it becomes 0 bytes long) and the receiver gets the original memory. The browser may copy some other types and then delete the original.\n\nTransferables include ArrayBuffer, MessagePort, ImageBitmap, OffscreenCanvas, and ReadableStream. The transfer list is passed as the second argument to postMessage.`,
    analogy: `Transferring an ArrayBuffer is like handing over a physical USB drive. The person who had it no longer has it — they gave it away. Contrast with a structured clone, which is like photocopying the drive's contents and keeping the original. The handover takes about the same time for any size. A copy takes longer as the data grows.`,
    examples: [
        { title: "Typed array transfer", text: "worker.postMessage({buf: arrayBuffer}, [arrayBuffer]) transfers the buffer. After the call, arrayBuffer.byteLength === 0 — the main thread's reference is detached. The worker receives the original memory intact." },
        { title: "ImageBitmap pipeline", text: "createImageBitmap(blob) resolves an ImageBitmap. renderWorker.postMessage({frame}, [frame]) transfers it to a rendering worker. The sender can no longer use that ImageBitmap." }
    ],
    useCases: [
        "Sending large typed arrays (audio samples, pixel data) to Web Workers without copy overhead",
        "Passing ImageBitmap frames from a capture thread to a rendering or encoding thread",
        "Moving MessagePort ends between workers to set up direct peer-to-peer worker communication"
    ],
    tradeoffs: {
        pros: [
            "An ArrayBuffer moves without a copy, which helps real-time audio and video work",
            "Prevents accidental concurrent access: the original thread's reference is invalidated",
            "One message can combine transferred buffers with ordinary cloned data"
        ],
        cons: [
            "Original reference is detached — code that checks the buffer after transfer reads 0 bytes",
            "Transferable types are a limited set — plain objects are cloned, and functions and DOM nodes cause an error",
            "Transferring back requires another postMessage, adding a round-trip for bidirectional workflows"
        ]
    },
    related: ["sharedarraybuffer", "workers-vs-service-workers", "offscreencanvas"],
    source: { title: "MDN: Transferable objects", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects" }
},

{
    id: "offscreencanvas",
    term: "OffscreenCanvas",
    tagline: "Render to a canvas from a Web Worker, off the main thread",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes draw { 0%{stroke-dashoffset:80} 100%{stroke-dashoffset:0} }
    .canvas { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .line { stroke: var(--diagram-ink); stroke-width: 2; stroke-dasharray: 80; fill: none; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .arrow { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; marker-end: url(#a12); }
  </style>
  <defs>
    <marker id="a12" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="var(--diagram-ink)"/>
    </marker>
  </defs>
  <rect class="canvas" x="5" y="10" width="50" height="30" rx="3"/>
  <text class="label" x="30" y="28">web worker</text>
  <rect class="canvas" x="10" y="50" width="50" height="40" rx="3"/>
  <path class="line" d="M18,82 Q30,58 42,74 L52,62" style="animation:draw 2s ease-in-out infinite"/>
  <text class="label" x="35" y="100">offscreen canvas</text>
  <path class="arrow" d="M60,70 L80,70"/>
  <rect class="canvas" x="80" y="50" width="34" height="40" rx="3"/>
  <text class="label" x="97" y="74">screen</text>
  <text class="label" x="60" y="114" font-size="7">canvas.transferControlToOffscreen()</text>
</svg>`,
    definition: `OffscreenCanvas is a canvas that is separate from the DOM. A page can transfer control of a canvas element to a Web Worker. The worker gets a 2D or WebGL context and can draw frames independently of the main thread. Completed frames are composited to screen by the browser's compositor.\n\nThis helps with heavy canvas workloads — games, data visualizations, video processing — where main-thread frame rendering competes with event handling and React's reconciler.`,
    analogy: `OffscreenCanvas is like a backstage painting crew that prepares each scene on a hidden canvas. The main stage (main thread) just signals "scene change" and the crew swaps in the pre-painted backdrop instantly. The audience never sees the painting happening.`,
    examples: [
        { title: "Transfer and draw", text: "const offscreen = canvas.transferControlToOffscreen(); worker.postMessage({canvas: offscreen}, [offscreen]). In the worker: self.onmessage fires with the canvas, then call getContext('2d') and draw." },
        { title: "WebGL in worker", text: "OffscreenCanvas supports WebGL contexts, enabling full 3D rendering off the main thread. Three.js publishes a worker example that uses this API, and Babylon.js has supported it since version 4.1." }
    ],
    useCases: [
        "60fps canvas games that cannot share the main thread with React rendering",
        "Real-time data visualization (charts, oscilloscopes) that update independently of UI",
        "Video frame compositing where pixel manipulation must not block user interaction"
    ],
    tradeoffs: {
        pros: [
            "Drawing code in a worker does not block input handling on the main thread",
            "WebGL context in a worker enables GPU-accelerated computation off the main thread",
            "transferToImageBitmap() captures the latest rendered frame for use in another canvas"
        ],
        cons: [
            "Once control is transferred, the main thread can no longer draw on the canvas element or set its width and height",
            "Older Safari versions lack support: Safari added 2D in version 16.4 and WebGL in version 17, both in 2023",
            "A worker cannot measure the DOM, so the page must send it size changes"
        ]
    },
    related: ["workers-vs-service-workers", "transferable-objects", "sharedarraybuffer", "gpu-acceleration-css"],
    source: { title: "MDN: OffscreenCanvas", url: "https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas" }
},

{
    id: "browser-memory-leaks",
    term: "Browser memory leak detection",
    tagline: "Finding and fixing allocations that grow without bound over a page session",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes drip { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(20px);opacity:0} }
    .bucket { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .fill { fill: var(--diagram-ink); opacity: 0.3; }
    .fill2 { fill: var(--diagram-ink); opacity: 0.55; }
    .drop { fill: var(--diagram-ink); opacity: 0.7; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
  </style>
  <path class="bucket" d="M25,20 L20,90 L95,90 L90,20 Z"/>
  <rect class="fill" x="21" y="68" width="72" height="21"/>
  <rect class="fill2" x="21" y="50" width="72" height="18"/>
  <ellipse class="drop" cx="60" cy="20" rx="5" ry="3" style="animation:drip 1.8s ease-in infinite"/>
  <ellipse class="drop" cx="48" cy="20" rx="3" ry="2" style="animation:drip 2.4s ease-in 0.6s infinite"/>
  <text class="label" x="60" y="106">heap growing</text>
  <text class="label" x="60" y="116" font-size="7">detached nodes, retained closures</text>
</svg>`,
    definition: `A browser memory leak is memory that a page no longer needs but keeps. The garbage collector cannot reclaim it because the page can still reach it through a reference. Common causes: event listeners registered on global objects (window, document) and never removed; closures over large objects kept alive by long-lived callbacks; detached DOM nodes still referenced by JavaScript; and growing caches with no eviction policy.\n\nDetection uses Chrome DevTools: take a heap snapshot, interact with the page, take another, and compare retained object counts. The Allocation instrumentation timeline shows where objects are allocated and whether they survive GC.`,
    analogy: `A memory leak is like a filing cabinet where nobody ever removes old files. New files keep arriving, old ones are never purged, and eventually there is no room for anything else. Garbage collection can only purge files that nothing references — a forgotten sticky note pointing to an old file prevents its removal.`,
    examples: [
        { title: "Global event listener", text: "A component adds a resize listener to window on mount and does not remove it on unmount. If the handler refers to the component, the component stays in memory while the listener exists." },
        { title: "Map cache without eviction", text: "A module-level Map used as a cache grows as long as code adds entries and deletes none. If the keys are objects, a WeakMap allows the GC to collect entries when the key objects become unreachable." }
    ],
    useCases: [
        "Long-running SPAs where memory grows across many route transitions",
        "Diagnosing dashboards that slow down over hours of continuous use",
        "Auditing component libraries for cleanup discipline in lifecycle teardown"
    ],
    tradeoffs: {
        pros: [
            "Chrome DevTools heap snapshots provide direct evidence of retained objects",
            "WeakRef and FinalizationRegistry enable cache patterns that cooperate with GC",
            "React StrictMode runs effects an extra time in development, which helps to expose missing cleanup"
        ],
        cons: [
            "Heap profiling requires reproducing the leak in a controlled session — hard in complex apps",
            "Confirming a leak often means comparing snapshots before and after you repeat an action",
            "Framework abstractions (context, subscriptions) can retain closures in non-obvious ways"
        ]
    },
    related: ["detached-dom-nodes", "gc-timing", "custom-elements-lifecycle", "stale-closure"],
    source: { title: "Chrome DevTools: Fix memory problems", url: "https://developer.chrome.com/docs/devtools/memory-problems" }
},

{
    id: "detached-dom-nodes",
    term: "Detached DOM nodes",
    tagline: "DOM nodes removed from the document but still held in memory by JavaScript references",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .tree { stroke: var(--diagram-ink); stroke-width: 1.5; fill: none; }
    .node { fill: var(--diagram-ink); opacity: 0.85; }
    .ghost { fill: var(--diagram-ink); opacity: 0.2; stroke: var(--diagram-ink); stroke-width: 1.5; stroke-dasharray: 4 2; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .ref-line { stroke: var(--diagram-ink); stroke-width: 1.5; stroke-dasharray: 3 2; }
  </style>
  <circle class="node" cx="36" cy="20" r="8"/>
  <line class="tree" x1="36" y1="28" x2="24" y2="50"/>
  <circle class="node" cx="24" cy="58" r="8"/>
  <circle class="ghost" cx="72" cy="58" r="12"/>
  <text class="label" x="72" y="62">detached</text>
  <rect x="72" y="90" width="40" height="18" rx="2" fill="none" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <text class="label" x="92" y="102" font-size="7.5">let cached</text>
  <line class="ref-line" x1="92" y1="90" x2="80" y2="70"/>
  <text class="label" x="60" y="115" font-size="7">GC cannot collect — ref alive</text>
</svg>`,
    definition: `A detached DOM node is a node that has been removed from the live document tree but is still referenced by a JavaScript variable, closure, or data structure. The GC cannot collect it because the reference is still reachable, even though the node is no longer visible or active in the page.\n\nDetached nodes accumulate silently in SPAs that remove and replace UI sections. Common causes are a long-lived handler that refers to a removed element, a cache that stores removed list items, and a Map that uses removed nodes as keys.`,
    analogy: `A detached DOM node is like a demolished building that still appears in the city's filing system because a permit was never closed. The building is gone from the street, but the city's records still reference it — so the city cannot reclaim the lot number for a new structure.`,
    examples: [
        { title: "Cached removed element", text: "const oldList = document.getElementById('list'); container.textContent = ''; — oldList still holds the removed element. If oldList is a module-level variable, the entire subtree is retained in memory." },
        { title: "DevTools detection", text: "In Chrome DevTools Memory tab, take a heap snapshot and filter by 'Detached'. Select a detached node to see what refers to it." }
    ],
    useCases: [
        "SPA navigation that swaps route components — previous route's DOM can linger",
        "Infinite scroll lists that remove off-screen rows but forget to clear cached references",
        "Event delegation maps that store removed nodes as keys without WeakMap"
    ],
    tradeoffs: {
        pros: [
            "WeakMap keyed on DOM nodes automatically releases entries when nodes are GC'd",
            "The Detached elements profile in Chrome DevTools lists the nodes that JavaScript still holds",
            "DevTools heap snapshots show which code refers to a detached node"
        ],
        cons: [
            "Subtle when mixed with caching patterns — the reference often looks intentional",
            "A reference to one node can keep its whole detached tree in memory, including its parents",
            "A short test can miss the action that causes the leak"
        ]
    },
    related: ["browser-memory-leaks", "gc-timing", "custom-elements-lifecycle"],
    source: { title: "Chrome DevTools: Fix memory problems", url: "https://developer.chrome.com/docs/devtools/memory-problems" }
},

{
    id: "gc-timing",
    term: "Garbage collection timing",
    tagline: "When the browser chooses to reclaim memory and how it affects frame timing",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes spike { 0%,80%,100%{height:6px;y:62px;opacity:0.4} 85%,95%{height:28px;y:40px;opacity:1} }
    .bar { fill: var(--diagram-ink); width: 10px; }
    .spike { fill: var(--diagram-ink); width: 10px; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .axis { stroke: var(--diagram-ink); stroke-width: 1.5; }
  </style>
  <line class="axis" x1="10" y1="68" x2="110" y2="68"/>
  <rect class="bar" x="12" y="52" height="16" opacity="0.5"/>
  <rect class="bar" x="26" y="54" height="14" opacity="0.5"/>
  <rect class="bar" x="40" y="50" height="18" opacity="0.5"/>
  <rect class="bar" x="54" y="55" height="13" opacity="0.5"/>
  <rect class="spike" x="68" y="40" height="28" style="animation:spike 3s ease-in-out infinite"/>
  <rect class="bar" x="82" y="52" height="16" opacity="0.5"/>
  <rect class="bar" x="96" y="53" height="15" opacity="0.5"/>
  <text class="label" x="73" y="84">GC</text>
  <text class="label" x="60" y="98">frame spike</text>
  <text class="label" x="60" y="110" font-size="7">non-deterministic pause</text>
</svg>`,
    definition: `JavaScript GC in browsers is generational: short-lived objects are collected cheaply in the minor GC (nursery) while long-lived objects are promoted to old space and collected by major GC, which involves a more expensive mark-and-sweep. Both can pause the main thread. V8 engineers say that marking a large heap all at once can take several hundred milliseconds, which is long enough to miss many frames.\n\nV8 uses incremental and concurrent marking to spread the work across frames and background threads, but allocation pressure from object-heavy rendering can still cause long pauses. Performance traces in Chrome DevTools show GC events as yellow blocks in the main thread timeline.`,
    analogy: `Think of GC as a building maintenance crew that needs to shut down the elevator to inspect it. Minor maintenance (quick checks) happens in seconds between floors. Major inspections require closing the elevator for an entire floor cycle. If the building generates maintenance tasks faster than the crew resolves them, elevator downtime becomes unpredictable.`,
    examples: [
        { title: "Allocation pressure in animation", text: "Creating thousands of {x, y, z} vector objects in each frame fills the nursery quickly and triggers frequent minor GCs. Objects that survive two collections move to old space, which the slower major GC must clean." },
        { title: "Object pool pattern", text: "Preallocate a fixed array of vector objects at startup and reuse them each frame by overwriting properties. Fewer new allocations mean fewer collections and steadier frame timing." }
    ],
    useCases: [
        "Game loops and animations where frame-time consistency is critical",
        "Audio processing where a GC pause causes audible glitches",
        "High-frequency data feeds where jitter from GC pauses disrupts perceived smoothness"
    ],
    tradeoffs: {
        pros: [
            "V8 does much of its GC work in small steps or on background threads, which shortens pauses",
            "Reusing objects and typed arrays reduces allocation in performance-critical loops",
            "Chrome Performance panel shows GC events with duration — measurable and diagnosable"
        ],
        cons: [
            "GC timing is non-deterministic — pauses appear unpredictably under real-world load",
            "Object pools require manual lifecycle management, reintroducing complexity GC was meant to eliminate",
            "WebAssembly code that manages its own memory avoids JS GC, but languages compiled to WasmGC use the browser's garbage collector"
        ]
    },
    related: ["browser-memory-leaks", "detached-dom-nodes", "long-tasks", "task-starvation"],
    source: { title: "V8: Trash talk, the Orinoco garbage collector", url: "https://v8.dev/blog/trash-talk" }
},

{
    id: "pointer-events",
    term: "Pointer events",
    tagline: "A unified input API that handles mouse, touch, and stylus through one event model",
    category: "browser",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes tap { 0%,100%{r:6;opacity:0.8} 50%{r:12;opacity:0.3} }
    .device { fill: none; stroke: var(--diagram-ink); stroke-width: 2; }
    .cursor { fill: var(--diagram-ink); opacity: 0.85; }
    .label { fill: var(--diagram-ink); font-size: 8px; text-anchor: middle; }
    .ripple { fill: none; stroke: var(--diagram-ink); stroke-width: 1.5; }
  </style>
  <circle class="ripple" cx="60" cy="60" r="6" style="animation:tap 1.5s ease-out infinite"/>
  <circle class="cursor" cx="60" cy="60" r="5"/>
  <text class="label" x="60" y="18">mouse</text>
  <text class="label" x="20" y="90">touch</text>
  <text class="label" x="100" y="90">pen</text>
  <line x1="60" y1="22" x2="60" y2="54" stroke="var(--diagram-ink)" stroke-width="1" opacity="0.5"/>
  <line x1="28" y1="84" x2="54" y2="64" stroke="var(--diagram-ink)" stroke-width="1" opacity="0.5"/>
  <line x1="92" y1="84" x2="66" y2="64" stroke="var(--diagram-ink)" stroke-width="1" opacity="0.5"/>
  <text class="label" x="60" y="106" font-size="7.5">pointerdown / move / up / cancel</text>
  <text class="label" x="60" y="116" font-size="7">setPointerCapture, pressure, tilt</text>
</svg>`,
    definition: `The Pointer Events API unifies mouse, touch, and stylus input into a single event model. A pointerdown event fires whether the user clicks a mouse button, touches a screen, or presses a stylus — with additional properties (pressure, tiltX, tiltY, pointerType, width, height) providing input-specific detail.\n\nsetPointerCapture sends the later events of one pointer to a specific element even after the pointer leaves its bounds, which helps with drag interactions. One pointerdown handler can replace separate mousedown and touchstart handlers.`,
    analogy: `Pointer Events is like a universal power adapter: whatever plug the device uses (mouse, touch, stylus), it gets normalized to the same output your code expects. You write one handler for "user is pressing on the screen" and the API handles the input type differences.`,
    examples: [
        { title: "Unified drag handler", text: "el.addEventListener('pointerdown', startDrag). Inside startDrag(e), call el.setPointerCapture(e.pointerId) so that el keeps receiving pointermove when the pointer leaves it. Handle pointercancel too, because the browser can take over a touch to pan or zoom." },
        { title: "Pressure-sensitive drawing", text: "e.pressure (0.0-1.0) in a pointermove handler lets a canvas drawing app vary stroke width based on how hard a stylus is pressed, and the same handler works for a mouse, which reports 0.5 while a button is pressed." }
    ],
    useCases: [
        "Drag-and-drop and custom gesture implementations that work on both desktop and mobile",
        "Canvas drawing apps that support mouse, touch, and stylus from one code path",
        "Games and interactive visualizations that need unified hit detection across input types"
    ],
    tradeoffs: {
        pros: [
            "One event model covers mouse, touch, and stylus, which reduces duplicate handler code",
            "setPointerCapture solves drag boundary tracking that previously required document-level listeners",
            "Rich input metadata (pressure, tilt, contact geometry) enables natural drawing and gaming inputs"
        ],
        cons: [
            "Browser panning and zooming can interrupt a touch gesture unless touch-action CSS turns them off",
            "Coalesced and predicted events (getCoalescedEvents, getPredictedEvents) add API complexity for high-frequency use",
            "Browsers can also send mouse or touch events for the same input, so code that handles both can run twice"
        ]
    },
    related: ["event-loop-tasks", "custom-elements-lifecycle", "layout-thrashing"],
    source: { title: "MDN: Pointer events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events" }
},
// ── Performance & vitals (18) ──────────────────────────────────────────────

{
    id: "layout-thrashing",
    term: "Layout thrashing",
    tagline: "Forcing the browser to recalculate layout repeatedly in a single frame",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .bar { animation: thrash 0.6s ease-in-out infinite alternate; transform-origin: bottom center; }
    .bar:nth-child(2) { animation-delay: 0.1s; }
    .bar:nth-child(3) { animation-delay: 0.2s; }
    .bar:nth-child(4) { animation-delay: 0.3s; }
  </style>
  <rect x="10" y="100" width="20" height="10" fill="var(--diagram-ink)" class="bar"/>
  <rect x="35" y="85" width="20" height="25" fill="var(--diagram-ink)" class="bar"/>
  <rect x="60" y="70" width="20" height="40" fill="var(--diagram-ink)" class="bar"/>
  <rect x="85" y="55" width="20" height="55" fill="var(--diagram-ink)" class="bar"/>
  <line x1="10" y1="110" x2="110" y2="110" stroke="var(--diagram-ink)" stroke-width="2"/>
</svg>`,
    definition: `Layout thrashing happens when JavaScript reads layout properties (like offsetWidth or getBoundingClientRect) immediately after writing DOM styles, forcing the browser to synchronously recalculate layout before the current frame completes. Each read that follows a layout change can trigger another layout pass, which multiplies the work per frame.\n\nThe browser normally batches layout work and runs it once per frame. Interleaving reads and writes breaks this batching. A loop that reads and writes layout properties on every iteration can force a layout each time, which can make the page slow to respond.`,
    analogy: `It's like a chef who slices one vegetable, immediately asks how many are left in the bin, slices another, asks again — instead of slicing everything first and counting once at the end. Each question interrupts the flow and adds overhead.`,
    examples: [
        { title: "Read-write interleaving", text: "Calling element.offsetHeight inside a loop that also sets element.style.height forces a layout recalculation on every iteration rather than once at the end." },
        { title: "Batching with requestAnimationFrame", text: "Reading all layout values first in a requestAnimationFrame callback, then writing all updates, lets the browser run layout once for that frame." }
    ],
    useCases: ["Animating multiple elements based on their current dimensions", "Building drag-and-drop interfaces that track element positions", "Implementing custom scroll-linked animations"],
    tradeoffs: {
        pros: ["Fixing it can make interactions respond faster", "The fix is often simple: move the reads before the writes", "FastDOM batches the reads and writes that code sends through it"],
        cons: ["Batching logic can make code harder to follow", "Some third-party libraries trigger thrashing internally", "It can be hard to spot in code review, but the Forced Reflow insight in Chrome DevTools flags it"]
    },
    related: ["critical-rendering-path", "paint-composite-layout", "long-tasks", "render-blocking"],
    source: { title: "web.dev: Avoid large, complex layouts and layout thrashing", url: "https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing" }
},

{
    id: "critical-rendering-path",
    term: "Critical rendering path",
    tagline: "The sequence the browser must complete before showing any pixels",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .step { animation: fadein 0.5s ease forwards; opacity: 0; }
    .step:nth-child(1) { animation-delay: 0s; }
    .step:nth-child(2) { animation-delay: 0.3s; }
    .step:nth-child(3) { animation-delay: 0.6s; }
    .step:nth-child(4) { animation-delay: 0.9s; }
    @keyframes fadein { to { opacity: 1; } }
  </style>
  <rect x="10" y="10" width="25" height="20" rx="3" fill="var(--diagram-ink)" class="step"/>
  <text x="22" y="24" font-size="7" fill="white" text-anchor="middle" class="step">DOM</text>
  <rect x="45" y="10" width="25" height="20" rx="3" fill="var(--diagram-ink)" class="step"/>
  <text x="57" y="24" font-size="7" fill="white" text-anchor="middle" class="step">CSSOM</text>
  <rect x="80" y="10" width="25" height="20" rx="3" fill="var(--diagram-ink)" class="step"/>
  <text x="92" y="24" font-size="7" fill="white" text-anchor="middle" class="step">Render</text>
  <line x1="35" y1="20" x2="45" y2="20" stroke="var(--diagram-ink)" stroke-width="2" marker-end="url(#arr)"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="var(--diagram-ink)" stroke-width="2"/>
  <rect x="10" y="50" width="95" height="50" rx="4" fill="none" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <text x="57" y="70" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">Layout</text>
  <text x="57" y="82" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">Paint</text>
  <text x="57" y="94" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">Composite</text>
</svg>`,
    definition: `The critical rendering path is the ordered set of steps a browser must complete to display the first frame: parse HTML to build the DOM, parse CSS to build the CSSOM, combine them into a render tree, run layout to compute geometry, paint pixels, and composite layers. Any resource that blocks these steps delays first contentful paint.\n\nOptimising the path means reducing the number or size of render-blocking resources, inlining critical CSS, deferring non-essential scripts, and minimising the payload that must load before the first visible frame renders.`,
    analogy: `Building a stage set before the curtain rises. The essential props and backdrops must be in place before the audience sees anything. If one essential piece is late, the whole show waits.`,
    examples: [
        { title: "Render-blocking stylesheet", text: "A <link rel='stylesheet'> in <head> blocks the browser from rendering until the full CSS file is downloaded and parsed into the CSSOM." },
        { title: "Inlining critical CSS", text: "Extracting above-the-fold styles into a <style> tag can remove a render-blocking request, so the first frame can paint sooner." }
    ],
    useCases: ["Diagnosing slow first-paint on content sites", "Prioritising which assets to preload", "Auditing third-party scripts that delay LCP"],
    tradeoffs: {
        pros: ["A shorter path lets content appear sooner, which can improve LCP", "Well-understood tooling (Lighthouse, WebPageTest)", "A few techniques, such as inlining critical CSS and deferring scripts, cover common problems"],
        cons: ["Inlined critical CSS increases HTML payload and complicates build pipelines", "Over-aggressively deferring scripts can break functionality", "The browser cannot cache inlined CSS for reuse on later pages"]
    },
    related: ["render-blocking", "lcp", "paint-composite-layout", "speculative-prerendering", "browser-compositing"],
    source: { title: "web.dev: Understand the critical path", url: "https://web.dev/learn/performance/understanding-the-critical-path" }
},

{
    id: "render-blocking",
    term: "Render blocking resources",
    tagline: "Resources that stop the browser from showing content until they load",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .svg-block { animation: pulse 1s ease-in-out infinite alternate; }
    @keyframes pulse { from { opacity: 1; } to { opacity: 0.3; } }
  </style>
  <rect x="15" y="45" width="90" height="30" rx="4" fill="var(--diagram-ink)" class="svg-block"/>
  <text x="60" y="65" font-size="9" fill="white" text-anchor="middle">BLOCKED</text>
  <rect x="5" y="10" width="30" height="20" rx="3" fill="var(--diagram-ink)" opacity="0.4"/>
  <text x="20" y="24" font-size="7" fill="white" text-anchor="middle">HTML</text>
  <rect x="45" y="10" width="30" height="20" rx="3" fill="var(--diagram-ink)"/>
  <text x="60" y="24" font-size="7" fill="white" text-anchor="middle">CSS</text>
  <rect x="85" y="10" width="30" height="20" rx="3" fill="var(--diagram-ink)"/>
  <text x="100" y="24" font-size="7" fill="white" text-anchor="middle">JS</text>
  <line x1="60" y1="30" x2="60" y2="45" stroke="var(--diagram-ink)" stroke-width="2"/>
  <line x1="100" y1="30" x2="100" y2="45" stroke="var(--diagram-ink)" stroke-width="2" stroke-dasharray="3,2"/>
  <rect x="20" y="90" width="80" height="20" rx="3" fill="var(--diagram-ink)" opacity="0.3"/>
  <text x="60" y="104" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">paint (waiting)</text>
</svg>`,
    definition: `Render-blocking resources are files the browser must fully download and process before it can paint any content to the screen. Stylesheets linked in <head> block rendering because the browser needs the complete CSSOM before it can calculate styles. Parser-blocking scripts stop DOM construction, so the content after them cannot appear until they run.\n\nNon-critical CSS and JavaScript can be made non-blocking using media queries, async/defer attributes on scripts, and link rel=preload with onload swapping. Reducing render-blocking resources can improve LCP.`,
    analogy: `A traffic light that stays red until every single delivery truck on a side street has cleared the intersection — even trucks heading somewhere the main road cars don't need to go.`,
    examples: [
        { title: "Parser-blocking script", text: "A <script src='app.js'> without defer or async pauses HTML parsing entirely until the script downloads and runs." },
        { title: "Media-queried stylesheet", text: "Adding media='print' to a print stylesheet tells the browser it's not needed for the initial render, removing the blocking behavior." }
    ],
    useCases: ["Auditing third-party tags that load synchronous scripts", "Splitting CSS into critical and deferred bundles", "Diagnosing waterfall bottlenecks in WebPageTest"],
    tradeoffs: {
        pros: ["Removing a blocking resource can improve LCP", "defer and async suit most third-party scripts that the first render does not need", "Tooling (Lighthouse) flags these automatically"],
        cons: ["Deferring stylesheets can cause a flash of unstyled content", "async scripts can run out of order, which can break dependencies", "Inlining a large amount of CSS delays the rest of the HTML document"]
    },
    related: ["critical-rendering-path", "lcp", "speculative-prerendering", "paint-composite-layout"],
    source: { title: "web.dev: Understand the critical path", url: "https://web.dev/learn/performance/understanding-the-critical-path" }
},

{
    id: "browser-compositing",
    term: "Browser compositing layers",
    tagline: "How the browser assembles independent painted layers into the final frame",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .layer { animation: stack 1.2s ease-in-out infinite alternate; }
    .layer:nth-child(1) { animation-delay: 0s; }
    .layer:nth-child(2) { animation-delay: 0.2s; }
    .layer:nth-child(3) { animation-delay: 0.4s; }
    @keyframes stack { from { transform: translateY(0); } to { transform: translateY(-4px); } }
  </style>
  <rect x="20" y="80" width="80" height="18" rx="3" fill="var(--diagram-ink)" opacity="0.4" class="layer"/>
  <rect x="20" y="58" width="80" height="18" rx="3" fill="var(--diagram-ink)" opacity="0.65" class="layer"/>
  <rect x="20" y="36" width="80" height="18" rx="3" fill="var(--diagram-ink)" opacity="0.9" class="layer"/>
  <text x="60" y="91" font-size="7" fill="white" text-anchor="middle">base layer</text>
  <text x="60" y="69" font-size="7" fill="white" text-anchor="middle">scroll layer</text>
  <text x="60" y="47" font-size="7" fill="white" text-anchor="middle">overlay layer</text>
  <text x="60" y="22" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">GPU composite</text>
  <line x1="60" y1="25" x2="60" y2="36" stroke="var(--diagram-ink)" stroke-width="1.5"/>
</svg>`,
    definition: `Compositing is the final stage of the rendering pipeline where the browser's compositor thread combines independently painted layer bitmaps into the final screen image. Browsers can promote an element to its own compositor layer, for example when will-change: transform or a 3D transform is set. The GPU can then move or fade that layer without triggering layout or paint.\n\nComposited CSS animations can run off the main thread, which is why transform-based animations can stay smooth when JavaScript is busy. However, each layer consumes GPU memory, and too many layers can cause memory pressure and slower composite times — a trade-off between paint isolation and resource cost.`,
    analogy: `Editing a Photoshop file: each layer can be moved independently without redrawing the whole canvas. But too many layers make the file slow to save and eat up RAM.`,
    examples: [
        { title: "Composited slide animation", text: "A CSS animation of transform: translateX() can run on the compositor thread — no layout or paint — so it can stay smooth when the main thread is busy." },
        { title: "Layer explosion", text: "Applying will-change: transform to every list item in a 500-row list can create 500 layers, which can use up GPU memory on mobile devices." }
    ],
    useCases: ["Smooth scroll-linked parallax effects", "Fixed-position navigation bars", "CSS-based entrance animations for UI elements"],
    tradeoffs: {
        pros: ["Compositor-only animations can keep running while the main thread is busy", "Composited animations can use the higher refresh rate of some displays", "A moving layer can change without a repaint of the elements around it"],
        cons: ["Each layer needs memory, and large layers can use many GPU textures", "Too many layers can slow a page down on devices with limited memory", "will-change hints should be removed after the animation ends, and they can create a new stacking context"]
    },
    related: ["gpu-acceleration-css", "paint-composite-layout", "css-containment", "layout-thrashing"],
    source: { title: "web.dev: Stick to compositor-only properties and manage layer count", url: "https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count" }
},

{
    id: "paint-composite-layout",
    term: "Paint vs composite vs layout",
    tagline: "Three rendering stages and which CSS changes trigger each",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .ring { animation: spin 2s linear infinite; transform-origin: 60px 60px; }
    .ring:nth-child(2) { animation-duration: 3s; animation-direction: reverse; }
  </style>
  <circle cx="60" cy="60" r="40" fill="none" stroke="var(--diagram-ink)" stroke-width="3" stroke-dasharray="10,5" class="ring"/>
  <circle cx="60" cy="60" r="25" fill="none" stroke="var(--diagram-ink)" stroke-width="2" stroke-dasharray="6,4" class="ring"/>
  <circle cx="60" cy="60" r="10" fill="var(--diagram-ink)"/>
  <text x="60" y="108" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">layout / paint / composite</text>
</svg>`,
    definition: `Layout, paint, and composite are three phases of rendering that follow style calculation, each triggered by different CSS property changes. Layout recalculates geometry when size or position changes (width, margin, top). Paint rasterises pixels when visual appearance changes without affecting geometry (color, background-image). Composite combines the painted layers. When an element has its own layer, a transform or opacity change can often need only this step — the cheapest of the three.\n\nTriggering layout also forces paint and composite. Triggering paint forces composite. The browser's performance tools show which phases a change triggered. Optimal animations touch only composite-stage properties.`,
    analogy: `Renovating a room: layout is moving walls (expensive, affects everything), paint is repainting a wall (moderate effort, contained), composite is rearranging furniture without touching the walls (fast, no structural work).`,
    examples: [
        { title: "Layout-triggering width change", text: "Animating width forces layout recalculation on every frame because the geometry of surrounding elements may change, making it expensive." },
        { title: "Composite-only opacity fade", text: "Animating opacity on an element with its own layer can skip layout and paint. The browser only changes how it blends the layer with the content behind it." }
    ],
    useCases: ["Choosing between left/top and transform for position animation", "Auditing CSS animations for jank", "Explaining why box-shadow animation is slower than opacity"],
    tradeoffs: {
        pros: ["Composite-only animations take the cheapest rendering path", "Knowing the phases helps you avoid expensive animations", "Profiler flame charts directly show which phase was triggered"],
        cons: ["Not all desired effects are achievable with composite-only properties", "Developers must learn which properties trigger which phases", "Some browsers differ in which properties skip paint"]
    },
    related: ["browser-compositing", "gpu-acceleration-css", "layout-thrashing", "critical-rendering-path", "css-containment"],
    source: { title: "web.dev: Rendering performance", url: "https://web.dev/articles/rendering-performance" }
},

{
    id: "gpu-acceleration-css",
    term: "GPU acceleration in CSS",
    tagline: "Offloading rendering work to the GPU via compositor layer promotion",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .glow { animation: glow 1s ease-in-out infinite alternate; }
    @keyframes glow { from { opacity: 0.5; } to { opacity: 1; } }
  </style>
  <rect x="20" y="30" width="80" height="60" rx="6" fill="none" stroke="var(--diagram-ink)" stroke-width="2"/>
  <rect x="28" y="38" width="64" height="44" rx="3" fill="var(--diagram-ink)" opacity="0.15"/>
  <text x="60" y="56" font-size="8" fill="var(--diagram-ink)" text-anchor="middle" class="glow">GPU</text>
  <text x="60" y="70" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">transform</text>
  <text x="60" y="82" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">opacity</text>
  <line x1="40" y1="100" x2="40" y2="108" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <line x1="60" y1="100" x2="60" y2="108" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <line x1="80" y1="100" x2="80" y2="108" stroke="var(--diagram-ink)" stroke-width="1.5"/>
</svg>`,
    definition: `GPU acceleration in CSS happens when the browser promotes an element to its own compositor layer and hands rendering of that layer to the GPU. The GPU can apply transforms and opacity changes by rearranging or blending texture quads without repeating the layout and paint stages.\n\nBrowsers can promote an element when you animate transform or opacity, or when you add will-change: transform as a hint. The benefit is main-thread independence: GPU compositing can continue even when JavaScript is executing heavy work. The cost is GPU memory for each layer texture, which can be significant on mobile.`,
    analogy: `Delegating a slide presentation to a projector — the projector handles zooming and fading slides while your laptop works on something else, as long as the slides are already uploaded.`,
    examples: [
        { title: "will-change hint", text: "Adding will-change: transform to an element before an animation starts lets the browser upload the layer texture to the GPU ahead of time, which can avoid a stutter at the start." },
        { title: "3D transform hack", text: "translateZ(0) or translate3d(0,0,0) is an older way to force promotion. It is still a fallback for browsers that do not support will-change." }
    ],
    useCases: ["Smooth entrance/exit animations for modals and panels", "Parallax effects where layers move independently", "Video overlays that need opacity transitions"],
    tradeoffs: {
        pros: ["Compositor animations can stay smooth when the main thread is busy", "will-change allows pre-upload of textures before animation starts", "Can avoid paint work for opacity and transform changes"],
        cons: ["Each layer uses memory, and its textures must be uploaded to the GPU", "Too many layers can use up GPU memory on mobile devices", "A will-change hint left in place makes the browser keep the optimization, and its memory cost, for much longer"]
    },
    related: ["browser-compositing", "paint-composite-layout", "css-containment", "layout-thrashing"],
    source: { title: "web.dev: Stick to compositor-only properties and manage layer count", url: "https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count" }
},

{
    id: "css-containment",
    term: "CSS containment",
    tagline: "Isolating subtrees so the browser can skip rendering work outside them",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .box { animation: contain 1.5s ease-in-out infinite alternate; }
    @keyframes contain { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 20; } }
  </style>
  <rect x="15" y="15" width="90" height="90" rx="6" fill="none" stroke="var(--diagram-ink)" stroke-width="2" stroke-dasharray="6,3" class="box"/>
  <rect x="25" y="25" width="30" height="30" rx="3" fill="var(--diagram-ink)" opacity="0.5"/>
  <rect x="65" y="25" width="30" height="30" rx="3" fill="var(--diagram-ink)" opacity="0.5"/>
  <rect x="25" y="65" width="30" height="30" rx="3" fill="var(--diagram-ink)" opacity="0.5"/>
  <rect x="65" y="65" width="30" height="30" rx="3" fill="var(--diagram-ink)" opacity="0.2"/>
  <text x="80" y="84" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">skip</text>
</svg>`,
    definition: `CSS containment (the contain property) lets developers declare that a subtree is independent from the rest of the document for layout, paint, style, or size calculations. The browser can skip re-rendering the contained subtree when changes happen outside it, and skip re-rendering the rest of the page when changes happen inside it.\n\nThe contain: content shorthand combines layout, paint, and style containment. It clips content that overflows the element and creates a new stacking context. contain: strict adds size containment, telling the browser the element's size is unaffected by its children — which can save more work in virtualized lists.`,
    analogy: `Filing documents in labeled boxes: when you need to search for something, you only open the relevant box rather than emptying the entire cabinet.`,
    examples: [
        { title: "Virtualized list rows", text: "Applying contain: strict to each row in a virtual scroller tells the browser that a row's contents cannot change its size or affect its siblings. Each row then needs an explicit size." },
        { title: "Widget isolation", text: "contain: content on a third-party widget keeps its internal layout and paint work separate from the host page. A change in the widget's own size can still move content around it. It does not scope the CSS rules of the widget." }
    ],
    useCases: ["Large lists or grids with independent row content", "Embedded widgets or iframe-like components", "Frequently updating dashboard tiles that shouldn't invalidate surrounding layout"],
    tradeoffs: {
        pros: ["Reduces scope of layout and style recalculations", "content-visibility: auto combines containment with lazy rendering", "Zero JavaScript required — pure CSS optimization"],
        cons: ["contain: size needs a size set in CSS, or the element can collapse", "Can change how overflow, fixed positioning, and z-index stacking behave", "Style containment scopes only counters and quotes, so it does not isolate CSS rules"]
    },
    related: ["layout-thrashing", "paint-composite-layout", "browser-compositing", "gpu-acceleration-css", "long-tasks"],
    source: { title: "MDN: contain", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/contain" }
},

{
    id: "subpixel-rendering",
    term: "Subpixel rendering",
    tagline: "Using parts of a pixel to draw smoother text, and how fractional positions affect layout",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .pixel { animation: flicker 0.8s step-start infinite; }
    @keyframes flicker { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
  </style>
  <rect x="10" y="10" width="14" height="14" fill="var(--diagram-ink)"/>
  <rect x="24" y="10" width="14" height="14" fill="var(--diagram-ink)" opacity="0.6" class="pixel"/>
  <rect x="38" y="10" width="14" height="14" fill="var(--diagram-ink)" opacity="0.3"/>
  <rect x="10" y="24" width="14" height="14" fill="var(--diagram-ink)" opacity="0.7"/>
  <rect x="24" y="24" width="14" height="14" fill="var(--diagram-ink)"/>
  <rect x="38" y="24" width="14" height="14" fill="var(--diagram-ink)" opacity="0.5" class="pixel"/>
  <text x="60" y="70" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">subpixel</text>
  <text x="60" y="82" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">anti-aliasing</text>
  <rect x="10" y="90" width="100" height="8" rx="2" fill="var(--diagram-ink)" opacity="0.2"/>
  <rect x="10" y="90" width="55" height="8" rx="2" fill="var(--diagram-ink)" opacity="0.6"/>
</svg>`,
    definition: `Subpixel rendering uses the separate red, green, and blue parts of each screen pixel to raise the effective resolution of a display. It is mainly used for text on standard-DPI screens. Web developers also use the word subpixel for layout at fractional pixel values (e.g., 10.5px), which is a different process.\n\nBrowsers can keep fractional sizes and positions during layout, then snap boxes to whole device pixels when they paint. This avoids unwanted blur, but a box can end up one pixel larger or smaller than expected. Transforms can bypass that snapping. CSS transforms that result in fractional pixel values (like translateX(50%) on an element with an odd width) can make images look blurry.`,
    analogy: `Trying to hang a picture perfectly centred on a wall where the stud spacing doesn't divide evenly — you end up splitting the difference, and the result looks slightly off no matter which way you lean.`,
    examples: [
        { title: "Blurry image after centering", text: "An image centered with a translate transform can land at a 0.5px offset. The browser then blends neighbouring pixels to draw it, and the image looks blurry." },
        { title: "Uneven columns in grids", text: "A CSS grid where column widths are calculated as percentages can produce fractional widths. After the browser snaps them to whole pixels, some columns can be one pixel wider than others." }
    ],
    useCases: ["Pixel-perfect icon alignment in SVG and canvas", "Diagnosing blurry images in responsive layouts", "Fixing hairline gaps in tile-based UI grids"],
    tradeoffs: {
        pros: ["Subpixel rendering produces smoother text on standard-DPI screens", "High-DPI (Retina) displays have smaller pixels, so one-pixel errors are harder to see", "Understanding the issue helps write layouts that avoid it"],
        cons: ["Fractional transforms can blur images and borders", "Behaviour varies between browsers and operating systems", "Fixes (like rounding to integers) can cause layout jitter during animation"]
    },
    related: ["browser-compositing", "paint-composite-layout", "gpu-acceleration-css", "cls"],
    source: { title: "Wikipedia: Subpixel rendering", url: "https://en.wikipedia.org/wiki/Subpixel_rendering" }
},

{
    id: "intersectionobserver",
    term: "IntersectionObserver internals",
    tagline: "How the browser detects element visibility without scroll event polling",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .elem { animation: slide 2s ease-in-out infinite alternate; }
    @keyframes slide { from { transform: translateY(0); } to { transform: translateY(-30px); } }
  </style>
  <rect x="20" y="20" width="80" height="80" rx="4" fill="none" stroke="var(--diagram-ink)" stroke-width="2"/>
  <text x="60" y="16" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">viewport</text>
  <rect x="30" y="50" width="60" height="25" rx="3" fill="var(--diagram-ink)" opacity="0.7" class="elem"/>
  <text x="60" y="66" font-size="7" fill="white" text-anchor="middle">observed element</text>
  <line x1="20" y1="60" x2="10" y2="60" stroke="var(--diagram-ink)" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="100" y1="60" x2="110" y2="60" stroke="var(--diagram-ink)" stroke-width="1.5" stroke-dasharray="3,2"/>
</svg>`,
    definition: `IntersectionObserver fires callbacks asynchronously when an observed element's intersection with the viewport (or a specified root element) crosses defined thresholds. The browser checks intersections when it updates the page's rendering and then queues the callbacks, so they do not run on every scroll event. The first callback comes soon after observe() is called, even if the element is not visible.\n\nBecause the calculations are deferred and batched, IntersectionObserver is usually cheaper than scroll listener polling. However, the asynchronous delivery means the callback can run slightly after the element enters the viewport. A positive root margin triggers the callback early, so you can load content before it becomes visible. Thresholds run from 0 to 1 and set how much of the element must be visible.`,
    analogy: `A motion sensor on a door rather than a person watching through a peephole every second — the sensor triggers once on crossing the threshold, then resets, using no power between events.`,
    examples: [
        { title: "Lazy image loading", text: "With a rootMargin of '200px', the browser counts an <img> as intersecting when it is within about 200px of the viewport. If entry.isIntersecting is true, the callback can start the network request before the image is visible." },
        { title: "Infinite scroll trigger", text: "Observing a sentinel div at the bottom of a list runs the callback when it becomes visible, which can start the next page fetch without a scroll listener." }
    ],
    useCases: ["Lazy loading images and iframes below the fold", "Triggering CSS animations when elements scroll into view", "Implementing infinite scroll and ad viewability tracking"],
    tradeoffs: {
        pros: ["The browser reports the first state and later changes, so there is no scroll polling", "Batched delivery limits the number of callbacks during fast scrolling", "The root option can use a scroll container instead of the viewport"],
        cons: ["Delayed callbacks make it unsuitable for pixel-perfect scroll-linked effects", "It can't trigger on an exact number of overlapping pixels", "Callbacks run on the main thread, so a slow callback can still delay the page"]
    },
    related: ["resizeobserver-loops", "mutationobserver-cost", "performanceobserver", "layout-thrashing", "long-tasks"],
    source: { title: "W3C: Intersection Observer", url: "https://w3c.github.io/IntersectionObserver/" }
},

{
    id: "resizeobserver-loops",
    term: "ResizeObserver loop limits",
    tagline: "Why ResizeObserver delays callbacks that could lock the browser in a resize loop",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .arrow { animation: rotate 2s linear infinite; transform-origin: 60px 60px; }
    @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  </style>
  <circle cx="60" cy="60" r="35" fill="none" stroke="var(--diagram-ink)" stroke-width="2" stroke-dasharray="8,4" class="arrow"/>
  <polygon points="60,25 55,35 65,35" fill="var(--diagram-ink)" class="arrow"/>
  <rect x="45" y="50" width="30" height="20" rx="3" fill="var(--diagram-ink)" opacity="0.7"/>
  <text x="60" y="64" font-size="7" fill="white" text-anchor="middle">resize</text>
  <line x1="60" y1="95" x2="60" y2="108" stroke="var(--diagram-ink)" stroke-width="2"/>
  <text x="60" y="118" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">loop blocked</text>
</svg>`,
    definition: `ResizeObserver delivers callbacks when an element's size changes. A callback can resize the element and trigger another callback. To stop such a loop from locking up the page, the browser delivers callbacks in rounds. Each new round in the same frame covers only elements deeper in the DOM tree than the shallowest element of the round before it. Other notifications wait until the next paint, and the browser fires an error event on the window: "ResizeObserver loop completed with undelivered notifications."\n\nThis is a safety mechanism, not a bug. The error often means that a callback changed the size of an element that is being observed. One fix is to skip the resize when the element already has the expected size. Deferring the change with requestAnimationFrame stops the error, but a true cycle then continues across frames.`,
    analogy: `A thermostat that won't respond to its own heating output during the same cycle — it only reads the room temperature at the next check-in, preventing the heat from endlessly chasing its own tail.`,
    examples: [
        { title: "Chart re-render loop", text: "A ResizeObserver on a chart container that re-renders and changes the container's height inside the callback can create a loop. Wrapping the re-render in rAF defers it past the current frame." },
        { title: "Accordion height calculation", text: "Measuring an accordion panel's height inside a ResizeObserver then setting max-height on the same element can trigger the loop error. Checking whether the height has already been set avoids repeat changes." }
    ],
    useCases: ["Responsive charts and data visualizations that resize with their containers", "Text overflow detection that truncates content based on available width", "Custom layout engines that compute element sizes at runtime"],
    tradeoffs: {
        pros: ["Built-in loop protection helps stop a resize loop from freezing the page", "Reports size changes without polling offsetWidth"],
        cons: ["The loop error is confusing — it looks like a browser bug but usually comes from page code", "The depth-based delivery rule is easy to miss", "rAF deferral adds one frame of latency to size-dependent updates"]
    },
    related: ["intersectionobserver", "mutationobserver-cost", "layout-thrashing", "long-tasks"],
    source: { title: "MDN: ResizeObserver", url: "https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver" }
},

{
    id: "mutationobserver-cost",
    term: "MutationObserver cost",
    tagline: "The hidden overhead of watching the DOM for changes at scale",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .dot { animation: ping 1s ease-out infinite; }
    .dot:nth-child(2) { animation-delay: 0.3s; }
    .dot:nth-child(3) { animation-delay: 0.6s; }
    @keyframes ping { 0% { r: 3; opacity: 1; } 100% { r: 12; opacity: 0; } }
  </style>
  <rect x="40" y="45" width="40" height="30" rx="4" fill="var(--diagram-ink)"/>
  <text x="60" y="64" font-size="7" fill="white" text-anchor="middle">DOM</text>
  <circle cx="60" cy="60" r="3" fill="none" stroke="var(--diagram-ink)" stroke-width="1.5" class="dot"/>
  <circle cx="60" cy="60" r="3" fill="none" stroke="var(--diagram-ink)" stroke-width="1.5" class="dot"/>
  <circle cx="60" cy="60" r="3" fill="none" stroke="var(--diagram-ink)" stroke-width="1.5" class="dot"/>
  <text x="60" y="108" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">mutation records</text>
</svg>`,
    definition: `MutationObserver batches DOM mutation records and delivers them asynchronously via a microtask after the current script finishes. The cost comes from two places: the browser must record and queue every mutation that matches the observer's configuration (subtree, childList, attributes, characterData), and the callback must process potentially large batches of records.\n\nObserving a large subtree with subtree: true and all mutation types is expensive — a script that changes thousands of nodes or attributes one at a time can generate thousands of records. A single innerHTML replacement creates one childList record that lists the added and removed nodes. The cost also grows if callbacks trigger further mutations, creating secondary batches. Fine-grained configuration (observing only what you need) and disconnecting observers when no longer needed are the primary mitigations.`,
    analogy: `Hiring a secretary to log every change to every document in a filing room — useful when targeted, but overwhelming if they're recording every Post-it adjustment in the whole building.`,
    examples: [
        { title: "Attribute watch on large table", text: "Observing attributes: true with subtree: true on a 1000-row table generates a record for every class change on every cell during a sort, which can give the callback a very large batch to process." },
        { title: "Disconnecting after one-time detection", text: "A lazy-load observer that watches for an element to be added to the DOM should call observer.disconnect() inside the callback once the element is found." }
    ],
    useCases: ["Custom component lifecycle hooks that react to DOM insertion", "Detecting nodes that third-party scripts add to the page", "Accessibility tools that announce dynamic content changes"],
    tradeoffs: {
        pros: ["Microtask delivery lets the current script finish before the callback runs", "Batching reduces callback overhead compared to synchronous DOM events", "Can observe a shadow root when you pass that root to observe()"],
        cons: ["Broad subtree observation can generate very large numbers of records", "Callbacks run as microtasks before the browser renders, so slow callbacks delay rendering", "No built-in rate limiting; fast DOM mutations can deliver very large batches"]
    },
    related: ["intersectionobserver", "resizeobserver-loops", "performanceobserver", "long-tasks", "detached-dom-nodes"],
    source: { title: "WHATWG: DOM Standard, mutation observers", url: "https://dom.spec.whatwg.org/#mutation-observers" }
},

{
    id: "performanceobserver",
    term: "PerformanceObserver API",
    tagline: "Streaming access to browser performance timeline entries as they happen",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .tick { animation: draw 2s linear infinite; stroke-dasharray: 60; stroke-dashoffset: 60; }
    @keyframes draw { to { stroke-dashoffset: 0; } }
  </style>
  <polyline points="10,90 25,70 40,80 55,50 70,60 85,30 100,40" fill="none" stroke="var(--diagram-ink)" stroke-width="2.5" class="tick"/>
  <line x1="10" y1="95" x2="110" y2="95" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <line x1="10" y1="10" x2="10" y2="95" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <text x="60" y="112" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">performance timeline</text>
</svg>`,
    definition: `PerformanceObserver subscribes to performance timeline entries as the browser generates them, rather than requiring a polling call to performance.getEntries(). It supports entry types including largest-contentful-paint, layout-shift, longtask, element, resource, navigation, and paint, among others.\n\nThe observer callback receives a PerformanceObserverEntryList with the new entries. Using buffered: true in the observe() options lets an observer that starts late see earlier entries that the browser still holds. This helps with LCP and CLS, which start at page load.`,
    analogy: `Subscribing to a news feed instead of refreshing a news site every few seconds — entries arrive as events happen rather than requiring constant polling.`,
    examples: [
        { title: "Real user LCP measurement", text: "Observing largest-contentful-paint entries with buffered: true returns earlier LCP candidates that the browser still holds, then new ones as they appear. The last candidate before the user interacts with the page or switches away from it gives the LCP value." },
        { title: "Long task attribution", text: "Observing longtask entries captures main thread tasks of 50ms or more, with a TaskAttributionTiming entry that identifies the container, such as an iframe. The long-animation-frame entry type can also name the script." }
    ],
    useCases: ["Real user monitoring (RUM) for Core Web Vitals", "Detecting long tasks caused by third-party scripts", "Building performance dashboards that track resource timing"],
    tradeoffs: {
        pros: ["Push-based delivery eliminates polling overhead", "The buffered option can return entries from before the observer was created", "One API covers many performance entry types"],
        cons: ["Some entry types (e.g., element timing) require explicit markup attributes to populate", "longtask attribution is coarse: it identifies the container, not the script", "Not all entry types are supported in all browsers"]
    },
    related: ["long-tasks", "lcp", "cls", "inp", "fid", "intersectionobserver", "mutationobserver-cost"],
    source: { title: "MDN: PerformanceObserver.observe()", url: "https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver/observe" }
},

{
    id: "long-tasks",
    term: "Long tasks API",
    tagline: "Detecting tasks that block the main thread for 50ms or more",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .bar { animation: grow 1.5s ease-in-out infinite alternate; transform-origin: left center; }
    @keyframes grow { from { transform: scaleX(1); } to { transform: scaleX(1.3); } }
  </style>
  <rect x="10" y="30" width="40" height="12" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <rect x="10" y="50" width="90" height="12" rx="2" fill="var(--diagram-ink)" class="bar"/>
  <rect x="10" y="70" width="25" height="12" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <line x1="60" y1="20" x2="60" y2="95" stroke="var(--diagram-ink)" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="62" y="18" font-size="6" fill="var(--diagram-ink)">50ms</text>
  <text x="10" y="105" font-size="7" fill="var(--diagram-ink)">long task</text>
  <line x1="10" y1="95" x2="110" y2="95" stroke="var(--diagram-ink)" stroke-width="1.5"/>
</svg>`,
    definition: `The Long Tasks API (via PerformanceObserver with type 'longtask') reports main thread tasks that take 50ms or more. If a user interacts during such a task, the response waits, which can raise INP (and FID, the metric that INP replaced). Each longtask entry includes a duration and a TaskAttributionTiming array that identifies the container responsible, such as an iframe. It does not name the script. The newer Long Animation Frames API can do that.\n\nLong tasks often come from large synchronous JavaScript execution — parsing and executing large bundles, complex DOM operations, or synchronous data processing. The 50ms threshold comes from a goal of responding to input within 100ms, which users perceive as immediate. A task under 50ms leaves time to handle input that arrives while it runs.`,
    analogy: `A customer service line where the agent handling the person ahead of you is on a 3-minute call — you're blocked no matter how simple your question is.`,
    examples: [
        { title: "Third-party script long task", text: "An analytics script that processes session replay data in a single synchronous chunk can show up as a long task that delays clicks and key presses while it runs." },
        { title: "Bundle parse long task", text: "A large JavaScript bundle can trigger a long task during parse and compile on initial load, which delays the response to early clicks." }
    ],
    useCases: ["Finding when long tasks delay input in real user sessions", "Setting performance budgets for JavaScript execution time", "Comparing long task frequency before and after code splitting"],
    tradeoffs: {
        pros: ["Shows when the main thread was too busy to respond quickly", "TaskAttributionTiming helps identify the iframe or other container responsible", "buffered: true can return tasks that ran before the observer started"],
        cons: ["Attribution stops at the container, and Firefox and Safari do not support the API", "Tasks inside web workers are not reported", "Doesn't distinguish between types of work (parse vs. execution vs. forced layout)"]
    },
    related: ["inp", "fid", "performanceobserver", "layout-thrashing", "css-containment", "event-loop-tasks", "task-starvation"],
    source: { title: "WICG: Long Tasks API", url: "https://wicg.github.io/longtasks/" }
},

{
    id: "fid",
    term: "First Input Delay (FID)",
    tagline: "The delay between a user's first interaction and when the browser can respond",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .cursor { animation: click 1.2s ease-in-out infinite; }
    @keyframes click { 0%,100% { transform: scale(1); } 50% { transform: scale(0.85); } }
  </style>
  <rect x="10" y="40" width="100" height="20" rx="3" fill="var(--diagram-ink)" opacity="0.2"/>
  <rect x="10" y="40" width="60" height="20" rx="3" fill="var(--diagram-ink)" opacity="0.6"/>
  <text x="40" y="54" font-size="7" fill="white" text-anchor="middle">input delay</text>
  <polygon points="80,70 75,85 80,82 80,95 85,95 85,82 90,85" fill="var(--diagram-ink)" class="cursor"/>
  <text x="60" y="112" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">FID measures first tap only</text>
</svg>`,
    definition: `First Input Delay measures the time from when a user first interacts with the page (click, tap, key press) to when the browser is able to begin processing that event handler. It does not measure how long the handler takes to run — only the waiting time caused by a busy main thread. FID is a field metric, measured only in real user sessions via the PerformanceObserver first-input entry type.\n\nFID was replaced by INP as a Core Web Vitals metric in March 2024, and Google ended support for FID on September 9, 2024. FID measured only the first interaction, which could be unrepresentative of overall responsiveness. A good FID was 100ms or less. Its replacement, INP, looks at interactions across the whole visit and reports one of the slowest.`,
    analogy: `Pressing the elevator button and waiting for the button to light up — you've pressed it, but the elevator hasn't acknowledged yet because it's finishing a previous task.`,
    examples: [
        { title: "Blocked first click", text: "A user taps a button 2 seconds after load while a large script is still parsing — the click event is queued and FID is the duration of the remaining parse task." },
        { title: "First keypress delay", text: "Typing into an input field immediately after page load while an analytics initialization script is running produces an FID of at least the script's remaining execution time." }
    ],
    useCases: ["Historical Core Web Vitals analysis (pre-March 2024)", "Correlating bundle size with interaction delay at page load"],
    tradeoffs: {
        pros: ["Simple to understand: one number representing first-interaction wait time", "Captures a user's first impression of how responsive a page is", "Older versions of the web-vitals library can collect it (version 5 removed it)"],
        cons: ["Only measures the first interaction — misses slow interactions later in session", "Cannot be measured in the lab; Total Blocking Time is the usual lab proxy", "Replaced by INP, so it no longer counts toward Core Web Vitals"]
    },
    related: ["inp", "long-tasks", "performanceobserver", "event-loop-tasks", "lcp"],
    source: { title: "web.dev: First Input Delay (FID)", url: "https://web.dev/articles/fid" }
},

{
    id: "inp",
    term: "Interaction to Next Paint (INP)",
    tagline: "How long a page takes to respond to a user's slowest interactions",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .bar { animation: highlight 2s ease-in-out infinite; }
    @keyframes highlight { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
  </style>
  <rect x="10" y="80" width="15" height="15" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <rect x="30" y="70" width="15" height="25" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <rect x="50" y="50" width="15" height="45" rx="2" fill="var(--diagram-ink)" class="bar"/>
  <rect x="70" y="65" width="15" height="30" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <rect x="90" y="75" width="15" height="20" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <text x="57" y="42" font-size="6" fill="var(--diagram-ink)" text-anchor="middle">worst INP</text>
  <line x1="10" y1="95" x2="110" y2="95" stroke="var(--diagram-ink)" stroke-width="1.5"/>
  <text x="60" y="112" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">all interactions tracked</text>
</svg>`,
    definition: `Interaction to Next Paint measures the latency of every click, tap, and keyboard interaction during a page session, then reports the worst one (or near-worst, using the 98th percentile for pages with many interactions). It spans from the user's input event to the next frame that the browser shows — covering input delay, event handler execution, and rendering update time.\n\nINP replaced FID as a Core Web Vitals metric in March 2024. A good INP is 200ms or less; above 500ms is poor. Because INP covers the whole visit, it is a more reliable measure than FID of how responsive a page is overall.`,
    analogy: `A restaurant rated not on the speed of taking your order, but on the slowest moment across the entire meal — any sluggish response at any point in the visit affects the score.`,
    examples: [
        { title: "Slow click handler", text: "A button that triggers a synchronous filter and re-render of a large list can produce high INP because the main thread is blocked from painting until the filter completes." },
        { title: "Improving with scheduler", text: "Breaking the filter work into smaller chunks with scheduler.postTask() yields to the browser between chunks, which allows an intermediate paint and can reduce INP." }
    ],
    useCases: ["Core Web Vitals compliance (replaced FID March 2024)", "Identifying specific interactions that cause session-level jank", "Prioritising rendering work in complex SPAs"],
    tradeoffs: {
        pros: ["Covers the full session, not just first interaction", "Includes the time until the next frame appears, so it covers slow handlers and slow rendering", "Ignores one highest interaction for every 50, which limits outliers on busy pages"],
        cons: ["Harder to improve than FID — requires optimizing all slow interactions", "No single fix: may require code splitting, scheduler API, or React concurrent features", "Lab simulation is approximate; real user sessions vary widely"]
    },
    related: ["fid", "long-tasks", "performanceobserver", "scheduler-priorities", "concurrent-rendering", "event-loop-tasks"],
    source: { title: "web.dev: Interaction to Next Paint (INP)", url: "https://web.dev/articles/inp" }
},

{
    id: "cls",
    term: "Cumulative Layout Shift (CLS)",
    tagline: "A score measuring unexpected visual instability during page load and use",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .svg-shift { animation: shift 1.5s ease-in-out infinite alternate; }
    @keyframes shift { from { transform: translateY(0); } to { transform: translateY(20px); } }
  </style>
  <rect x="15" y="20" width="90" height="15" rx="3" fill="var(--diagram-ink)" opacity="0.5"/>
  <rect x="15" y="42" width="60" height="12" rx="3" fill="var(--diagram-ink)" opacity="0.5"/>
  <rect x="15" y="60" width="90" height="20" rx="3" fill="var(--diagram-ink)" class="svg-shift"/>
  <rect x="15" y="88" width="70" height="12" rx="3" fill="var(--diagram-ink)" opacity="0.3"/>
  <line x1="112" y1="60" x2="112" y2="80" stroke="var(--diagram-ink)" stroke-width="1.5" marker-end="url(#arr2)"/>
  <text x="60" y="112" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">unexpected shift</text>
</svg>`,
    definition: `Cumulative Layout Shift scores visual instability by finding the largest burst of unexpected layout shifts during the page's life. A burst, called a session window, lasts at most 5 seconds with gaps of less than 1 second between shifts. Each shift is scored as the product of the impact fraction (proportion of viewport affected) and the distance fraction (how far elements moved). Shifts within 500ms of a tap, click, or key press are excluded. Scrolling does not count as such input.\n\nCLS is a Core Web Vitals metric. A good score is 0.1 or less; above 0.25 is poor. Common causes include images and embeds without explicit dimensions, dynamically injected banners, web fonts causing FOUT that shifts text, and late-loading ads that push content down.`,
    analogy: `Reading a book where someone keeps quietly swapping pages beneath your finger while you read — your place jumps and you lose context, even if the content itself is unchanged.`,
    examples: [
        { title: "Image without dimensions", text: "An <img> without width and height attributes can cause a layout shift when it loads, because the browser may not reserve space for it during initial layout." },
        { title: "Late-injected cookie banner", text: "A cookie consent bar added at the top of the page after it loads can push the content down. The shift score depends on how much of the viewport is affected and how far the content moves." }
    ],
    useCases: ["Auditing e-commerce pages where late-loading product images cause shift", "Fixing ad slots that resize after initial render", "Diagnosing font-swap CLS from web font loading"],
    tradeoffs: {
        pros: ["Measurable in the field, and in the lab for shifts during page load", "Many causes are fixable with CSS (aspect-ratio, explicit dimensions, font-display: optional)", "Lighthouse flags specific elements contributing to CLS"],
        cons: ["Animated transforms that move content score 0 even if visually jarring", "The 500ms input grace window can mask real UX issues after interactions", "The score reports the worst burst, so a single bad ad can dominate an otherwise stable page"]
    },
    related: ["lcp", "inp", "performanceobserver", "layout-thrashing", "subpixel-rendering", "critical-rendering-path"],
    source: { title: "web.dev: Cumulative Layout Shift (CLS)", url: "https://web.dev/articles/cls" }
},

{
    id: "lcp",
    term: "Largest Contentful Paint (LCP)",
    tagline: "When the largest visible content element finishes rendering",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .reveal { animation: wipe 2s ease-in-out infinite; clip-path: inset(0 100% 0 0); }
    @keyframes wipe { 0% { clip-path: inset(0 100% 0 0); } 80%,100% { clip-path: inset(0 0% 0 0); } }
  </style>
  <rect x="10" y="10" width="100" height="70" rx="4" fill="var(--diagram-ink)" opacity="0.15"/>
  <rect x="10" y="10" width="100" height="70" rx="4" fill="var(--diagram-ink)" opacity="0.6" class="reveal"/>
  <text x="60" y="50" font-size="9" fill="white" text-anchor="middle">hero image</text>
  <rect x="10" y="88" width="60" height="8" rx="2" fill="var(--diagram-ink)" opacity="0.4"/>
  <rect x="10" y="100" width="40" height="8" rx="2" fill="var(--diagram-ink)" opacity="0.3"/>
</svg>`,
    definition: `Largest Contentful Paint marks the time when the largest image, video (poster or first frame), or block of text visible in the viewport finishes rendering. The browser continuously updates the LCP candidate as larger elements load; the final value is recorded when the user first interacts or the page is backgrounded. LCP is the Core Web Vitals metric for perceived load speed.\n\nA good LCP is 2.5 seconds or less; above 4 seconds is poor. Common causes of poor LCP include render-blocking resources delaying the critical path, server slow TTFB, unoptimised hero images, and client-side rendering requiring JavaScript execution before the element appears.`,
    analogy: `The moment a cinema screen is fully lit with the opening frame — everything before that is darkness and anticipation, and the audience judges how quickly the show started based on that moment.`,
    examples: [
        { title: "Hero image LCP", text: "A <img> hero photo above the fold is often the LCP element. Adding fetchpriority='high' can make the browser request it sooner. Preloading helps when only the CSS or JavaScript contains the image URL." },
        { title: "SSR vs CSR LCP", text: "A server-rendered page delivers the LCP element in initial HTML; a client-rendered equivalent must download, parse, and execute JavaScript before the element appears, which can increase LCP." }
    ],
    useCases: ["Core Web Vitals field score improvement for Google Search ranking", "Measuring impact of CDN or image optimisation changes on real users", "Comparing SSR and CSR rendering strategies for content-heavy pages"],
    tradeoffs: {
        pros: ["Approximates when the main content of a page becomes visible", "Measurable in both lab (Lighthouse) and field (CrUX)", "fetchpriority=high and preload <link> can reduce LCP resource delay"],
        cons: ["LCP candidate can change as page loads, making attribution complex", "Text-based LCP elements can be delayed by web fonts and render-blocking resources", "Client-side rendering can delay LCP when the main content needs JavaScript to appear"]
    },
    related: ["cls", "inp", "fid", "critical-rendering-path", "render-blocking", "performanceobserver", "streaming-ssr", "speculative-prerendering"],
    source: { title: "web.dev: Largest Contentful Paint (LCP)", url: "https://web.dev/articles/lcp" }
},

{
    id: "speculative-prerendering",
    term: "Speculative prerendering",
    tagline: "Pre-loading and pre-rendering the next page before the user navigates",
    category: "performance",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <style>
    .ghost { animation: fade 2s ease-in-out infinite alternate; }
    @keyframes fade { from { opacity: 0.15; } to { opacity: 0.55; } }
  </style>
  <rect x="10" y="20" width="45" height="70" rx="4" fill="var(--diagram-ink)"/>
  <text x="32" y="58" font-size="7" fill="white" text-anchor="middle">current</text>
  <rect x="65" y="20" width="45" height="70" rx="4" fill="var(--diagram-ink)" class="ghost"/>
  <text x="87" y="58" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">next page</text>
  <line x1="55" y1="55" x2="65" y2="55" stroke="var(--diagram-ink)" stroke-width="2" stroke-dasharray="3,2"/>
  <polygon points="63,51 63,59 70,55" fill="var(--diagram-ink)"/>
</svg>`,
    definition: `Speculative prerendering uses the browser's Speculation Rules API to fully load and render a likely next page in a hidden browsing context before the user clicks. When the user does navigate, the prerendered page can appear almost instantly.\n\nThe Speculation Rules API (Chrome 109+) is designed to replace the deprecated link rel=prerender with a JSON-based rule set that supports eagerness levels (immediate, eager, moderate, conservative; Chrome 121+) and URL matching. Unlike prefetch, which only downloads resources, prerender executes JavaScript and renders the page in advance, so keep it for pages that the user is highly likely to visit.`,
    analogy: `A hotel that has your room completely made up and your preferred temperature set before you even check in, based on your booking history — you walk in and it's immediately ready.`,
    examples: [
        { title: "Speculation Rules for search results", text: "On a site's own search page, a rule that prerenders a result on hover can make that page appear almost instantly. By default, only pages on the same origin can be prerendered." },
        { title: "Eager prerender for single next step", text: "A multi-step checkout where 95% of users proceed to the next step is a good candidate for eager prerender, as long as loading the next step early does not change an order or other data." }
    ],
    useCases: ["E-commerce product pages linked from a category listing", "Documentation sites with strong sequential reading patterns", "Single-funnel flows like onboarding or checkout"],
    tradeoffs: {
        pros: ["Can make predicted pages load almost instantly", "Speculation Rules API supports fine-grained eagerness and URL matching", "A page that is still prerendering at the click keeps its head start"],
        cons: ["Wastes bandwidth and CPU if the user doesn't navigate to the prerendered page", "JavaScript runs in the hidden context — analytics and side effects must handle prerender activation", "Full prerender works only in Chrome, Edge, and other Chromium browsers (as of December 2026). Safari 27.3 supports speculation rules for prefetch only"]
    },
    related: ["critical-rendering-path", "render-blocking", "lcp", "preload-prefetch-preconnect", "service-worker-lifecycle"],
    source: { title: "Chrome for Developers: Prerender pages in Chrome", url: "https://developer.chrome.com/docs/web-platform/prerender-pages" }
},
// ── Bundling & modules (5) ──────────────────────────────────────────────────

{
    id: "tree-shaking",
    term: "Tree shaking internals",
    tagline: "Removing dead exports from a bundle at build time",
    category: "bundling",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes shake{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}</style><g style="transform-origin:60px 60px;animation:shake 2s ease-in-out infinite"><polygon points="60,12 90,55 75,55 88,85 65,85 65,108 55,108 55,85 32,85 45,55 30,55" fill="var(--diagram-ink)" opacity="0.85"/><line x1="38" y1="42" x2="25" y2="30" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.5"/><line x1="82" y1="42" x2="95" y2="30" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.5"/><circle cx="22" cy="27" r="5" fill="var(--diagram-ink)" opacity="0.4"/><circle cx="98" cy="27" r="5" fill="var(--diagram-ink)" opacity="0.4"/></g></svg>`,
    definition: `Tree shaking is a dead-code elimination technique used by bundlers like Rollup and webpack to remove exports that are never imported anywhere in the application. It relies on the static structure of ES modules — \`import\` and \`export\` statements must appear at the top level, which lets the bundler build a complete dependency graph before executing any code.\n\nTree shaking works best when modules are written as ES modules rather than CommonJS and their exports are not accessed dynamically. Marking a package as side-effect-free (via \`"sideEffects": false\` in package.json) is an optional hint that lets the bundler skip whole unused files. webpack marks unused exports, and a minifier such as Terser then strips them. Rollup leaves unused code out of the bundle itself. CommonJS and dynamic property access limit this analysis, although webpack 5 can remove some unused CommonJS exports.`,
    analogy: `It's like shaking a real tree — only the leaves that aren't firmly attached fall off. Dead exports are the loose leaves: if nothing holds onto them (imports them), they drop out of the final bundle. Leaves with strong connections (actual usages) stay attached.`,
    examples: [
        { title: "Named export elimination", text: "A utility library exports 40 helpers but your app only imports 3. With proper ES module authoring and sideEffects:false, a production build can leave out the other 37, apart from any code that your 3 functions need." },
        { title: "CommonJS limits tree shaking", text: "Importing from a CJS module like `const _ = require('lodash')` usually bundles the entire library because bundlers often can't determine which properties are used at runtime." }
    ],
    useCases: [
        "Reducing bundle size when using large utility libraries with named exports",
        "Library authoring — shipping ES module builds so consumers can tree-shake your code",
        "Auditing dead code in a codebase by checking what a bundler eliminates"
    ],
    tradeoffs: {
        pros: [
            "Can dramatically shrink bundle size with minimal developer effort",
            "webpack turns it on by default in production mode",
            "Combines well with code splitting for further size reduction"
        ],
        cons: [
            "Files with side effects (polyfills, imported CSS) can be dropped by mistake if a package wrongly declares sideEffects: false",
            "CommonJS packages limit what a bundler can remove",
            "Dynamic access patterns like `obj[key]` can prevent the static analysis that tree shaking needs"
        ]
    },
    related: ["code-splitting", "dynamic-import", "module-federation"],
    source: { title: "webpack: Tree shaking", url: "https://webpack.js.org/guides/tree-shaking/" }
},

{
    id: "code-splitting",
    term: "Code splitting strategies",
    tagline: "Dividing a bundle into chunks loaded on demand",
    category: "bundling",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes split{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}@keyframes splitL{0%,100%{transform:translateX(0)}50%{transform:translateX(-8px)}}</style><rect x="20" y="20" width="80" height="30" rx="4" fill="var(--diagram-ink)" opacity="0.8"/><rect x="20" y="65" width="36" height="22" rx="4" fill="var(--diagram-ink)" opacity="0.7" style="transform-origin:38px 76px;animation:splitL 2s ease-in-out infinite"/><rect x="64" y="65" width="36" height="22" rx="4" fill="var(--diagram-ink)" opacity="0.7" style="transform-origin:82px 76px;animation:split 2s ease-in-out infinite"/><rect x="20" y="95" width="16" height="14" rx="3" fill="var(--diagram-ink)" opacity="0.5" style="transform-origin:28px 102px;animation:splitL 2s ease-in-out infinite"/><rect x="40" y="95" width="16" height="14" rx="3" fill="var(--diagram-ink)" opacity="0.5" style="transform-origin:48px 102px;animation:splitL 2.2s ease-in-out infinite"/><rect x="64" y="95" width="16" height="14" rx="3" fill="var(--diagram-ink)" opacity="0.5" style="transform-origin:72px 102px;animation:split 2s ease-in-out infinite"/><rect x="84" y="95" width="16" height="14" rx="3" fill="var(--diagram-ink)" opacity="0.5" style="transform-origin:92px 102px;animation:split 2.2s ease-in-out infinite"/></svg>`,
    definition: `Code splitting breaks a monolithic JavaScript bundle into smaller chunks that can be loaded independently. The browser can load the code for the first view first and fetch the rest later, which can reduce initial parse and execution time. Bundlers support several splitting strategies: route-based (a chunk per page), component-based (lazy-load heavy UI), and vendor splitting (third-party libraries in a separate long-cached chunk).\n\nEffective splitting requires understanding the dependency graph. Splitting too aggressively can create chains of requests; splitting too coarsely wastes the gain. Frameworks such as Next.js and React Router can split code by route automatically; component-level splitting is done manually with \`React.lazy\` or equivalent. Preloading adjacent route chunks on hover can hide the delay of lazy loading.`,
    analogy: `Think of a restaurant menu split into sections — appetizers, mains, desserts. You don't need to read the dessert section to order a starter. Code splitting lets the browser fetch only the "section" it needs right now, then grab others when the user navigates there.`,
    examples: [
        { title: "Route-based splitting in Next.js", text: "Next.js automatically splits client code by route. Opening /dashboard loads the code for that route. Next.js can also prefetch /settings in the background when a link to it enters the viewport." },
        { title: "Heavy component lazy loading", text: "A rich text editor imported via React.lazy loads its chunk only when the user opens an editor pane. The landing page parse time drops because the editor's dependencies do not load on the initial visit." }
    ],
    useCases: [
        "Improving initial load time for large single-page applications",
        "Separating rarely-visited admin or settings pages from the critical path",
        "Isolating third-party vendor libraries into a separately-cached chunk"
    ],
    tradeoffs: {
        pros: [
            "Reduces initial bundle parse and execution time",
            "Enables parallel chunk downloads in HTTP/2 environments",
            "Vendor chunks can stay cached when only the app code changes"
        ],
        cons: [
            "Too many small chunks can increase request overhead, especially on HTTP/1.1",
            "Lazy-loaded chunks can cause a visible delay, which prefetching can reduce",
            "Chunk boundary decisions require ongoing tuning as the app grows"
        ]
    },
    related: ["tree-shaking", "dynamic-import", "render-blocking", "preload-prefetch-preconnect"],
    source: { title: "webpack: Code splitting", url: "https://webpack.js.org/guides/code-splitting/" }
},

{
    id: "dynamic-import",
    term: "Dynamic import chunking",
    tagline: "Using import() to load modules at runtime and control chunk boundaries",
    category: "bundling",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes drop{0%{transform:translateY(-18px);opacity:0}60%{opacity:1}100%{transform:translateY(0);opacity:1}}</style><rect x="30" y="65" width="60" height="40" rx="5" fill="var(--diagram-ink)" opacity="0.75"/><rect x="42" y="75" width="36" height="6" rx="2" fill="var(--diagram-ink)" opacity="0.35"/><rect x="42" y="87" width="24" height="6" rx="2" fill="var(--diagram-ink)" opacity="0.35"/><g style="animation:drop 2s ease-in-out infinite"><polygon points="60,15 72,38 66,38 66,58 54,58 54,38 48,38" fill="var(--diagram-ink)" opacity="0.9"/></g></svg>`,
    definition: `The dynamic \`import()\` expression is JavaScript syntax that returns a Promise resolving to a module's exports. Unlike static \`import\` declarations, it can appear anywhere in code and accept runtime-computed paths, although bundlers need part of the path to be fixed. Bundlers detect \`import()\` calls and usually put the imported module in a separate chunk, which the browser normally fetches when that call executes. Dependencies that other code also uses can go in a shared chunk.\n\nThe chunk boundary is implicit — the module you name inside \`import()\` usually starts a new chunk. Bundler magic comments like \`/* webpackChunkName: "editor" */\` and \`/* @vite-ignore */\` let you name chunks or suppress warnings. A partly dynamic path, such as a folder name plus a variable, makes webpack include every file that could match. By default each file gets its own chunk. Calling \`import()\` for many of them in a loop can cause many network requests.`,
    analogy: `It's like ordering a book from a library rather than carrying the whole library in your bag. You walk in with just what you need, and only retrieve the specific volume when you're ready to read it. The library (bundler) already split the collection into individual books (chunks) so retrieval is fast.`,
    examples: [
        { title: "React.lazy under the hood", text: "React.lazy(() => import('./HeavyChart')) wraps the dynamic import in a Suspense-aware wrapper. The bundler normally splits HeavyChart into a separate chunk, and React asks for it when the component first renders." },
        { title: "Conditional feature loading", text: "A map feature only used by logged-in users can be loaded with `if (user.hasMapAccess) { const { Map } = await import('./MapFeature') }` — anonymous visitors never download map code." }
    ],
    useCases: [
        "Lazy-loading heavy UI components that are not needed on initial render",
        "Loading polyfills conditionally only for browsers that need them",
        "Feature-flagging large modules so only eligible users pay the download cost"
    ],
    tradeoffs: {
        pros: [
            "Natively supported in modern browsers — no bundler required for the split itself",
            "Precise control over exactly when a module loads",
            "Works well with Suspense and loading-state patterns"
        ],
        cons: [
            "Can create a chain of network requests if the trigger is itself inside a lazy-loaded component",
            "A fully dynamic path in import() stops a bundler from finding the files to include",
            "Each split point can add a network request when the chunk is not cached"
        ]
    },
    related: ["code-splitting", "tree-shaking", "render-blocking", "preload-prefetch-preconnect", "suspense-boundaries"],
    source: { title: "MDN: import()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import" }
},

{
    id: "module-federation",
    term: "Module federation",
    tagline: "Sharing live code between separately deployed JavaScript applications at runtime",
    category: "bundling",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes pulse{0%,100%{r:5}50%{r:7}}</style><circle cx="60" cy="60" r="10" fill="var(--diagram-ink)" opacity="0.9"/><circle cx="20" cy="30" r="8" fill="var(--diagram-ink)" opacity="0.7"/><circle cx="100" cy="30" r="8" fill="var(--diagram-ink)" opacity="0.7"/><circle cx="20" cy="90" r="8" fill="var(--diagram-ink)" opacity="0.7"/><circle cx="100" cy="90" r="8" fill="var(--diagram-ink)" opacity="0.7"/><line x1="28" y1="35" x2="52" y2="54" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.5"/><line x1="92" y1="35" x2="68" y2="54" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.5"/><line x1="28" y1="85" x2="52" y2="66" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.5"/><line x1="92" y1="85" x2="68" y2="66" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.5"/><circle cx="60" cy="60" r="5" fill="var(--diagram-ink)" style="animation:pulse 2s ease-in-out infinite"/></svg>`,
    definition: `Module Federation, introduced in webpack 5, allows independently deployed JavaScript applications to expose and consume each other's modules at runtime. Each app declares the modules it offers (exposes), the other apps it loads from (remotes), and the libraries it shares (shared). The consuming app fetches those chunks directly from the provider's CDN or server — no re-bundling required. This makes it possible to update a shared component in one app without redeploying all consumers.\n\nFederation is one way to build micro-frontends. Shared dependencies (like React) can be declared as singletons so that the apps run one shared copy, although incompatible versions can still cause warnings or errors. The main challenge is version negotiation: mismatched shared library versions can silently load two copies or throw at runtime if strict version ranges are configured.`,
    analogy: `It's like a network of stores that share a common stockroom. Each store manages its own storefront, but they all pull certain products from the same central warehouse rather than stocking their own copies. Restocking the warehouse updates every store simultaneously.`,
    examples: [
        { title: "Shared design system", text: "A company's header and nav component is maintained in one repo, exposed as a federated module, and consumed by five separate product apps. When the team deploys a new version of the nav, the other apps load it at runtime without being redeployed." },
        { title: "Independent team deploys", text: "A checkout app team deploys their widget independently and exposes it as a remote. The shell app fetches the checkout chunk at runtime — teams ship on their own schedules without rebuilding the shell app." }
    ],
    useCases: [
        "Micro-frontend architectures where teams deploy independently",
        "Sharing a design system or component library across multiple apps without npm publish cycles",
        "A/B testing different implementations of a module served from different remotes"
    ],
    tradeoffs: {
        pros: [
            "Enables true independent deployment for different parts of a large frontend",
            "Shared singletons let the apps use one running copy of React or another framework",
            "No need to republish npm packages to propagate shared component updates"
        ],
        cons: [
            "Runtime errors can occur if a remote is unavailable or returns an incompatible module",
            "Version mismatches in shared dependencies are subtle and hard to debug",
            "Increases operational complexity — each remote is now a runtime dependency"
        ]
    },
    related: ["code-splitting", "dynamic-import", "micro-frontends", "tree-shaking"],
    source: { title: "webpack: Module Federation", url: "https://webpack.js.org/concepts/module-federation/" }
},

{
    id: "webassembly",
    term: "WebAssembly integration",
    tagline: "Running near-native binary code in the browser alongside JavaScript",
    category: "bundling",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes scan{0%{transform:translateY(0)}50%{transform:translateY(50px)}100%{transform:translateY(0)}}</style><rect x="18" y="18" width="84" height="84" rx="6" fill="none" stroke="var(--diagram-ink)" stroke-width="4" opacity="0.7"/><text x="28" y="52" font-family="monospace" font-size="13" fill="var(--diagram-ink)" opacity="0.9">01 10</text><text x="28" y="68" font-family="monospace" font-size="13" fill="var(--diagram-ink)" opacity="0.9">11 00</text><text x="28" y="84" font-family="monospace" font-size="13" fill="var(--diagram-ink)" opacity="0.9">10 01</text><rect x="18" y="18" width="84" height="6" rx="3" fill="var(--diagram-ink)" opacity="0.35" style="animation:scan 3s ease-in-out infinite"/></svg>`,
    definition: `WebAssembly (Wasm) is a binary instruction format that browsers execute at near-native speed inside a sandboxed virtual machine. Code written in C, C++, Rust, Go, or other compiled languages is compiled to a \`.wasm\` binary, which the browser loads via the \`WebAssembly\` JS API. Loading it directly with \`<script type="module">\` does not yet work in all major browsers. Wasm modules export functions that JavaScript can call directly, and vice versa.\n\nIntegrating Wasm into a frontend build requires a toolchain step (Emscripten for C/C++, wasm-pack for Rust) to produce the \`.wasm\` file, often with a JS file that loads it. Modern bundlers like webpack and Vite treat \`.wasm\` as a module type and handle the async instantiation. The performance gain is most pronounced for CPU-bound tasks — image processing, codecs, cryptography, physics simulations — but Wasm has no direct DOM access and must call JS to change the page. The two sides exchange data through function calls and shared linear memory.`,
    analogy: `It's like hiring a specialist contractor for a task your general crew isn't fast at. JavaScript handles the overall project coordination, but when you need a wall drilled through concrete, the Wasm specialist does that part in a fraction of the time.`,
    examples: [
        { title: "Image codec in the browser", text: "Squoosh uses a Wasm-compiled image encoder to run AVIF and WebP compression in the browser, without sending the image to a server." },
        { title: "Rust-powered parser", text: "A markdown editor can compile its parsing and syntax-highlighting logic from Rust to Wasm via wasm-pack, then call it from JavaScript as the user types." }
    ],
    useCases: [
        "CPU-intensive tasks: image/video processing, audio codecs, compression, cryptography",
        "Porting existing native libraries (FFmpeg, SQLite, OpenCV) to run in the browser",
        "Game engines and physics simulations that need heavy computation"
    ],
    tradeoffs: {
        pros: [
            "Executes at near-native speed for compute-bound workloads",
            "Sandboxed — no direct filesystem or OS access beyond what JS grants it",
            "Language-agnostic: reuse existing C/C++/Rust libraries without rewriting in JS"
        ],
        cons: [
            "No direct DOM access — all UI interaction must go through a JS bridge, adding overhead",
            "The binary format is hard to read, so debugging the original source needs debug information and browser tools",
            "Toolchain complexity is high; build times grow with large native codebases"
        ]
    },
    related: ["code-splitting", "dynamic-import", "offscreencanvas", "workers-vs-service-workers"],
    source: { title: "MDN: WebAssembly concepts", url: "https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Concepts" }
},

// ── Data & caching (14) ─────────────────────────────────────────────────────

{
    id: "indexeddb",
    term: "IndexedDB",
    tagline: "A low-level transactional key-value store built into the browser",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes stack{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}</style><ellipse cx="60" cy="32" rx="38" ry="12" fill="var(--diagram-ink)" opacity="0.8"/><rect x="22" y="32" width="76" height="18" fill="var(--diagram-ink)" opacity="0.65"/><ellipse cx="60" cy="50" rx="38" ry="12" fill="var(--diagram-ink)" opacity="0.65"/><rect x="22" y="50" width="76" height="18" fill="var(--diagram-ink)" opacity="0.5"/><ellipse cx="60" cy="68" rx="38" ry="12" fill="var(--diagram-ink)" opacity="0.5"/><rect x="22" y="68" width="76" height="18" fill="var(--diagram-ink)" opacity="0.35"/><ellipse cx="60" cy="86" rx="38" ry="12" fill="var(--diagram-ink)" opacity="0.35" style="animation:stack 2s ease-in-out infinite"/></svg>`,
    definition: `IndexedDB is a browser-native object store for structured data. Unlike localStorage, it holds many kinds of JavaScript values (including Blobs and ArrayBuffers), supports indexes for fast queries, and runs every read and write inside a transaction. Storage limits are large but differ by browser. Chrome, Edge, and Safari allow one site up to about 60% of total disk size. Firefox allows 10% or 10 GiB by default, whichever is smaller. This makes it suitable for caching API responses, storing user-generated content, and enabling offline-first apps.\n\nMost IndexedDB operations are asynchronous and report results through events in the raw API, which makes it verbose. Libraries like Dexie.js or idb provide Promise-based wrappers. Schema migrations happen through the \`onupgradeneeded\` event, which fires when the database is created or its version number increases. Failing to handle version upgrades correctly can leave users unable to open the database after an app update.`,
    analogy: `Think of IndexedDB as a filing cabinet inside the browser. Each drawer (object store) holds folders (records) you can label with indexes for quick retrieval. Unlike a sticky note (localStorage), the cabinet can hold whole documents, photos, and binary files.`,
    examples: [
        { title: "Offline document cache", text: "A note-taking app stores all notes in IndexedDB on every save. When the user opens the app offline, it reads directly from the local store and queues sync operations for when connectivity returns." },
        { title: "Large dataset pagination", text: "A data tool caches a 50MB JSON dataset in IndexedDB after the first fetch. Later sessions can query the local copy without downloading the dataset again." }
    ],
    useCases: [
        "Offline-first applications that need to persist structured data between sessions",
        "Caching large API payloads or binary assets (images, PDFs) to avoid repeat fetches",
        "Storing user preferences, draft content, or form state that survives page reload"
    ],
    tradeoffs: {
        pros: [
            "Large storage quota with support for binary data and complex object types",
            "Transactional — concurrent reads/writes are safe and consistent",
            "Available in workers, enabling background sync without blocking the main thread"
        ],
        cons: [
            "Raw API is verbose and callback-heavy; a wrapper library makes it easier to use",
            "Each origin has its own databases, so one subdomain cannot directly read the data of another",
            "Schema migrations require careful versioning or users may lose their local data"
        ]
    },
    related: ["service-worker-lifecycle", "cache-invalidation", "offline-conflict", "stale-while-revalidate"],
    source: { title: "MDN: IndexedDB API", url: "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API" }
},

{
    id: "service-worker-lifecycle",
    term: "Service worker lifecycle traps",
    tagline: "How the install, activate, and fetch steps can cause bugs",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}</style><circle cx="60" cy="60" r="28" fill="none" stroke="var(--diagram-ink)" stroke-width="5" opacity="0.7" stroke-dasharray="44 44" style="animation:spin 4s linear infinite;transform-origin:60px 60px"/><circle cx="60" cy="60" r="12" fill="var(--diagram-ink)" opacity="0.8"/><circle cx="60" cy="32" r="6" fill="var(--diagram-ink)" opacity="0.9"/><circle cx="83" cy="74" r="6" fill="var(--diagram-ink)" opacity="0.9"/><circle cx="37" cy="74" r="6" fill="var(--diagram-ink)" opacity="0.9"/></svg>`,
    definition: `A service worker installs, then activates, and can then intercept fetches. One trap is the waiting state — a new service worker installs but normally won't activate until every tab that uses the old worker is closed or has moved to a page that the old worker does not control. Calling \`self.skipWaiting()\` in the install event bypasses this, but can cause a client running old app code to receive responses cached by new worker logic.\n\nA second trap is stale cache on activation: the activate phase is the correct place to delete old caches (not install), because other open tabs may still need the old cache until they reload. A third trap is scope — a worker registered at \`/admin/sw.js\` only controls pages under \`/admin/\` by default. It can intercept any request that those pages make, but it does not see the files that pages outside its scope load, and the browser shows no error.`,
    analogy: `It's like rotating security guards at a building. The new guard (install) arrives and waits in the lobby. The old guard stays on duty until all visitors from their shift leave. Only then does the new guard take over (activate) and change the access rules.`,
    examples: [
        { title: "skipWaiting mismatch", text: "An app deploys a new worker that changes cache key prefixes. Using skipWaiting activates it immediately, but tabs still running old HTML request cached assets under old keys — they can get cache misses and broken pages until reloaded." },
        { title: "Cache cleanup timing", text: "Deleting old caches in the install phase can make active tabs lose their cached assets mid-session. Moving the cleanup to activate ensures old caches persist until the new worker fully takes control." }
    ],
    useCases: [
        "Offline-first PWAs that need to serve cached assets when the network is unavailable",
        "Background sync: queuing failed requests while offline and replaying them on reconnect (not supported in Safari or Firefox)",
        "Push notifications: keeping the worker registered to receive push events even when the app is closed"
    ],
    tradeoffs: {
        pros: [
            "Full control over request interception, caching strategy, and offline fallbacks",
            "Runs in a separate thread — caching logic never blocks the main thread",
            "Can receive push notifications when the app is closed, and supports background sync in some browsers"
        ],
        cons: [
            "Lifecycle complexity is high — waiting, claiming, and scope bugs are easy to introduce silently",
            "Requires HTTPS (or localhost) — can't be tested over plain HTTP in production",
            "Bugs can be hard to reproduce, because visitors may have different worker versions installed"
        ]
    },
    related: ["cache-invalidation", "stale-while-revalidate", "indexeddb", "offline-conflict", "workers-vs-service-workers"],
    source: { title: "web.dev: The service worker lifecycle", url: "https://web.dev/articles/service-worker-lifecycle" }
},

{
    id: "cache-invalidation",
    term: "Cache invalidation strategies",
    tagline: "Deciding when cached data is stale enough to discard or refresh",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes cross{0%,100%{opacity:1}50%{opacity:0.3}}</style><rect x="20" y="25" width="80" height="55" rx="6" fill="var(--diagram-ink)" opacity="0.6"/><rect x="30" y="35" width="60" height="8" rx="3" fill="var(--diagram-ink)" opacity="0.35"/><rect x="30" y="49" width="40" height="8" rx="3" fill="var(--diagram-ink)" opacity="0.35"/><line x1="75" y1="65" x2="100" y2="95" stroke="var(--diagram-ink)" stroke-width="5" stroke-linecap="round" opacity="0.8" style="animation:cross 2s ease-in-out infinite"/><line x1="100" y1="65" x2="75" y2="95" stroke="var(--diagram-ink)" stroke-width="5" stroke-linecap="round" opacity="0.8" style="animation:cross 2s ease-in-out infinite"/></svg>`,
    definition: `Cache invalidation decides when a stored response should be considered stale and replaced. The main strategies are: time-based expiry (TTL), where the cache treats entries as stale after a fixed duration; event-based invalidation, where a mutation explicitly purges related cache keys; and versioned URLs, where changing the URL (with a content hash) means that updated pages stop asking for the old entry, so nobody has to delete it. Each strategy has different consistency guarantees and operational overhead.\n\nPurging by key is simple but requires knowing exactly which keys a mutation affects — hard in systems with complex dependencies. Versioned URLs suit files that do not change, but they rarely suit API responses, which usually need a fixed URL. Stale-while-revalidate blends TTL and freshness by serving the stale entry immediately while fetching a replacement in the background.`,
    analogy: `Imagine a whiteboard full of last week's meeting notes. Time-based expiry is erasing the board every Friday. Event-based invalidation is erasing specific notes the moment a decision changes. Versioned URLs are writing the meeting date on each note — the old notes don't vanish, they're just never referenced again.`,
    examples: [
        { title: "Content-hash asset URLs", text: "Webpack can add a content hash to bundle filenames (`main.a3f9c2.js`) through its `[contenthash]` setting. CDNs can cache these files for a year with `Cache-Control: max-age=31536000, immutable` — a changed file gets a new hash, so updated pages request a new URL without any purge." },
        { title: "Mutation-triggered purge", text: "A CMS API clears the Redis cache key `page:/blog/post-slug` when a post is published. The next request goes to the origin, and the cache stores the fresh response." }
    ],
    useCases: [
        "Static asset delivery — content-hash URLs with immutable cache headers",
        "API response caching — TTL or ETag-based revalidation to balance freshness and performance",
        "Full-page CDN caching — event-driven purge on publish to serve stale content rarely"
    ],
    tradeoffs: {
        pros: [
            "Correct invalidation reduces stale data and keeps the speed of a cache",
            "Immutable versioned URLs allow very long CDN TTLs, which reduces origin load",
            "Event-driven invalidation can replace stale data soon after it changes"
        ],
        cons: [
            "Key dependency tracking is error-prone — missing one key causes stale data bugs",
            "TTL-based strategies can serve outdated data until the TTL ends",
            "Purging a CDN does not clear copies in browsers or service workers"
        ]
    },
    related: ["stale-while-revalidate", "etag-cache-control", "service-worker-lifecycle", "indexeddb"],
    source: { title: "MDN: HTTP caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching" }
},

{
    id: "stale-while-revalidate",
    term: "Stale-while-revalidate",
    tagline: "Serve a cached response immediately while fetching a fresh one in the background",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes refresh{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}</style><rect x="22" y="42" width="52" height="36" rx="5" fill="var(--diagram-ink)" opacity="0.8"/><rect x="30" y="50" width="36" height="6" rx="2" fill="var(--diagram-ink)" opacity="0.35"/><rect x="30" y="62" width="22" height="6" rx="2" fill="var(--diagram-ink)" opacity="0.35"/><path d="M88,38 A20,20 0 1 1 68,58" fill="none" stroke="var(--diagram-ink)" stroke-width="4" stroke-linecap="round" opacity="0.7" style="transform-origin:88px 58px;animation:refresh 3s linear infinite"/><polygon points="88,34 82,44 94,44" fill="var(--diagram-ink)" opacity="0.7"/></svg>`,
    definition: `Stale-while-revalidate (SWR) is a caching strategy where the cache returns the stored response immediately — even if it is past its freshness threshold — and simultaneously issues a background request to fetch a new version. When the fresh response arrives, the cache updates for the next request. The reader may see older data but does not wait for the new copy.\n\nIt is expressed in HTTP headers as \`Cache-Control: max-age=60, stale-while-revalidate=300\`, meaning the browser treats responses as fresh for 60 seconds, serves stale responses for up to 5 more minutes while revalidating in the background, and only blocks on a network request after 6 minutes. The SWR data-fetching library takes its name from the pattern. SWR and React Query (now TanStack Query) both apply it to client-side API requests.`,
    analogy: `It's like a newspaper delivered to your door each morning. You read yesterday's edition immediately while today's is still being printed. By the time you'd normally feel the information gap, the fresh edition has arrived — and you never had to wait at the door.`,
    examples: [
        { title: "HTTP cache header", text: "A news site serves article lists with `Cache-Control: max-age=30, stale-while-revalidate=86400`. Cached copies up to 30 seconds old count as fresh. For the next 24 hours, a reader can get an older copy at once while the cache fetches a new one, so the first visitor after a quiet period may see an old list." },
        { title: "React Query default behavior", text: "React Query's `staleTime` defaults to 0, and `gcTime` (called `cacheTime` before version 5) defaults to 5 minutes. Navigating back within those 5 minutes shows the old data at once while refetching silently — the UI updates when the fresh data resolves." }
    ],
    useCases: [
        "Content that changes periodically but where showing data seconds out of date is acceptable",
        "Client-side data fetching libraries (SWR, React Query) for fast perceived navigation",
        "CDN configurations for frequently-read, rarely-updated API endpoints"
    ],
    tradeoffs: {
        pros: [
            "Hides latency: users get an immediate response while a cached copy is inside the allowed window",
            "Background revalidation updates the data without blocking the user",
            "Simple to configure via a single Cache-Control directive"
        ],
        cons: [
            "Users may act on stale data during the revalidation window (e.g., see an old price)",
            "Background requests still consume server and network resources",
            "Not suitable for data requiring strict consistency (financial balances, inventory)"
        ]
    },
    related: ["cache-invalidation", "etag-cache-control", "service-worker-lifecycle", "offline-conflict"],
    source: { title: "RFC 5861: HTTP Cache-Control extensions for stale content", url: "https://datatracker.ietf.org/doc/html/rfc5861" }
},

{
    id: "etag-cache-control",
    term: "ETag vs Cache-Control",
    tagline: "The two independent axes of HTTP caching: when to reuse vs. how to revalidate",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}</style><rect x="15" y="25" width="40" height="30" rx="5" fill="var(--diagram-ink)" opacity="0.8"/><text x="24" y="46" font-family="monospace" font-size="11" fill="white" opacity="0.9">ETag</text><rect x="65" y="25" width="40" height="30" rx="5" fill="var(--diagram-ink)" opacity="0.6"/><text x="68" y="46" font-family="monospace" font-size="9" fill="white" opacity="0.9">Cache-C</text><line x1="55" y1="40" x2="65" y2="40" stroke="var(--diagram-ink)" stroke-width="2" stroke-dasharray="4 2" opacity="0.6"/><rect x="30" y="72" width="60" height="26" rx="5" fill="var(--diagram-ink)" opacity="0.45"/><text x="38" y="90" font-family="monospace" font-size="10" fill="white" opacity="0.85">304 / 200</text><line x1="35" y1="55" x2="48" y2="72" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.5" style="animation:blink 2s ease-in-out infinite"/><line x1="85" y1="55" x2="72" y2="72" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.5" style="animation:blink 2s ease-in-out infinite"/></svg>`,
    definition: `Cache-Control headers tell the browser and CDN how long a response may be reused without contacting the origin (\`max-age\`), whether it may be shared across users (\`public\` / \`private\`), and whether it should never be stored (\`no-store\`). ETags are a separate mechanism for conditional revalidation: the server attaches an identifier for that version of the response, often a hash of the content; on subsequent requests the browser sends \`If-None-Match: <etag>\` and the server returns 304 Not Modified if the content hasn't changed, saving response body transfer.\n\nThey operate independently. Cache-Control answers "should I even ask?" ETags answer "if I ask, did anything change?" One useful combination is a short \`max-age\` for freshness control paired with an ETag so revalidation only transfers the body when it actually changed.`,
    analogy: `Cache-Control is the expiry date printed on food packaging — it tells you whether to bother checking. An ETag is like sniffing the food once the date has passed. If it still smells the same, you get a 304: "still good, don't send a new carton."`,
    examples: [
        { title: "API response freshness", text: "A user profile endpoint sets `Cache-Control: private, max-age=300` with an ETag. Within 5 minutes, the browser reuses the cached response. After 5 minutes, it sends `If-None-Match` — if the profile unchanged, the server returns 304 and the browser reuses the cached body, saving bandwidth." },
        { title: "Immutable static assets", text: "Content-hashed CSS and JS files are served with `Cache-Control: public, max-age=31536000, immutable`. An ETag adds little here, because the URL changes when the content changes." }
    ],
    useCases: [
        "API responses where reducing bandwidth on unchanged data matters more than reducing latency",
        "HTML pages that change often, where a quick check can avoid downloading an unchanged page",
        "Server-side rendered pages on CDNs where stale-while-revalidate and ETags work together"
    ],
    tradeoffs: {
        pros: [
            "304 responses save response body bandwidth when content is unchanged",
            "Cache-Control's max-age lets a cache reuse a fresh response without contacting the server",
            "Combined, they can reduce both bandwidth and waiting time"
        ],
        cons: [
            "Hashing content to make an ETag adds work on the server",
            "Personalized responses can leak to other users through shared caches unless they are marked `private` or `no-store`",
            "CDN and browser caches may interpret Cache-Control directives differently"
        ]
    },
    related: ["cache-invalidation", "stale-while-revalidate", "http3-quic", "preload-prefetch-preconnect"],
    source: { title: "MDN: HTTP caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching" }
},

{
    id: "http3-quic",
    term: "HTTP/3 and QUIC",
    tagline: "The version of HTTP that uses QUIC over UDP to reduce stalls from lost packets",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes flow{0%{stroke-dashoffset:40}100%{stroke-dashoffset:0}}</style><line x1="15" y1="35" x2="105" y2="35" stroke="var(--diagram-ink)" stroke-width="3" stroke-dasharray="8 4" opacity="0.9" style="animation:flow 1.2s linear infinite"/><line x1="15" y1="55" x2="105" y2="55" stroke="var(--diagram-ink)" stroke-width="3" stroke-dasharray="8 4" opacity="0.7" style="animation:flow 1.5s linear infinite"/><line x1="15" y1="75" x2="105" y2="75" stroke="var(--diagram-ink)" stroke-width="3" stroke-dasharray="8 4" opacity="0.5" style="animation:flow 1.8s linear infinite"/><circle cx="15" cy="35" r="5" fill="var(--diagram-ink)" opacity="0.9"/><circle cx="15" cy="55" r="5" fill="var(--diagram-ink)" opacity="0.7"/><circle cx="15" cy="75" r="5" fill="var(--diagram-ink)" opacity="0.5"/><circle cx="105" cy="35" r="5" fill="var(--diagram-ink)" opacity="0.9"/><circle cx="105" cy="55" r="5" fill="var(--diagram-ink)" opacity="0.7"/><circle cx="105" cy="75" r="5" fill="var(--diagram-ink)" opacity="0.5"/></svg>`,
    definition: `HTTP/3 runs on QUIC, a transport protocol built on UDP rather than TCP. HTTP/2 multiplexes multiple streams over one TCP connection, but TCP's reliability model means a single lost packet stalls all streams until it is retransmitted — head-of-line blocking at the transport layer. QUIC treats each stream independently: a lost packet pauses only the streams that had data in it.\n\nQUIC also embeds TLS 1.3 in the handshake, reducing connection establishment from 2+ round trips (TCP + TLS) to a single round trip, or zero round trips for returning connections using session resumption. This is meaningful for mobile users who frequently change networks — QUIC connections can survive IP address changes via connection IDs, while TCP connections must restart.`,
    analogy: `HTTP/2 over TCP is like shipping multiple packages in one truck but having a rule that if any box is damaged, the whole truck waits at a rest stop. QUIC is like using separate motorcycles — one getting a flat doesn't delay the others.`,
    examples: [
        { title: "Mobile network switching", text: "A user switches from WiFi to cellular mid-request. A QUIC connection can move to the new network by using its connection ID. A TCP connection tears down and the browser must repeat the TCP and TLS handshakes, which adds round trips." },
        { title: "Loading several fonts", text: "A page fetches three font weights over one QUIC connection. A lost packet that carries only font 2 data doesn't delay font 3. On HTTP/2 over TCP, it can." }
    ],
    useCases: [
        "High-latency or lossy networks (mobile, satellite) where TCP retransmission stalls are expensive",
        "Sites fetching many parallel resources where stream independence matters",
        "Short visits where setting up the connection is a large part of the wait"
    ],
    tradeoffs: {
        pros: [
            "A lost packet does not stall streams that had no data in it",
            "Faster connection establishment — 1-RTT or 0-RTT for known servers",
            "A connection can continue after the IP address changes"
        ],
        cons: [
            "Some networks block UDP traffic: studies cited in RFC 9308 found 3% to 5%",
            "QUIC encrypts most of its control data, so network operators can see less than with TCP",
            "Major browsers support it, but W3Techs found it on only about 42% of websites in December 2026, so browsers still need older HTTP versions"
        ]
    },
    related: ["etag-cache-control", "preload-prefetch-preconnect", "priority-hints", "streaming-fetch"],
    source: { title: "RFC 9114: HTTP/3", url: "https://www.rfc-editor.org/rfc/rfc9114.html" }
},

{
    id: "priority-hints",
    term: "Priority hints",
    tagline: "Telling the browser which resources matter most with the fetchpriority attribute",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes rise{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.15)}}</style><rect x="20" y="30" width="80" height="14" rx="4" fill="var(--diagram-ink)" opacity="0.9" style="transform-origin:60px 37px;animation:rise 1.5s ease-in-out infinite"/><rect x="20" y="52" width="55" height="14" rx="4" fill="var(--diagram-ink)" opacity="0.65"/><rect x="20" y="74" width="35" height="14" rx="4" fill="var(--diagram-ink)" opacity="0.4"/><rect x="20" y="96" width="18" height="14" rx="4" fill="var(--diagram-ink)" opacity="0.25"/></svg>`,
    definition: `Priority hints are now called the Fetch Priority API. The \`fetchpriority\` attribute (values: \`high\`, \`low\`, \`auto\`) lets developers influence the priority that the browser gives a resource. Browsers assign priorities based on resource type and position in the document — in Chrome, most images start low, the first five large images start at medium, and images in the viewport rise to high after layout. Early blocking scripts are high. These defaults can be wrong: the LCP hero image may start loading late, and an analytics script in the \`<head>\` can be high priority but not user-facing.\n\nSetting \`fetchpriority="high"\` on the LCP image and \`fetchpriority="low"\` on below-the-fold images communicates true rendering intent to the browser's resource scheduler. It also applies to \`fetch()\` calls and \`<link rel="preload">\`. Overuse dilutes the signal — every resource marked high effectively means no resource is high.`,
    analogy: `It's like a ticket queue with priority lanes. The browser already sorts the queue by its own rules, and your hint can move one item. Adding fetchpriority is like giving some passengers express boarding. The gate agents (browser scheduler) still control the boarding process, but your hints help them allocate bandwidth to the right passengers first.`,
    examples: [
        { title: "LCP image promotion", text: "Adding `fetchpriority=\"high\"` to a hero image that the browser initially assigns low priority lets it start at high priority instead of waiting for layout. In a test on the Google Flights page, LCP improved from 2.6 to 1.9 seconds." },
        { title: "Deprioritizing analytics", text: "A background call such as `fetch('/analytics', { priority: 'low' })` tells the browser that the request matters less than data the reader is waiting for. Chrome gives `fetch()` requests high priority by default." }
    ],
    useCases: [
        "Improving LCP by boosting the priority of the hero or above-the-fold image",
        "Reducing competition from non-critical third-party scripts (analytics, chat widgets)",
        "Prioritizing an above-the-fold API fetch over lower-importance background requests"
    ],
    tradeoffs: {
        pros: [
            "Direct influence over the browser resource scheduler without changing HTML structure",
            "Works on images, scripts, fetch(), and preload links",
            "Small attribute change, no JavaScript required"
        ],
        cons: [
            "Over-assigning 'high' priority makes the hint meaningless — use sparingly",
            "Browser implementations differ slightly; always measure with real device testing",
            "Cannot override mandatory browser behaviors like parser-blocking scripts"
        ]
    },
    related: ["preload-prefetch-preconnect", "lcp", "critical-rendering-path", "render-blocking"],
    source: { title: "web.dev: Optimize resource loading with the Fetch Priority API", url: "https://web.dev/articles/fetch-priority" }
},

{
    id: "preload-prefetch-preconnect",
    term: "Preload vs Prefetch vs Preconnect",
    tagline: "Three ways to tell the browser what it will need soon",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes forward{0%{transform:translateX(0)}100%{transform:translateX(20px)}}</style><line x1="15" y1="35" x2="80" y2="35" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.9"/><polygon points="78,29 92,35 78,41" fill="var(--diagram-ink)" opacity="0.9" style="animation:forward 1.5s ease-in-out infinite alternate"/><line x1="15" y1="60" x2="65" y2="60" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.6"/><polygon points="63,54 77,60 63,66" fill="var(--diagram-ink)" opacity="0.6" style="animation:forward 2s ease-in-out infinite alternate"/><line x1="15" y1="85" x2="45" y2="85" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.35"/><circle cx="50" cy="85" r="7" fill="none" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.35"/></svg>`,
    definition: `\`<link rel="preload">\` tells the browser to request a specific resource early for the current page. The resource type sets the priority, so a critical image may also need \`fetchpriority="high"\`. Use it for critical assets discovered late (fonts, hero images fetched from CSS) that would otherwise be delayed. It requires an \`as\` attribute matching the resource type so the browser applies correct security policies and priority.\n\n\`<link rel="prefetch">\` is a hint for likely-needed future navigations, fetched at idle priority. It is a suggestion, so the browser does not have to act on it. \`<link rel="preconnect">\` warms up the TCP+TLS connection to another origin (e.g., fonts.googleapis.com) without fetching any resource — useful when you know a request is coming but don't yet know the exact URL. \`dns-prefetch\` is a cheaper fallback that only resolves DNS, skipping the TCP handshake.`,
    analogy: `Preload is booking your taxi the night before a flight — you know that you will need it. Prefetch is asking a friend to maybe drive you if they're free. Preconnect is loading your bag and waiting at the door so there's no delay once the taxi arrives.`,
    examples: [
        { title: "Preloading a webfont", text: "`<link rel=\"preload\" href=\"/fonts/Inter.woff2\" as=\"font\" crossorigin>` tells the browser to request the font before it parses the CSS that references it. This can shorten the time that text stays invisible." },
        { title: "Preconnecting to an API origin", text: "`<link rel=\"preconnect\" href=\"https://api.example.com\" crossorigin>` in the `<head>` asks the browser to start the TCP and TLS handshake early. `crossorigin` is needed because a cross-origin `fetch()` uses CORS. The connection can then be ready before the JavaScript that calls `fetch('https://api.example.com/data')` runs." }
    ],
    useCases: [
        "Preload: late-discovered critical assets (custom fonts, LCP images in CSS background)",
        "Prefetch: next-page resources on hover or likely navigation paths",
        "Preconnect: third-party origins (CDNs, APIs, font providers) used early in page load"
    ],
    tradeoffs: {
        pros: [
            "Preload can speed up first contentful paint: web.dev reports 1-second improvements at some sites",
            "Preconnect can reduce the connection delay for important cross-origin requests",
            "All three require no JavaScript — purely declarative HTML"
        ],
        cons: [
            "Unused preloads waste bandwidth and trigger a console warning in Chrome about 3 seconds after the page loads",
            "Preconnect to too many origins consumes TCP/TLS handshake resources unnecessarily",
            "Prefetch is only a low-priority hint and should not be used for critical resources"
        ]
    },
    related: ["priority-hints", "render-blocking", "critical-rendering-path", "code-splitting", "dynamic-import"],
    source: { title: "web.dev: Assist the browser with resource hints", url: "https://web.dev/learn/performance/resource-hints" }
},

{
    id: "offline-conflict",
    term: "Offline conflict resolution",
    tagline: "Merging divergent local and server state after a connectivity gap",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes merge{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}</style><rect x="15" y="20" width="35" height="30" rx="5" fill="var(--diagram-ink)" opacity="0.75"/><rect x="70" y="20" width="35" height="30" rx="5" fill="var(--diagram-ink)" opacity="0.55"/><line x1="32" y1="50" x2="52" y2="78" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.6"/><line x1="88" y1="50" x2="68" y2="78" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.6"/><rect x="40" y="78" width="40" height="25" rx="5" fill="var(--diagram-ink)" opacity="0.85" style="transform-origin:60px 90px;animation:merge 2s ease-in-out infinite"/></svg>`,
    definition: `When a user edits data while offline and syncs it later, the server state may have changed during the gap, creating a conflict. Resolution strategies range from last-write-wins (simple, data-lossy) to operational transformation or CRDT-based merging (can combine concurrent edits, but more complex). The right approach depends on the data type: for a counter, adding both deltas works; for free-form text, OT or CRDTs handle concurrent edits; for structured fields, field-level merging or user-visible conflict dialogs may be needed.\n\nA critical design choice is whether to detect conflicts or prevent them. Optimistic locking (version vectors or ETags) detects conflicts at sync time. Append-only event logs reduce conflicts because each edit is a new event and nothing is overwritten. The app must still order the events and handle events that contradict each other. One app can combine strategies: CRDT for text, last-write-wins for settings, and explicit conflict UI for high-stakes fields.`,
    analogy: `Two co-authors editing the same document in separate cabins over a weekend. When they reconnect, they must decide: use the newer version (last-write-wins), manually pick the best of each paragraph (user resolution), or apply a merge algorithm that accepts both changes wherever possible.`,
    examples: [
        { title: "Last-write-wins on profile fields", text: "A user updates their display name on mobile while offline. When syncing, the server's version (updated by a web session) is newer. LWW silently overwrites the mobile edit — acceptable for non-critical fields, unacceptable for financial data." },
        { title: "Append-only task list", text: "A task app models changes as events (TaskCreated, TaskCompleted) rather than mutable records. Offline events are appended to the server log on reconnect, so no edit is lost. The app still needs a rule for cases such as one person completing a task that another person deleted." }
    ],
    useCases: [
        "Collaborative editors where multiple users may edit the same document concurrently",
        "Mobile apps where connectivity gaps of minutes to hours are normal",
        "Forms with many fields where field-level merge is preferable to all-or-nothing replacement"
    ],
    tradeoffs: {
        pros: [
            "People can keep working when the connection drops",
            "Append-only event logs keep every edit, so nothing is silently overwritten",
            "Field-level merging preserves more user intent than full document replacement"
        ],
        cons: [
            "Conflict detection and resolution adds significant complexity to sync logic",
            "Last-write-wins is easy but can silently discard edits in concurrent sessions",
            "Conflict dialogs interrupt people and ask them to choose between versions"
        ]
    },
    related: ["crdt", "indexeddb", "service-worker-lifecycle", "optimistic-rollback", "event-sourcing"],
    source: { "title": "Android Developers: Build an offline-first app", "url": "https://developer.android.com/topic/architecture/data-layer/offline-first" }
},

{
    id: "crdt",
    term: "CRDT basics for collaboration",
    tagline: "Data structures that merge concurrent edits without a central coordinator",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes join{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}@keyframes joinR{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}</style><circle cx="42" cy="55" r="28" fill="var(--diagram-ink)" opacity="0.55" style="animation:join 2s ease-in-out infinite"/><circle cx="78" cy="55" r="28" fill="var(--diagram-ink)" opacity="0.45" style="animation:joinR 2s ease-in-out infinite"/><circle cx="60" cy="55" r="14" fill="var(--diagram-ink)" opacity="0.85"/></svg>`,
    definition: `Conflict-free Replicated Data Types (CRDTs) are data structures designed so that all copies reach the same state, even when concurrent edits arrive in a different order. In state-based CRDTs, the merge function is commutative, associative, and idempotent. In operation-based CRDTs, concurrent operations give the same result in any order. Any two replicas that have seen the same set of operations therefore converge to the same state, and no central coordinator is required.\n\nThe two main families are state-based CRDTs (merge full state snapshots) and operation-based CRDTs (broadcast individual ops). Common examples: a G-Counter accumulates increments and merges by taking the max per node; an LWW-Register keeps the value with the latest timestamp; RGA (Replicated Growable Array) enables collaborative text editing by giving each character a unique identifier. Libraries like Automerge and Yjs implement CRDT-based data models usable in browser JavaScript.`,
    analogy: `Imagine two people counting votes in different rooms, each keeping a tally. When they reconvene, the final count is just the sum of both tallies — it doesn't matter who counted which votes or in what order. A G-Counter CRDT works exactly like this.`,
    examples: [
        { title: "Collaborative text with Yjs", text: "Yjs uses a CRDT called YATA to represent shared text documents. Two users typing simultaneously at different positions merge without conflict — both edits appear in the document, and all peers converge to the same final string." },
        { title: "Distributed shopping cart", text: "A G-Set CRDT models a shopping cart where items can only be added (not removed). Every client can add items offline; when syncing, the merged cart is the union of all sets. No item can be accidentally removed by a concurrent edit." }
    ],
    useCases: [
        "Real-time collaborative text editors that need to merge edits peer to peer",
        "Multi-device sync where a central server coordinating every write is too slow or unavailable",
        "Distributed counters, sets, and registers where eventual consistency is acceptable"
    ],
    tradeoffs: {
        pros: [
            "Replicas that receive the same updates reach the same result without custom conflict resolution code",
            "People can edit offline, and the copies merge after they reconnect",
            "Peer-to-peer capable — no single server required to arbitrate conflicts"
        ],
        cons: [
            "Many CRDTs keep markers for deleted items (tombstones), which use more memory over time",
            "Not all data models map naturally to CRDT semantics — complex relational schemas are hard",
            "Libraries add to page weight: Yjs is about 28 KB compressed"
        ]
    },
    related: ["offline-conflict", "event-sourcing", "webrtc", "indexeddb", "sharedarraybuffer"],
    source: { title: "Wikipedia: Conflict-free replicated data type", url: "https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type" }
},

{
    id: "webrtc",
    term: "WebRTC",
    tagline: "Peer-to-peer audio, video, and data channels directly between browsers",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes signal{0%,100%{opacity:0.2}50%{opacity:0.9}}</style><circle cx="35" cy="60" r="12" fill="var(--diagram-ink)" opacity="0.8"/><circle cx="85" cy="60" r="12" fill="var(--diagram-ink)" opacity="0.8"/><line x1="47" y1="60" x2="73" y2="60" stroke="var(--diagram-ink)" stroke-width="2.5" opacity="0.7"/><path d="M25,45 A25,25 0 0 0 25,75" fill="none" stroke="var(--diagram-ink)" stroke-width="2.5" opacity="0.5" style="animation:signal 2s ease-in-out infinite"/><path d="M14,36 A36,36 0 0 0 14,84" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.3" style="animation:signal 2.3s ease-in-out infinite"/><path d="M95,45 A25,25 0 0 1 95,75" fill="none" stroke="var(--diagram-ink)" stroke-width="2.5" opacity="0.5" style="animation:signal 2s ease-in-out infinite"/><path d="M106,36 A36,36 0 0 1 106,84" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.3" style="animation:signal 2.3s ease-in-out infinite"/></svg>`,
    definition: `WebRTC (Web Real-Time Communication) is a browser API for establishing peer-to-peer connections for audio, video, and arbitrary data. When a direct path works, no server handles the media. Connection setup uses ICE (Interactive Connectivity Establishment) to negotiate network paths through NATs and firewalls, requiring a signaling channel (for example, WebSocket or an HTTP API) to exchange SDP offers/answers and ICE candidates. Data then flows directly between the peers or through a relay.\n\nThe RTCDataChannel provides a low-latency bidirectional channel for arbitrary binary or text data. It can be configured as reliable (TCP-like) or unreliable and unordered (UDP-like), making it suitable for file transfer and game state sync respectively. Many production deployments also use TURN servers as relay fallbacks for peer pairs that cannot establish a direct path through NATs.`,
    analogy: `WebRTC is like arranging a direct phone call between two people. A receptionist (signaling server) facilitates the initial exchange of phone numbers, but once connected, the call is direct — the receptionist is no longer involved and doesn't hear anything.`,
    examples: [
        { title: "Peer-to-peer file sharing", text: "A browser-based file transfer app uses RTCDataChannel to send a file directly between two users. When a direct path works, the server only handles signaling and the 500MB file never uses the server's bandwidth." },
        { title: "Video conferencing", text: "A video call uses RTCPeerConnection to send audio and video streams directly between participants. A TURN server relays the streams when the two networks do not allow a direct path." }
    ],
    useCases: [
        "Real-time audio and video conferencing applications",
        "Peer-to-peer file transfer or screen sharing without server relay overhead",
        "Low-latency multiplayer game state sync via unreliable RTCDataChannels"
    ],
    tradeoffs: {
        pros: [
            "Media and data can travel directly between peers, which reduces server bandwidth and can reduce delay",
            "Built into all modern browsers — no plugin required",
            "RTCDataChannel supports both reliable and unreliable delivery modes"
        ],
        cons: [
            "Connection setup (ICE negotiation) is complex and adds a delay before media flows",
            "Some networks, such as those with restrictive NATs or firewalls, need a TURN relay server, which adds cost and can add delay",
            "Peer-to-peer topologies scale poorly for large groups — most group video calls use a media server such as an SFU"
        ]
    },
    related: ["crdt", "offline-conflict", "sharedarraybuffer", "backpressure", "abortcontroller"],
    source: { title: "MDN: Introduction to WebRTC protocols", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols" }
},

{
    id: "backpressure",
    term: "Backpressure in streams API",
    tagline: "Signaling to a producer to slow down when a consumer can't keep up",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes fill{0%{height:10px;y:90px}50%{height:40px;y:60px}100%{height:10px;y:90px}}</style><rect x="40" y="20" width="40" height="70" rx="5" fill="none" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.7"/><rect x="43" y="23" width="34" height="64" rx="3" fill="var(--diagram-ink)" opacity="0.15"/><rect x="43" y="60" width="34" height="27" rx="3" fill="var(--diagram-ink)" opacity="0.7" style="animation:fill 3s ease-in-out infinite"/><polygon points="60,5 68,18 52,18" fill="var(--diagram-ink)" opacity="0.8"/><polygon points="60,105 52,98 68,98" fill="var(--diagram-ink)" opacity="0.4"/></svg>`,
    definition: `Backpressure is a flow-control signal from a consumer to a producer saying "slow down — I can't process data as fast as you're sending it." The WHATWG Streams API models this through pipe chains: a readable stream feeds a writable stream, with optional transform streams between them. A stream's writer or controller has a \`desiredSize\` property that shows how much room is left in the queue. When it falls to zero or below, the writer's \`ready\` promise waits, and the pipe stops pulling from the source.\n\nWithout backpressure, a fast producer can overwhelm a slow consumer, exhausting memory. This can happen when code reads a large \`fetch()\` response quickly and stores chunks faster than it processes them. \`pipeTo()\` and \`pipeThrough()\` handle this automatically by pausing reads until the downstream queue drains.`,
    analogy: `It's like a conveyor belt feeding a packaging station. If the packager falls behind, boxes pile up. Backpressure is an automatic sensor that slows the conveyor when the pile reaches a certain height, and speeds it back up when the packager catches up.`,
    examples: [
        { title: "Streaming large file download", text: "A ReadableStream from fetch() piped through a TransformStream for decompression can slow the network read when the decompressor's internal queue fills. This limits how much of a large file waits in memory." },
        { title: "Event stream read with fetch()", text: "An app reads a server event stream with `fetch()` and pipes it to a slow writable stream. When the queues fill, the browser can suspend the download. The `EventSource` API has no such control: it delivers each message as an event." }
    ],
    useCases: [
        "Processing large streaming responses (CSV, NDJSON, binary) without loading the full body into memory",
        "Piping data through slow transform steps (decompression, parsing) without unbounded buffering",
        "Connecting a fast network source to a slow UI update rate without dropping data"
    ],
    tradeoffs: {
        pros: [
            "Limits the data waiting in memory when a producer outpaces a consumer",
            "Streams API handles backpressure automatically when using pipeTo() or pipeThrough()",
            "Lets code process large data without holding all of it in memory"
        ],
        cons: [
            "Custom producers must respond to `pull()` calls or check `desiredSize`, or the queue can keep growing",
            "Pipelines with many transform steps can be hard to debug when flow stalls",
            "Older browsers lack parts of the Streams API: Firefox added TransformStream in version 102"
        ]
    },
    related: ["streaming-fetch", "abortcontroller", "http3-quic", "transferable-objects"],
    source: { title: "WHATWG: Streams standard", url: "https://streams.spec.whatwg.org/" }
},

{
    id: "abortcontroller",
    term: "AbortController",
    tagline: "Cancelling in-flight fetch requests and async operations via a shared signal",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes stop{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}</style><circle cx="60" cy="60" r="38" fill="none" stroke="var(--diagram-ink)" stroke-width="5" opacity="0.75" style="transform-origin:60px 60px;animation:stop 2s ease-in-out infinite"/><rect x="42" y="50" width="36" height="20" rx="4" fill="var(--diagram-ink)" opacity="0.85"/></svg>`,
    definition: `AbortController exposes an AbortSignal that can be passed to \`fetch()\` and other async APIs. Calling \`controller.abort()\` cancels pending operations that support the signal. By default, a cancelled \`fetch()\` rejects with an \`AbortError\`. The signal is shareable — one controller can cancel multiple simultaneous fetches.\n\nCommon patterns: cancel stale searches when the user types a new query (debounce + abort), cancel in-flight requests on component unmount in React to stop work that no one needs, and implement request timeouts by passing \`AbortSignal.timeout(ms)\` to \`fetch()\`, which then rejects with a \`TimeoutError\`. AbortSignal also integrates with the Streams API — piping a readable stream with a signal aborts the pipe when the signal fires.`,
    analogy: `It's like a walkie-talkie kill switch shared across multiple field teams. The moment you press it, every team on that channel stops their current task and returns to base. One signal, many receivers, instant stop.`,
    examples: [
        { title: "Cancelling stale search requests", text: "A search input creates a new AbortController on every keystroke and aborts the previous controller before firing the new request. A slow response to an old query then cannot replace the results of a newer one." },
        { title: "React useEffect cleanup", text: "Passing an AbortSignal to fetch inside a useEffect and calling abort() in the cleanup function cancels the fetch if the component unmounts or its inputs change before the response arrives. This keeps an old response from replacing a newer one." }
    ],
    useCases: [
        "Cancelling in-flight search or autocomplete requests when superseded by new input",
        "Cancelling pending requests when a React component unmounts",
        "Implementing request timeouts without setTimeout + manual promise rejection"
    ],
    tradeoffs: {
        pros: [
            "Can save bandwidth by stopping downloads that are no longer needed",
            "AbortSignal.timeout() provides clean declarative timeout handling",
            "Single signal can be passed to fetch, streams, and custom async code simultaneously"
        ],
        cons: [
            "AbortError and TimeoutError must be caught and distinguished from real errors in catch blocks",
            "Aborting does not guarantee the server stops processing — the request may already be handled",
            "Third-party libraries may not respect AbortSignal if they don't check signal.aborted internally"
        ]
    },
    related: ["streaming-fetch", "backpressure", "race-conditions", "service-worker-lifecycle"],
    source: { title: "MDN: AbortController", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController" }
},

{
    id: "streaming-fetch",
    term: "Streaming fetch response handling",
    tagline: "Reading a response body incrementally as bytes arrive rather than waiting for completion",
    category: "data",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes wave{0%{d:path('M10,60 Q30,45 50,60 Q70,75 90,60 Q110,45 120,55')}50%{d:path('M10,60 Q30,75 50,60 Q70,45 90,60 Q110,75 120,65')}100%{d:path('M10,60 Q30,45 50,60 Q70,75 90,60 Q110,45 120,55')}}</style><path d="M10,60 Q30,45 50,60 Q70,75 90,60 Q110,45 120,55" fill="none" stroke="var(--diagram-ink)" stroke-width="4" opacity="0.8" style="animation:wave 2s ease-in-out infinite"/><path d="M10,75 Q30,60 50,75 Q70,90 90,75 Q110,60 120,70" fill="none" stroke="var(--diagram-ink)" stroke-width="3" opacity="0.5" style="animation:wave 2.5s ease-in-out infinite"/><path d="M10,45 Q30,30 50,45 Q70,60 90,45 Q110,30 120,40" fill="none" stroke="var(--diagram-ink)" stroke-width="2" opacity="0.3" style="animation:wave 3s ease-in-out infinite"/></svg>`,
    definition: `The fetch API exposes \`response.body\` as a \`ReadableStream\`. Instead of awaiting \`response.json()\` or \`response.text()\` (which buffer the entire body), you can read the stream incrementally using a reader and process chunks as they arrive. This enables progress indicators, streaming JSON parsing, and first-token display for LLM APIs — none of which are possible with the buffering helpers.\n\nThe typical pattern is \`const reader = response.body.getReader()\` followed by a loop calling \`reader.read()\` until done. Each call returns a promise for a \`{ done, value }\` object where \`value\` is a Uint8Array chunk. A TextDecoder converts chunks to strings. For structured responses, libraries like \`can-ndjson-stream\` or custom parsers split the stream on delimiters and parse each line independently.`,
    analogy: `Buffered fetch is waiting for the full newspaper to print before reading any of it. Streaming fetch is reading each section as it comes off the press — you're reading the sports section while the crossword is still printing.`,
    examples: [
        { title: "LLM streaming response", text: "Many LLM APIs can stream a response, for example as server-sent events. Reading the chunks, joining any split events, and appending each token to the UI gives the familiar token-by-token display — users see output start before the full response is ready." },
        { title: "Large NDJSON file processing", text: "Fetching a 200MB NDJSON export as a stream and splitting on newlines lets the app process and display rows as they arrive, with a progress indicator, rather than waiting to parse the whole response at once." }
    ],
    useCases: [
        "Displaying streaming LLM or AI API responses token-by-token",
        "Processing large file downloads (CSV, JSON, NDJSON) without full memory allocation",
        "Progress indicators for slow API calls that send their response in parts"
    ],
    tradeoffs: {
        pros: [
            "The app can show the first data before the full response arrives",
            "Memory use can stay low for large responses if the app discards each chunk after use",
            "Combines well with AbortController to stop mid-stream when data is no longer needed"
        ],
        cons: [
            "Incremental parsing is significantly more complex than JSON.parse on a complete buffer",
            "Chunk boundaries don't align with logical data boundaries — partial tokens must be buffered manually",
            "Streaming body is consumed once — piping to multiple consumers requires tee() or buffering"
        ]
    },
    related: ["backpressure", "abortcontroller", "http3-quic", "service-worker-lifecycle", "transferable-objects"],
    source: { title: "MDN: Using the Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" }
},
// ── Security & policies (7) ─────────────────────────────────────────────────

{
    id: "cors-preflight",
    term: "CORS preflight",
    tagline: "The browser's OPTIONS request that checks cross-origin permission before sending the real request",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>.arrow{animation:slide 1.8s ease-in-out infinite;}.reply{animation:slide 1.8s ease-in-out infinite 0.9s;}@keyframes slide{0%{opacity:0;transform:translateX(-6px)}40%{opacity:1;transform:translateX(0)}80%{opacity:1}100%{opacity:0}}</style><rect x="4" y="44" width="32" height="22" rx="3" fill="var(--diagram-ink)"/><rect x="84" y="44" width="32" height="22" rx="3" fill="var(--diagram-ink)"/><text x="20" y="59" font-size="7" fill="#fff" text-anchor="middle">client</text><text x="100" y="59" font-size="7" fill="#fff" text-anchor="middle">server</text><g class="arrow"><line x1="38" y1="50" x2="82" y2="50" stroke="var(--diagram-ink)" stroke-width="2.5"/><polygon points="82,47 88,50 82,53" fill="var(--diagram-ink)"/><text x="60" y="46" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">OPTIONS</text></g><g class="reply"><line x1="82" y1="62" x2="38" y2="62" stroke="var(--diagram-ink)" stroke-width="2.5"/><polygon points="38,59 32,62 38,65" fill="var(--diagram-ink)"/><text x="60" y="75" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">204 OK</text></g></svg>`,
    definition: `When a browser makes a cross-origin request that is not "simple" — for example, using PUT, DELETE, or custom headers — it first sends an HTTP OPTIONS request to the target server. This preflight asks whether the actual request is allowed. The server responds with CORS headers such as Access-Control-Allow-Origin and Access-Control-Allow-Methods.\n\nOnly if the preflight succeeds does the browser send the real request. This handshake is enforced entirely by the browser; server-to-server calls skip it. Caching preflights via Access-Control-Max-Age reduces round trips.`,
    analogy: `Think of it like calling ahead before visiting someone's office. You phone ahead (OPTIONS) to confirm the person is available and allows your type of visit. Only after getting the go-ahead do you actually show up.`,
    examples: [
        { title: "Triggering a preflight", text: "A React app on app.example.com calls PUT https://api.other.com/resource with Content-Type: application/json. The browser sends OPTIONS first, unless it has a cached answer. If the response does not allow the PUT method and the Content-Type header, the browser blocks the real request." },
        { title: "Caching to reduce latency", text: "Setting Access-Control-Max-Age: 86400 on the preflight response asks browsers to cache the permission for one day. Firefox allows up to 24 hours, but Chromium browsers cap the cache at two hours. Repeat calls skip the OPTIONS round trip while the cache lasts." }
    ],
    useCases: ["Calling a third-party REST API from a browser SPA", "Sending Authorization headers to a microservice on a different subdomain"],
    tradeoffs: {
        pros: ["Stops unapproved cross-origin PUT, DELETE, and JSON requests before they are sent (simple form-style POST requests skip the check)", "Caching cuts repeated preflight overhead", "Decouples CORS policy from application logic via server headers"],
        cons: ["Adds a round trip before a non-simple request when no preflight answer is cached", "A server that approves every origin and also allows credentials can expose private data to any site", "JavaScript cannot read the reason for a CORS failure, so debugging requires the browser console"]
    },
    related: ["samesite-cookies", "csrf-xss", "csp"],
    source: { title: "MDN: Cross-Origin Resource Sharing (CORS)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" }
},

{
    id: "samesite-cookies",
    term: "SameSite cookie modes",
    tagline: "Cookie attribute that controls whether cookies are sent on cross-site requests",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes fade{0%,100%{opacity:0.3}50%{opacity:1}}.s1{animation:fade 2s infinite}.s2{animation:fade 2s infinite 0.7s}.s3{animation:fade 2s infinite 1.4s}</style><circle cx="60" cy="60" r="26" fill="none" stroke="var(--diagram-ink)" stroke-width="3"/><circle cx="60" cy="60" r="4" fill="var(--diagram-ink)"/><circle class="s1" cx="60" cy="34" r="5" fill="var(--diagram-ink)"/><circle class="s2" cx="83" cy="73" r="5" fill="var(--diagram-ink)"/><circle class="s3" cx="37" cy="73" r="5" fill="var(--diagram-ink)"/><text x="60" y="105" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">Strict / Lax / None</text></svg>`,
    definition: `SameSite is a cookie attribute with three modes. Strict: the cookie is never sent on any cross-site request, including top-level navigations from external links. Lax: the cookie is sent on top-level GET navigations but withheld from cross-site sub-requests such as iframes, images, and fetch. None: the cookie is sent on cross-site requests too but requires Secure. Browsers may still block third-party cookies.\n\nChrome defaulted to Lax in 2020 when SameSite is omitted. OWASP treats SameSite as an extra layer of CSRF defense that does not replace CSRF tokens in most deployments. Strict blocks all cross-site cookie delivery; an explicit Lax keeps cookies on ordinary links from other sites and withholds them from cross-site POST requests.`,
    analogy: `Strict is a bouncer who only lets in people from inside the building. Lax lets guests walk in through the front door but won't hand them anything if they're passed in through a side window. None leaves the door open to everyone who shows an ID.`,
    examples: [
        { title: "Protecting a banking app", text: "Set SameSite=Strict on session cookies. A forged link on evil.com that POSTs to bank.com will not carry the cookie, so the request is unauthenticated." },
        { title: "Preserving OAuth redirects", text: "SameSite=Lax lets an OAuth redirect back to your site carry the state cookie (top-level GET), while still blocking cross-site iframe or image requests from including it." }
    ],
    useCases: ["An extra layer of CSRF protection for session cookies alongside tokens", "Third-party embeds that require cookies (SameSite=None; Secure)", "Restricting auth cookies to first-party navigation only"],
    tradeoffs: {
        pros: ["The browser enforces it, and a site sets it with one cookie attribute", "Lax keeps cookies out of cross-site POST requests and still lets normal links work", "Strict gives strong protection for highly sensitive sessions"],
        cons: ["Strict can make a user who follows a link from another site look logged out, and it can break OAuth flows", "None requires HTTPS, except on localhost", "Some older browsers reject SameSite=None cookies or treat them as Strict"]
    },
    related: ["csrf-xss", "cors-preflight", "csp"],
    source: { title: "MDN: Set-Cookie header", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie" }
},

{
    id: "csrf-xss",
    term: "CSRF vs XSS mitigation",
    tagline: "Two distinct attack classes that require different defenses despite often being conflated",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes blink{0%,100%{opacity:1}50%{opacity:0.2}}.b{animation:blink 1.4s infinite}.b2{animation:blink 1.4s infinite 0.7s}</style><rect x="8" y="30" width="44" height="30" rx="4" fill="var(--diagram-ink)"/><text x="30" y="49" font-size="8" fill="#fff" text-anchor="middle">CSRF</text><rect x="68" y="30" width="44" height="30" rx="4" fill="var(--diagram-ink)"/><text x="90" y="49" font-size="8" fill="#fff" text-anchor="middle">XSS</text><text class="b" x="30" y="80" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">forged request</text><text class="b2" x="90" y="80" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">injected script</text><line x1="30" y1="60" x2="30" y2="70" stroke="var(--diagram-ink)" stroke-width="1.5"/><line x1="90" y1="60" x2="90" y2="70" stroke="var(--diagram-ink)" stroke-width="1.5"/></svg>`,
    definition: `CSRF (cross-site request forgery) tricks an authenticated user's browser into sending a state-changing request to a site where they have an active session. The attacker does not need to read the response; they just trigger the action. Mitigations: synchronizer tokens (CSRF tokens), signed double-submit cookies, and SameSite cookies as an extra layer.\n\nXSS (cross-site scripting) injects malicious script into a page that other users view, giving the attacker arbitrary code execution in that origin. Stored XSS persists in a database; reflected XSS echoes from a URL parameter. Mitigations: output encoding, Content Security Policy, Trusted Types, and sanitizing user-supplied HTML.`,
    analogy: `CSRF is forging someone's signature on a form — the victim unknowingly authorizes an action. XSS is slipping a note inside someone's wallet so it reads aloud when they open it — the attacker's words run as if they were the victim's own.`,
    examples: [
        { title: "CSRF token in a form", text: "A Rails app embeds a random token that is tied to the session as a hidden field. On submit, the server verifies the token matches the session. An attacker's forged POST from evil.com cannot know the token." },
        { title: "XSS via innerHTML", text: "A comment field that renders user input via innerHTML allows injection of <img src=x onerror='stealCookies()'/>. Encoding the output as text or using textContent prevents script injection." }
    ],
    useCases: ["Protecting state-changing API endpoints from forged cross-origin requests", "Preventing script injection in rich-text editors and comment systems", "Securing single-page apps that store tokens in localStorage"],
    tradeoffs: {
        pros: ["CSRF tokens are invisible to users and block forged requests, unless the site also has an XSS hole", "CSP can block many injected scripts when encoding is missed", "Encoding all untrusted output for its context prevents many XSS bugs"],
        cons: ["Synchronizer tokens need server-side state (signed double-submit cookies do not)", "Over-permissive CSP policies give false security confidence", "Server-side encoding alone cannot stop DOM-based XSS"]
    },
    related: ["samesite-cookies", "cors-preflight", "csp", "trusted-types", "dom-clobbering"],
    source: { title: "OWASP: Cross-site request forgery prevention cheat sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html" }
},

{
    id: "csp",
    term: "Content Security Policy (CSP)",
    tagline: "An HTTP header that tells the browser which sources are allowed to load scripts, styles, and other resources",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes shield{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}.sh{animation:shield 2s ease-in-out infinite;transform-origin:60px 55px;}</style><g class="sh"><path d="M60 18 L96 34 L96 62 C96 82 60 100 60 100 C60 100 24 82 24 62 L24 34 Z" fill="var(--diagram-ink)"/><text x="60" y="65" font-size="22" fill="#fff" text-anchor="middle">&#x2713;</text></g></svg>`,
    definition: `CSP is delivered as a Content-Security-Policy response header or a meta http-equiv tag. The meta tag does not support every feature: frame-ancestors and Report-Only mode need the header. It defines allowlists for script-src, style-src, img-src, connect-src, and other resource types. Browsers block resources that a directive does not allow. The default-src directive covers the resource types that the policy does not list.\n\nStrict CSP policies use nonces or hashes instead of host allowlists because attackers can bypass host allowlists in most configurations. Report-Only mode lets you audit violations without breaking the page while iterating toward enforcement.`,
    analogy: `CSP is a guest list for your page's resources. Only sources on the list get loaded. Anyone not on the list — including a script injected by an attacker — is turned away regardless of how legitimate they look.`,
    examples: [
        { title: "Nonce-based strict CSP", text: "The server generates a cryptographic nonce per response and sets Content-Security-Policy: script-src 'nonce-abc123'. Only script tags with nonce='abc123' execute. Injected scripts without the nonce are blocked." },
        { title: "Report-Only rollout", text: "Set Content-Security-Policy-Report-Only with a report-to endpoint (report-uri is the deprecated older directive) to collect violations in production logs before switching to enforcement mode, revealing inline scripts and third-party resources that need allowlisting." }
    ],
    useCases: ["Blocking many injected scripts when input sanitization fails", "Restricting which APIs a page can connect to via connect-src", "Preventing clickjacking via frame-ancestors directive"],
    tradeoffs: {
        pros: ["Second layer of defense that can stop XSS payloads from executing", "Report-only mode enables safe iterative tightening", "frame-ancestors offers more options than the older X-Frame-Options header"],
        cons: ["Nonces need a new value in each response, so hashes suit static sites better", "Strict policies can break third-party scripts and tag managers", "Allowing unsafe-inline without a nonce or hash removes much of the protection"]
    },
    related: ["csrf-xss", "trusted-types", "dom-clobbering", "cors-preflight"],
    source: { title: "MDN: Content Security Policy (CSP)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP" }
},

{
    id: "trusted-types",
    term: "Trusted Types",
    tagline: "A browser API that enforces safe DOM sink usage by requiring explicit type wrapping before injection",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes lock{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.lk{animation:lock 2s ease-in-out infinite;transform-origin:60px 60px;}</style><g class="lk"><rect x="38" y="58" width="44" height="34" rx="4" fill="var(--diagram-ink)"/><path d="M48 58 L48 46 Q60 34 72 46 L72 58" fill="none" stroke="var(--diagram-ink)" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="74" r="5" fill="#fff"/><line x1="60" y1="79" x2="60" y2="86" stroke="#fff" stroke-width="2.5"/></g></svg>`,
    definition: `Trusted Types can lock down dangerous DOM sinks — innerHTML, outerHTML, insertAdjacentHTML, and eval — so they only accept values wrapped by a registered policy object rather than raw strings. A site turns on enforcement with the CSP directive require-trusted-types-for. After that, the browser throws a TypeError if a script assigns a plain string to innerHTML, unless the site defines a default policy to handle such strings.\n\nPolicies are created with trustedTypes.createPolicy(), and their createHTML, createScript, and createScriptURL methods hold the sanitization or escaping logic. This greatly reduces the places where DOM XSS can occur, but a policy that does not sanitize its input is still unsafe.`,
    analogy: `Trusted Types is like requiring all wire transfers to go through a compliance officer rather than letting anyone type an account number directly into the system. The compliance officer (the policy) checks the value; the wire system (the DOM) won't accept raw input from anyone else.`,
    examples: [
        { title: "Creating a safe HTML policy", text: "trustedTypes.createPolicy('sanitize', { createHTML: s => DOMPurify.sanitize(s) }) wraps DOMPurify. With enforcement on, code passes the output of this policy to element.innerHTML, so sanitization sits in one auditable place." },
        { title: "Catching legacy code violations", text: "Enabling require-trusted-types-for 'script' in report-only mode reports each plain-string innerHTML assignment that runs, so teams can migrate incrementally before enforcement." }
    ],
    useCases: ["Reducing DOM XSS risk in large codebases with many innerHTML usages", "Centralizing HTML sanitization into one auditable policy", "Enforcing safe coding standards in team environments via CSP enforcement"],
    tradeoffs: {
        pros: ["The browser blocks unsafe string assignments at runtime", "Centralizes sanitization so it can be audited in one place", "Works alongside CSP for defense in depth"],
        cons: ["Legacy code that assigns raw strings to DOM sinks may need refactoring", "Third-party libraries that use innerHTML internally need updates, wrappers, or a default policy", "All major browsers have supported it only since February 2026, so older versions need a polyfill"]
    },
    related: ["csp", "csrf-xss", "dom-clobbering", "prototype-pollution"],
    source: { title: "MDN: Trusted Types API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API" }
},

{
    id: "dom-clobbering",
    term: "DOM clobbering",
    tagline: "An attack where HTML element IDs or names take the place of values that JavaScript expects",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes wobble{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}.wb{animation:wobble 1.6s ease-in-out infinite;transform-origin:60px 60px;}</style><g class="wb"><rect x="30" y="40" width="60" height="14" rx="3" fill="var(--diagram-ink)"/><rect x="38" y="56" width="44" height="10" rx="2" fill="var(--diagram-ink)" opacity="0.7"/><rect x="44" y="68" width="32" height="10" rx="2" fill="var(--diagram-ink)" opacity="0.4"/><text x="60" y="97" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">id clobbers global</text></g></svg>`,
    definition: `Browsers expose elements with an id, and some elements with a name, as properties on the window object. The document object exposes a smaller set. An attacker who can inject arbitrary HTML — but not script — can create elements whose IDs collide with variable names the application reads. For example, an img tag with id="config" makes window.config an HTMLElement if no script has set that variable. Code that reads config.apiUrl then fails.\n\nThis is especially dangerous in apps that check window.something for feature flags or configuration objects. Mitigations include avoiding global variable lookups for config, checking the type of window properties (for example with instanceof), and sanitizing HTML input with a library that strips or prefixes id and name attributes in untrusted content.`,
    analogy: `It's like someone placing a cardboard cutout of a security guard in a hallway. Your code looks for a guard, finds the shape, and assumes it's real — but the impostor has none of the guard's actual capabilities or properties.`,
    examples: [
        { title: "Clobbering a config object", text: "An app reads window.APP_CONFIG.featureFlags, but some pages never set APP_CONFIG. An attacker injects a form with id='APP_CONFIG' and an input with name='featureFlags'. window.APP_CONFIG is now an HTMLFormElement, breaking the feature flag checks." },
        { title: "Bypassing a security check", text: "Code checks if (!window.sanitized) { sanitize(input); }. Injecting an img tag with id='sanitized' sets window.sanitized to an HTMLElement — truthy — causing the sanitization step to be skipped." }
    ],
    useCases: ["Understanding why HTML sanitizers remove or prefix id and name attributes", "Auditing code that reads from window globals for injection risk", "Using CSP to limit attacks that clobber the address of a script"],
    tradeoffs: {
        pros: ["Understanding DOM clobbering drives safer global variable patterns", "Sanitizers that remove or prefix id and name attributes reduce the risk", "Keeping config in local variables leaves attackers fewer names to clobber"],
        cons: ["DOMPurify blocks clashes with built-in names by default, but custom variables need an extra setting", "Hard to detect in code review because the attack is in injected HTML, not JS", "Legacy code with heavy window global usage is difficult to audit fully"]
    },
    related: ["csrf-xss", "csp", "trusted-types", "prototype-pollution"],
    source: { title: "OWASP: DOM clobbering prevention cheat sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/DOM_Clobbering_Prevention_Cheat_Sheet.html" }
},

{
    id: "prototype-pollution",
    term: "Prototype pollution",
    tagline: "An attack that injects properties into Object.prototype, causing those properties to appear on other objects",
    category: "security",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes spread{0%{r:4}50%{r:8}100%{r:4}}.sp{animation:spread 1.8s ease-in-out infinite;}</style><circle cx="60" cy="40" r="10" fill="var(--diagram-ink)"/><circle cx="30" cy="75" r="8" fill="var(--diagram-ink)" opacity="0.8"/><circle cx="90" cy="75" r="8" fill="var(--diagram-ink)" opacity="0.8"/><circle class="sp" cx="60" cy="40" r="4" fill="#fff" opacity="0.5"/><line x1="52" y1="48" x2="36" y2="68" stroke="var(--diagram-ink)" stroke-width="2"/><line x1="68" y1="48" x2="84" y2="68" stroke="var(--diagram-ink)" stroke-width="2"/><text x="60" y="105" font-size="7" fill="var(--diagram-ink)" text-anchor="middle">__proto__ -&gt; Object.prototype</text></svg>`,
    definition: `JavaScript objects inherit from Object.prototype via the prototype chain. If an attacker can control the key in a deep merge or path-based setter — such as user-supplied JSON with __proto__ or constructor.prototype — they can write arbitrary properties onto Object.prototype itself. Almost every object in the page or process then inherits those properties.\n\nThis can bypass security checks, corrupt application logic, or escalate to RCE in server-side Node.js when polluted properties reach child_process options. Mitigations: use Object.create(null) for merge targets, validate keys against a blocklist, and use Map or Set for untrusted keys.`,
    analogy: `It's like writing a new rule in a company-wide policy manual that applies retroactively to every employee. Any subsequent check against that policy finds the attacker's rule as if it were always there.`,
    examples: [
        { title: "Deep merge pollution", text: "An unsafe recursive merge of JSON.parse('{\"__proto__\":{\"isAdmin\":true}}') into an empty object writes isAdmin onto Object.prototype. Ordinary objects in the app now inherit isAdmin: true." },
        { title: "Node.js RCE via spawn options", text: "In Node.js versions that read inherited options, a polluted Object.prototype.shell can change how child_process runs a command and let an attacker run code. Current Node.js source copies the options into an object with no prototype, which blocks this path." }
    ],
    useCases: ["Auditing deep merge utility functions for key validation", "Choosing Object.create(null) maps for untrusted key-value storage", "Using JSON schema validation to reject __proto__ and constructor keys at API boundaries"],
    tradeoffs: {
        pros: ["Awareness drives safer merge and clone patterns across the codebase", "Objects made with Object.create(null) inherit nothing from Object.prototype", "Schema validation can reject unexpected keys before data reaches merge logic"],
        cons: ["Many popular utility libraries were historically vulnerable before patching", "Pollution can affect every object that inherits from the changed prototype, until the page or process ends or code deletes the property", "Silent failures — polluted properties shadow legitimate undefined checks without throwing"]
    },
    related: ["dom-clobbering", "csrf-xss", "trusted-types", "csp"],
    source: { title: "MDN: JavaScript prototype pollution", url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution" }
},


// ── Architecture (9) ────────────────────────────────────────────────────────

{
    id: "scheduler-priorities",
    term: "Scheduler priorities",
    tagline: "A mechanism for ordering async work units so high-priority tasks run before low-priority ones",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes pulse{0%,100%{opacity:0.4}50%{opacity:1}}.p1{animation:pulse 1s infinite}.p2{animation:pulse 1s infinite 0.33s}.p3{animation:pulse 1s infinite 0.66s}</style><rect class="p1" x="10" y="20" width="100" height="16" rx="3" fill="var(--diagram-ink)"/><rect class="p2" x="10" y="44" width="70" height="16" rx="3" fill="var(--diagram-ink)" opacity="0.7"/><rect class="p3" x="10" y="68" width="40" height="16" rx="3" fill="var(--diagram-ink)" opacity="0.4"/><text x="60" y="102" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">urgent / normal / idle</text></svg>`,
    definition: `Schedulers assign priority levels to units of work so the runtime can decide which tasks run first. React's scheduler package defines five levels: Immediate, UserBlocking, Normal, Low, and Idle. React rarely uses the Immediate level now, because it normally runs synchronous updates in microtasks. React splits rendering into small slices and checks between slices for more urgent work. A single running piece of JavaScript cannot be interrupted.\n\nThe browser's own scheduler (scheduler.postTask API) has three levels: user-blocking, user-visible (the default), and background. Correct priorities help keep background work from delaying user input.`,
    analogy: `It's like an emergency room triage system. A walk-in with a sprained ankle waits while a trauma patient is treated immediately. The work gets done in order of urgency, not order of arrival.`,
    examples: [
        { title: "React transition vs. urgent update", text: "Wrapping a search filter update in startTransition marks it as non-urgent. A keystroke landing during the filter render is an urgent update: React interrupts the filter work, handles the keystroke, then restarts the filter render." },
        { title: "scheduler.postTask for background work", text: "Using scheduler.postTask(() => buildIndex(), { priority: 'background' }) runs a search index build after higher-priority tasks. A long build should still be split into chunks so that scroll and click handlers stay responsive." }
    ],
    useCases: ["Keeping input and animation responsive while expensive renders run", "Giving analytics, prefetch, and reporting a lower priority than urgent work", "Splitting long jobs into chunks that yield to user input"],
    tradeoffs: {
        pros: ["Reduces input jank when long work is split into chunks", "Background tasks wait while more urgent tasks are in the queue", "Composable with React's concurrent features via startTransition"],
        cons: ["Priority inversion bugs are hard to diagnose when priorities are assigned incorrectly", "Safari does not support the Scheduler API (Chrome, Edge, and Firefox 142 or later do), so sites need a fallback", "Overuse of high priorities recreates the starvation problem the scheduler is meant to solve"]
    },
    related: ["priority-inversion", "render-waterfalls", "long-tasks", "event-loop-tasks", "task-starvation", "time-slicing", "concurrent-rendering"],
    source: { title: "MDN: Prioritized Task Scheduling API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Prioritized_Task_Scheduling_API" }
},

{
    id: "render-waterfalls",
    term: "Render waterfalls",
    tagline: "A chain of data fetches where each one starts only after the previous fetch completes and its result renders",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes fall{0%{transform:translateY(-10px);opacity:0}60%{opacity:1}100%{transform:translateY(0px);opacity:0.8}}.w1{animation:fall 1.8s ease-in infinite}.w2{animation:fall 1.8s ease-in infinite 0.6s}.w3{animation:fall 1.8s ease-in infinite 1.2s}</style><rect class="w1" x="20" y="18" width="80" height="14" rx="3" fill="var(--diagram-ink)"/><rect class="w2" x="30" y="42" width="60" height="14" rx="3" fill="var(--diagram-ink)" opacity="0.7"/><rect class="w3" x="40" y="66" width="40" height="14" rx="3" fill="var(--diagram-ink)" opacity="0.5"/><line x1="60" y1="32" x2="60" y2="42" stroke="var(--diagram-ink)" stroke-width="1.5" stroke-dasharray="3,2"/><line x1="60" y1="56" x2="60" y2="66" stroke="var(--diagram-ink)" stroke-width="1.5" stroke-dasharray="3,2"/></svg>`,
    definition: `A render waterfall occurs when a component fetches data, renders children only after that fetch completes, and those children each trigger their own fetches. Each layer waits for the one above it, so the delays add up with each level. This is common in component trees where each component owns its own data fetching.\n\nSolutions include hoisting fetches to a parent that fires them all in parallel, using a router-level data loading layer (React Router loaders, getServerSideProps in the Next.js Pages Router), or using server components, which fetch data on the server and avoid repeated trips from the browser.`,
    analogy: `It's like a restaurant where each waiter can only take your order after the previous table has been fully served and paid. Instead of serving tables in parallel, everyone waits in a single queue.`,
    examples: [
        { title: "Component-level fetch chain", text: "A page component fetches user data, then renders a Profile component that fetches settings, which renders an Avatar component that fetches the image URL — three serial round trips before the full page appears." },
        { title: "Parallel fetch hoisting", text: "Moving all three fetches into the route loader fires them concurrently: Promise.all([fetchUser(), fetchSettings(), fetchImage()]). Total latency is the longest individual fetch, not the sum of all three. This works only if no fetch needs the result of another." }
    ],
    useCases: ["Diagnosing slow page loads caused by deeply nested data-fetching components", "Designing router-level data loading to parallelize fetches", "Justifying server components that co-locate data loading with rendering"],
    tradeoffs: {
        pros: ["Eliminating waterfalls via parallel loading can cut load time to that of the slowest request", "Route-level loaders make data dependencies explicit and auditable", "Streaming SSR with Suspense shows finished parts of the page while slower data loads"],
        cons: ["Hoisting fetches couples parent components to child data requirements", "Parallel fetches reach the server at the same time, which can raise its peak load", "Over-fetching at the route level can load data for components that conditionally never render"]
    },
    related: ["scheduler-priorities", "suspense-boundaries", "streaming-ssr", "server-components", "selective-hydration", "critical-rendering-path"],
    source: { title: "React: useEffect", url: "https://react.dev/reference/react/useEffect" }
},

{
    id: "edge-rendering",
    term: "Edge rendering",
    tagline: "Running server-side rendering at CDN edge nodes close to users rather than in a central origin server",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes ripple{0%{r:6;opacity:1}100%{r:28;opacity:0}}.rp{animation:ripple 2s ease-out infinite;}</style><circle cx="60" cy="60" r="8" fill="var(--diagram-ink)"/><circle class="rp" cx="60" cy="60" r="6" fill="none" stroke="var(--diagram-ink)" stroke-width="2"/><circle cx="20" cy="40" r="5" fill="var(--diagram-ink)" opacity="0.6"/><circle cx="100" cy="40" r="5" fill="var(--diagram-ink)" opacity="0.6"/><circle cx="20" cy="80" r="5" fill="var(--diagram-ink)" opacity="0.6"/><circle cx="100" cy="80" r="5" fill="var(--diagram-ink)" opacity="0.6"/><line x1="60" y1="52" x2="24" y2="44" stroke="var(--diagram-ink)" stroke-width="1.2" opacity="0.5"/><line x1="60" y1="52" x2="96" y2="44" stroke="var(--diagram-ink)" stroke-width="1.2" opacity="0.5"/><line x1="60" y1="68" x2="24" y2="76" stroke="var(--diagram-ink)" stroke-width="1.2" opacity="0.5"/><line x1="60" y1="68" x2="96" y2="76" stroke="var(--diagram-ink)" stroke-width="1.2" opacity="0.5"/></svg>`,
    definition: `Edge rendering runs HTML generation in CDN workers (such as Cloudflare Workers or Fastly Compute) that are geographically distributed near users. Instead of a request traveling to a central origin datacenter, it hits a nearby edge node that renders the page and returns HTML. Vercel also has an Edge runtime, but it now recommends Node.js instead, and Next.js deprecated the edge setting in version 16.3.\n\nEdge rendering suits content that varies per user (locale, A/B test, auth state) but cannot be fully statically cached, and where origin round-trip latency is a meaningful contributor to TTFB. Constraints differ by provider. They include partial support for Node.js APIs and no permanent file storage.`,
    analogy: `It's the difference between a single central kitchen cooking for an entire city versus neighborhood pop-up kitchens each serving their local area. The food arrives faster because it doesn't have to travel as far.`,
    examples: [
        { title: "Personalized page at the edge", text: "A Cloudflare Worker reads a geo header and auth cookie, fetches user preferences from a KV store that caches data near users, renders a personalized homepage HTML string, and returns it — all without hitting the origin server." },
        { title: "A/B testing without client flicker", text: "The edge worker reads the experiment bucket from a cookie and renders the correct variant server-side, avoiding the flash of incorrect content that client-side A/B tests cause before JavaScript runs." }
    ],
    useCases: ["Serving personalized or localized content when the data is available near users", "Running auth-gated SSR without a round trip to a central server", "A/B testing and feature flagging without client-side flicker"],
    tradeoffs: {
        pros: ["Can reduce TTFB for distant users when the page needs little data from a central server", "Avoids client-side flicker when the server picks the A/B test variant", "Scales horizontally across CDN PoPs without managing server infrastructure"],
        cons: ["Limited runtime environment: some Node.js APIs are missing, and files do not persist between requests", "Provider support can change: Vercel now steers projects from its Edge runtime to Node.js", "Accessing centralized databases from the edge can negate the latency benefit"]
    },
    related: ["render-waterfalls", "streaming-ssr", "server-components", "speculative-prerendering", "critical-rendering-path", "lcp"],
    source: { title: "Cloudflare: How Workers works", url: "https://developers.cloudflare.com/workers/reference/how-workers-works/" }
},

{
    id: "micro-frontends",
    term: "Micro-frontend orchestration",
    tagline: "Composing a page from independently deployed UI fragments owned by separate teams",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes assemble{0%,100%{transform:translate(0,0)}50%{transform:translate(2px,-2px)}}.a{animation:assemble 2s ease-in-out infinite}.b{animation:assemble 2s ease-in-out infinite 0.5s}.c{animation:assemble 2s ease-in-out infinite 1s}</style><rect class="a" x="10" y="15" width="44" height="36" rx="3" fill="var(--diagram-ink)"/><rect class="b" x="66" y="15" width="44" height="36" rx="3" fill="var(--diagram-ink)" opacity="0.75"/><rect class="c" x="10" y="65" width="100" height="36" rx="3" fill="var(--diagram-ink)" opacity="0.5"/><text x="32" y="38" font-size="7" fill="#fff" text-anchor="middle">team A</text><text x="88" y="38" font-size="7" fill="#fff" text-anchor="middle">team B</text><text x="60" y="88" font-size="7" fill="#fff" text-anchor="middle">team C (shell)</text></svg>`,
    definition: `Micro-frontends split a web application into vertical slices, each owned by a different team with its own deployment pipeline, framework choice, and release cadence. An orchestrator (shell application) composes the slices, often at runtime, via iframes, Web Components, module federation, or server-side include.\n\nModule federation is one common approach. It started in Webpack 5, and tools such as Rspack and Vite now support it. Each micro-frontend exposes modules from its own bundle, and the shell loads them at runtime without bundling them at build time. Teams deploy independently; the shell loads the remote entry file at runtime, so it can pick up a new version without a rebuild.`,
    analogy: `It's like a newspaper where different sections (sports, business, opinion) are written and laid out by separate editorial teams, then assembled into one edition at print time. Each team owns their section end-to-end.`,
    examples: [
        { title: "Module federation shell", text: "A shell app defines remotes: { checkout: 'checkout@https://checkout.cdn.com/remoteEntry.js' }. At runtime it loads the checkout team's latest bundle without the shell team needing to rebuild or redeploy." },
        { title: "Web Component boundary", text: "The recommendations team ships <recs-widget> as a custom element with a shadow DOM. The shell places the tag in its layout; the recommendations team owns all CSS and state inside it. Page style rules do not reach inside, but inherited properties such as font and color still do." }
    ],
    useCases: ["Independent deployment of large application features by separate teams", "Incremental migration from a monolithic frontend to a new framework", "Isolating third-party widgets with their own release cycle from the host page"],
    tradeoffs: {
        pros: ["Teams can deploy independently with less release coordination", "Enables gradual framework migration one slice at a time", "Failures in one micro-frontend can be isolated from the rest of the page"],
        cons: ["Duplicate framework bundles (such as multiple copies of React) can inflate page weight if teams do not share them", "Cross-team shared state and routing require explicit contracts", "The assembled page needs integration tests on top of the tests for each piece"]
    },
    related: ["module-federation", "web-components-interop", "custom-elements-lifecycle", "shadow-dom", "render-waterfalls", "scheduler-priorities"],
    source: { title: "Martin Fowler site: Micro frontends", url: "https://martinfowler.com/articles/micro-frontends.html" }
},

{
    id: "priority-inversion",
    term: "Priority inversion in async code",
    tagline: "A high-priority task is blocked waiting for a resource held by a lower-priority task",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes swap{0%{transform:translateY(0)}40%{transform:translateY(18px)}60%{transform:translateY(18px)}100%{transform:translateY(0)}.swapb{0%{transform:translateY(0)}40%{transform:translateY(-18px)}60%{transform:translateY(-18px)}100%{transform:translateY(0)}}}.ta{animation:swap 2s ease-in-out infinite;}.tb{animation:swap 2s ease-in-out infinite 0s reverse;}</style><rect class="ta" x="20" y="22" width="80" height="18" rx="3" fill="var(--diagram-ink)"/><rect class="tb" x="20" y="52" width="80" height="18" rx="3" fill="var(--diagram-ink)" opacity="0.5"/><text x="60" y="35" font-size="7" fill="#fff" text-anchor="middle">high priority (blocked)</text><text x="60" y="65" font-size="7" fill="#fff" text-anchor="middle">low priority (holds lock)</text><text x="60" y="100" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">inverted order</text></svg>`,
    definition: `Priority inversion occurs when a high-priority task cannot proceed because it is waiting on a resource, lock, or promise that is held or owned by a low-priority task. In JavaScript, this manifests when urgent work waits for the result of a low-priority task that is still in the queue. A long task that hasn't yielded also delays urgent work, but that is ordinary blocking.\n\nCommon patterns: a click handler that awaits a Promise from a background data sync, or a user-blocking task that needs data from a background task. Solutions include raising the priority of the task that others wait for (priority inheritance), splitting long tasks with scheduler.yield(), or redesigning the shared dependency to not block.`,
    analogy: `It's like a fire truck stuck behind a slow-moving street sweeper on a one-lane road. The truck cannot pass, so the most urgent vehicle moves at the speed of the least urgent one.`,
    examples: [
        { title: "Promise chain inversion", text: "A click handler awaits a shared Promise from a task posted with background priority. Other user-visible tasks keep running before the background task, so the click can wait behind them." },
        { title: "Raising the priority of a queued task", text: "An app posts a data sync with a TaskController signal at background priority. When a user opens a panel that needs the data, the app calls setPriority('user-blocking') so the sync runs sooner." }
    ],
    useCases: ["Diagnosing input jank in apps with shared async state between background and foreground work", "Designing priority-aware data-fetching pipelines that don't block high-priority renders", "Avoiding shared Promise chains between tasks of different scheduler priorities"],
    tradeoffs: {
        pros: ["Identifying priority inversion can explain jank that is otherwise hard to trace", "scheduler.yield() lets long tasks pause so that higher-priority work can run", "Urgent work that does not wait for low-priority Promises avoids this kind of delay"],
        cons: ["Hard to spot, because the delay appears in the urgent task and the cause is in another task", "Priority inheritance (promoting a task to unblock another) can delay other tasks", "Over-splitting tasks into many small high-priority units re-creates starvation at a finer grain"]
    },
    related: ["scheduler-priorities", "task-starvation", "event-loop-tasks", "long-tasks", "tearing", "race-conditions", "concurrent-rendering"],
    source: { title: "Wikipedia: Priority inversion", url: "https://en.wikipedia.org/wiki/Priority_inversion" }
},

{
    id: "deterministic-rendering",
    term: "Deterministic rendering",
    tagline: "Given the same props, state, and context, a component always produces the same output with no side effects during render",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes eq{0%,100%{opacity:1}50%{opacity:0.4}}.eq{animation:eq 1.6s ease-in-out infinite;}</style><rect x="10" y="30" width="40" height="30" rx="4" fill="var(--diagram-ink)" opacity="0.7"/><text x="30" y="50" font-size="10" fill="#fff" text-anchor="middle">f(s)</text><text class="eq" x="60" y="50" font-size="14" fill="var(--diagram-ink)" text-anchor="middle">=</text><rect x="70" y="30" width="40" height="30" rx="4" fill="var(--diagram-ink)" opacity="0.7"/><text x="90" y="50" font-size="10" fill="#fff" text-anchor="middle">f(s)</text><text x="60" y="90" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">same input, same output</text></svg>`,
    definition: `Deterministic rendering means a component is a pure function of its inputs: the same props, state, and context always yield the same JSX, with no random values, side effects, or changes to outside values during the render phase. React's concurrent rendering relies on this — it may call render multiple times for the same update when time-slicing.\n\nNon-determinism in render (reading Date.now(), incrementing an external counter, writing to a ref) can cause subtle bugs when React renders again unexpectedly. StrictMode deliberately double-invokes render functions in development to surface these violations.`,
    analogy: `It's like a pure mathematical function. f(x) = x * 2 always returns the same result for the same x, no matter how many times you call it or in what order. A component render should work the same way.`,
    examples: [
        { title: "Non-deterministic render bug", text: "A component reads new Date() during render to set a 'last updated' label. In development, StrictMode renders the component twice, and the two renders can produce different times. That difference reveals the non-determinism." },
        { title: "Fixing with useEffect", text: "Moving the Date.now() call into a useEffect with an empty dependency array runs it after mount instead of during render, keeping the render phase pure and deterministic." }
    ],
    useCases: ["Enabling concurrent React features that rely on interruptible, re-playable renders", "Simplifying testing — pure render functions are testable with just props, state, and context", "Helping server-rendered output match the first client render"],
    tradeoffs: {
        pros: ["Pure renders are predictable and easier to test", "React needs pure renders for concurrent rendering, time-slicing, and Suspense to work correctly", "StrictMode double-invoke helps reveal violations in development"],
        cons: ["Side effects must move to event handlers or, as a last resort, useEffect, which takes practice", "Third-party libraries that mutate globals inside render break the guarantee silently", "Components cannot call functions such as Date.now() or Math.random() directly during render"]
    },
    related: ["concurrent-rendering", "fiber-architecture", "reconciliation-algorithm", "idempotent-ui", "tearing", "stale-closure", "time-slicing"],
    source: { title: "React: Components and Hooks must be pure", url: "https://react.dev/reference/rules/components-and-hooks-must-be-pure" }
},

{
    id: "idempotent-ui",
    term: "Idempotent UI actions",
    tagline: "An action that produces the same result whether it is applied once or multiple times",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes repeat{0%{transform:translateX(0);opacity:1}50%{transform:translateX(16px);opacity:0.5}100%{transform:translateX(0);opacity:1}}.rp{animation:repeat 1.8s ease-in-out infinite;}</style><rect x="30" y="44" width="60" height="28" rx="5" fill="var(--diagram-ink)"/><text x="60" y="62" font-size="9" fill="#fff" text-anchor="middle">submit</text><g class="rp"><line x1="20" y1="58" x2="28" y2="58" stroke="var(--diagram-ink)" stroke-width="2.5"/><polygon points="28,54 34,58 28,62" fill="var(--diagram-ink)"/></g><text x="60" y="96" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">1x = 2x = Nx</text></svg>`,
    definition: `An idempotent UI action is one where submitting it multiple times has the same effect as submitting it once. In practice, this means protecting mutations against duplicate execution caused by double-clicks or network retries.\n\nDisabling the submit button after the first click stops repeat clicks. Safe network retries need a server-side pattern: accepting a client-generated idempotency key that stays the same for each retry, or making the underlying operation naturally idempotent (SET rather than INCREMENT). React's \`useOptimistic\` hook handles a related problem: it shows a temporary value during an action, then returns to the current real value if the action fails.`,
    analogy: `It's like the call button for an elevator. Pressing it once or a hundred times still calls one elevator. A non-idempotent action is like a counter: each press changes the value.`,
    examples: [
        { title: "Idempotency key on a payment", text: "The client generates a UUID per checkout session and includes it as the Idempotency-Key header. If the network drops and the client retries, the server recognizes the key and does not charge twice." },
        { title: "Disabling after first submit", text: "A form sets isSubmitting=true on first submit, disabling the button. Extra clicks do not send more requests while the first one is pending. The server still needs its own check for network retries. The button re-enables only on success or error." }
    ],
    useCases: ["Preventing duplicate charges or record creation from double-clicks or retries", "Designing mutation APIs that are safe to retry in offline-first apps", "Retrying a failed optimistic update without applying the change twice"],
    tradeoffs: {
        pros: ["Idempotency keys let the server recognize a retry of the same request", "PUT and DELETE are defined as idempotent, so a client can retry them after a lost connection", "Users can safely try again when they do not know if the first attempt worked"],
        cons: ["Generating and storing idempotency keys per request adds client-side complexity", "Server-side deduplication requires storage (cache or DB) with appropriate TTL", "Disabling UI during submission degrades UX for operations that legitimately need multiple submissions"]
    },
    related: ["optimistic-rollback", "race-conditions", "offline-conflict", "deterministic-rendering", "event-sourcing", "abortcontroller"],
    source: { title: "Stripe: Idempotent requests", url: "https://docs.stripe.com/api/idempotent_requests" }
},

{
    id: "accessibility-tree",
    term: "Accessibility tree",
    tagline: "A parallel representation of the DOM that assistive technologies use to navigate and announce page content",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes highlight{0%,100%{fill:var(--diagram-ink)}50%{fill:#6a7f6e}}.hl{animation:highlight 2s ease-in-out infinite;}</style><circle class="hl" cx="60" cy="22" r="8" fill="var(--diagram-ink)"/><circle cx="30" cy="55" r="7" fill="var(--diagram-ink)" opacity="0.8"/><circle cx="90" cy="55" r="7" fill="var(--diagram-ink)" opacity="0.8"/><circle cx="16" cy="85" r="6" fill="var(--diagram-ink)" opacity="0.6"/><circle cx="44" cy="85" r="6" fill="var(--diagram-ink)" opacity="0.6"/><circle cx="76" cy="85" r="6" fill="var(--diagram-ink)" opacity="0.6"/><circle cx="104" cy="85" r="6" fill="var(--diagram-ink)" opacity="0.6"/><line x1="60" y1="30" x2="34" y2="48" stroke="var(--diagram-ink)" stroke-width="1.5"/><line x1="60" y1="30" x2="86" y2="48" stroke="var(--diagram-ink)" stroke-width="1.5"/><line x1="30" y1="62" x2="20" y2="79" stroke="var(--diagram-ink)" stroke-width="1.5"/><line x1="30" y1="62" x2="42" y2="79" stroke="var(--diagram-ink)" stroke-width="1.5"/><line x1="90" y1="62" x2="78" y2="79" stroke="var(--diagram-ink)" stroke-width="1.5"/><line x1="90" y1="62" x2="102" y2="79" stroke="var(--diagram-ink)" stroke-width="1.5"/></svg>`,
    definition: `The browser builds an accessibility tree from the DOM, containing the information that assistive technologies such as screen readers need. Each node carries a computed accessible name, role, state (checked, expanded, disabled), and value. The tree normally leaves out anything marked aria-hidden="true", unless it has focus. A non-interactive element with role="presentation" loses its meaning in the tree, but its text stays available.\n\nJavaScript-heavy SPAs can break the accessibility tree by rendering controls as non-semantic containers or by updating visible text without updating an aria-label. Tools like axe-core can detect some of these problems automatically.`,
    analogy: `The accessibility tree is like the table of contents and chapter headings in a book. Sighted users can skim the visual layout, but someone listening to the book read aloud relies entirely on the structural outline to navigate.`,
    examples: [
        { title: "Custom button missing role", text: "A div styled as a button has no role='button' and no tabindex. The accessibility tree does not present it as a button, and a keyboard user cannot move focus to it. A screen reader may read its text without saying that it is a control." },
        { title: "Dynamic content update", text: "A live search results region updates its children on each keystroke. Without role='status' or aria-live='polite', the screen reader may not announce the new results even though they appear visually." }
    ],
    useCases: ["Auditing SPAs for screen reader compatibility using the accessibility tree in DevTools", "Verifying that dynamic DOM updates are reflected correctly in the tree", "Building custom interactive widgets (comboboxes, trees, dialogs) with correct ARIA roles and states"],
    tradeoffs: {
        pros: ["Semantic HTML elements such as button carry the right role without extra ARIA markup", "Browser DevTools accessibility panel shows the computed tree for rapid inspection", "axe-core and similar tools can run in CI. Its maker says it finds 57% of WCAG issues on average"],
        cons: ["Custom components built from divs and spans need ARIA roles and states plus keyboard support to be accessible", "Changes that only affect color or position do not tell a screen reader user that anything changed", "aria-hidden misuse can hide interactive content from screen readers without any visual indication"]
    },
    related: ["aria-live-regions", "custom-elements-lifecycle", "shadow-dom", "web-components-interop", "deterministic-rendering"],
    source: { title: "MDN: Accessibility tree", url: "https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree" }
},

{
    id: "aria-live-regions",
    term: "ARIA live regions internals",
    tagline: "A mechanism that tells assistive technologies to announce DOM changes without the user explicitly navigating to them",
    category: "architecture",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>@keyframes wave{0%{r:6;opacity:1}100%{r:22;opacity:0}}.w1{animation:wave 1.6s ease-out infinite}.w2{animation:wave 1.6s ease-out infinite 0.5s}.w3{animation:wave 1.6s ease-out infinite 1s}</style><circle cx="60" cy="60" r="8" fill="var(--diagram-ink)"/><circle class="w1" cx="60" cy="60" r="6" fill="none" stroke="var(--diagram-ink)" stroke-width="2"/><circle class="w2" cx="60" cy="60" r="6" fill="none" stroke="var(--diagram-ink)" stroke-width="1.5"/><circle class="w3" cx="60" cy="60" r="6" fill="none" stroke="var(--diagram-ink)" stroke-width="1"/><text x="60" y="100" font-size="8" fill="var(--diagram-ink)" text-anchor="middle">aria-live announcement</text></svg>`,
    definition: `An ARIA live region (aria-live="polite" or aria-live="assertive") marks a part of the page whose changes a screen reader should announce, even without focus. Polite waits until the user is idle; assertive generally interrupts current speech. aria-atomic="true" announces the entire region on any change; aria-relevant controls which change types (additions, removals, text) trigger announcements. By default, removals are not announced.\n\nCommon bugs: injecting content into a live region before it is mounted (screen readers generally announce only changes to an existing region, although most also announce initial content in role="alert") and using assertive for non-urgent updates, which interrupts the user.`,
    analogy: `A live region is like a newsroom ticker that a radio announcer monitors. Whenever new text appears on the ticker, the announcer reads it aloud at the next available pause — or immediately if it is marked urgent — without the listener having to ask for an update.`,
    examples: [
        { title: "Status announcement after form submit", text: "A form submit success message is injected into a div with aria-live='polite'. The screen reader finishes reading the current field label, then announces 'Form submitted successfully' without the user navigating away." },
        { title: "Pre-rendering the live region", text: "The live region div is rendered empty on initial load. After the API responds, the message is set via textContent. If the div were added to the DOM at the same moment as the message, screen readers might not announce it." }
    ],
    useCases: ["Announcing form validation errors that appear below the field after submission", "Reading status messages (save progress, search result count) without moving focus", "Announcing toast notifications to screen reader users who cannot see them visually"],
    tradeoffs: {
        pros: ["Tells screen reader users about changes that sighted users can see", "Polite mode avoids disrupting the current reading flow", "aria-atomic=\"true\" asks the screen reader to read the whole region, so a small change keeps its context"],
        cons: ["Assertive mode can cut off current speech, which is disruptive if overused", "Live regions should exist in the DOM before content is injected — easy to get wrong in SPAs", "Behavior varies across screen reader and browser combinations, requiring manual testing"]
    },
    related: ["accessibility-tree", "custom-elements-lifecycle", "deterministic-rendering", "suspense-boundaries", "event-loop-tasks"],
    source: { title: "MDN: ARIA live regions", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions" }
},


];
