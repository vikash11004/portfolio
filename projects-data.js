window.PORTFOLIO_PROJECT_SEED = [
  {
    "slug": "chrono-flow",
    "thumbnail_url": "https://res.cloudinary.com/ucebpoei/image/upload/v1793373362/portfolio/r5leeuqw5j7blbt1fd9e.png",
    "sort_order": 0,
    "short_description": "A Pomodoro Clock",
    "role": "Solo Contributor",
    "featured": false,
    "github_url": "https://github.com/vikash11004/pomodoro",
    "title": "Chrono-Flow",
    "year": 2026,
    "created_at": "2026-10-30T15:19:35.078Z",
    "live_url": "https://pomodoro.vikashthyadi.in/",
    "screenshot_urls": [
      "https://res.cloudinary.com/ucebpoei/image/upload/v1793373401/portfolio/lhv2331txgxebodhvoyn.png"
    ],
    "category": "web",
    "tech_stack": [
      "Java Script",
      "CSS",
      "HTML"
    ],
    "description_html": "# CHRONO-FLOW\n\nA self-contained, responsive focus workspace. The complete application—HTML, CSS, SVG icons, and vanilla JavaScript—is in **index.html**. No build step, framework, package installation, or API key is required.\n\n## Run\n\nOpen `index.html` in a modern browser, or serve this directory:\n\n```sh\npython -m http.server 8766 --bind 127.0.0.1\n```\n\nThen visit http://localhost:8766. For deployment, upload `index.html` to any static HTTPS host.\n\n## Included\n\n- Editable Pomodoro sessions, four-session cycles, auto-transition, daily focus history and streaks.\n- Local digital and sweeping analog clocks, searchable IANA world timezones, date-aware offsets.\n- Stopwatch with millisecond display, laps, split differences, fastest/slowest/average splits.\n- Countdown presets and manual hours, minutes, seconds.\n- Labeled one-time and recurring local alarms, editing, toggles, snooze, optional browser notifications.\n- Four Web Audio synthesized soundscapes, synthesized chimes, master volume.\n- Five Unsplash backgrounds, custom image URLs, 10/20/30-minute slideshow, blur and accent controls.\n- Persistent notes, focus mode, keyboard shortcuts, reduced-motion support and mobile navigation.\n\n## Behavior and browser requirements\n\nTimer deadlines and stopwatch state persist across reloads. An overdue Pomodoro completes once when the app resumes, then starts the next session if auto-start is enabled; absent time does not create artificial completed sessions. Focus totals count completed work sessions, not skipped sessions.\n\nThe app must remain open and the device awake for reliable alarms and audible alerts. It is not a background OS alarm service. Browsers can delay callbacks in suspended tabs. Recurring alarms tolerate up to two minutes of callback delay. Audio begins after a click or keyboard interaction; saved soundscapes resume on a click. Browser notifications require permission and browser support, typically HTTPS or localhost.\n\nPreferences, alarm schedules, notes, timer state, and daily statistics are stored in this browser's localStorage. Private browsing, storage clearing, or changing origin can remove or separate saved data. A visible notice appears when storage is unavailable. No user data is sent to an application backend. Unsplash photos and Google Fonts need network access; system fonts and an obsidian background provide fallbacks.\n\n## Shortcuts\n\nSpace starts/pauses the selected timer, R resets it, L records a stopwatch lap, F toggles focus mode, and Escape dismisses overlays or exits focus mode. Typing fields retain their normal keyboard behavior.",
    "categories": [
      "web",
      "design",
      "oss"
    ],
    "updated_at": "2026-10-30T15:19:35.078Z"
  },
  {
    "slug": "codeprep",
    "created_at": "2026-11-07T07:15:32.454Z",
    "live_url": "https://codeprep-a1zw.onrender.com/",
    "working": true,
    "short_description": "A Coding Practice Workplace",
    "category": "web",
    "description_html": "# CodePrep\n\nA local coding-practice workspace with a dark glass interface, public problem importing, real code execution, and help that stays hidden until you ask after a failed attempt.\n\n## Start\n\nRequirements: Node.js 22.12+ (Node 24 recommended), npm, and Python 3.10+ with venv/pip. On this Windows workspace, Chromium, GCC, Java, and the Scrapling Python environment have already been installed under `server/.tools`.\n\n```sh\nnpm run setup\n# Windows: install portable C/C++ and Java compilers without changing PATH\nnpm run setup:compilers\nnpm run dev\n```\n\nOpen http://127.0.0.1:5173. The API listens on 127.0.0.1:3001. `npm run build` followed by `npm start` serves the built app at http://127.0.0.1:3001.\n\nOn macOS/Linux, install Python 3.10+ (including venv/pip), g++, gcc, and JDK 21 with your system package manager. Set `CODEPREP_PYTHON_BIN`, `CODEPREP_CPP_BIN`, `CODEPREP_C_BIN`, `CODEPREP_JAVA_BIN`, and `CODEPREP_JAVAC_BIN` in `server/.env` if necessary. `npm run setup` installs Chromium, the JSON adapters, and Scrapling in a project-local virtual environment on all platforms. Compiler availability is detected; unavailable languages are disabled with a reason.\n\nNo MongoDB or AI key is required to import, edit, run, grade, save progress, or use the offline guides.\n\n## Practice flow\n\n1. Browse 390 problems or import a public URL/pasted statement.\n2. Review the extracted statement, examples, source, and test coverage before entering the workspace.\n3. Write code using the starter and the **I/O & tests** contract. Drafts are saved separately by problem and language.\n4. Run with **Run tests** or **Ctrl+Enter**. Results come from actual processes, never simulated AI execution.\n5. Inspect failed cases, edit, and try again. After a failure, optionally request a hint or explicitly confirm **Reveal & explain**.\n\nThe learning panel explains the approach, why it works, a walkthrough, code, complexity, and practical tips. Editing code or changing problems locks help again until that version has been run. The server independently enforces the failed-attempt, problem, code, language, and consent checks.\n\n## Execution and test coverage\n\n- JavaScript: Node.js; Python: Python 3; C/C++: GCC; Java: javac + JVM.\n- 74 problems have **18,733 distinct reference-checked cases** in total. Most have 256 cases; Climbing Stairs covers all 45 valid inputs. Cases include source examples, regressions, edge cases, and seeded generated inputs.\n- Expected values come from deterministic reference algorithms. Tests are selected by the server; requests cannot replace the official suite.\n- Special comparisons handle Two Sum index order, unordered answers, and nested anagram/subset groups. Numeric outputs have a small tolerance.\n- Other problems use their published examples and are explicitly marked **sample checks**. Passing samples never marks a problem fully accepted or solved.\n- Add up to 50 trusted custom input/output cases per run. These supplement the suite; they cannot weaken it or upgrade sample coverage.\n- The practice suites are not the source websites' hidden tests and do not prove optimal asymptotic complexity. Offline references favor readability in some cases and explain faster alternatives.\n\nFor JavaScript/Python, implement `solution(...)`. C++/Java use `class Solution` with a `solution(...)` method; the harness supplies main, JSON arguments, and output serialization. Read the starter signature: this app uses serialized arrays/JSON rather than automatically instantiating LeetCode ListNode/TreeNode or design-problem classes. For operation sequences, implement a function that processes the operations and returns their results. Heterogeneous/null-bearing values use JSON types where needed.\n\nC uses a full stdin/stdout program. For structured function problems, each argument is JSON on its own line and the answer must be JSON. Raw competitive-programming statements use their literal stdin/stdout format in every language. The **I/O & tests** tab shows the actual first input.\n\nCompilation, runtime exceptions, process exits, timeouts, and excessive output are reported. There are two concurrent execution slots, an 8-second function-suite deadline, a 30-second compile deadline, and bounded output. Raw stdin programs have a 2-second per-case deadline and a 45-second overall deadline. Java and Node have heap limits; native/Python execution is not OS-memory-sandboxed.\n\n**This is a trusted, single-user local runner. Submitted programs execute with your OS permissions in temporary directories. It is deliberately bound to loopback and must not be exposed as an untrusted public execution service. Public hosting requires an isolated worker/container judge with filesystem, network, CPU, and memory restrictions.** Child processes receive a reduced environment without API keys, but that is not a security sandbox.\n\n## Importing\n\nThe importer tries structured LeetCode data, static HTML/Next.js hydration (including GFG fields), **Scrapling browser-profile HTTP requests**, and then Playwright Chromium for JavaScript-rendered pages. Scrapling adds Chrome-style TLS/HTTP fingerprints for sites that reject the ordinary HTTP client; it only runs when the earlier paths cannot extract a complete statement. Successful imports display which path supplied the content. The shared parser handles generic articles/main content, standard and sample Input/Output sections, and Codeforces-style sample blocks.\n\nInstall or repair just this fallback with `npm run setup:scrapling`. It installs pinned Scrapling 0.5.1 and curl_cffi 0.17.0 under `server/.tools/scrapling-venv`; no extra Python browser download is required. Set `CODEPREP_SCRAPLING_ENABLED=false` to disable it, or `CODEPREP_SCRAPLING_PYTHON` to an absolute virtual-environment Python path. Missing/unavailable Scrapling continues to Playwright and the existing paste-statement recovery path. Its small curl-session adapter is version-specific; run the Python adapter tests before upgrading either dependency.\n\nAll network hops are checked for public HTTP(S) targets. Direct and Scrapling requests pin checked DNS addresses; redirects and browser requests are revalidated. Scrapling disables automatic redirects and environment proxies, verifies TLS certificates, caps decompressed bodies at 3 MB, and has a 25-second fallback deadline (up to four redirects). Its child process receives no API credentials. Browser service workers and WebSockets are blocked. Imports have size, request-count, and concurrency limits. There is no AI parsing and no third-party reader service.\n\n372 existing library entries were refreshed from public source statements. Some premium, unavailable, or legacy entries have no public examples; these show a paste/add-tests path instead of fabricated test answers. When live LeetCode access fails, an exact bundled source-link match may be used and is visibly labeled as a bundled fallback.\n\nNo importer can guarantee access to every page: login walls, CAPTCHA, paywalls, unavailable pages, and unfamiliar formats can require pasted text. Private hidden test suites cannot be scraped from a public statement. Always review an import, especially its examples and I/O contract.\n\n## Optional AI coaching\n\nCopy `server/.env.example` to `server/.env` if needed and set a valid `GROQ_API_KEY`. The default model is `llama-3.3-70b-versatile`, configurable with `LLM_MODEL`.\n\nOnly an explicitly requested hint or confirmed solution after a matching failed execution contacts Groq. Importing, starter code, test generation, and grading never contact AI. A coaching request sends the problem, attempted code, language, and up to five failed cases to the provider.\n\nAll 74 verified problems have authored offline hints and JavaScript reference explanations, used when the key is absent/rejected or the provider is unavailable. Each offline reference is executed against its full suite during tests. For arbitrary imported problems, optional AI coaching requires a working key. The current workspace's existing key was rejected during validation; replace it locally to enable live AI explanations. Do not commit keys.\n\n## Persistence\n\nSessions, progress, and imported problems are written atomically to `server/data/local/` (Git-ignored). Override the directory with `CODEPREP_DATA_DIR`. These files use local single-process storage, not a distributed database. Existing MongoDB history is not migrated automatically. Browser drafts and the session identifier are in localStorage; use the same browser profile to retain access to your progress.\n\n## Verification\n\n```sh\nnpm test          # parser, SSRF guards, source-example agreement, API gates,\n                  # all native languages, timeouts, browser rendering, Scrapling fallbacks,\n                  # and all 74 offline references against their full suites\nnpm run lint\nnpm run build\nnpm run test:imports # optional live LeetCode/GFG/CSES checks, including forced Scrapling fallback\n# Start npm run dev before this command:\nnpm run test:e2e   # desktop/mobile navigation, import preview, grading,\n                  # language switching, drafts, consent, accessible dialog close\n```\n\nE2E screenshots are saved in `test-results/`. The UI explanation response is mocked for repeatable E2E testing; server tests independently verify consent and offline fallback. Live source import checks were also performed against LeetCode, GeeksforGeeks, and CSES.\n\nScrapling tests cover fallback order, blocked/challenge pages, private redirects, DNS rebinding, response limits, and the actual installed Python adapter with network calls mocked. The Python adapter test is skipped if Scrapling is not installed; run setup first to include it. The explicit live checks depend on network/source availability and also verify that CSES input/output instructions and sidebar links do not become sample tests.\n\nMaintenance: `node server/scripts/refresh-catalog.js --missing-only` refreshes missing public statements; omit the flag to refresh the whole catalog. This is a manual maintenance task, not something triggered on every page load.",
    "title": "CodePrep",
    "tech_stack": [
      "Python",
      "JS",
      "Render",
      "Scrapling",
      "Playwright"
    ],
    "updated_at": "2026-11-07T07:15:47.183Z",
    "categories": [
      "web",
      "design",
      "oss",
      "software"
    ],
    "sort_order": 0,
    "thumbnail_url": "https://res.cloudinary.com/ucebpoei/image/upload/v1794035637/portfolio/pfoqxgpasfdprwm6lrxg.jpg",
    "screenshot_urls": [
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794035651/portfolio/uhximrufabqjxolnxixv.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794035669/portfolio/ijmdaek3dq6zjyaptsuq.jpg"
    ],
    "featured": false,
    "role": "Solo Contributor",
    "github_url": "https://github.com/vikash11004/codeprep/",
    "year": 2026
  },
  {
    "slug": "f1-predict",
    "sort_order": 0,
    "role": "Solo Contributor",
    "category": "web",
    "thumbnail_url": "https://res.cloudinary.com/ucebpoei/image/upload/v1789549626/portfolio/omrunnlzo7krcvvwzjlf.png",
    "github_url": "https://github.com/vikash11004/f1",
    "year": 2024,
    "title": "F1 Predict",
    "short_description": "a Formula 1 Prediction League application.",
    "live_url": "https://vikash11004.github.io/f1/",
    "created_at": "2026-07-02T06:34:51.803Z",
    "working": false,
    "screenshot_urls": [],
    "tech_stack": [
      "JS",
      "HTML",
      "CSS",
      "Firebase"
    ],
    "description_html": "# F1 PREDICT — Formula 1 Prediction League\n\nWelcome to **F1 PREDICT**, a Formula 1 Prediction League application. Predict the finishing order of every Grand Prix session, earn points, and compete on the season leaderboard.\n\n## Features\n\n- **Dashboard**: View upcoming races, recent results, and your prediction status.\n- **Races**: Browse the calendar, see session times, and access prediction builders.\n- **Prediction Builder**: Drag and drop drivers to build your predicted grid for Qualifying, Sprint, and Race sessions.\n- **Leaderboard**: Compete with other players and track your points across the season.\n- **Global Chat**: Talk with other players in real-time.\n\n## Tech Stack\n\nThis project is a client-side web application built with:\n- **HTML5** & **CSS3** (Custom properties, animations, and responsive layouts)\n- **Vanilla JavaScript** (ES6 modules for routing and UI logic)\n- **SheetJS** (Excel Export capabilities)\n- **Firebase** (Assumed for authentication and data, based on common structure)\n\n## Setup & Usage\n\nTo run the application locally:\n\n1. Clone this repository.\n2. Serve the directory using a local web server (e.g., using Python's `http.server`, Live Server extension in VS Code, or `npm` packages like `serve`).\n   ```bash\n   # Example using Python\n   python -m http.server 8000\n   ```\n3. Open your browser and navigate to `http://localhost:8000`.\n\n## Project Structure\n\n- `index.html`: The main entry point and app shell.\n- `/styles/`: Contains all CSS files (`base.css`, `components.css`, `layout.css`, `animations.css`).\n- `/js/`: Contains JavaScript modules handling authentication, dashboard, races, predictions, leaderboard, and UI routing.",
    "featured": false,
    "updated_at": "2026-11-07T06:46:51.552Z",
    "categories": [
      "web",
      "oss",
      "software"
    ]
  },
  {
    "slug": "f1-prediction-leauge",
    "tech_stack": [
      "Java Script",
      "CSS",
      "HTML",
      "Firebase"
    ],
    "short_description": "This is an Extension For My F1 Predict",
    "live_url": null,
    "updated_at": "2026-11-07T06:46:37.326Z",
    "categories": [
      "web",
      "oss",
      "software"
    ],
    "created_at": "2026-11-07T06:46:37.326Z",
    "category": "web",
    "screenshot_urls": [
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794033819/portfolio/klgjyexp93ngiwcz5vc3.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794033820/portfolio/duffpb0btxsdrfaagzij.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794033840/portfolio/elq6qumkdayzxihwxsvz.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794033851/portfolio/uerzeyhyllz7e2sth9w3.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794033875/portfolio/euo3vtr25ypii9jiiuf8.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794033893/portfolio/p5w0qicas6lrxaa3mczh.jpg"
    ],
    "working": true,
    "year": 2026,
    "featured": true,
    "sort_order": 0,
    "role": "Solo Contributor",
    "description_html": "# F1 PREDICT — Formula 1 Prediction League\n\nA real-time Formula 1 prediction and community competition platform built for the **2026 F1 Season** (11 teams, 22 drivers, 24 circuits). Predict the top 10 finishing order for every session, earn accuracy and bonus points, create private leagues, and climb the leaderboard.\n\n---\n\n## Features\n\n- **Race Calendar & Dashboard**: Countdown to upcoming Grand Prix weekends, session schedules (Standard & Sprint), and recent score summaries.\n- **Interactive Prediction Builder**: Drag-and-drop or rank-order top 10 driver predictions for Qualifying, Sprint, and Race sessions with automatic deadline lockouts.\n- **Deterministic Scoring Engine**: Position-differential accuracy points plus stacked bonuses (P1 correct, Top 3, Top 5, and Perfect 10).\n- **Private Rooms / Leagues**: Host private leagues with capacity limits, secure bearer invite links, and dedicated room standings.\n- **Gamification & Player Hub**: Level up with XP, maintain prediction streaks, and unlock performance badges.\n- **Global Leaderboard & Statistics**: Track season points, individual session wins, and round-by-round point deltas.\n- **Admin Results Workspace**: Dry-run preview and atomic publishing pipeline for official session results.\n- **Data Export**: Export user predictions, session outcomes, and standings directly to Excel (`.xlsx`) via SheetJS.\n\n---\n\n## Tech Stack\n\n- **Frontend**: Vanilla JavaScript (ES6 modules), HTML5, custom modular CSS (\"Paddock\" telemetry theme).\n- **Backend & Database**: Firebase Authentication, Cloud Firestore (real-time updates, strict security rules).\n- **Serverless**: Cloud Functions v2 (Node.js 22) for room operations, results publishing, and XP reconciliation.\n- **Utilities**: SheetJS for Excel exports, Playwright for automated UI smoke tests.\n\n---\n\n## Getting Started\n\n### 1. Static Local Server\nServe the app with any local web server:\n\n```bash\n# Using Python\npython -m http.server 8000\n\n# Or using npx serve\nnpx serve . -p 8000\n```\nOpen `http://localhost:8000` in your browser.\n\n### 2. Full Local Emulation (Optional)\nTo run with local Firebase Auth, Firestore, and Cloud Functions:\n\n```bash\nnpm install\nnpx firebase emulators:start --only auth,firestore,functions\n```\nVisit `http://localhost:8000/?emulators=1` to connect the app to local emulators.\n\n---\n\n## Project Structure\n\n```\n├── assets/          # Custom SVG icons, race telemetry graphics & local fonts\n├── docs/            # Architecture specs, security model, and room runbooks\n├── functions/       # Cloud Functions v2 (callable API, triggers, scoring)\n├── js/              # Client application modules (auth, predictions, rooms, UI)\n├── styles/          # Paddock design system (base, components, layout, animations)\n├── tests/           # Unit, integration (emulator), and Playwright UI tests\n├── firebase.json    # Firebase project & emulator configuration\n├── firestore.rules  # Firestore access control & security rules\n└── index.html       # App entry point & Content Security Policy (CSP)\n```\n\n---\n\n## Testing\n\n```bash\n# Run unit tests\nnpm run test:unit\n\n# Run Playwright browser UI smoke tests\nnpm run test:ui\n```\n\n---\n\n## License\n\nThis project is licensed under the MIT License.",
    "thumbnail_url": "https://res.cloudinary.com/ucebpoei/image/upload/v1794033736/portfolio/qmhi9xpf3r1gpb9lnvrz.jpg",
    "github_url": "https://github.com/vikash11004/f1predict",
    "title": "F1 Prediction Leauge"
  },
  {
    "slug": "xpenso",
    "category": "web",
    "sort_order": 1,
    "year": 2026,
    "working": false,
    "short_description": "Xpenso - AI-Powered Student Expense Tracker",
    "github_url": "https://github.com/vikash11004/xpenso",
    "role": "Project Lead",
    "screenshot_urls": [
      "assets/projects/xpenso/landing.jpeg",
      "assets/projects/xpenso/dashboard.jpeg",
      "assets/projects/xpenso/Budgetcategories.jpeg",
      "assets/projects/xpenso/income streams.jpeg",
      "assets/projects/xpenso/settings.jpeg",
      "assets/projects/xpenso/smart alerts.jpeg",
      "assets/projects/xpenso/visual reports.jpeg",
      "assets/projects/xpenso/456.png",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1793373684/portfolio/bm54dur4mdu9hxv61xg2.png"
    ],
    "live_url": "https://xpenso.vikashthyadi.in/",
    "description_html": "# Xpenso\n\nAn AI-powered student expense tracker built for students and first-time budgeters.\nTrack income, expenses, budgets, and spending insights with Firebase + Groq AI. \n\n---\n\n## Features\n\n* Real-time dashboard for income, expenses, balance, and transactions\n* Budget category management with filters and sorting\n* Income stream tracking\n* Interactive charts and reports using Chart.js\n* Smart financial alerts\n* AI-generated spending insights using Groq + LLaMA 3.3\n* Firebase Authentication (Email/Password + Google)\n* Responsive design for desktop and mobile\n\n---\n\n## Tech Stack\n\n### Frontend\n\n* HTML5\n* Tailwind CSS\n* Vanilla JavaScript\n\n### Backend / Database\n\n* Firebase Firestore\n\n### Authentication\n\n* Firebase Auth\n\n### AI\n\n* Groq Cloud API\n* LLaMA 3.3 70B Versatile\n\n### Charts\n\n* Chart.js\n\n### Hosting\n\n* Firebase Hosting\n* Vercel\n* Netlify\n* GitHub Pages\n\n---\n\n## Project Structure\n\n```bash\nxpenso/\n├── index.html\n├── signin.html\n├── signup.html\n├── dashboard.html\n├── budgetcategories.html\n├── incomestreams.html\n├── visualreports.html\n├── smartalerts.html\n├── settings.html\n│\n├── config.example.js\n├── config.js\n├── firebase-config.js\n├── auth.js\n├── db.js\n├── ai-service.js\n├── app.js\n├── theme.js\n├── global.css\n│\n├── .gitignore\n└── README.md\n```\n\n---\n\n## Installation\n\n### 1. Clone the Repository\n\n```bash\ngit clone https://github.com/YOUR_USERNAME/xpenso.git\ncd xpenso\n```\n\n### 2. Create Config File\n\n```bash\ncp config.example.js config.js\n```\n\n### 3. Add Firebase and Groq Credentials\n\nOpen `config.js` and add your credentials.\n\n---\n\n## Running the Project\n\n### Using Python\n\n```bash\npython -m http.server 5500\n```\n\n### Using Node.js\n\n```bash\nnpx serve .\n```\n\nThen open:\n\n```txt\nhttp://localhost:5500\n```\n\n---\n\n# Firebase Setup\n\n## Create Firebase Project\n\n1. Open Firebase Console\n2. Create a new project\n3. Disable Google Analytics if not needed\n\n---\n\n## Enable Authentication\n\nEnable:\n\n* Email/Password\n* Google Sign-In\n\n---\n\n## Create Firestore Database\n\n1. Open Firestore Database\n2. Create database\n3. Start in test mode\n4. Select your region\n\n---\n\n## Firebase Config Example\n\n```javascript\nfirebase: {\n    apiKey: \"YOUR_API_KEY\",\n    authDomain: \"your-project.firebaseapp.com\",\n    projectId: \"your-project\",\n    storageBucket: \"your-project.appspot.com\",\n    messagingSenderId: \"123456789\",\n    appId: \"YOUR_APP_ID\"\n}\n```\n\n---\n\n## Recommended Firestore Rules\n\n```javascript\nrules_version = '2';\n\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /users/{userId}/{document=**} {\n      allow read, write:\n      if request.auth != null &&\n         request.auth.uid == userId;\n    }\n  }\n}\n```\n\n---\n\n# Groq AI Setup\n\n1. Create a Groq account\n2. Generate an API key\n3. Add it to `config.js`\n\nExample:\n\n```javascript\ngroq: {\n    apiKey: \"YOUR_GROQ_API_KEY\",\n    apiUrl: \"https://api.groq.com/openai/v1/chat/completions\",\n    model: \"llama-3.3-70b-versatile\"\n}\n```\n\n---\n\n# Usage\n\n| Page                    | Purpose            |\n| ----------------------- | ------------------ |\n| `index.html`            | Landing page       |\n| `signup.html`           | User registration  |\n| `signin.html`           | User login         |\n| `dashboard.html`        | Expense dashboard  |\n| `budgetcategories.html` | Budget management  |\n| `incomestreams.html`    | Income tracking    |\n| `visualreports.html`    | Charts and reports |\n| `smartalerts.html`      | Spending alerts    |\n| `settings.html`         | User settings      |\n\n---\n\n# Firestore Data Structure\n\n```bash\nusers/{uid}/\n├── transactions/\n├── budgetCategories/\n├── alerts/\n└── aiInsights/\n```\n\n---\n\n# Contributing\n\n```bash\n# Fork the repository\n\n# Create a branch\ngit checkout -b feature/your-feature\n\n# Commit changes\ngit commit -m \"Add feature\"\n\n# Push branch\ngit push origin feature/your-feature\n```\n\nCreate a Pull Request after pushing your changes.\n\n---\n\n# License\n\nThis project is licensed under the MIT License.\n\n---\n\nBuilt for students who want clarity in the storm of money, spending, survival, and ambition.",
    "created_at": "2026-05-27T06:31:54.611Z",
    "thumbnail_url": "https://res.cloudinary.com/ucebpoei/image/upload/v1793373657/portfolio/elsac0fedoacajsc4cen.png",
    "tech_stack": [
      "JavaScript",
      "UI Design",
      "Charts",
      "Budgeting",
      "HTML",
      "CSS",
      "Llama 3.1 70 B-versatile",
      "GROQ Cloud API"
    ],
    "featured": true,
    "updated_at": "2026-11-07T06:47:23.765Z",
    "categories": [
      "web",
      "oss",
      "software"
    ],
    "title": "Xpenso"
  },
  {
    "slug": "bingo",
    "category": "web",
    "working": false,
    "live_url": "https://bingo-game-cagr.onrender.com/",
    "sort_order": 2,
    "title": "Bingo",
    "short_description": "A Multiplayer Bingo Game",
    "github_url": "https://github.com/vikash11004/bingo-game",
    "tech_stack": [
      "JavaScript",
      "Realtime UX",
      "Game UI",
      "Express.js",
      "Socket.IO",
      "Vanilla Javascript",
      "HTML",
      "CSS"
    ],
    "description_html": "# Multiplayer Bingo Game\n\nA real-time multiplayer Bingo game built with Node.js, Express, Socket.IO, and Tailwind CSS.\n\n## Features\n\n- **Real-time multiplayer gameplay** - Two players can play simultaneously\n- **Custom grid setup** - Players create their own 5x5 Bingo grids\n- **Turn-based gameplay** - Players take turns selecting numbers\n- **Live game state sync** - All actions are synchronized in real-time\n- **Winner detection** - Automatic detection of winning patterns (rows, columns, diagonals)\n- **Session leaderboard** - Track wins across multiple games\n- **Responsive design** - Works on desktop and mobile devices\n\n## Installation\n\n1. **Clone or download the project**\n2. **Install dependencies:**\n   ```bash\n   npm install\n   ```\n\n## Running the Game\n\n1. **Start the server:**\n   ```bash\n   npm start\n   ```\n   \n   For development with auto-restart:\n   ```bash\n   npm run dev\n   ```\n\n2. **Open your browser and navigate to:**\n   ```\n   http://localhost:3000\n   ```\n\n## How to Play\n\n1. **Create a Game:**\n   - Enter your name\n   - Click \"Create Game\"\n   - Share the generated game code with another player\n\n2. **Join a Game:**\n   - Enter your name\n   - Enter the game code provided by the game creator\n   - Click \"Join\"\n\n3. **Setup Your Grid:**\n   - Click cells in your preferred order to place numbers 1-25\n   - Submit your grid when complete\n   - Wait for the other player to finish setup\n\n4. **Play the Game:**\n   - Take turns selecting numbers from the pool\n   - Numbers are automatically marked on both players' grids\n   - First player to complete a row, column, or diagonal wins!\n\n## Technical Details\n\n### Server-side (Node.js)\n- **Express.js** - Web server framework\n- **Socket.IO** - Real-time communication\n- **Game logic** - Turn management, winner detection, room management\n\n### Client-side\n- **Vanilla JavaScript** - Game interface and logic\n- **Socket.IO Client** - Real-time communication with server\n- **Tailwind CSS** - Styling and responsive design\n\n### Game Rules\n- 5x5 Bingo grid\n- Players arrange numbers 1-25 in any order they choose\n- Win conditions: Complete any row, column, or diagonal\n- Turn-based number selection from a shared pool\n\n## Project Structure\n\n```\nbingo-multiplayer/\n├── server.js              # Node.js server with game logic\n├── package.json           # Dependencies and scripts\n├── public/                # Client-side files\n│   ├── index.html        # Main HTML file\n│   ├── script.js         # Client-side JavaScript\n│   └── styles.css        # CSS styles\n└── README.md             # This file\n```\n\n## Debugging Features\n\n- Console logging for all major game events\n- Error handling for network issues\n- Input validation for player names and game codes\n- Connection status indicators\n\n## Dependencies\n\n- **express**: ^4.18.2 - Web framework\n- **socket.io**: ^4.7.2 - Real-time communication\n- **nodemon**: ^3.0.1 (dev) - Auto-restart during development\n\n## Browser Compatibility\n\n- Modern browsers with ES6+ support\n- WebSocket support required for real-time features\n- Responsive design works on mobile and desktop",
    "categories": [
      "web",
      "oss",
      "software"
    ],
    "screenshot_urls": [
      "assets/projects/bingo/landing.jpg",
      "assets/projects/bingo/setupgrid.jpg",
      "assets/projects/bingo/waiting room.jpg",
      "assets/projects/bingo/gameroom.jpg",
      "assets/projects/bingo/gameplay.jpg",
      "assets/projects/bingo/rematch.jpg",
      "assets/projects/bingo/gameover.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794035875/portfolio/cadqzcrdyeyau8w4emjx.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794036016/portfolio/ymvtvmqj2mbl9agtvm4k.jpg",
      "https://res.cloudinary.com/ucebpoei/image/upload/v1794036058/portfolio/xayftznmqqg7ewvmqgnm.jpg"
    ],
    "updated_at": "2026-11-07T07:21:01.352Z",
    "year": 2025,
    "created_at": "2026-05-27T06:31:54.612Z",
    "featured": false,
    "thumbnail_url": "https://res.cloudinary.com/ucebpoei/image/upload/v1794035832/portfolio/jtodrfqojekk3phmyzyx.jpg",
    "role": "Solo Contributor"
  },
  {
    "slug": "finpath",
    "tech_stack": [
      "Python",
      "Streamlit",
      "FAISS(faiss-cpu)",
      "sentence-transformers/all-MiniLM-L6-v2",
      "Llama 3 70B (via Groq API)",
      "LangChain"
    ],
    "role": "Project Lead",
    "live_url": null,
    "screenshot_urls": [
      "assets/projects/finpath/1.png"
    ],
    "updated_at": "2026-10-30T15:20:18.840Z",
    "categories": [
      "web",
      "oss",
      "software"
    ],
    "thumbnail_url": "assets/projects/finpath/1.png",
    "category": "web",
    "title": "FinPath",
    "created_at": "2026-05-27T06:31:54.612Z",
    "year": 2026,
    "featured": false,
    "sort_order": 3,
    "description_html": "# 🏦 FinPath AI\n\n**Regulatory-Aware Financial Navigation System with RAG-Powered Chatbot**\n\nFinPath AI simplifies complex banking and financial processes into clear, structured, step-by-step guidance. It is powered by a Retrieval-Augmented Generation (RAG) pipeline using FAISS vector search and Llama 3 via Groq.\n\n---\n\n## Features\n\n- **RAG Pipeline** — Retrieves relevant knowledge chunks from locally stored financial process documents using FAISS + Sentence Transformers.\n- **Structured Responses** — Every answer follows a consistent format: Overview, Step-by-Step Process, Required Documents, Eligibility, Timeline, and Common Mistakes.\n- **Context-Grounded** — Responses are based ONLY on the retrieved knowledge base. No hallucination.\n- **Streaming Chat** — Real-time token streaming for a responsive chat experience.\n- **Product-Aware** — Users select a financial product (Savings Account, Personal Loan, KYC) to scope their queries.\n- **Profile-Aware** — Supports Salaried, Self-Employed, and Student user profiles.\n- **Suggested Actions** — Quick-action buttons for common follow-up queries.\n\n---\n\n## Tech Stack\n\n| Component         | Technology                              |\n| ----------------- | --------------------------------------- |\n| Frontend          | Streamlit                               |\n| Vector Database   | FAISS (faiss-cpu)                       |\n| Embeddings        | sentence-transformers/all-MiniLM-L6-v2  |\n| LLM               | Llama 3 70B (via Groq API)              |\n| Framework         | LangChain                               |\n| Language          | Python 3.10+                            |\n\n---\n\n## Project Structure\n\n```\nfinpath_ai/\n├── app.py                 # Streamlit frontend\n├── rag_pipeline.py        # RAG: load, chunk, embed, index, retrieve\n├── llm_service.py         # LLM service layer (Groq API + system prompt)\n├── data/\n│   ├── savings_account.txt\n│   ├── personal_loan.txt\n│   └── kyc.txt\n├── faiss_index/           # Auto-generated FAISS index files\n├── .env                   # API key configuration\n├── requirements.txt\n└── README.md\n```\n\n---\n\n## Quick Start\n\n### 1. Clone & Navigate\n\n```bash\ncd finpath_ai\n```\n\n### 2. Create Virtual Environment (Recommended)\n\n```bash\npython -m venv venv\nvenv\\Scripts\\activate        # Windows\n# source venv/bin/activate   # macOS/Linux\n```\n\n### 3. Install Dependencies\n\n```bash\npip install -r requirements.txt\n```\n\n### 4. Configure API Key\n\nGet a **free** Groq API key from [https://console.groq.com](https://console.groq.com).\n\nEdit the `.env` file:\n\n```env\nGROQ_API_KEY=gsk_your_actual_key_here\n```\n\n### 5. Run the Application\n\n```bash\nstreamlit run app.py\n```\n\nThe app will open at `http://localhost:8501`.\n\n---\n\n## How It Works\n\n```\nUser Question\n      │\n      ▼\n┌─────────────┐\n│  Product +   │\n│  Query       │\n│  Enrichment  │\n└──────┬──────┘\n       │\n       ▼\n┌─────────────┐      ┌──────────────┐\n│   FAISS      │◄────│  Knowledge   │\n│   Vector     │     │  Base (.txt) │\n│   Search     │     └──────────────┘\n└──────┬──────┘\n       │ Top-4 Chunks\n       ▼\n┌─────────────┐\n│  System      │\n│  Prompt +    │\n│  Context +   │\n│  User Query  │\n└──────┬──────┘\n       │\n       ▼\n┌─────────────┐\n│  Llama 3     │\n│  (via Groq)  │\n└──────┬──────┘\n       │\n       ▼\n  Structured Response\n```\n\n1. User selects a financial product and asks a question.\n2. The query is enriched with product context and sent to FAISS.\n3. Top 4 relevant knowledge chunks are retrieved.\n4. Chunks are injected into the system prompt alongside the user question.\n5. Llama 3 generates a structured, context-grounded response.\n6. Response is streamed to the Streamlit chat interface.\n\n---\n\n## Knowledge Base\n\nAdd new financial products by creating `.txt` files in the `data/` directory following this format:\n\n```\nProduct: [Product Name]\n\nOverview:\n...\n\nEligibility Criteria:\n...\n\nRequired Documents:\n...\n\nStep-by-Step Process:\n1.\n2.\n3.\n\nTimeline:\n...\n\nCommon Rejection Reasons:\n...\n```\n\nAfter adding new files, **delete the `faiss_index/` folder** and restart the app to rebuild the index.\n\n---\n\n## Configuration\n\nAll configuration is managed via the `.env` file:\n\n| Variable          | Default              | Description                     |\n| ----------------- | -------------------- | ------------------------------- |\n| `GROQ_API_KEY`    | *(required)*         | Your Groq API key               |\n| `LLM_MODEL`       | `llama3-70b-8192`    | Groq model identifier           |\n| `LLM_TEMPERATURE` | `0.2`                | Response creativity (0.0–1.0)   |\n| `LLM_MAX_TOKENS`  | `1024`               | Max tokens in response          |\n\n---\n\n## License\n\nThis project is for educational and demonstration purposes.\n\n---\n\n*Built with precision for the intersection of AI and financial services.*",
    "short_description": "Regulatory-Aware Financial Navigation System with RAG-Powered Chatbot",
    "github_url": "https://github.com/vikash11004/finpath"
  },
  {
    "slug": "flowfin",
    "categories": [
      "oss",
      "software"
    ],
    "role": "Group Lead",
    "updated_at": "2026-11-07T05:53:27.309Z",
    "thumbnail_url": "assets/projects/flofin/1.png",
    "tech_stack": [
      "Python",
      "Powershell"
    ],
    "screenshot_urls": [
      "assets/projects/flofin/1.png"
    ],
    "featured": false,
    "year": 2025,
    "title": "FlowFin",
    "short_description": "Privacy-First Credit Scoring MVP App",
    "created_at": "2026-05-27T06:31:54.612Z",
    "category": "oss",
    "github_url": "https://github.com/vikash11004/FlowFin",
    "description_html": "# Privacy-First Credit Scoring MVP\n\n## 🎯 Core Philosophy\n\nThis system calculates credit scores from transaction data WITHOUT storing or analyzing:\n- ❌ Transaction descriptions (e.g., \"Starbucks\", \"Rent to John\")\n- ❌ User IDs or personal identifiers\n- ❌ Transaction IDs (no tracking)\n- ❌ Merchant categories (e.g., \"dining\", \"entertainment\")\n\n**What we DO analyze:**\n- ✅ Behavioral patterns (income stability, spending volatility)\n- ✅ Cashflow health (credits vs debits)\n- ✅ Financial discipline (balance trends, savings)\n- ✅ Transaction consistency (timing patterns)\n\n## 🔐 Privacy Guarantees\n\n### What Gets Destroyed\nWhen you upload transaction data with columns like:\n```\ntxn_id, user_id, description, type, category, amount, balance\n```\n\nOur sanitization pipeline **permanently removes**:\n- `txn_id` → DESTROYED\n- `user_id` → DESTROYED  \n- `description` → DESTROYED\n- `category` → DESTROYED\n\n### What Remains\nOnly behavioral signals:\n- `type` (credit/debit)\n- `amount` (converted to behavioral buckets)\n- `balance` (converted to behavioral buckets)\n\n### Why This Works\n\n**Traditional credit scoring:**\n- \"You spent $50 at Starbucks 20 times\" → Infers lifestyle\n- \"You paid rent to John Doe\" → Identifies landlord\n- User_ID links all transactions → Full identity graph\n\n**Our approach:**\n- \"Regular small debits with consistent timing\" → Behavioral pattern\n- \"Large monthly debit with low volatility\" → Rent-like behavior (but we don't KNOW it's rent)\n- No IDs → No identity graph possible\n\n### No Reverse Mapping\n\nOnce data is sanitized, you CANNOT:\n- Identify which merchant was visited\n- Link transactions back to individuals\n- Infer what was purchased\n- Reconstruct spending narratives\n\n**This is irreversible by design.**\n\n## 🚀 Quick Start (< 5 Minutes)\n\n### 1. Install Dependencies\n```bash\npip install -r requirements.txt\n```\n\n### 2. Train the Model (First Time Only)\n```bash\npython src/model/train.py\n```\n\nThis generates:\n- `credit_model.pkl` (RandomForest model)\n- `behavioral_features.csv` (training features)\n\n### 3. Start API Server\n```bash\npython src/api/app.py\n```\n\nServer starts at: `http://localhost:8000`\nAPI docs at: `http://localhost:8000/docs`\n\n### 4. Test with Sample Data\n```bash\n# Option A: Use curl\ncurl -X POST \"http://localhost:8000/full-pipeline\" \\\n  -F \"file=@data/raw/transactions.csv\" \\\n  -F \"n_synthetic=1000\"\n\n# Option B: Use Python\npython -c \"\nimport requests\nwith open('data/raw/transactions.csv', 'rb') as f:\n    response = requests.post('http://localhost:8000/full-pipeline', files={'file': f})\n    print(response.json())\n\"\n```\n\n## 📊 API Endpoints\n\n### POST /upload\nUpload transaction CSV file.\n```bash\ncurl -X POST \"http://localhost:8000/upload\" -F \"file=@transactions.csv\"\n```\n\n### POST /generate-synthetic\nGenerate privacy-safe synthetic data.\n```bash\ncurl -X POST \"http://localhost:8000/generate-synthetic?n_synthetic=1000\"\n```\n\n### POST /credit-score\nCalculate credit score with explanation.\n```bash\ncurl -X POST \"http://localhost:8000/credit-score\"\n```\n\n### POST /full-pipeline\nComplete pipeline in one call.\n```bash\ncurl -X POST \"http://localhost:8000/full-pipeline\" -F \"file=@transactions.csv\"\n```\n\n## 📁 Project Structure\n\n```\ncredit_score_mvp/\n├── data/\n│   ├── raw/                    # Original transactions (WITH identifiers)\n│   │   └── transactions.csv    # Sample: txn_id, user_id, description, etc.\n│   └── synthetic/              # Generated synthetic data (NO identifiers)\n│       └── synthetic_transactions.csv\n│\n├── src/\n│   ├── privacy/\n│   │   └── sanitize_and_synthesize.py  # Destroys identifiers, generates synthetic\n│   │\n│   ├── features/\n│   │   └── behavioral_features.py      # Extracts 10 behavioral features\n│   │\n│   ├── model/\n│   │   ├── train.py                    # Trains RandomForest credit model\n│   │   ├── score.py                    # Predicts credit scores (300-900)\n│   │   └── explain.py                  # Human-readable explanations\n│   │\n│   └── api/\n│       └── app.py                      # FastAPI server\n│\n├── requirements.txt\n├── README.md\n└── credit_model.pkl                    # Trained model (generated)\n```\n\n## 🧠 How It Works\n\n### Step 1: Privacy Sanitization\n```python\n# Input: transactions WITH identifiers\ndf = pd.read_csv('transactions.csv')\n# Columns: txn_id, user_id, description, type, category, amount, balance\n\n# Sanitize: DESTROY identifiers\nsanitizer = PrivacySanitizer()\nsanitized = sanitizer.sanitize(df)\n# Columns: type, amount, balance (ONLY)\n# ❌ txn_id, user_id, description, category → PERMANENTLY REMOVED\n```\n\n### Step 2: Synthetic Data Generation\n```python\n# Generate 1000 synthetic transactions with ±15% noise\nsynthetic_df = sanitizer.generate_synthetic(sanitized, n_synthetic=1000)\n# Result: 1000 transactions preserving behavioral patterns, but NO identities\n```\n\n### Step 3: Behavioral Feature Extraction\n```python\nextractor = BehavioralFeatureExtractor()\nfeatures = extractor.extract_features(synthetic_df)\n# Outputs 10 features:\n# - income_stability (inverse of coefficient of variation)\n# - expense_volatility (std/mean of debits)\n# - savings_discipline (balance trend slope)\n# - cashflow_health (credit/debit ratio)\n# - transaction_consistency (timing regularity)\n# - liquidity_stress (low balance frequency)\n# - spending_aggression (large debit frequency)\n# - avg_balance, total_transactions, credit_debit_ratio\n```\n\n### Step 4: Credit Scoring\n```python\nscorer = CreditScorer('credit_model.pkl')\nresult = scorer.score(features)\n# Returns:\n# {\n#   'credit_score': 748,\n#   'risk_level': 'Low Risk',\n#   'risk_emoji': '🟢',\n#   'top_features': [...],\n#   'model_confidence': 0.85\n# }\n```\n\n### Step 5: Explanation Generation\n```python\nexplainer = CreditExplainer()\nexplanation = explainer.generate_explanation(\n    credit_score=748,\n    risk_level='Low Risk',\n    features=features,\n    top_features=result['top_features']\n)\n# Returns human-readable text:\n# \"Your credit score reflects good financial behavior. Consistent income \n#  patterns and predictable spending habits. Your financial profile shows \n#  growing account balance, with healthy income-to-expense ratio...\"\n```\n\n## 🎯 Credit Score Ranges\n\n| Score Range | Risk Level | Emoji | Description |\n|-------------|-----------|-------|-------------|\n| 800-900 | Excellent | 🌟 | Outstanding financial behavior |\n| 700-799 | Low Risk | 🟢 | Strong financial patterns |\n| 600-699 | Moderate Risk | 🟡 | Acceptable behavior with room for improvement |\n| 500-599 | High Risk | 🟠 | Concerning patterns detected |\n| 300-499 | Very High Risk | 🔴 | Significant financial challenges |\n\n## 🔬 Behavioral Features Explained\n\n1. **income_stability** (0-1): How consistent is income?\n   - Calculated as: `1 / (1 + coefficient_of_variation)`\n   - High = Predictable income (good)\n   - Low = Irregular income (concerning)\n\n2. **expense_volatility** (0-1+): How variable are expenses?\n   - Calculated as: `std_dev(debits) / mean(debits)`\n   - Low = Predictable spending (good)\n   - High = Erratic spending (concerning)\n\n3. **savings_discipline** (-1 to +1): Is balance growing or shrinking?\n   - Calculated as: `slope of balance trend`\n   - Positive = Growing savings (good)\n   - Negative = Depleting funds (concerning)\n\n4. **cashflow_health** (0-2+): Income vs expenses ratio\n   - Calculated as: `total_credits / total_debits`\n   - >1.5 = Strong surplus (good)\n   - <1.1 = Barely breaking even (concerning)\n\n5. **transaction_consistency** (0-1): How regular are transaction timings?\n   - Calculated from: `time gaps between transactions`\n   - High = Regular patterns (good)\n   - Low = Irregular activity (neutral/concerning)\n\n6. **liquidity_stress** (0-1): How often is balance low?\n   - Calculated as: `frequency of balance < 20th percentile`\n   - Low = Consistently liquid (good)\n   - High = Frequent low-balance periods (concerning)\n\n7. **spending_aggression** (0-1): How often are large debits made?\n   - Calculated as: `frequency of debits > 80th percentile`\n   - Low = Controlled spending (good)\n   - High = Frequent large purchases (concerning)\n\n## 🤔 Why This Approach?\n\n### Traditional Credit Scoring Problems\n1. **Identity Leakage**: \"User_ID 12345 spent at Starbucks\" → Full consumer graph\n2. **Merchant Inference**: \"Category: Dining\" → Lifestyle profiling\n3. **Transaction Tracking**: \"txn_id links to previous purchases\" → Surveillance\n4. **Personal Identifiers**: \"Name, SSN, Address\" → Privacy nightmare\n\n### Our Solution\n1. **No Identifiers**: Impossible to link back to individuals\n2. **No Semantics**: Cannot infer what/where/from whom\n3. **Behavioral Only**: Patterns reveal creditworthiness WITHOUT surveillance\n4. **Synthetic Data**: Even behavioral patterns are noise-injected (±15%)\n\n### Why Behavioral Data ≠ Surveillance\n**Surveillance:**\n- \"John Doe bought coffee at Starbucks on 5th Ave at 8:32 AM\"\n- Tracks WHO, WHAT, WHERE, WHEN\n- Enables profiling, targeting, discrimination\n\n**Our Approach:**\n- \"Regular small debits with low volatility\"\n- Analyzes HOW (behavior), not WHO/WHAT/WHERE\n- Cannot reverse engineer identities or transactions\n\n### Ethical Considerations\n\n**This system is designed to be:**\n1. **Defensible**: Can explain to regulators why privacy is preserved\n2. **Minimal**: Only collects what's needed (behavioral patterns)\n3. **Explainable**: Users understand WHY they got their score\n4. **Non-discriminatory**: No demographics, locations, or lifestyle signals\n\n**This system will NEVER:**\n1. Store transaction descriptions\n2. Link transactions to individuals\n3. Infer merchant identities\n4. Enable reverse lookups\n\n## 🧪 Testing\n\n### Unit Tests (Future)\n```bash\npytest tests/\n```\n\n### Manual Testing\n```bash\n# 1. Generate synthetic data\npython src/privacy/sanitize_and_synthesize.py\n\n# 2. Extract features\npython src/features/behavioral_features.py\n\n# 3. Train model\npython src/model/train.py\n\n# 4. Calculate score\npython src/model/score.py\n```\n\n## 🛡️ Security Considerations\n\n1. **Data Retention**: Raw transaction data (WITH identifiers) should be deleted immediately after sanitization\n2. **Model Updates**: Retrain periodically on fresh synthetic data\n3. **API Security**: Add authentication (not included in MVP)\n4. **Audit Logging**: Log predictions (scores) but NOT input data\n\n## 📝 License\n\nMIT License - Use freely, but understand privacy implications.\n\n## 🤝 Contributing\n\nThis is an MVP. Improvements welcome:\n- [ ] Add authentication to API\n- [ ] Improve feature engineering\n- [ ] Add model versioning\n- [ ] Create dashboard UI\n- [ ] Add automated tests\n- [ ] Benchmark against traditional credit models\n\n## ⚠️ Disclaimer\n\nThis is a PROTOTYPE for demonstrating privacy-preserving credit scoring. NOT intended for production use without:\n1. Regulatory approval\n2. Extensive testing\n3. Security hardening\n4. Legal review\n\n---\n\n**Built with privacy as the foundation, not an afterthought.**",
    "live_url": null,
    "working": true,
    "sort_order": 4
  },
  {
    "slug": "fitlife",
    "featured": false,
    "created_at": "2026-05-27T06:31:54.612Z",
    "title": "FitLife",
    "tech_stack": [
      "Figma"
    ],
    "categories": [
      "design"
    ],
    "updated_at": "2026-06-13T06:33:47.365Z",
    "description_html": "<p>A health and fitness experience centered on habits, movement, and daily progress tracking.</p>",
    "role": "Solo Contributor",
    "live_url": "https://www.figma.com/design/6FDRJiYJSGPcrBnSvbOEYU/Fitness-App?node-id=0-1&t=7x37vQmTKjNTSY3G-1",
    "sort_order": 6,
    "short_description": "A Fitness App Designed in Figma",
    "github_url": null,
    "thumbnail_url": "assets/projects/fitlife/1.png",
    "year": 2026,
    "screenshot_urls": [],
    "category": "design"
  },
  {
    "slug": "clg-comp",
    "thumbnail_url": "assets/projects/clg-comp/1.png",
    "tech_stack": [
      "JavaScript",
      "Campus Tools",
      "Typescript",
      "Java",
      "Android Studio",
      "HTML"
    ],
    "featured": false,
    "title": "College Companion",
    "categories": [
      "oss",
      "software"
    ],
    "updated_at": "2026-06-13T06:24:25.901Z",
    "created_at": "2026-05-27T06:31:54.612Z",
    "description_html": "# College Companion - Offline App\n\nA completely offline academic management mobile app built with Capacitor and vanilla JavaScript.\n\n## Features\n- 📊 CGPA Calculator with grade tracking\n- 📝 Assignment manager with due dates\n- 📚 Exam scheduler\n- 📈 Attendance tracker (Bunk-o-meter)  \n- 📅 Timetable photo storage\n- ⚙️ Settings with theme switching\n- 💾 Data import/export functionality\n- 🌙 Dark/Light theme support\n\n## Tech Stack\n- **Frontend:** Pure HTML, CSS, JavaScript\n- **Storage:** localStorage (completely offline)\n- **Mobile:** Capacitor for Android/iOS\n- **No Backend:** Zero server dependencies\n\n## Project Structure\n```\ndist/           # Offline web app files\n├── index.html  # App entry point\n├── index.html  # Main dashboard (home page)\n├── cgpa.html   # CGPA calculator\n├── assignments.html # Assignment manager\n├── exams.html  # Exam scheduler\n├── bunkometer.html # Attendance tracker\n├── timetable.html # Timetable viewer\n├── settings.html # App settings\n├── style.css   # App styling\n└── app.js      # Data management & utilities\n\nandroid/        # Capacitor Android project\nnode_modules/   # Dependencies\npackage.json    # Node.js dependencies\ncapacitor.config.ts # Capacitor configuration\n```\n\n## Build & Run\n\n### Install APK (Easiest)\n1. Install the APK from https://github.com/vikash11004/college-companion/releases/download/v1.0.0/college-companion.apk\n2. App works immediately - no setup needed!\n\n### Development Build\n```bash\n# Install dependencies\nnpm install\n\n# Sync to Android\nnpx cap sync android\n\n# Build APK\ncd android\n./gradlew assembleDebug\n```\n\n## Data Storage\n- All data stored locally in browser localStorage\n- No internet connection required\n- Data persists between app launches\n- Export/import functionality in Settings\n\n## Version: 2.0 (Offline)\nBuilt on August 11, 2025",
    "year": 2025,
    "short_description": "A completely offline academic management mobile app built with Capacitor and vanilla JavaScript.",
    "live_url": "https://github.com/vikash11004/college-companion/releases/download/v1.0.0/college-companion.apk",
    "screenshot_urls": [
      "assets/projects/clg-comp/1.png",
      "assets/projects/clg-comp/2.png",
      "assets/projects/clg-comp/3.png",
      "assets/projects/clg-comp/4.png",
      "assets/projects/clg-comp/5.png",
      "assets/projects/clg-comp/6.png",
      "assets/projects/clg-comp/7.png"
    ],
    "sort_order": 7,
    "role": "Solo Contributor",
    "github_url": "https://github.com/vikash11004/college-companion",
    "category": "oss"
  },
  {
    "slug": "ipa",
    "live_url": null,
    "screenshot_urls": [
      "assets/projects/ipa/1.png"
    ],
    "sort_order": 8,
    "category": "web",
    "github_url": "https://github.com/vikash11004/ipa",
    "thumbnail_url": "assets/projects/ipa/1.png",
    "tech_stack": [
      "Javascript",
      "HTML5",
      "MySQL",
      "PHP",
      "FPDF"
    ],
    "role": "Group Lead",
    "featured": false,
    "updated_at": "2026-06-13T06:22:31.855Z",
    "categories": [
      "web",
      "oss"
    ],
    "short_description": "A multi-role workflow application for managing procurement requests with a hierarchical approval process. Built with PHP and MySQL.",
    "created_at": "2026-05-27T06:31:54.612Z",
    "title": "IPA",
    "description_html": "# IPA - Inventory Procurement & Approval System\n\nA multi-role workflow application for managing procurement requests with a hierarchical approval process. Built with PHP and MySQL.\n\n## 📋 Overview\n\nThe IPA system facilitates a three-tier approval workflow for inventory procurement requests:\n- **DEO (Data Entry Operator)**: Creates and submits procurement requests\n- **HOD (Head of Department)**: Reviews and approves/rejects requests from DEOs\n- **Principal**: Final approval authority for requests\n\n## ✨ Features\n\n### User Management\n- Secure user registration and authentication\n- Role-based access control (DEO, HOD, Principal)\n- Password hashing and session management\n\n### Procurement Workflow\n- **DEO Dashboard**: Create requests with multiple items and quantities\n- **HOD Dashboard**: Review pending requests and approve/reject\n- **Principal Dashboard**: Final approval of HOD-approved requests\n- Status tracking: PENDING_HOD → PENDING_PRINCIPAL → APPROVED\n\n### PDF Generation\n- Automatic PDF generation for approved requests\n- Professional formatting with request details\n- Download and archive functionality\n\n### Request Management\n- View request details and status\n- Track approval timeline\n- Multi-item support in single request\n\n## 🛠️ Tech Stack\n\n- **Backend**: PHP 7.4+\n- **Database**: MySQL 8.0+\n- **Frontend**: HTML5, Bootstrap 5.3.2\n- **PDF Library**: FPDF\n- **Authentication**: Session-based with password hashing\n\n## 📁 Project Structure\n\n```\nIPA/\n├── login.php              # User authentication\n├── register.php           # User registration\n├── logout.php             # Session termination\n├── deo_form.php           # DEO: Create new request\n├── deo_view.php           # DEO: View request details\n├── hod_dashboard.php      # HOD: Review pending requests\n├── hod_view.php           # HOD: Approve/reject requests\n├── principal_dashboard.php # Principal: Review HOD-approved requests\n├── principal_view.php     # Principal: Final approval\n├── generate_pdf.php       # PDF generation for approved requests\n├── db.php                 # Database connection (not tracked)\n├── sql                    # Database schema and setup\n└── .gitignore            # Git ignore rules\n```\n\n## 🚀 Installation\n\n### Prerequisites\n- PHP 7.4 or higher\n- MySQL 8.0 or higher\n- Web server (Apache/Nginx)\n- FPDF library\n\n### Database Setup\n\n1. Create the database and user:\n```sql\nCREATE DATABASE IF NOT EXISTS ipa_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\nCREATE USER IF NOT EXISTS 'ipa_user'@'localhost' IDENTIFIED BY 'ipa_pass';\nGRANT ALL PRIVILEGES ON ipa_db.* TO 'ipa_user'@'localhost';\nFLUSH PRIVILEGES;\n```\n\n2. Import the schema:\n```bash\nmysql -u root -p ipa_db < sql\n```\n\n### Application Setup\n\n1. Clone the repository:\n```bash\ngit clone https://github.com/yourusername/IPA.git\ncd IPA\n```\n\n2. Create `db.php` configuration file:\n```php\n<?php\n$host = 'localhost';\n$db = 'ipa_db';\n$user = 'ipa_user';\n$pass = 'ipa_pass';\n\ntry {\n    $pdo = new PDO(\"mysql:host=$host;dbname=$db;charset=utf8mb4\", $user, $pass);\n    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n} catch (PDOException $e) {\n    die(\"Database connection failed: \" . $e->getMessage());\n}\n?>\n```\n\n3. Set up web server to point to the project directory\n\n4. Ensure write permissions for PDF directory:\n```bash\nmkdir -p pdfs\nchmod 755 pdfs\n```\n\n## 📖 Usage\n\n### First-Time Setup\n\n1. Access the application at `http://localhost/IPA`\n2. Register users with appropriate roles:\n   - DEO: For creating requests\n   - HOD: For departmental approval\n   - Principal: For final approval\n\n### Workflow\n\n1. **DEO Creates Request**:\n   - Login as DEO\n   - Fill out request form with items and quantities\n   - Submit for HOD approval\n\n2. **HOD Reviews Request**:\n   - Login as HOD\n   - View pending requests in dashboard\n   - Review details and approve/reject\n\n3. **Principal Final Approval**:\n   - Login as Principal\n   - Review HOD-approved requests\n   - Provide final approval\n   - System generates PDF automatically\n\n4. **Download PDF**:\n   - Approved requests generate PDF documents\n   - Available for download from request view page\n\n## 🔐 Security Features\n\n- Password hashing using PHP's `password_hash()`\n- Session-based authentication\n- Role-based access control\n- SQL injection prevention with prepared statements\n- CSRF protection through session validation\n- Email validation\n\n## 📊 Database Schema\n\n### Tables\n- **users**: User accounts and roles\n- **requests**: Procurement requests with status tracking\n- **request_items**: Individual items in each request\n\n### Relationships\n- One user (DEO) creates many requests\n- One request has many items\n- HOD and Principal are linked to requests upon approval\n\n## 🤝 Contributing\n\nContributions are welcome! Please feel free to submit a Pull Request.\n\n## 📝 License\n\nThis project is open source and available under the [MIT License](LICENSE).\n\n## 👥 Authors\n\n- Vikash\n\n## 📧 Contact\n\nFor questions or support, please open an issue in the repository.\n\n---\n\n**Note**: Remember to configure your `db.php` file with appropriate database credentials before deployment. Never commit sensitive credentials to version control.",
    "year": 2026
  },
  {
    "slug": "resume-analyzer",
    "updated_at": "2026-06-13T06:19:30.790Z",
    "categories": [
      "web",
      "oss",
      "software"
    ],
    "thumbnail_url": "assets/projects/resume/1.png",
    "tech_stack": [
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Groq SDK",
      "Multer",
      "pdf-parse",
      "mammoth",
      "Bootstrap",
      "jspdf"
    ],
    "live_url": null,
    "category": "web",
    "short_description": "AI-powered dual-mode resume analyzer that provides personalized feedback for students and batch candidate screening for recruiters using Groq's Llama 3.3 model.",
    "screenshot_urls": [
      "assets/projects/resume/1.png"
    ],
    "created_at": "2026-05-27T06:31:54.612Z",
    "title": "Resume Analyzer",
    "featured": false,
    "role": "Group Lead",
    "github_url": "https://github.com/vikash11004/resume-analyzer",
    "description_html": "# 🎯 Resume Analyzer\n\n**AI-powered dual-mode resume analyzer that provides personalized feedback for students and batch candidate screening for recruiters using Groq's Llama 3.3 model.**\n\n## ✨ Features\n\n### 🎓 Student Mode\n- **Comprehensive Resume Analysis**: Upload your resume and get detailed feedback on grammar, certifications, career objectives, skills, and experience\n- **ATS Compatibility Score**: Get a percentage score (0-100%) showing how well your resume passes Applicant Tracking Systems\n- **Skill Gap Analysis**: Identify missing skills for your target role with personalized learning resources\n- **Job Aspiration Matching**: Analyze how well your resume aligns with your career goals\n- **PDF Report Generation**: Download professional analysis reports with Notion-inspired aesthetics\n- **Analysis History**: View and manage your previous resume analyses\n\n### 💼 Recruiter Mode\n- **Batch Resume Processing**: Upload multiple resumes (up to 50) simultaneously\n- **Job Description Matching**: Automatically compare candidates against job requirements\n- **Smart Filtering**: Customizable pass threshold (50-95%) for candidate screening\n- **Call/Don't Call Recommendations**: AI-powered FIT/NOT_FIT decisions with detailed reasoning\n- **Three-Tab Results View**: Organize candidates into \"Call for Interview\", \"Don't Call\", and \"All Candidates\"\n- **Candidate Comparison**: View detailed breakdowns of skills, experience, gaps, and suggestions\n- **Bulk PDF Export**: Generate comprehensive recruiter reports for all analyzed candidates\n\n### 🎨 Design\n- **Notion Aesthetic**: Clean, minimalist interface inspired by Notion\n- **Glassmorphism Effects**: Modern frosted-glass UI elements with backdrop-filter effects\n- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices\n- **Bootstrap 5.3.3**: Professional, accessible component library\n\n## 🛠️ Tech Stack\n\n### Backend\n- **Node.js 18+** - JavaScript runtime\n- **Express.js 4.19+** - Web application framework\n- **MongoDB** - NoSQL database for storing analysis results\n- **Mongoose** - MongoDB object modeling\n- **Groq SDK** - AI model integration (Llama 3.3-70b-versatile)\n- **Multer** - File upload handling\n- **pdf-parse** - PDF text extraction\n- **mammoth** - DOCX text extraction\n\n### Frontend\n- **Bootstrap 5.3.3** - UI component framework\n- **Vanilla JavaScript** - Client-side interactivity\n- **jsPDF** - PDF report generation\n- **Custom CSS** - Notion aesthetic with glassmorphism\n\n### Security\n- **Helmet** - HTTP header security\n- **express-validator** - Input validation and sanitization\n- **CORS** - Cross-origin resource sharing\n- **Compression** - Response compression\n\n## 📋 Prerequisites\n- **Node.js 18+** and **npm 9+**\n- **MongoDB** instance (local or cloud - MongoDB Atlas recommended)\n- **Groq API Key** - Free at [console.groq.com](https://console.groq.com/keys)\n\n## ⚙️ Environment Setup\n\n1. **Clone the repository**\n   ```bash\n   git clone <your-repo-url>\n   cd resume-analyzer\n   ```\n\n2. **Install dependencies**\n   ```bash\n   npm install\n   ```\n\n3. **Create `.env` file**\n   \n   Copy `.env.example` to `.env` and fill in your credentials:\n   ```bash\n   cp .env.example .env\n   ```\n\n   **Required environment variables:**\n   ```env\n   PORT=3000\n   MONGODB_URI=mongodb://localhost:27017/resume_analyzer\n   GROQ_API_KEY=your_actual_groq_api_key_here\n   MAX_FILE_SIZE_MB=5\n   ```\n\n   **Get your free Groq API key:**\n   - Visit [console.groq.com/keys](https://console.groq.com/keys)\n   - Sign up/login (no credit card required)\n   - Create a new API key\n   - Copy and paste into your `.env` file\n\n4. **Start MongoDB**\n   \n   For local MongoDB:\n   ```bash\n   mongod --dbpath <path-to-your-data-directory>\n   ```\n   \n   Or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)\n\n## 🚀 Running the Application\n\n### Development Mode (with hot reload)\n```bash\nnpm run dev\n```\nServer will start on `http://localhost:3000` with automatic restarts on file changes.\n\n### Production Mode\n```bash\nnpm start\n```\n\n### Access the Application\n1. Open your browser and navigate to `http://localhost:3000`\n2. **Landing Page**: Choose between Student Mode or Recruiter Mode\n3. **Student Mode**: Upload a single resume with your job aspiration for comprehensive analysis\n4. **Recruiter Mode**: Upload multiple resumes with a job description for batch screening\n\n## 📖 Usage Guide\n\n### For Students\n1. Click **\"Get Started\"** under **Student Mode** on the landing page\n2. Upload your resume (PDF, DOCX, or TXT format)\n3. Enter your job aspiration (e.g., \"Full Stack Developer\", \"Data Scientist\")\n4. Click **\"Analyze Resume\"**\n5. View your results:\n   - **Overall Scores**: Job Match, ATS Compatibility, Experience, Skills\n   - **Key Skills**: Identified technical and soft skills\n   - **Summary**: AI-generated professional summary\n   - **View Detailed Analysis**: Grammar, certifications, objective, experience, skill gaps, ATS tips\n6. **Download Report**: Get a professional PDF with all analysis details\n\n### For Recruiters\n1. Click **\"Get Started\"** under **Recruiter Mode** on the landing page\n2. Paste the complete **Job Description** for the role\n3. Upload **multiple resume files** (supports batch upload)\n4. Set your **Minimum Pass Threshold** (default: 70%)\n5. Click **\"Analyze All Resumes\"**\n6. Review results in three tabs:\n   - **✅ Call for Interview**: Candidates above threshold\n   - **❌ Don't Call**: Candidates below threshold\n   - **📋 All Candidates**: Complete list sorted by score\n7. Click **\"View Full Analysis\"** on any candidate for detailed breakdown\n8. **Export Report (PDF)**: Download comprehensive report of all candidates\n\n## 📡 API Reference\n\n### Student Mode Endpoints\n\n#### Upload Resume for Analysis\n```http\nPOST /api/upload\nContent-Type: multipart/form-data\n\nFields:\n- resume: File (PDF/DOCX/TXT, max 5MB)\n- jobDescription: String (required - job aspiration)\n- studentMode: Boolean (default: true)\n\nResponse: 201 Created\n{\n  \"message\": \"Resume analyzed successfully\",\n  \"data\": {\n    \"_id\": \"...\",\n    \"summary\": \"...\",\n    \"skills\": [...],\n    \"jobMatchScore\": 85,\n    \"atsScore\": 78,\n    \"overallRating\": 8,\n    \"skillGapAnalysis\": [...],\n    \"improvementSuggestions\": [...]\n  }\n}\n```\n\n#### Get Analysis History\n```http\nGET /api/history\n\nResponse: 200 OK\n{\n  \"data\": [/* 20 most recent analyses */]\n}\n```\n\n#### Get Specific Report\n```http\nGET /api/report/:id\n\nResponse: 200 OK\n{\n  \"data\": {/* Full analysis details */}\n}\n```\n\n#### Delete Report\n```http\nDELETE /api/report/:id\n\nResponse: 200 OK\n{\n  \"message\": \"Report deleted successfully\"\n}\n```\n\n### Recruiter Mode Endpoints\n\n#### Batch Resume Analysis\n```http\nPOST /api/batch-analyze\nContent-Type: multipart/form-data\n\nFields:\n- resumes: File[] (multiple files, each max 5MB)\n- jobDescription: String (required)\n- passThreshold: Number (50-95, default: 70)\n\nResponse: 200 OK\n{\n  \"message\": \"Analyzed 10 resume(s)\",\n  \"data\": [\n    {\n      \"id\": \"...\",\n      \"fileName\": \"candidate1.pdf\",\n      \"jobMatchScore\": 85,\n      \"atsScore\": 80,\n      \"overallRating\": 8,\n      \"fitDecision\": \"FIT\",\n      \"fitReason\": \"...\",\n      \"summary\": \"...\",\n      \"skills\": [...],\n      \"experienceInsights\": [...],\n      \"skillGapAnalysis\": [...],\n      \"improvementSuggestions\": [...]\n    }\n  ],\n  \"meta\": {\n    \"total\": 10,\n    \"fit\": 7,\n    \"notFit\": 3,\n    \"passThreshold\": 70\n  }\n}\n```\n\n### Health Check\n```http\nGET /api/health\n\nResponse: 200 OK\n{\n  \"status\": \"ok\",\n  \"timestamp\": \"2026-01-26T15:30:00.000Z\"\n}\n```\n\n## 🔒 Security Features\n\n- **Environment Variables**: All sensitive data (API keys, database URIs) stored in `.env` (not committed to Git)\n- **Input Validation**: Express-validator sanitizes all user inputs\n- **File Upload Security**: \n  - MIME type filtering (only PDF, DOCX, TXT)\n  - File size limit (5MB per file)\n  - File extension validation\n- **HTTP Security Headers**: Helmet.js protects against common vulnerabilities\n- **CORS Configuration**: Controlled cross-origin access\n- **Content Security Policy**: Restricts resource loading\n- **Data Privacy**: Resume text not exposed in API responses\n- **Rate Limiting**: Built-in protection via Groq API limits\n\n## 🚢 Deployment\n\n### Recommended Platforms\n\n#### Backend Hosting\n- **Render** (recommended)\n  - Free tier available\n  - Auto-deploy from GitHub\n  - Built-in environment variable management\n  - [Deploy to Render Guide](https://render.com/docs/deploy-node-express-app)\n\n- **Railway**\n  - Simple deployment from GitHub\n  - Automatic HTTPS\n  - [Railway Deployment](https://railway.app/)\n\n- **Heroku**\n  - Classic PaaS option\n  - Add MongoDB Atlas add-on\n  - [Heroku Node.js Guide](https://devcenter.heroku.com/articles/deploying-nodejs)\n\n#### Database Hosting\n- **MongoDB Atlas** (recommended)\n  - Free tier: 512MB storage\n  - Automatic backups\n  - Global cluster deployment\n  - [Get Started](https://www.mongodb.com/cloud/atlas/register)\n\n### Deployment Steps\n\n1. **Prepare your repository**\n   ```bash\n   git init\n   git add .\n   git commit -m \"Initial commit\"\n   git branch -M main\n   git remote add origin <your-github-repo-url>\n   git push -u origin main\n   ```\n\n2. **Set up MongoDB Atlas**\n   - Create a free cluster\n   - Get your connection string\n   - Whitelist all IPs (0.0.0.0/0) for cloud deployment\n\n3. **Configure environment variables on your hosting platform**\n   ```\n   PORT=3000\n   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/resume_analyzer\n   GROQ_API_KEY=your_groq_api_key\n   MAX_FILE_SIZE_MB=5\n   ```\n\n4. **Deploy**\n   - Connect your GitHub repository\n   - Set build command: `npm install`\n   - Set start command: `npm start`\n   - Deploy!\n\n\n## 🤖 Why Groq with Llama 3.3?\n\n- ✅ **FREE** - Generous free tier with no credit card required (14,400 requests/day)\n- ✅ **ULTRA-FAST** - 10-100x faster inference than traditional LLM providers\n- ✅ **POWERFUL** - Llama 3.3 70B model provides excellent analysis quality\n- ✅ **CONSISTENT** - Structured JSON output with reliable formatting\n- ✅ **HIGH TOKEN LIMIT** - 8k token context for comprehensive resume analysis\n- ✅ **LOW LATENCY** - Sub-second response times for real-time feedback\n- ✅ **NO RATE LIMITS** (on free tier) - Perfect for batch processing in recruiter mode\n\n### Model Configuration\n- **Student Mode**: Temperature 0.3 (balanced creativity and consistency)\n- **Recruiter Mode**: Temperature 0.2 (more deterministic for fair comparison)\n- **Model**: `llama-3.3-70b-versatile`\n- **Max Tokens**: 2048\n\n## 🗂️ Project Structure\n\n```\nresume-analyzer/\n├── public/                  # Frontend static files\n│   ├── index.html          # Landing page (mode selection)\n│   ├── student.html        # Student mode interface\n│   ├── recruiter.html      # Recruiter mode interface\n│   ├── css/\n│   │   └── styles.css      # Notion aesthetic + glassmorphism\n│   └── js/\n│       ├── main.js         # Student mode client logic\n│       ├── recruiter.js    # Recruiter mode client logic\n│       └── jspdf.umd.min.js\n├── src/\n│   ├── server.js           # Express app entry point\n│   ├── app.js              # Express configuration\n│   ├── config/\n│   │   └── database.js     # MongoDB connection\n│   ├── controllers/\n│   │   └── analysisController.js  # Request handlers\n│   ├── models/\n│   │   └── Analysis.js     # Mongoose schema\n│   ├── routes/\n│   │   └── api.js          # API route definitions\n│   ├── services/\n│   │   ├── groqService.js  # Student mode AI service\n│   │   └── recruiterService.js  # Recruiter mode AI service\n│   ├── middlewares/\n│   │   ├── upload.js       # Multer file upload\n│   │   ├── errorHandler.js # Global error handling\n│   │   └── logger.js       # Request logging\n│   └── utils/\n│       ├── textExtractor.js  # PDF/DOCX parsing\n│       └── hashHelper.js   # Utility functions\n├── .env.example            # Environment template\n├── .gitignore              # Git ignore rules\n├── package.json            # Dependencies\n└── README.md               # This file\n```\n\n## 🐛 Troubleshooting\n\n### MongoDB Connection Issues\n```bash\n# Error: MongooseServerSelectionError\n# Solution: Ensure MongoDB is running\nmongod --dbpath /path/to/data\n\n# Or check MongoDB Atlas connection string\n# Ensure IP whitelist includes your current IP\n```\n\n### Groq API Errors\n```bash\n# Error: 401 Unauthorized\n# Solution: Verify your GROQ_API_KEY in .env file\n\n# Error: Rate limit exceeded\n# Solution: Wait a few seconds or upgrade to paid tier\n```\n\n### File Upload Issues\n```bash\n# Error: File too large\n# Solution: Compress PDF or adjust MAX_FILE_SIZE_MB in .env\n\n# Error: Unable to extract text\n# Solution: Ensure resume is not image-based or password-protected\n```\n\n## 🤝 Contributing\n\nContributions are welcome! Here's how you can help:\n\n1. **Fork the repository**\n2. **Create a feature branch**\n   ```bash\n   git checkout -b feature/AmazingFeature\n   ```\n3. **Commit your changes**\n   ```bash\n   git commit -m 'Add some AmazingFeature'\n   ```\n4. **Push to the branch**\n   ```bash\n   git push origin feature/AmazingFeature\n   ```\n5. **Open a Pull Request**\n\n### Ideas for Contribution\n- Add support for more file formats (RTF, HTML)\n- Implement user authentication\n- Add email notifications for recruiters\n- Create dashboard with analytics\n- Add multi-language support\n- Improve AI prompts for better analysis\n- Add unit and integration tests\n\n## 📝 License\n\nThis project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.\n\n## 📧 Contact\n\nFor questions, suggestions, or issues, please open an issue on GitHub.\n\n\n",
    "year": 2026,
    "sort_order": 9
  }
];
