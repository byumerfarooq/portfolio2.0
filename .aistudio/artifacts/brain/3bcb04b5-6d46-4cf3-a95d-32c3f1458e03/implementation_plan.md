# RepoLens — GitHub Repository Finder, Inspector & Previewer

RepoLens is a dark developer code explorer workspace pre-loaded with `byumerfarooq/portfolio2.0` that lets you search any GitHub user or repository URL, inspect its full directory tree, source code, commit history, and language composition, and preview its README or live deployment side by side.

## User Review & Critical Decisions

> [!IMPORTANT]
> All core preferences from our clarification step are locked in below. Review the default behavior for private or rate-limited repositories before proceeding.

- **Confirmed Primary Target**: Pre-loads `https://github.com/byumerfarooq/portfolio2.0` on launch alongside a fast repository search bar for discovering other repositories under `byumerfarooq` or any public GitHub owner.
- **Confirmed Core Workflow**: Find, inspect, and preview GitHub repositories—combining repository search, branch-aware file tree navigation, syntax-formatted code viewing, commit history, and live preview modes.
- **Confirmed Visual Direction**: Dark developer code explorer theme with flat single-elevation panels, hairline borders, and monospace tabular metrics.
- **Default API & Rate-Limit Strategy**: Uses a server-side proxy endpoint to query the public GitHub REST API with graceful rate-limit and visibility error states (plus an optional, session-only GitHub token input inside a dedicated settings drawer if you ever inspect private repositories or hit anonymous rate limits).

---

### 1. Overview & Core Concept

- **What It Does**: Connects directly to GitHub's REST API to locate repositories by URL, `owner/repo` slug, or username search; loads branch-level file trees, file contents, README documentation, language breakdowns, and recent commits; and offers an integrated Preview tab for viewing rendered Markdown, `index.html` static previews, or embedded live homepage URLs (such as Vercel deployments linked in the repository metadata).
- **Target Audience / Persona**: Software engineers, portfolio builders, and technical reviewers who want an instant, IDE-grade browser workspace to explore, audit, and preview GitHub repositories without cloning locally.
- **Key Value**: Eliminates context switching between GitHub tabs, raw file links, and deployment previews by uniting discovery, code inspection, and live preview in a structured dark explorer layout.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Immediate Launch on `byumerfarooq/portfolio2.0`**: On initial load, the explorer automatically fetches `byumerfarooq/portfolio2.0` (and lists sibling repositories under `byumerfarooq` in the quick switcher) while displaying clean skeleton rows during loading.
  2. **Find & Switch Repositories**: Typing a GitHub URL, `owner/repo` slug, or username/keyword in the workspace search bar resolves exact repository matches or opens a filtered repository list for the matched GitHub user; recently inspected and starred repositories persist locally for one-click switching.
  3. **Inspect File Tree & Source Code**: Expanding folders in the left 260px explorer sidebar selects files in the main viewport, rendering line-numbered, syntax-highlighted code with copy-to-clipboard, raw download, and file size/language metadata.
  4. **Branch, Commit & Language Auditing**: Switching branches reloads the Git tree cleanly; dedicated workspace tabs switch smoothly between **Code**, **Preview**, **Commits**, and **Repository Overview** without losing the active repository context.
  5. **Preview Mode**: Renders formatted `README.md` content, previews static HTML/CSS entrypoints in a sandboxed iframe when present, or embeds/opens the repository's configured `homepage` deployment URL with responsive viewport width presets (Desktop, Tablet, Mobile).
  6. **Resilient Empty, Not-Found & Rate-Limit States**: If a repository is private, renamed, or temporarily unreachable, the workspace displays an explicit diagnostic banner with quick actions to switch username, inspect `byumerfarooq` public repositories, or provide a session token.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Refined dark developer code explorer—quiet, disciplined, and tactile like a modern desktop IDE paired with a crisp SaaS console.
  - *Color Palette & Mood* (60-30-10 discipline):
    - **60% Dominant Neutral Canvas**: Deep charcoal slate (`#0B0F17`) across the main background and reading panes.
    - **30% Structural Surfaces**: Subdued panel surfaces (`#111827` and `#161E2E`) separated exclusively by 1px hairline borders (`#1F2937`), with `#E5E7EB` primary text and `#9CA3AF` secondary metadata.
    - **10% Accent Budget**: Crisp electric sky/blue (`#38BDF8`) reserved strictly for active navigation indicators, focused input rings, selected file highlights, and primary action buttons; semantic emerald (`#16A34A`), amber (`#D97706`), and crimson (`#DC2626`) used strictly alongside explicit text labels for fetch status, warnings, and errors.
  - *Typography & Hierarchy*: `Outfit` for clean workspace headings and repository titles, `DM Sans` for UI controls and prose descriptions, and `JetBrains Mono` (`tabular-nums`) for file paths, line numbers, commit hashes, byte counts, and source code.
  - *Component Styling & Layout*:
    - **Top Bar Contract**: Single-row header with three clean zones separated by `gap-8`: the `RepoLens` wordmark on the left, four concise single-line navigation anchors/views in the center (`Explorer`, `Repositories`, `Preview`, `Saved`), and one primary action (`Open Repository`) on the right.
    - **Workspace Canvas**: 260px fixed collapsible file-tree & repo-switcher sidebar paired with a fluid main viewport (`1440px` baseline) containing contextual breadcrumb navigation, workspace view tabs, and single-elevation content panes (no nested cards within cards, no pill badge clutter—metadata uses unboxed `·` and `/` separators).

