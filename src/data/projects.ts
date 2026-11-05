export type Category = "Utilities" | "Finance" | "AI & learning" | "Campus" | "Home & play";

export interface Project {
  id: string;
  title: string;
  category: Category;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  github?: string;
  demo?: string;
  image?: string;
  thumbnail?: string; // card image when it should differ from the page hero
  screenshots?: string[];
  howItWorks?: string;
  notebookUrl?: string;
  playerUrl?: string; // a self-contained interactive demo embedded on the page
  siteUrl?: string; // the project's live site, framed whole on the page
  videoUrl?: string;
  dmgUrl?: string;
}

export const projects: Project[] = [
  {
    id: "taxbuddy",
    title: "TaxBuddy",
    category: "Finance",
    description:
      "A tax filing platform for international students — upload your documents and get a filled-out 1040-NR in under 10 minutes, no manual data entry.",
    longDescription:
      "Filing U.S. taxes as an international student is broken. TurboTax and most consumer software are residents-only, a local tax consultant costs $300+, and the online services that do support nonresidents charge $50+ per filing. Most students are left to figure out a 1040-NR alone — and often leave unclaimed refunds on the table.\n\nTaxBuddy fixes that. You upload your W-2, 1099s, I-20 and I-94 (messy scans and phone photos are fine), the app parses and extracts every field automatically, asks a handful of questions to confirm your residency status, and generates a complete, filled-out return packet ready to print and mail — 1040-NR, Schedule 1/NEC/OI/A, Form 8833, and Form 8843.\n\nThe important design decision: AI reads, code does the math. The model's only job is turning documents into structured text. Every dollar — brackets, tax-treaty limits, withholding, your final refund — is computed by deterministic, test-covered code, so the same documents always produce the same number.\n\nBuilt with another international student who got tired of the annual scramble too. It's currently free to use.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "PostgreSQL",
      "OpenAI",
      "AWS Bedrock",
      "Tailwind CSS",
      "pdf-lib",
      "Zod",
    ],
    features: [
      "Document upload with automatic field extraction — no manual data entry",
      "Handles messy scans and phone photos of W-2, 1099-INT/DIV/NEC, 1042-S, I-20 and I-94",
      "Substantial presence test and tax-treaty eligibility determined automatically",
      "Generates 1040-NR, Schedule 1/NEC/OI/A, Form 8833 and Form 8843",
      "Print-ready packet with a cover sheet and your source documents assembled in IRS order",
      "Deterministic tax engine — no AI-generated numbers, every calculation is test-covered",
      "Row-level security in Postgres so only your account can reach your files",
      "IRC §7216 written consent flow before any return information moves",
      "Encrypted in transit and at rest, U.S.-only processing under signed DPAs",
    ],
    github: undefined,
    demo: "https://www.filetaxbuddy.com",
    image: "/taxbuddy.png",
    videoUrl: "/taxbuddy_demo.mp4",
    howItWorks: `
### The Pipeline

**1. Onboarding** — The filer answers eligibility questions (visa status, country of residence, travel history) and uploads their source documents.

**2. Extraction** — PDFs are parsed to markdown with LlamaParse, then an LLM pulls structured data out against per-document Zod schemas. Nothing extracted is written to the return until the filer has seen it and confirmed it.

**3. Rules engine** — Substantial presence and eligibility checks, tax-treaty benefits, and income rules determine which forms apply and what values land on each line. This layer is plain deterministic TypeScript with a test suite behind it — no model output reaches it.

**4. Payout** — The filer sees their refund or amount owed, then either picks how to receive the refund (check or direct deposit) or gets instructions for paying the IRS.

**5. Generation** — Form templates are filled with \`pdf-lib\` and returned as completed PDFs. The combined packet is assembled ready to mail: a one-page "what to do after you print this" cover sheet, then the filer's own W-2/1042-S/1099 copies (the IRS wants these attached to the front), then the forms.

### AI Reads. Code Does the Math.

No model ever decides what you owe. The model turns documents into text; every bracket, treaty limit, withholding credit and refund figure is computed in code. Same documents in, same number out, every time.

### Security & Compliance

- **Encryption** — TLS in transit, encrypted at rest, in a private bucket that isn't reachable from the open internet.
- **Isolation** — Every row and stored file is tagged with the user id, and row-level security enforces access *inside Postgres*, so a bug in a page can't hand one filer's return to another.
- **No training on your data** — Only AWS and Supabase ever touch documents, both under signed DPAs forbidding retention, resale, or model training, and both process inside the U.S.
- **IRC §7216** — A federal criminal statute limits what a preparer may do with return information. Written consent is collected up front, naming every provider and exactly what each receives.
- **FTC Safeguards Rule** — Under GLBA a tax preparer counts as a financial institution, so the practice runs on a WISP (Written Information Security Plan) built from IRS Publication 5708 and reviewed annually.

### Current Status

Free to use. The IRS restricts e-filing of 1040-NR for many filers, so TaxBuddy produces complete print-and-mail packets today, with direct e-file support planned.`,
  },
  {
    id: "bluprint",
    title: "Bluprint",
    category: "AI & learning",
    description:
      "A map of any repository, drawn from its own code. Start from the steps the program takes, then click down level by level to the exact lines behind them.",
    longDescription:
      "Code gets written faster than anyone can read it. Generating it with an LLM is cheap; understanding it well enough to trust it long term is not. Review is the new bottleneck: engineers I talked to had 10 to 15 PRs stuck in their queue, waiting on the first ones to get reviewed.\n\nThe idea came out of my Rilla onsite, where I couldn't understand the code I'd generated with Claude Code fast enough. Today the only way to explore an unfamiliar codebase is to ask an assistant \"how does this work?\", which answers one question and loses the big picture.\n\nBluprint splits a repository into the steps the program takes, not its folder structure, because real features cut across directories. Click a step and it opens onto a diagram of its parts; keep going and you reach the lines of code each part cites. Every sentence is checked against the lines it cites, and anything the code alone can't prove is marked as partial or inferred.\n\nIt runs beside the agent you already use (Claude Code, Codex, OpenCode or Pi), each in a tab next to the map. Right-click a part to add it to the agent's context, and when the agent edits the code, the map marks the parts it changed. The map is made by your own Claude Code and saved only on your computer. It installs with one line in Terminal on macOS or Linux.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Claude Code"],
    features: [
      "Top level is the steps the program takes, not the repo's folders",
      "Click a step to open a diagram of its parts, down to the exact lines",
      "Every sentence checked against the code it cites; failures are removed",
      "What the code can't prove is marked: a dashed line, or a card labelled partial or inferred",
      "Works beside Claude Code, Codex, OpenCode and Pi, each in a tab next to the map",
      "Right-click a part to add it to the agent's context; the map marks what the agent changed",
      "Updates redo only the sections whose code changed and move every line reference along",
      "Reads TypeScript, Python, Go, Rust, Java, Swift and more; the map stays on your computer",
    ],
    github: "https://github.com/jbw9/bluprint",
    demo: "https://blpr.dev",
    siteUrl: "https://blpr.dev",
    image: "/bluprint.jpg",
  },
  {
    id: "bonito",
    title: "Bonito",
    category: "Home & play",
    description:
      "A home screen for the whole room: arcade and party games, your phone as the remote, and a Spotify queue your friends can add to. Free and open source.",
    longDescription:
      "Bonito swaps your TV's home screen for one built for having people over. Friends scan a QR code on the TV and their phone becomes a remote and a game controller, with nothing to install. Everyone shares the big screen, and each phone shows only what its player needs, so in Wordle Race your letters stay in your hand while the TV shows only colours.\n\nIt ships with party games for two to four phones (Wordle Race, trivia, air hockey, Pong, light cycles, tic tac toe), solo arcade games (Flappy Bird, Dino Run, Stack), blackjack and roulette, and a Spotify jam where friends queue songs from their phones. It also opens Netflix and the other streaming apps, and on Samsung it switches HDMI inputs and plays YouTube without ads.\n\nThere are five complete home screen designs to pick from, not five colour schemes. The whole thing is one plain-JavaScript web app drawn on a single canvas, packaged as a signed Tizen widget for Samsung, a launcher APK for Google TV, Android TV and Fire TV, or opened in any TV's browser.",
    technologies: ["JavaScript", "HTML Canvas", "Tizen", "Android", "Supabase", "Spotify API"],
    features: [
      "Any phone becomes the remote and a game controller by scanning a QR code",
      "Party games for 2 to 4 phones: Wordle Race, trivia, air hockey, Pong, light cycles",
      "Wordle Race keeps each player's letters on their own phone, so nobody can copy",
      "Spotify jam: friends add songs to the queue from their phones",
      "Five full home screen designs, switchable from Settings or your phone",
      "Opens Netflix, Hulu, Disney+ and more; HDMI inputs and ad-free YouTube on Samsung",
      "Shared high scores, so you can beat your friends",
      "One web app for Samsung, Google TV, Android TV, Fire TV and any browser",
    ],
    demo: "https://jbw9.github.io/bonito-tv/",
    github: "https://github.com/jbw9/bonito-tv",
    thumbnail: "/bonito-real-tv-thumb.jpg",
    screenshots: ["/bonito-bonito.jpg", "/bonito-real-tv.jpg", "/bonito-horizon.jpg", "/bonito-dial.jpg", "/bonito-panorama.jpg", "/bonito-mediabar.jpg"],
  },
  {
    id: "monitor",
    title: "Monitor",
    category: "Utilities",
    description:
      "A Mac menu bar app that writes down what your Mac actually does all week (memory, CPU, GPU, disk), so \"16 or 32 GB?\" stops being a guess.",
    longDescription:
      "Spec sheets tell you what a Mac can do, not what you do with it. Every \"how much RAM do I need\" thread ends in \"it depends\", and it depends on you. I wanted a real answer before buying my next Mac, so I built one.\n\nMonitor sits in the menu bar as a single number. Click it and you get Activity Monitor without the spreadsheet: how hard memory is being squeezed, which apps hold it (Chrome's 31 helper processes count as one Chrome), what's using the CPU, and which folders are filling the disk.\n\nIn the background it takes a reading every five seconds and writes one line of plain JSON a minute to a file on your Mac that you can open, read and delete. It records memory demand rather than \"used\", because macOS fills RAM on purpose, and logs every pressure spike with the app that was biggest at the time. After a week you click Export logs, get a zip and a ready-made prompt, and hand both to Claude, ChatGPT or Gemini, which tells you how much RAM, which chip and how much storage your next Mac needs.\n\nIt installs with one line in Terminal and starts at login.",
    technologies: ["Swift", "SwiftUI", "AppKit", "IOKit", "Mach APIs", "Python", "launchd"],
    features: [
      "One number in the menu bar; click it for memory, CPU, storage and recent spikes",
      "Counts memory demand, including compressed memory and swap, not just \"used\"",
      "Logs every pressure spike with the app that was biggest at the time",
      "Groups helper processes by app, so Chrome is one line, not 31",
      "Plain JSON, one line a minute, stored only on your Mac",
      "Export logs gives you a zip and a prompt for your AI to size your next Mac",
      "Disk use sampled hourly, so storage growth per day is a real number",
      "Record history off means live-only, nothing written to disk",
    ],
    demo: "https://jbw9.github.io/monitor/",
    image: "/monitor.jpg",
  },
  {
    id: "visulearn",
    title: "VisuLearn",
    category: "AI & learning",
    description:
      "An AI-powered visual learning platform that answers questions with interactive step-through animations instead of walls of text.",
    longDescription:
      "VisuLearn is an interactive visual learning platform where you ask any question and receive a custom step-through animation instead of a text-based explanation. Whether it's Dijkstra's algorithm, photosynthesis, or the water cycle, the AI generates HTML/SVG/JavaScript visualizations that break down the concept step by step.\n\nThe platform supports three learning modes: Auto (visualizes your question automatically), Viz (explicit visualization), and Test (quiz mode with adjustable difficulty, hints, and graded answers). Users can also upload images, PDFs, and Word documents to ask questions about their own content.\n\nBuilt on Next.js and deployed on AWS ECS Fargate, the app uses Claude via AWS Bedrock to generate animations in real time with streaming output. Authentication supports Google OAuth and email OTP, with per-user message quotas tracked in DynamoDB.",
    technologies: [
      "Next.js",
      "TypeScript",
      "AWS Bedrock",
      "DynamoDB",
      "AWS ECS Fargate",
      "Tailwind CSS",
      "NextAuth.js",
    ],
    features: [
      "AI-generated step-through animations for any concept (algorithms, science, math, etc.)",
      "Three learning modes: Auto visualize, Viz, and Test (quiz with scoring and hints)",
      "Streaming response with live generation indicator",
      "File attachments: images, PDFs, and Word documents up to 10 MB",
      "Clarifying questions when user intent is ambiguous",
      "Persistent chat history with conversation sidebar",
      "Google OAuth and email OTP authentication",
      "Daily message quotas with anonymous and authenticated tiers",
      "Admin dashboard with user analytics and feedback tracking",
      "Shareable conversation links",
    ],
    github: undefined,
    demo: "https://visulearn.xyz",
    playerUrl: "/visulearn-dijkstra.html",
    screenshots: ["/visulearn-dijkstra.jpg", "/visulearn-landing.png"],
    howItWorks: `
### How Animations Are Generated

When you ask a question, Claude receives a system prompt with detailed instructions on rendering techniques — DOM-based visualizations for arrays and sorting, Canvas-based graphics for complex shapes, and SVG for diagrams. The AI returns a structured response with a text explanation followed by a self-contained HTML/JS/SVG code block.

The animation is sandboxed in an \`<iframe>\` and rendered directly in the browser with built-in playback controls (prev / next / play). Each animation is color-optimized for the warm cream background (#EEE9DF) with high-contrast colors to ensure visibility.

### Learning Modes

- **Auto** — Detects if your question is best answered with a visualization and generates one automatically.
- **Viz** — Forces a visualization regardless of question type.
- **Test** — Generates a quiz question on your topic with adjustable difficulty (Easy / Med / Hard), multiple-choice answers, optional hints, and graded responses.

### Clarifying Questions

If your question is ambiguous (e.g. "explain sorting" could mean bubble sort, merge sort, etc.), the AI asks up to 3 clarifying questions with clickable option chips before generating the animation.

### Infrastructure

Deployed on AWS ECS Fargate behind an Application Load Balancer, with DynamoDB for conversation, message, user, and feedback storage. Infrastructure is defined with AWS CDK.
`,
  },
  {
    id: "idx-trading-optimizer",
    title: "Automated IDX Trading",
    category: "Finance",
    description:
      "Autonomous parameter optimization system for Indonesian stock market (IDX) focused on end-of-day broker flow and accumulation analysis.",
    longDescription:
      "An intelligent trading strategy optimizer that follows the big players in the Indonesian stock market. The system autonomously collects historical EOD (End-of-Day) accumulation and broker flow data, optimizes strategy parameters using grid search on historical data, and applies the best-performing parameters to maximize returns.\n\nThe core strategy detects when large brokers accumulate stocks, indicating institutional buying. It analyzes key metrics including Big Player Net Value (total net buying from top N brokers), Concentration (percentage of total value from top brokers indicating conviction level), and daily liquidity requirements.\n\nThe optimizer uses grid search to test thousands of parameter combinations, simulating trades for each combination and calculating metrics like win rate, Sharpe ratio, and P&L to identify the optimal parameters for the current market conditions.",
    technologies: ["Python", "SQLite", "Click", "YAML"],
    features: [
      "Follow-the-big-players strategy detecting institutional accumulation",
      "Grid search optimization testing ~1,000 parameter combinations",
      "Sharpe ratio-based parameter selection for risk-adjusted returns",
      "Automated data collection with 12,500+ historical signal data points",
      "Smart position management with configurable stop-loss and take-profit",
      "Out-of-sample validation to prevent overfitting",
    ],
    github: undefined,
    demo: "https://indo-stonks-trading.s3.ap-southeast-1.amazonaws.com/signals.html",
    image: "/stonks.png",
    howItWorks: `

### Strategy Core: Follow the Big Players

The algorithm detects when large institutional brokers accumulate stocks, indicating smart money buying. It tracks three key metrics:

**1. Big Player Net Value**
- Total net buying from top N brokers (e.g., top 3 brokers)
- Threshold filters for significant institutional interest
- Example: ≥1B IDR indicates serious accumulation

**2. Concentration Percentage**
- % of total daily value from top brokers
- Higher concentration = stronger conviction
- Example: 50% concentration means top 3 brokers account for half of all buying

**3. Daily Liquidity**
- Minimum daily trading value requirement
- Ensures sufficient market depth for position entry/exit
- Prevents illiquid stocks with unreliable signals

## Algorithm Architecture

### Phase 1: Data Collection
1. Fetch historical EOD broker flow data via Invezgo API
2. Collect 12+ months of data (~12,500 signals)
3. Store in SQLite database with indexed timestamps
4. Track API budget (30,000 call allocation)

### Phase 2: Grid Search Optimization
For each parameter combination:
1. **Define Parameter Space**:
   - \`big_player_threshold\`: [500M, 750M, 1B, 1.5B IDR]
   - \`min_concentration\`: [0.35, 0.40, 0.45, 0.50, 0.55]
   - \`stop_loss_pct\`: [0.03, 0.05, 0.07]
   - \`take_profit_pct\`: [0.08, 0.10, 0.12, 0.15]
   - \`max_hold_days\`: [2, 3, 5, 7]

2. **Simulate Trades**:
   - For each historical signal matching parameters
   - Enter position at next day's open
   - Track P&L until stop-loss, take-profit, or max hold days
   - Record win rate, avg return, Sharpe ratio

3. **Calculate Metrics**:
   - Win Rate: % of profitable trades
   - Average P&L: Mean return per trade
   - Sharpe Ratio: Risk-adjusted returns (return / volatility)

### Phase 3: Parameter Selection
1. Rank all combinations by Sharpe ratio (risk-adjusted performance)
2. Validate best parameters on out-of-sample period
3. Ensure sufficient signal count (avoid overfitting to rare events)
4. Select final parameters maximizing Sharpe with >30 signals

### Phase 4: Daily Execution
1. **EOD Scan**: Run daily after market close
2. **Filter Stocks**: Apply optimized parameters to today's broker data
3. **Generate Signals**: Output stocks meeting all criteria
4. **Position Management**:
   - Enter at tomorrow's open
   - Set stop-loss and take-profit levels
   - Exit after max hold days or when targets hit

## Optimization Example

Before optimization:
\`\`\`
Params: threshold=1B, concentration=0.50, stop_loss=5%, take_profit=10%
Signals: 45 | Win Rate: 62.2% | Avg P&L: +4.1% | Sharpe: 1.42
\`\`\`

After grid search (testing 945 combinations):
\`\`\`
Params: threshold=750M, concentration=0.45, stop_loss=5%, take_profit=12%
Signals: 187 | Win Rate: 67.4% | Avg P&L: +5.8% | Sharpe: 2.34
\`\`\`

**Improvement**: +316% more signals, +5.2pp win rate, +41% avg P&L, +65% Sharpe ratio

## Time & Space Complexity

- **Data Collection**: O(n × m) where n = days, m = stocks per day
- **Grid Search**: O(p × s) where p = parameter combinations (~1,000), s = signals (~12,500)
- **Daily Scan**: O(m) where m = stocks scanned (~50)
- **Space Complexity**: O(n × m) for historical database storage

## Key Implementation Details

### Risk Management
- **Stop-Loss**: Auto-exit at 3-7% loss to limit downside
- **Take-Profit**: Lock in gains at 8-15% profit
- **Max Hold**: Force exit after 2-7 days to avoid dead capital

### Validation Strategy
- **Training Period**: 60% of historical data for optimization
- **Validation Period**: 20% for parameter validation
- **Test Period**: 20% held out for final performance check
- **Walk-Forward**: Reoptimize monthly as market regime changes

### Performance Metrics
- **Sharpe Ratio**: Primary optimization target (balances return vs risk)
- **Win Rate**: Secondary check (prefer >60%)
- **Signal Count**: Ensure sufficient opportunities (>30 signals)
- **Max Drawdown**: Monitor largest peak-to-trough decline`,
  },
  {
    id: "habit-reminder",
    title: "HabitReminder",
    category: "Utilities",
    description:
      "A macOS menu bar app that detects mouth breathing in real-time using computer vision, alerting you to breathe through your nose after ~5 seconds.",
    longDescription:
      "HabitReminder is a passive health monitor that runs silently in the macOS menu bar. It uses your webcam and MediaPipe's 468-point face landmarker model to compute the Mouth Aspect Ratio (MAR) on every frame. When your mouth has been open for ~5 seconds, it fires a macOS system notification and an audio cue to remind you to breathe through your nose.\n\nThe app features a live 320×180 camera preview embedded directly in the menu bar dropdown, complete with face landmark overlays, an OPEN/CLOSED status label, a countdown bar, and a \"CLOSE YOUR MOUTH\" alert banner. The menu bar icon updates in real-time: HR (idle), a 5/4/3/2/1 countdown (warning), and !!! when an alert fires.\n\nBuilding this required solving several macOS-specific engineering challenges: a camera permission race condition with AVFoundation's TCC system, keeping NSTimers alive while the menu is open, and re-applying the hardened runtime code signature after PyInstaller strips it during the app bundle step.",
    technologies: [
      "Python",
      "MediaPipe",
      "OpenCV",
      "NumPy",
      "rumps",
      "PyObjC",
      "PyInstaller",
    ],
    features: [
      "Mouth Aspect Ratio (MAR) detection via MediaPipe 468-point face landmarks",
      "Live 320×180 camera preview embedded in the menu bar dropdown",
      "Visual overlays: face landmarks, OPEN/CLOSED status, countdown bar, alert banner",
      "Menu bar icon updates in real-time (idle → countdown → alert)",
      "macOS system notifications via osascript + Sosumi/Glass audio cues",
      "60-second cooldown between alerts to prevent notification fatigue",
      "Toggle detection on/off from the menu without quitting",
      "Distributed as a signed .dmg for end-user installation",
    ],
    github: "https://github.com/jbw9/HabitReminder",
    demo: undefined,
    videoUrl: "/ht_demo.mp4",
    thumbnail: "/ht_thumb.jpg",
    dmgUrl: "https://drive.google.com/file/d/1sOWpxBZVLRALjHhmPOwoJvWf_edi7Mzz/view?usp=sharing",
    howItWorks: `
### Mouth Aspect Ratio (MAR)

The core detection algorithm computes the **Mouth Aspect Ratio** from MediaPipe's 468 facial landmarks. MAR measures the vertical opening of the mouth relative to its horizontal width:

\`\`\`
MAR = (‖p2 - p8‖ + ‖p3 - p7‖ + ‖p4 - p6‖) / (2 × ‖p1 - p5‖)
\`\`\`

Where p1–p8 are key mouth landmark coordinates. A MAR above the configured threshold for ~5 consecutive seconds triggers an alert.

## Architecture

\`\`\`
main.py
  └── HealthMonitorApp (menu_bar_app.py)
        ├── CameraThread         — 30fps capture loop (background thread)
        ├── DetectorManager      — MediaPipe init, routes frames to detectors
        │     └── MouthBreathingDetector  — MAR algorithm
        ├── AlertSystem          — notifications + audio, 60s cooldown
        └── PreviewWindow        — draws OpenCV overlays, converts to NSImage
\`\`\`

### Threading Model

Two threads work in parallel:
- **Camera thread** — captures frames at 30fps, runs MAR detection, queues alerts
- **Main thread** — two NSTimers: 15Hz preview refresh, 0.5Hz alert processing

### Data Flow

\`\`\`
Camera → BGR frame → RGB convert → MediaPipe (468 landmarks)
  → MAR calculation → alert queue → macOS notification + sound
                    → overlay drawing → JPEG → NSImage → menu bar preview
\`\`\`

## Key Engineering Challenges

### 1. Camera Permission Race Condition
macOS TCC doesn't authorize OpenCV's AVFoundation session fast enough on first launch. Fixed by explicitly calling \`AVCaptureDevice.requestAccessForMediaType_completionHandler_\` via PyObjC before opening the capture session, then auto-restarting the camera thread after a 1.5s delay.

### 2. NSTimer Pausing During Menu Open
Standard rumps timers are scheduled in the default run loop mode and pause when the menu is open, freezing the live preview. Fixed by scheduling NSTimers in \`NSRunLoopCommonModes\` so they fire regardless of UI state.

### 3. PyInstaller + Hardened Runtime
PyInstaller's BUNDLE step strips the hardened runtime flag, which is required for camera access on macOS 12+. Fixed with a post-build \`codesign --options runtime\` pass using a custom \`entitlements.plist\` that grants the camera usage entitlement.

### 4. Alert Spam Prevention
Two mechanisms prevent alert fatigue:
- An \`alert_triggered\` boolean suppresses re-alerting within the same continuous open-mouth event
- A 60-second cooldown timer between separate events prevents notification overload`,
  },
  {
    id: "seam-carving",
    title: "Image Resizing Program",
    category: "Utilities",
    description:
      "Quickly resize images without losing information with the Seam Carving Algorithm.",
    longDescription:
      "This project implements the seam carving algorithm, a content-aware image resizing technique that intelligently removes or adds pixels while preserving important visual features. Unlike traditional scaling methods that uniformly stretch or compress images, seam carving identifies and removes the least visually important paths through the image.\n\nThe algorithm uses dynamic programming to find optimal seams - connected paths of pixels with minimal visual importance. By calculating energy values for each pixel based on color gradients, the algorithm can preserve edges, textures, and other important visual elements while changing image dimensions.",
    technologies: ["C++"],
    features: [
      "Content-aware image resizing that preserves important visual features",
      "Dynamic programming implementation for O(h × w) time complexity",
      "Energy function based on RGB color gradients to identify important pixels",
      "Intelligent seam selection using cumulative energy tables",
      "Border handling with pixel wrapping for edge cases",
      "Tie-breaking rules for optimal path selection when energies are equal",
    ],
    github: "https://github.com/jbw9/ImageResizing",
    demo: undefined,
    image: "/SeamCarving.png",
    howItWorks: `

  ### Energy Function
  The algorithm begins by calculating an **energy value** for each pixel, which represents its visual importance. The equation for calculating energy E of one pixel at (row, col) is as follows:

  \`\`\`
  E(row, col) = Δ²col(row, col) + Δ²row(row, col)

  Δ²col(row, col) = R²col(row, col) + G²col(row, col) + B²col(row, col)

  Rcol(row, col) = R(row, col - 1) - R(row, col + 1)
  Gcol(row, col) = G(row, col - 1) - G(row, col + 1)
  Bcol(row, col) = B(row, col - 1) - B(row, col + 1)

  Δ²row(row, col) = R²row(row, col) + G²row(row, col) + B²row(row, col)

  Rrow(row, col) = R(row - 1, col) - R(row + 1, col)
  Grow(row, col) = G(row - 1, col) - G(row + 1, col)
  Brow(row, col) = B(row - 1, col) - B(row + 1, col)
  \`\`\`

  Where R(row, col) is the red value of the pixel at (row, col) and G(row, col) and B(row, col) are the green and blue values, respectively.

  Where:
  - \`Δ²col\` measures horizontal color gradients (left-right pixel differences)
  - \`Δ²row\` measures vertical color gradients (up-down pixel differences)
  - Higher energy indicates more visual importance (edges, textures, etc.)

  ### Seam Definition
  A **seam** is a connected path of pixels that:
  - **Vertical seam**: Spans image height using one pixel per column
  - **Horizontal seam**: Spans image width using one pixel per row
  - Adjacent pixels in the path are connected (including diagonally)

  ## Algorithm Architecture

  ### Phase 1: Energy Calculation
  For each pixel (row, col):
  1. Calculate color differences with adjacent pixels
  2. Compute energy = sum of squared RGB differences
  3. Store in energy matrix

  ### Phase 2: Dynamic Programming Solution
  Create cumulative energy table working bottom-up:
  - For last row: \`cumulative[row][col] = energy[row][col]\`
  - For each previous row:
    - For each column:
      - Find minimum of three possible paths below
      - \`cumulative[row][col] = energy[row][col] + min(paths)\`

  ### Phase 3: Seam Identification
  1. Find starting point: \`minimum_column = argmin(cumulative[0])\`
  2. Trace optimal path:
     - For each subsequent row:
     - Choose adjacent pixel with minimum cumulative energy
     - Handle tie-breaking (prefer middle > left > right)

  ### Phase 4: Seam Removal
  For each row in the seam:
  1. Remove the identified pixel
  2. Shift remaining pixels to fill gap
  3. Update image dimensions

  ## Time & Space Complexity

  - **Time Complexity**: O(h × w) where h = height, w = width
  - **Space Complexity**: O(h × w) for the cumulative energy table
  - **Optimization**: Dynamic programming reduces naive O(3^h × w) recursive solution

  ## Algorithm Flow

  \`\`\`
  Input Image
      ↓
  Energy Calculation (gradient-based)
      ↓
  Dynamic Programming Table
      ↓
  Find Minimum Energy Seam
      ↓
  Trace Optimal Path
      ↓
  Remove Seam Pixels
      ↓
  Output Resized Image
  \`\`\`

  ## Key Implementation Details

  ### Border Handling
  For pixels at image boundaries, the algorithm "wraps around":
  - **Left edge**: Use rightmost pixel as left neighbor
  - **Right edge**: Use leftmost pixel as right neighbor
  - **Top/bottom**: Similar wrapping for vertical calculations

  ### Tie-Breaking Rules
  When multiple paths have equal minimum energy:
  1. **Starting position**: Choose leftmost (vertical) or topmost (horizontal)
  2. **Path tracing**: Prefer middle > left/top > right/bottom

  ### Optimization Techniques
  1. **Naive Recursion**: O(3^h × w) - calculates overlapping subproblems
  2. **Memoization**: O(h × w) - caches recursive results
  3. **Dynamic Programming**: O(h × w) - iterative bottom-up approach (optimal)`,
  },
  {
    id: "explorify",
    title: "Explorify",
    category: "Campus",
    description:
      "A full-stack IOS app that simplifies the process of finding events around the UIUC campus. With a built in RSVP feature, allowing users to RSVP in less than 3 seconds",
    longDescription:
      "I first came up with the idea after noticing the difficulty in finding events on the UIUC campus. As theres over 1800 student organizations across the campus, but there is no single platform for organizations to post their events. Therefore, organizations posts events on their individual Instagram accounts. It was also annoying to RSVP for events as we need to fill out a seperate google forms and fill in all of our details from scratch everytime we want to RSVP for an event.\n\nTherefore, I developed explorify! An app that allows our users to easily find events in a all in one platform that aggregates all events throughout the UIUC campus. Our built in RSVP system also allows users to RSVP for events in under 3 seconds, also storing previous answers so users don't need to fill in the form from scratch everytime.",
    technologies: ["React Native", "Supabase", "Nativewind"],
    features: [
      "Explore events posted by 1800+ organizations across UIUC",
      "RSVP for events in under 3 seconds (no third party forms are required anymore)",
      "Let organizers know your dietary restrictions, contact and party size",
      "Allowing organizers to check in users in the app",
      "RSVP and Saved events tab",
    ],
    github: undefined,
    demo: "https://apps.apple.com/us/app/explorifyy/id6739402841",
    image: "/explorify.png",
  },
  {
    id: "illinois-marketplace",
    title: "Illinois Marketplace",
    category: "Campus",
    description:
      "A Facebook Marketplace-style platform exclusively for University of Illinois students with anonymous browsing and manual transaction verification.",
    longDescription:
      "A secure marketplace platform built exclusively for University of Illinois students using @illinois.edu email verification. The platform features anonymous browsing where non-authenticated users can view products with blurred seller details to maintain privacy while encouraging sign-ups.\n\nThe platform includes comprehensive safety features like content reporting, manual transaction verification for reviews, and a robust authentication system. Built with modern web technologies including React, Supabase for backend services, and deployed on GitHub Pages with comprehensive Playwright testing.",
    technologies: ["React", "Supabase", "TailwindCSS", "Vite", "Playwright"],
    features: [
      "Anonymous browsing with blurred seller contact details",
      "@illinois.edu email verification for exclusive access",
      "Manual transaction verification for authentic reviews",
      "Comprehensive product filtering and search functionality",
      "Like/save items for later viewing",
      "Content reporting and moderation system",
      "Responsive mobile-first design",
      "Comprehensive end-to-end testing with Playwright",
    ],
    github: undefined,
    demo: "https://illinoismarketplace.xyz/",
    image: "/illinoismarketplace.png",
  },
  {
    id: "spending-tracker",
    title: "Spending Tracker",
    category: "Finance",
    description:
      "Simple spending tracker website, developed from scratch in 2 hours.",
    longDescription:
      "I wanted to easily track my monthly spendings but I can't find an app that allowed to manually add transactions. The only alternative is using Google Sheets / Excel or Notion, but these 2 applications are not practical to use on mobile.\n\nTherefore, I developed this website in 2 hours! Feel free to contact me at jonathanbernard265@gmail.com for any feature requests.",
    technologies: ["React", "Typescript", "TailwindCSS", "Supabase"],
    features: [
      "Pie chart breaking down spendings based on categories",
      "Monthly bar graph to visualize monthly spending trends",
      "Filter transactions by category",
      "Sort transactions by date, amount and category",
      "Easily add transactions to the database",
      "Pie chart breaking down spendings based on categories",
    ],
    github: undefined,
    demo: "https://jbw9.github.io/SpendingTracker/",
    image: "/spendingtracker.png",
  },
  {
    id: "GoBites",
    title: "GoBites",
    category: "Campus",
    description:
      "A simple IOS app that allows people to quickly track and navigate to food trucks around the UIUC campus.",
    longDescription:
      "I found it hard to find food trucks around campus, as nobody really knows their schedule and where they will park. \n\nTherefore, I took a weekend to develop this app, allowing users to easily locate food trucks around the UIUC campus using the app's built in map. Users can also search for their favorite food trucks and navigate to it using Google / Apple maps.\n\nFor food truck drivers, this will help them gain more customers. I also added features to make this app easier to use such as customizable sessions to indicate how long will they be in their current position and notes to make it even easier for users to locate them.",
    technologies: ["React Native", "Supabase", "Nativewind"],
    features: [
      "Use the built in map to locate food trucks",
      "Search your favorite food trucks",
      "Check walking time to food truck",
      "One tap navigation",
      "Customizable sessions for food truck owners",
      "Adding notes if food truck is still hard to locate",
    ],
    github: undefined,
    demo: "https://apps.apple.com/au/app/gobites/id6596764965",
    image: "/gobites.png",
  },
  {
    id: "akar",
    title: "akar.study",
    category: "AI & learning",
    description:
      "An open-source flashcard platform utilizing spaced repetition to optimize learning, integrated a Pomodoro timer to boost productivity,",
    longDescription:
      "I'm a fan of using flashcards to study, however the current best flashcard platform is Anki. Although Anki is a great platform, it has a outdated UI/UX making it quite difficult to use especially for the non technical people.\n\nTherefore, I developed akar which has better UI/UX and an integrated Pomodoro timer to further improve user's productivity,",
    technologies: ["React", "Typescript", "TailwindCSS", "Supabase"],
    features: [
      "Built in Pomodoro timer to enhance productivity",
      "Statistics dashboard to track learning progress",
      "Utilizes spaced repetition algorithm",
    ],
    github: undefined,
    demo: "https://akar.study/",
    image: "/akar.png",
  },
];
