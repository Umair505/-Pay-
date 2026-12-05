<div align="center">

# দৃষ্টি Pay

### Your voice. Your privacy. Your financial independence.

**A privacy-first voice companion for mobile money, designed with blind and low-vision people in Bangladesh in mind.**

**Team Bela Biscuit** · Aethermind 2026 National Innovation Challenge (BUCC)
Category **2.4 — Microfinance & Financial Inclusion** · SDG targets **8.10** and **10.2**

🟠 **Round 1 · Simulated demo** — this repository contains a **static frontend mockup only**.
No backend, no database, no API integration, no AI/ML implementation, no microphone, no audio, no real money.

[**▶ Try the live demo**](#1-demo-links) · [Walkthrough](#2-the-transfer-end-to-end) · [Round 1 scope](#4-round-1-scope--what-actually-runs-today) · [Architecture](#5-planned-architecture-and-the-model-authority-boundary) · [Disclosures](#9-submission-links-and-ai--api--third-party-disclosure)

</div>

---

## 1. Demo links

| What | Link | Status |
| --- | --- | --- |
| 🖥 **Deployed frontend mockup** | `<ADD DEPLOYED URL>` | ⚠️ **To be filled in by the team** — see [§8 Hosting](#8-quick-start-stack-and-hosting) |
| 📊 Pitch deck / Lean Canvas (Google Drive PDF, ≤7 pages) | `<ADD GOOGLE DRIVE LINK>` | ⚠️ To be filled in, access **“Anyone with the link can view”** |
| 🎬 Pitch video (YouTube, ≤3 min) | `<ADD YOUTUBE LINK>` | ⚠️ To be filled in, public or unlisted |
| 💻 This repository | *(you are here)* | ✅ Public, MIT licensed |

> **Honesty note.** The four placeholders above are deliberately not filled with guessed URLs. Replace each one before submitting the Round 1 form, and verify each link opens in a logged-out browser.

### Table of contents

| Section | |
| --- | --- |
| [2. The transfer, end to end](#2-the-transfer-end-to-end) | Demo GIF + text walkthrough |
| [3. The problem and who we build for](#3-the-problem-and-who-we-build-for) | Bangladesh context, audience, pillars |
| [4. Round 1 scope](#4-round-1-scope--what-actually-runs-today) | What runs today vs. what is planned |
| [5. Planned architecture](#5-planned-architecture-and-the-model-authority-boundary) | Flow + state diagrams |
| [6. Privacy handling](#6-privacy-handling) | Three-tier matrix |
| [7. Business, SDG and limitations](#7-business-model-sdg-impact-and-limitations) | Revenue, roadmap, measures |
| [8. Quick start, stack and hosting](#8-quick-start-stack-and-hosting) | Run it locally, deploy it |
| [9. Submission links and disclosure](#9-submission-links-and-ai--api--third-party-disclosure) | Rulebook §7.2 |

### Design and language

The interface combines two of the team's ten UI concepts: the **Bangla First** palette and typography (warm sand and clay, Bangla leading the page) with the **Conversation Desk** layout (the conversation and the pending transfer side by side, so the user can check the context before approving).

The page **opens in Bangla**, which is the primary audience's language; **EN** in the header switches the whole interface, including the numerals (৳৫০৫ / ৳505), without losing the current step.

---

## 2. The transfer, end to end

![Animated capture of the দৃষ্টি Pay conversation desk in Bangla: a sample voice request arrives masked, the Guardian reports that two saved contacts share the name and keeps both hidden until private reveal is switched on, the user picks রহিম আহমেদ ••২৪১৮ and verifies them, the transfer panel shows ৳৫০০ plus a ৳৫ illustrative fee for a ৳৫০৫ total, an explicit approval button is pressed, and the simulated transfer completes with the demo wallet moving to ৳৪,৪৯৫.](docs/media/demo.gif)

<sub>Recorded from the finished mockup in this repository with [`tools/capture.py`](tools/capture.py). Silent, 12 seconds, fictional data throughout, captured in the default Bangla interface. Still frame: [`docs/media/demo-poster.png`](docs/media/demo-poster.png) · English view: [`docs/media/shot-review.png`](docs/media/shot-review.png).</sub>

**The same walkthrough in text**, for anyone who cannot see the animation:

| # | Stage | What the user does | What the screen says publicly | What stays hidden |
| --- | --- | --- | --- | --- |
| 1 | **Listen** | Presses **Start voice demo** (or the text shortcut) | “Sample request received.” | The words of the request itself |
| 2a | **Choose** | Two saved contacts share the name, so the Guardian stops and asks which one was meant | “Two contacts match. A choice is needed.” | Both names and account suffixes, until reveal |
| 2b | **Verify recipient** | Picks a contact, then presses **Verify recipient** | “Contact chosen. Verification needed.” | Name and account suffix, until reveal |
| 3 | **Review** | Reads the receipt, presses **Continue to approval** | “Review the transfer before approving.” | ৳500 amount, ৳5 fee, ৳505 total |
| 4 | **Authorize** | Presses **Approve demo transfer** — or **Cancel** | “Approval step. Nothing has been sent.” | The total, until reveal |
| 5 | **Complete** | Reads the static receipt | “Simulated transfer complete.” | Reference and new balance, until reveal |

**The exact example, with private mode on:**

| Field | Value |
| --- | --- |
| Recipient | Rahim Ahmed (fictional) |
| Account | ••2418 (fictional) |
| Amount | ৳500 |
| Illustrative fee | ৳5 |
| **Total deduction** | **৳505** |
| Demo wallet before → after | ৳5,000 → **৳4,495** |

The arithmetic above is the sample from the project brief. It is independent of any balance shown in the pitch video's opening problem scene.

### The same screen in Bangla

<div align="center">
<img src="docs/media/shot-bangla.png" alt="The completed transfer screen with the interface switched to Bangla: the heading reads সিমুলেটেড ট্রান্সফার সম্পন্ন, the receipt lists প্রাপক রহিম আহমেদ, পাঠানো হয়েছে ৳৫০৫, and ডেমো ওয়ালেট এখন ৳৪,৪৯৫, with controls labelled ভয়েস ডেমো শুরু করুন, থামান, রিসেট and টেক্সট শর্টকাট." width="420">
</div>

Switching to **বাংলা** changes the document `lang`, every control label, and the numerals — ৳500 becomes ৳৫০০, ৳505 becomes ৳৫০৫, and the wallet reads ৳৪,৪৯৫. The demo keeps its current screen and state across the switch, so a user can change language mid-flow without starting over.

<details>
<summary><strong>Rules the demo enforces (and you can test yourself)</strong></summary>

- **Ambiguity stops the flow.** Two saved contacts share the name “Rahim”, so the Guardian will not guess. It asks, and the flow waits for an explicit choice.
- **A masked contact cannot be chosen.** While private reveal is off, the two options are not rendered at all — only a locked prompt. Invoking the choice handler from the console while masked is refused.
- **Approval is gated.** The approve button stays disabled until the recipient is verified, the review has been reached, **and** private reveal is on. Calling the button from the console on a fresh page does nothing.
- **Approval happens exactly once.** Repeated clicks after completion leave the demo wallet at ৳4,495.
- **Cancel and Stop are always available.** Either one clears unconfirmed work and cancels queued transitions; the demo wallet is untouched. <kbd>Esc</kbd> also stops an active flow.
- **Stop after completion** leaves the completed example on screen rather than erasing it.
- **Reset** starts a brand-new masked session: reveal off, wallet back to ৳5,000.
- **No PIN, OTP, password or biometric field exists anywhere in the mockup.**

</details>

---

## 3. The problem and who we build for

Mobile financial services reach a very large share of adults in Bangladesh. For people who are blind or have low vision, some of those flows still depend on small controls, crowded menus and details that are hard to read — or on handing the phone to someone else.

| Pain point | What it costs the user |
| --- | --- |
| **Interfaces that assume sight** | Dense menus, small targets and low-contrast numerals make a routine transfer slow and error-prone. A wrong digit in an account number is expensive and hard to undo. |
| **Privacy you cannot control** | Balances and amounts read aloud in a shop or a bus can be overheard. Privacy becomes a choice between knowing your own balance and keeping it to yourself. |
| **Dependence on sighted help** | Handing the device to a relative, shopkeeper or agent exposes the PIN, the balance and the contact list — and makes everyday independence conditional on someone else being available. |

**The three pillars, and the pain point each one answers:**

| Pillar | Answers | How it shows up in the mockup |
| --- | --- | --- |
| **Conversational guidance** | Interfaces that assume sight | One spoken request becomes a structured task; the user never assembles it from menus |
| **Adaptive privacy** | Privacy you cannot control | Everything sensitive is masked by default; reveal is deliberate and instantly reversible |
| **Deterministic Transaction Guardian + explicit authorization** | Dependence on sighted help, and the cost of a mistake | Verification and approval are separate, visible, human-held steps |

**Primary audience.** Blind and low-vision adults in Bangladesh who already use mobile financial services. **Potential partners:** MFS providers, banks, fintechs, and disability-inclusion organisations.

> ⚠️ **Validation status.** We make no claim that any particular provider or screen reader fails its users, and no claim to be first in this market. Market size, adoption figures, user outcomes and partner interest in this submission are **unvalidated assumptions** until the pilot in [§7](#7-business-model-sdg-impact-and-limitations) is run with consenting participants. No user research has been completed yet.

---

## 4. Round 1 scope — what actually runs today

**The static guarantee.** Everything in this repository today is HTML, CSS, static assets and client-side scripted UI state. There is no server, no build step, no package manifest and **zero runtime dependencies**.

| Capability | Today (5 Dec 2026) | Planned (11–20 Dec 2026 build window) |
| --- | --- | --- |
| Voice input | ❌ Scripted button. **No microphone access requested.** | Speech-to-text with Bangla support |
| Intent understanding | ❌ Fixed strings in `app.js` | LLM producing a **structured intent object only** |
| Backend / database | ❌ None. No server, no API call, no storage | FastAPI service with SQLite, written inside the window |
| Money movement | ❌ Fictional numbers held in page memory | Simulated MFS wallet; real integration only with an approved partner |
| Audio output | ❌ None. The page is silent | User-confirmed private output (illustrated behaviour) |
| Data persistence | ❌ None. No cookies, no `localStorage`, no analytics | Server-side, user-scoped |
| **Authorization** | ✅ **Explicit on-screen approval, already enforced** | Same rule, enforced server-side as well |

**Verified by the acceptance run in [§8](#8-quick-start-stack-and-hosting):** zero network requests, zero console errors, and no occurrence of `getUserMedia`, `AudioContext`, `speechSynthesis`, `fetch`, `XMLHttpRequest`, `localStorage` or `sessionStorage` anywhere in the source.

Per Rulebook §5.3, all functional backend logic, database schemas, API integrations and AI/ML implementations are banned before **11 December 2026, 12:00 PM**. This repository holds the Round 1 static frontend exemption only. Build-phase planning lives in Markdown and diagrams, never in executable code.

---

## 5. Planned architecture and the model authority boundary

The user-facing mental model is **Speak → Understand → Assist → Confirm**. Underneath, the key design decision is that **the model's authority ends at structured intent**. It proposes; it never approves and never executes.

```mermaid
flowchart TD
    subgraph I["Interpretation · model-assisted"]
        A["🎙 Voice input<br/>Bangla or English"] --> B["📝 Speech-to-text"]
        B --> C["🧩 Structured intent<br/>{action, recipient, amount}"]
    end
    subgraph D["Deterministic application logic"]
        E["🗂 Task Manager<br/>holds screen state, asks for<br/>anything missing"]
        F["🛡 Transaction Guardian<br/>validates recipient, amount and fee<br/>against trusted application data"]
        E --> F
    end
    subgraph X["Action and response"]
        H["👛 Simulated MFS wallet"] --> J["🎧 Private feedback<br/>planned, user-confirmed output"]
    end
    C -->|"proposal only — no authority"| E
    F --> G{{"✋ Explicit user authorization<br/>required, never automatic"}}
    G -->|"user approves"| H
    G -->|"user cancels or stops"| K["↩ Nothing happens<br/>wallet unchanged"]

    style I fill:#2b1d4a,stroke:#8b6bd9,color:#eee
    style D fill:#0e2b33,stroke:#39C4D8,color:#eee
    style X fill:#0e2e24,stroke:#2ECC8F,color:#eee
    style G fill:#4a1f1c,stroke:#F2544B,color:#fff
```

**In plain language.** The user speaks. Speech becomes text, and a language model turns that text into a structured request — an action, a recipient and an amount, and nothing else. From that point on, ordinary application code takes over: the Task Manager keeps track of where the user is and asks for anything missing, and the Transaction Guardian checks the proposed recipient, amount and fee against the application's own trusted data rather than against anything the model said. Even a fully validated request does nothing until the user explicitly approves it. If the user cancels or stops, the request is discarded and the wallet is untouched.

### Approve / cancel / stop transitions

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Listening: Start voice demo / text shortcut
    Ready --> BalanceView: Check balance
    BalanceView --> Ready: Back to start
    Listening --> Choose: sample request parsed
    Listening --> Ready: Stop / Esc
    Choose --> Choose: reveal off — contacts stay hidden
    Choose --> Verify: user picks a contact
    Choose --> Ready: Stop / Cancel / Esc
    Verify --> Review: Verify recipient
    Verify --> Ready: Stop / Cancel / Esc
    Review --> Authorize: Continue to approval
    Review --> Ready: Stop / Cancel / Esc
    Authorize --> Complete: Approve (gated)
    Authorize --> Ready: Cancel / Stop / Esc
    Complete --> Complete: Stop (keeps the receipt)
    Complete --> Ready: Reset (new masked session)
```

| From | Approve | Cancel | Stop | Reset |
| --- | --- | --- | --- | --- |
| Ready | *n/a* | *n/a* | no-op | new masked session |
| Listening | *n/a* | clears, → Ready | cancels queued steps, → Ready | new masked session |
| Choose | *n/a* | clears, → Ready | clears, → Ready | new masked session |
| Verify | *n/a* | clears, → Ready | clears, → Ready | new masked session |
| Review | *n/a* | clears, → Ready | clears, → Ready | new masked session |
| Authorize | **gated**: needs verified + reviewed + reveal on | clears, → Ready | clears, → Ready | new masked session |
| Complete | no further effect | *n/a* | **keeps the completed receipt** | new masked session |

In every row, Cancel and Stop leave the demo wallet unchanged.

---

## 6. Privacy handling

Every value belongs to exactly one of three tiers. The tier decides whether it appears on screen, whether a screen reader announces it, and whether it is ever requested at all.

| Tier | Examples | How the mockup handles it |
| --- | --- | --- |
| 🟢 **Public status** | “Sample request received”, “Balance ready”, “A recipient needs your review” | Shown and announced freely. Carries no amount, name or account number. This is the **only** content that reaches `aria-live`. |
| 🔵 **Opt-in private detail** | Sample balance, recipient name, account suffix, ৳505 total, history amounts | **Absent from the page text** until private reveal is switched on, and removed again the moment it is switched off. Never announced. |
| 🔴 **Never requested** | PIN, OTP, password, real account number, biometrics | No field exists for these anywhere in the mockup, and none is planned for the browser client. |

![The Transaction Guardian panel in private mode: recipient Rahim Ahmed, account ••2418, amount ৳500, illustrative fee ৳5, and a total to send of ৳505, a note that no action has occurred, a Continue to approval button, the private reveal switch turned on, and three of the four Guardian checks ticked.](docs/media/review-private.png)

<sub>**Text equivalent of the image above:** the Transaction Guardian panel, headed “Private reveal on · Details visible”, listing Recipient *Rahim Ahmed*, Account *••2418*, Amount *৳500*, Illustrative fee *৳5*, and **Total to send ৳505**, followed by “No action has occurred. Nothing has been sent.”, a **Continue to approval** button, and the Guardian checklist with *Request understood*, *Recipient verified by you* and *Amount and fee checked* ticked while *Explicit approval given* is still open. All values fictional.</sub>

**Two things we are careful not to over-claim.** Private reveal is an on-screen demo control, not a security boundary. And the planned product's private audio playback is exactly that — planned. A web page cannot verify which audio device is connected or who is standing nearby, so we describe user-confirmed earphone output as an illustrated behaviour, never as a guarantee that only one person can hear.

---

## 7. Business model, SDG impact and limitations

### Business model — free for the user, funded by institutions

A **B2B2C** model: the people who most need the companion never pay for it. Revenue comes from the institutions whose accessibility obligations it helps meet.

| Stream | Figure | Status |
| --- | --- | --- |
| Accessibility pilots | ৳25,000–৳50,000 per pilot | ⚠️ **Illustrative assumption** from the team brief — not a quoted or contracted price |
| Institutional subscription | ৳15,000–৳30,000/month | ⚠️ **Illustrative assumption** from the team brief — not a quoted or contracted price |
| Integration & accessibility-audit contracts | Project-based | No figure assumed; scope would be set per partner |

### Validation and partner roadmap

| When | Milestone |
| --- | --- |
| **Now (Round 1)** | This deployed static mockup, the pitch, and a documented plan. No backend code exists. |
| **11–20 Dec 2026** | *If qualified:* React/Vite client, FastAPI service, SQLite, speech-to-text and intent parsing — all written inside the window, commits on **at least 8 of the 10 days**, each coding member pushing from their own GitHub account (Rulebook §5.2). |
| **After the competition** | A small moderated pilot with consenting blind and low-vision participants, run with a disability-inclusion partner. |
| **Later** | An approved MFS or banking partnership, under that provider's compliance review. **No provider has committed to anything today.** |
| **Scale** | Reusable provider modules — a shared companion layer others adopt without rebuilding the guardian or the privacy model. |

### SDG alignment and planned measures

| Target | Mapping |
| --- | --- |
| **8.10** — expand access to banking and financial services for all | Mobile money is already widely used in Bangladesh. The gap we target is not availability but *independent* use: completing a transfer without handing the device to another person. |
| **10.2** — empower and promote inclusion, irrespective of disability | Design decisions made with blind and low-vision users rather than retro-fitted: masked by default, explicit approval, keyboard parity with voice. |

| Planned measure | How it would be assessed | Status |
| --- | --- | --- |
| Task completion rate | Share of attempted sample transfers reaching the completion screen in a moderated session | ⚠️ Not yet measured |
| Unassisted completion | Share completed with no sighted assistance, recorded by the facilitator | ⚠️ Not yet measured |
| Recipient and amount accuracy | Approved request compared against the task card given to the participant | ⚠️ Not yet measured |
| Ability to stop before approval | Share of participants who can abandon a flow on request, at any step | ⚠️ Not yet measured |
| Safe handling of sensitive values | Audit that no amount or name appears in public announcements while reveal is off | ✅ Checked in this mockup |

### Limitations we are not hiding

- No user research has been completed yet; every usability claim here is a **design intention**.
- Bangla speech recognition quality across regional accents is **unproven** for this use case.
- **No MFS provider** has reviewed, approved or agreed to integrate with this project.
- Market size, revenue figures and outcome data in this submission are **unvalidated assumptions**.
- A browser **cannot guarantee** that audio output is private, so that remains a planned behaviour.
- Bangla text relies on a Bengali font being present on the viewer's device; we ship no font file and make no external font request.

---

## 8. Quick start, stack and hosting

### Run it locally

```bash
git clone <THIS REPOSITORY URL>
cd drishti-pay
python3 -m http.server 8000     # or: npx serve .
# open http://localhost:8000
```

Opening `index.html` directly from the filesystem also works. There is nothing to install and nothing to build.

### Stack and file map

| | |
| --- | --- |
| **Runtime stack** | HTML5, CSS3 (custom properties, grid, flexbox), vanilla ES5-compatible JavaScript |
| **Runtime dependencies** | **None.** No framework, no bundler, no package manager, no CDN |
| **Fonts** | System font stacks only; Bengali falls back to any locally installed Bengali face |
| **Graphics** | Self-authored SVG and CSS; no stock imagery, no AI-generated images |

```
drishti-pay/
├── index.html              # the entire site — one page, semantic HTML
├── styles.css              # design tokens, layout, dark + high-contrast themes
├── app.js                  # screen-state model, fixtures, bilingual strings
├── assets/
│   └── favicon.svg         # self-authored eye-and-waveform mark
├── docs/media/             # capture output used by this README
│   ├── demo.gif            # 900 px, silent, ~12 s, Bangla interface
│   ├── demo-poster.png     # still frame of the completed flow
│   ├── review-private.png  # Transaction Guardian in private mode
│   └── shot-*.png          # hero (EN + BN), desk states, mobile and 320 px
├── tools/
│   └── capture.py          # capture-only; NOT part of the deployed site
├── .nojekyll               # serve files beginning with _ on GitHub Pages
├── LICENSE                 # MIT
└── README.md
```

### Deploy on GitHub Pages

1. Push this repository to a **public** GitHub repo created **on or after 25 November 2026** (Rulebook §5.3).
2. **Settings → Pages → Build and deployment →** Source: **Deploy from a branch**, Branch: **`main`**, Folder: **`/ (root)`**, then **Save**.
3. Wait for the green check, then open the published URL **in a logged-out browser or a private window** and confirm the demo runs.
4. Paste that URL into [§1 Demo links](#1-demo-links) above.

All paths are relative, so the site also works from a repository subpath (`https://<user>.github.io/<repo>/`). Netlify or Vercel static hosting works equally well — drag the folder in, or point it at the repo with **no build command** and the repository root as the publish directory.

### Regenerate the demo media

```bash
pip install playwright && python -m playwright install chromium
python tools/capture.py          # writes docs/media/demo.gif + demo-poster.png
```

Requires FFmpeg on `PATH`. Bangla glyphs render only if the capture machine has a Bengali font installed.

<details>
<summary><strong>Verification checklist — what was tested, and what was not</strong></summary>

Run on the files in this repository with headless Chromium at 1440 × 950, 1366 × 900, 640 × 900, 390 × 844 and 320 × 720.

**Passing (50 automated checks):**

- Bangla is the default language; the EN switch changes `lang`, every label and the numerals
- Masked state on fresh load; the demo console contains no name, account suffix or amount
- The spoken request stays masked in the transcript until reveal is switched on
- Two matching contacts are offered, distinguishable by name **and** account suffix
- While reveal is off the contacts are not rendered at all, and an injected selection is refused
- An explicit selection is required before the verify action appears
- Either contact can be chosen; picking Rahim Khan carries ••9063 through the flow
- Exact `৳500` / `৳5` / `৳505` figures and the `৳5,000 → ৳4,495` wallet fixture
- Approve disabled until verified **and** reviewed **and** reveal on; re-disabled if reveal is switched off mid-flow
- Switching reveal off mid-flow re-masks the whole transcript
- Duplicate approval has no further effect
- State-skipping (invoking approve programmatically from Ready) completes nothing
- Cancel from the approval step; Stop during simulated listening cancels queued transitions
- Stop after completion preserves the receipt; Reset restores a masked `৳5,000` session
- Balance view masks by default, reveals, and re-masks without touching the transfer state
- `aria-live` announcements contain no sensitive value
- Language switch mid-flow keeps the current step and re-renders amounts in Bangla numerals
- Keyboard activation (focus + <kbd>Enter</kbd>) advances the flow; <kbd>Esc</kbd> stops it
- Walkthrough dialog opens and closes on <kbd>Esc</kbd>
- Every interactive target is at least 44 × 44 CSS px
- The persistent Stop control is hidden at rest and pinned while a flow is active on mobile
- Zero console errors, zero page errors, **zero network requests**
- No microphone, audio, speech, storage or network API appears in the source
- No horizontal overflow at 320 px or at 200 % zoom (640 CSS px)
- Reduced-motion flow still reaches every stage
- Heading levels never skip; exactly one `<h1>`
- Every relative README asset link resolves, with correct case

**Not verified — stated plainly:**

- **No real screen-reader pass.** NVDA, JAWS, VoiceOver and TalkBack have not been run against this build. ARIA roles, live-region wording and focus management were authored to spec and checked structurally, not with assistive technology.
- **No testing with blind or low-vision users.** None has taken place.
- **Bangla font availability on every device.** The site ships no font file and makes no font request, so Bangla depends on a Bengali face being installed. That is standard on Android, iOS and Windows and rendered correctly in our captures, but it has not been checked on older or stripped-down devices.
- **Browser matrix.** Tested in headless Chromium only. Not verified in Safari, Firefox or on physical devices.
- **Colour-contrast ratios** were designed against WCAG AA and visually reviewed, but not measured with an automated contrast auditor.

</details>

### Team

**Team Bela Biscuit.** Individual member names, universities and GitHub accounts are deliberately omitted here rather than guessed; add them before submission, and ensure every coding member pushes from their own account during the build window (Rulebook §5.2).

License: [MIT](LICENSE) — per Rulebook §7.1, which requires an open-source license such as MIT or Apache 2.0. The team retains 100 % ownership of the product and code.

---

## 9. Submission links and AI / API / third-party disclosure

### The four required public links (Rulebook §3.2)

| # | Requirement | Status |
| --- | --- | --- |
| 1 | Google Drive pitch deck / Lean Canvas PDF, ≤7 pages, “Anyone with the link can view” | ⚠️ **Not yet available** — add to [§1](#1-demo-links) |
| 2 | YouTube pitch video, public or unlisted, ≤3 minutes | ⚠️ **Not yet available** — add to [§1](#1-demo-links) |
| 3 | Public GitHub repository created on or after 25 Nov 2026 | ✅ This repository — **confirm the creation date before submitting** |
| 4 | Publicly accessible deployed frontend mockup | ⚠️ **Not yet deployed** — see [§8](#8-quick-start-stack-and-hosting) |

### AI, API and third-party disclosure (Rulebook §7.2)

| Item | Used for | Version / provenance | License |
| --- | --- | --- | --- |
| **Claude (Anthropic)** | AI assistance in writing the Round 1 frontend code (`index.html`, `styles.css`, `app.js`), this README, and the capture tooling | Claude Opus 5, accessed December 2026 | Vendor terms; generated code is MIT-licensed here |
| **Playwright** (Python) | Capture-only: driving headless Chromium for screenshots and GIF frames | Installed from PyPI at capture time | Apache-2.0 |
| **FFmpeg** | Capture-only: GIF palette generation and encoding | System binary at capture time | LGPL/GPL (as distributed) |
| **Runtime dependencies** | — | **None.** No framework, library, CDN, font file or remote asset is loaded by the deployed site | — |
| **Outside APIs** | — | **None.** The deployed site makes zero network requests | — |
| **Speech / LLM / TTS services** | — | **None used.** Listed in [§5](#5-planned-architecture-and-the-model-authority-boundary) as *proposed* build-phase components only; no provider has been selected or integrated | — |
| **Images and video** | — | **No AI-generated images or video are used.** All graphics are self-authored SVG/CSS; all media in `docs/media/` are direct captures of this mockup | MIT (this repo) |
| **Analytics / tracking / cookies** | — | **None.** No cookies, no `localStorage`, no telemetry | — |

> **On the pitch video.** The pitch video describes a React/Vite prototype backed by SQLite, and earphone-based private audio. Both are **planned build-phase architecture**, not shipped behaviour. If the video is still editable, one corrective line is worth adding: *“Our planned build-phase stack uses React and Vite, FastAPI, and SQLite. Today's Round 1 submission is a static frontend simulation.”* Any filmed product walkthrough should carry a visible **Simulated demo** label.

<details>
<summary><strong>Questions a reviewer might ask</strong></summary>

**Is there any hidden backend or AI code in this repository?**
No. The repository is three source files plus static assets and a capture-only script. There is no package manifest, no server entry point, no environment file, no API key, no database file or schema, and no dormant branch holding implementation. The acceptance run confirms zero network requests at runtime.

**Why is the approve button disabled when I first open the demo?**
By design. Approval requires three independent preconditions: the recipient has been verified, the review screen has been reached, and private reveal is on — so no one can approve a transfer whose details they have not been shown.

**Why not just announce the balance to a screen reader?**
Because an announcement is audible to whoever is nearby. The live region carries only public status wording; amounts and names reach the page — and therefore assistive technology — only after a deliberate reveal.

**Why does the demo claim no audio when the product is a voice companion?**
Round 1 permits a static frontend only. Rather than simulate audio in a way that could be mistaken for working speech, the mockup is silent and labels voice behaviour as illustrated. Speech-to-text and private playback are build-phase work.

**What happens if I click Approve twice?**
Nothing further. The completion transition applies once; the demo wallet stays at ৳4,495.

**Is the ৳5 fee a real bKash/Nagad fee?**
No. It is an illustrative fee carried through from the project brief, chosen to make the fee-plus-total arithmetic visible. No provider's real pricing is represented.

</details>

<details>
<summary><strong>Planned technical stack (build phase only — not in this repository)</strong></summary>

| Layer | Proposed | Note |
| --- | --- | --- |
| Client | React + Vite, as a PWA | Would replace this static page after 11 Dec |
| API | Python, FastAPI | Written inside the build window |
| Storage | SQLite | Written inside the build window |
| Speech-to-text | To be selected, with Bangla support | **No provider chosen or contacted** |
| Intent parsing | LLM constrained to emit a structured intent object | Never granted approval or execution authority |
| Wallet | Simulated MFS wallet | Real integration only under an approved partnership |

None of the above exists in this repository today, and none may be written before 11 December 2026, 12:00 PM Bangladesh time.

</details>

### References

- Aethermind 2026 Official Rulebook — §3.2 (required public links), §3.3 (3-minute video plan), §3.4 (Round 1 rubric: 30 % problem/solution, 25 % market/audience, 20 % business/scalability, 15 % technical feasibility & frontend mockup, 10 % SDG), §5.2 (commit rules), §5.3 (repo creation date, static-mockup exemption, pre-built code ban), §7.1 (open-source license and ownership), §7.2 (AI and third-party tool disclosure).
- UN Sustainable Development Goals — Target 8.10 and Target 10.2.

<div align="center">

---

**Round 1 · Simulated demo** — static mockup, fictional data, no microphone, no audio, no real money.
Built by **Team Bela Biscuit** for Aethermind 2026, hosted by BRAC University Computer Club.

</div>