- **Interactive Feedback & Motion**:
  - Subtle 150ms–180ms `cubic-bezier(0.16, 1, 0.3, 1)` transitions on file tree expansion, tab switching, and hover highlights (opacity/transform only, honoring `prefers-reduced-motion`).
  - Skeleton placeholders matching exact row heights (`36px`–`40px`) during API fetches, copy-confirmation feedback, and inline error recovery controls.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Server-Side GitHub API Proxy vs. Direct Browser Fetch**
  - *Chosen Approach*: Route GitHub REST API requests through a lightweight Express backend proxy (`/api/github/*`) that forwards clean JSON payloads, decodes/serves file contents, and optionally accepts a user-supplied session token header without persisting secrets.
  - *Why*: Avoids browser CORS quirks on raw file/archive endpoints, keeps response shapes normalized for the UI, and cleanly surfaces rate-limit headers (`X-RateLimit-Remaining`) with clear recovery messaging.
  - *Alternatives Considered*: Direct client-side `fetch` to `api.github.com`, which exposes inconsistent rate-limit errors and complicates raw asset/HTML preview handling.

- **Decision 2: Local Persistence for Saved & Recent Repositories**
  - *Chosen Approach*: Store bookmarked repositories, recent search history, and UI preferences (sidebar width, active preview viewport preset) in `localStorage`.
  - *Why*: Fast, zero-friction, and matches a stateless developer explorer tool where no multi-user accounts or cloud database are requested.
  - *Alternatives Considered*: Provisioning a cloud database and authentication flow, which would add unnecessary sign-in friction before inspecting a repository.

- **Decision 3: Multi-Mode Repository Preview (README + Live Homepage + Sandboxed Entry)**
  - *Chosen Approach*: Provide a unified Preview pane that lets users toggle between formatted README rendering, live deployment preview (via the repo's `homepage` field when set, with external launch fallback if `X-Frame-Options` blocks framing), and static HTML/SVG preview when an `index.html` exists.
  - *Why*: GitHub repositories vary—some are React/Next.js apps requiring a build step while others link a live Vercel deployment or contain static HTML. Giving users all three modes ensures `portfolio2.0` is genuinely previewable regardless of its build setup.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```
┌───────────────────────────────────────────────────────────────────────────┐
│                          Browser Workspace (React)                        │
├───────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ Top Bar: [RepoLens] ── [Explorer · Repositories · Preview · Saved]  │  │
│  │          ── [Open Repository]                                       │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────┐  ┌───────────────────────────────────────────┐  │
│  │ Left Explorer Rail   │  │ Main Inspector & Preview Viewport         │  │
│  │ (260px)              │  │                                           │  │
│  │ • Repo Switcher &    │  │ • Repo Header + Breadcrumb + Branch Pick  │  │
│  │   Quick Search       │  │ • Tab Bar: Code | Preview | Commits | Info│  │
│  │ • Branch Selector    │  │ • Code Viewer (Line #s, Syntax, Copy)     │  │
│  │ • Collapsible File   │  │ • Preview Pane (README / Live / Sandbox)  │  │
│  │   Tree (Virtual/List)│  │ • Commit Timeline & Language Bar          │  │
│  └──────────┬───────────┘  └─────────────────────┬─────────────────────┘  │
│             │         localStorage               │                        │
│             └─────── (Bookmarks & History) ──────┘                        │
└────────────────────────────────────┬──────────────────────────────────────┘
                                     │ HTTP JSON (/api/github/*)
                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                      Express API Proxy Server (Node/TS)                   │
├───────────────────────────────────────────────────────────────────────────┤
│  • Input validation (owner/repo/path/branch sanitization)                 │
│  • GitHub REST API client (repo, repos list, branches, tree, blob, commits│
│  • Rate-limit header extraction & normalized error responses              │
└────────────────────────────────────┬──────────────────────────────────────┘
                                     │ HTTPS REST
                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                         GitHub REST API v3 (Public)                       │
└───────────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - **Active Repository Context**: `{ owner, name, fullName, description, defaultBranch, activeBranch, stars, forks, openIssues, homepage, htmlUrl, updatedAt, visibility, topics }`
  - **Tree & File State**: Recursive folder/file tree nodes (`path`, `type`, `size`, `sha`) plus cached file contents (`content`, `encoding`, `lineCount`, `language`) and active selected file path.
  - **Repository Discovery State**: Search query input (supports full `https://github.com/owner/repo` URLs, `owner/repo` slugs, or username/keyword search), search results list for browsing all repos under `byumerfarooq` or any queried user, and `localStorage`-backed `bookmarks` + `recentRepos`.
  - **API Status State**: Explicit `loading`, `ready`, `not_found`, `rate_limited`, and `error` states paired with actionable recovery options.

- **Interactive Component & State Mapping**:
  - **Top Bar & Search Modal / Bar**: Clicking `Open Repository` or submitting the search input parses GitHub URLs or queries `/api/github/search` and `/api/github/users/:username/repos`, updating the active repository or displaying selectable search results.
  - **File Tree Explorer**: Clicking directories toggles expanded state cleanly; clicking files fetches `/api/github/repos/:owner/:repo/blob` and updates breadcrumb + Code Viewer state.
  - **Branch Selector**: Selecting a branch updates `activeBranch`, re-fetches the branch tree and commits, and preserves or clears the selected file path safely.
  - **Preview & Tab Controls**: Switching between `Code`, `Preview`, `Commits`, and `Overview` updates the active view pane without re-fetching tree metadata; toggling Desktop/Tablet/Mobile viewport width in Preview adjusts the preview frame width smoothly; clicking Bookmark toggles persistence in `localStorage`.
  - **Session Token Drawer**: Allows entering an optional personal access token stored in `sessionStorage` and sent via header on proxy calls to unlock higher rate limits or private repository inspection when needed.

- **Key Sequences & Integrations**:
  - **Initial Load Sequence**: App boots with `byumerfarooq/portfolio2.0` -> Proxy calls GitHub `/repos/byumerfarooq/portfolio2.0`, `/branches`, `/git/trees/:branch?recursive=1`, `/languages`, and `/commits` -> Auto-selects `README.md` or primary entry file (`package.json`, `src/App.tsx`, `index.html`) -> Simultaneously indexes `byumerfarooq` public repositories for instant switching in the Repositories view.
  - **Error Recovery Sequence**: If `byumerfarooq/portfolio2.0` returns `404` (e.g., private or renamed) or `403` (rate limit), the UI renders a clear diagnostic card explaining the exact status and offers one-click exploration of `byumerfarooq` public repositories, alternative username search, or optional session token entry.
