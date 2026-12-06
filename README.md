<div align="center">

# দৃষ্টি Pay

### Your voice. Your privacy. Your financial independence.

**A privacy-first voice companion for mobile money, designed with blind and low-vision people in Bangladesh in mind.**

**Team Bela Biscuit** · Aethermind 2026 National Innovation Challenge (BUCC)
Category **2.4 — Microfinance & Financial Inclusion** · SDG targets **8.10** and **10.2**

🟠 **Round 1 · Simulated demo** — this repository contains a **static frontend mockup only**.
No backend, no database, no API integration, no AI/ML implementation, no microphone, no audio, no real money.

[Walkthrough](#2-the-transfer-end-to-end) · [Round 1 scope](#4-round-1-scope--what-actually-runs-today) · [Architecture](#5-planned-architecture-and-the-model-authority-boundary) · [Disclosures](#9-ai-api-and-third-party-disclosure)

</div>

---

## 1. Table of contents

| Section                                                                             |                                                      |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [2. The transfer, end to end](#2-the-transfer-end-to-end)                           | Demo GIF + text walkthrough                          |
| [3. The problem and who we build for](#3-the-problem-and-who-we-build-for)          | Bangladesh context, audience, pillars                |
| [4. Round 1 scope](#4-round-1-scope--what-actually-runs-today)                      | What runs today vs. what is planned                  |
| [5. Planned architecture](#5-planned-architecture-and-the-model-authority-boundary) | Flow + state diagrams                                |
| [6. Privacy handling](#6-privacy-handling)                                          | Three-tier matrix                                    |
| [7. Business, SDG and limitations](#7-business-model-sdg-impact-and-limitations)    | Revenue, roadmap, measures                           |
| [8. Quick start, stack and hosting](#8-quick-start-stack-and-hosting)               | Run it locally, deploy it                            |
| [9. AI, API and third-party disclosure](#9-ai-api-and-third-party-disclosure)       | Runtime and third-party tools                        |
| [10. AI-Assisted Development Tools](#10-ai-assisted-development-tools)              | Frontend, pitch deck and video credits               |
| [11. Future Development](#11-future-development)                                    | Planned accessibility and financial-service features |

### Design and language

The design draws on **Bangla First** and **Conversation Desk**. Guided dialogue and a transfer review panel help users check the context before approving.

Use the language control to switch between Bangla and English. Sample amounts appear using the selected numerals (৳৫০৫ / ৳505).

---

## 2. The transfer, end to end

![Animated capture of the দৃষ্টি Pay mockup: start the sample request, reveal fictional transfer details, verify the recipient, review the ৳505 total and explicitly approve the simulated transfer.](docs/media/demo.gif)

<sub>Silent capture of the static mockup with fictional data. Still frame: [demo poster](docs/media/demo-poster.png) · [English review screen](docs/media/shot-review.png).</sub>

**The same walkthrough in text**, for anyone who cannot see the animation:

| #   | Stage                | What the user does                                                               | What the screen says publicly           | What stays hidden                       |
| --- | -------------------- | -------------------------------------------------------------------------------- | --------------------------------------- | --------------------------------------- |
| 1   | **Listen**           | Presses **Start voice demo** (or the text shortcut)                              | “Sample request received.”              | The words of the request itself         |
| 2   | **Verify recipient** | Reveals the fictional contact and checks it before pressing **Verify recipient** | “A recipient needs your review.”        | Name and account suffix, until reveal   |
| 3   | **Review**           | Reads the receipt, presses **Continue to approval**                              | “Review the transfer before approving.” | ৳500 amount, ৳5 fee, ৳505 total         |
| 4   | **Authorize**        | Presses **Approve demo transfer** — or **Cancel**                                | “Approval step. Nothing has been sent.” | The total, until reveal                 |
| 5   | **Complete**         | Reads the static receipt                                                         | “Simulated transfer complete.”          | Reference and new balance, until reveal |

**The exact example, with private mode on:**

| Field                      | Value                   |
| -------------------------- | ----------------------- |
| Recipient                  | Rahim Ahmed (fictional) |
| Account                    | ••2418 (fictional)      |
| Amount                     | ৳500                    |
| Illustrative fee           | ৳5                      |
| **Total deduction**        | **৳505**                |
| Demo wallet before → after | ৳5,000 → **৳4,495**     |

### The same screen in Bangla

<div align="center">
<img src="docs/media/shot-bangla.png" alt="The completed transfer screen with the interface switched to Bangla: the heading reads সিমুলেটেড ট্রান্সফার সম্পন্ন, the receipt lists প্রাপক রহিম আহমেদ, পাঠানো হয়েছে ৳৫০৫, and ডেমো ওয়ালেট এখন ৳৪,৪৯৫, with controls labelled ভয়েস ডেমো শুরু করুন, থামান, রিসেট and টেক্সট শর্টকাট." width="420">
</div>

Switching to **বাংলা** changes the document `lang`, every control label, and the numerals — ৳500 becomes ৳৫০০, ৳505 becomes ৳৫০৫, and the wallet reads ৳৪,৪৯৫. The demo keeps its current screen and state across the switch, so a user can change language mid-flow without starting over.

<details>
<summary><strong>Rules the demo enforces (and you can test yourself)</strong></summary>

- **Recipient details stay masked until reveal.** Enable private reveal to check the fictional name and account suffix before verifying.
- **Approval is gated.** The approve button stays disabled until the recipient is verified, the review has been reached, **and** private reveal is on. Calling the button from the console on a fresh page does nothing.
- **Approval happens exactly once.** Repeated clicks after completion leave the demo wallet at ৳4,495.
- **Cancel and Stop discard unconfirmed work.** Cancel at approval or use Stop during an active flow. The balance stays unchanged for that pending request. <kbd>Esc</kbd> also stops an active flow.
- **Stop after completion** leaves the completed example on screen rather than erasing it.
- **Reset** starts a brand-new masked session: reveal off, wallet back to ৳5,000.
- **No PIN, OTP, password or biometric field exists anywhere in the mockup.**

</details>

---

## 3. The problem and who we build for

Mobile financial services are widely used in Bangladesh. For people who are blind or have low vision, some flows still involve small controls, crowded menus, details that are hard to read, or reliance on someone else.

| Pain point                       | What it costs the user                                                                                                                                                                 |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Interfaces that assume sight** | Dense menus, small targets and low-contrast numerals make a routine transfer slow and error-prone. A wrong digit in an account number is expensive and hard to undo.                   |
| **Privacy you cannot control**   | Balances and amounts read aloud in a shop or a bus can be overheard. Privacy becomes a choice between knowing your own balance and keeping it to yourself.                             |
| **Dependence on sighted help**   | Handing the device to a relative, shopkeeper or agent exposes the PIN, the balance and the contact list — and makes everyday independence conditional on someone else being available. |

**The three pillars, and the pain point each one answers:**

| Pillar                                                          | Answers                                               | How it shows up in the mockup                                                            |
| --------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Conversational guidance**                                     | Interfaces that assume sight                          | The scripted request demonstrates how a guided task can replace a sequence of menus.     |
| **Adaptive privacy**                                            | Privacy you cannot control                            | Everything sensitive is masked by default; reveal is deliberate and instantly reversible |
| **Deterministic Transaction Guardian + explicit authorization** | Dependence on sighted help, and the cost of a mistake | Verification and approval are separate, visible, human-held steps                        |

**Primary audience.** Blind and low-vision adults in Bangladesh who already use mobile financial services. **Potential partners:** MFS providers, banks, fintechs, and disability-inclusion organisations.

### Market context

- Bangladesh Bank recorded **240.46 million registered MFS accounts** at the end of February 2025. The unit is accounts. [Bangladesh Bank Annual Report 2024–2025, §13.18](https://www.bb.org.bd/pub/annual/anreport/ar2024-2025.pdf#page=172)
- The Bangladesh Bureau of Statistics reported **0.46% visual disability prevalence** under the categories used in its 2021 survey. [National Survey on Persons with Disabilities 2021](https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/12064f90b1d448029517e36cb3711b2c.pdf#page=16)

The intersection of visual disability and active MFS use is unmeasured here. A moderated pilot with consenting blind and low-vision participants is planned to assess the specific needs and alternatives in this target segment.

---

## 4. Round 1 scope — what actually runs today

**The static demo.** The frontend uses HTML, CSS, static assets and client-side scripted UI state. It runs without a build step or runtime package dependencies. The repository also contains documentation and local media-capture tooling.

| Capability           | Today (5 Dec 2026)                                      | Planned (11–20 Dec 2026 build window)                                |
| -------------------- | ------------------------------------------------------- | -------------------------------------------------------------------- |
| Voice input          | ❌ Scripted button. **No microphone access requested.** | Speech-to-text with Bangla support                                   |
| Intent understanding | ❌ Fixed strings in `app.js`                            | LLM producing a **structured intent object only**                    |
| Backend / database   | ❌ None. No server, no API call, no storage             | FastAPI service with SQLite, written inside the window               |
| Money movement       | ❌ Fictional numbers held in page memory                | Simulated MFS wallet; real integration only with an approved partner |
| Audio output         | ❌ None. The page is silent                             | User-confirmed private output (illustrated behaviour)                |
| Data persistence     | ❌ None. No cookies, no `localStorage`, no analytics    | Server-side, user-scoped                                             |
| **Authorization**    | ✅ **Explicit on-screen approval, already enforced**    | Same rule, enforced server-side as well                              |

**Runtime scope:** the demo uses local static assets and fictional data. It makes no external API calls and requests no microphone access.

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
    Listening --> Verify: sample request ready
    Listening --> Ready: Stop / Esc
    Verify --> Review: Verify recipient
    Verify --> Ready: Stop / Cancel / Esc
    Review --> Authorize: Continue to approval
    Review --> Ready: Stop / Cancel / Esc
    Authorize --> Complete: Approve (gated)
    Authorize --> Ready: Cancel / Stop / Esc
    Complete --> Complete: Stop (keeps the receipt)
    Complete --> Ready: Reset (new masked session)
```

| From      | Approve                                          | Cancel          | Stop                            | Reset              |
| --------- | ------------------------------------------------ | --------------- | ------------------------------- | ------------------ |
| Ready     | _n/a_                                            | _n/a_           | no-op                           | new masked session |
| Listening | _n/a_                                            | clears, → Ready | cancels queued steps, → Ready   | new masked session |
| Verify    | _n/a_                                            | clears, → Ready | clears, → Ready                 | new masked session |
| Review    | _n/a_                                            | clears, → Ready | clears, → Ready                 | new masked session |
| Authorize | **gated**: needs verified + reviewed + reveal on | clears, → Ready | clears, → Ready                 | new masked session |
| Complete  | no further effect                                | _n/a_           | **keeps the completed receipt** | new masked session |

In every row, Cancel and Stop leave the demo wallet unchanged.

---

## 6. Privacy handling

Every value belongs to exactly one of three tiers. The tier decides whether it appears on screen, whether a screen reader announces it, and whether it is ever requested at all.

| Tier                         | Examples                                                                    | How the mockup handles it                                                                                                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🟢 **Public status**         | “Sample request received”, “Balance ready”, “A recipient needs your review” | Shown and announced freely. Carries no amount, name or account number. This is the **only** content that reaches `aria-live`.                                                                        |
| 🔵 **Opt-in private detail** | Sample balance, recipient name, account suffix, ৳505 total, history amounts | **Absent from page text** until private reveal is enabled. Revealed details can be read using assistive technology and are removed when reveal is turned off. Live announcements use general status. |
| 🔴 **Never requested**       | PIN, OTP, password, real account number, biometrics                         | No field exists for these anywhere in the mockup, and none is planned for the browser client.                                                                                                        |

![The Transaction Guardian panel in private mode: recipient Rahim Ahmed, account ••2418, amount ৳500, illustrative fee ৳5, and a total to send of ৳505, a note that no action has occurred, a Continue to approval button, the private reveal switch turned on, and three of the four Guardian checks ticked.](docs/media/review-private.png)

<sub>**Text equivalent of the image above:** the Transaction Guardian panel, headed “Private reveal on · Details visible”, listing Recipient _Rahim Ahmed_, Account _••2418_, Amount _৳500_, Illustrative fee _৳5_, and **Total to send ৳505**, followed by “No action has occurred. Nothing has been sent.”, a **Continue to approval** button, and the Guardian checklist with _Request understood_, _Recipient verified by you_ and _Amount and fee checked_ ticked while _Explicit approval given_ is still open. All values fictional.</sub>

**Private reveal** gives the user control over the details shown on screen. User-confirmed earphone output remains part of the planned product. If the user reveals information, their surroundings and any active assistive technology can affect who sees or hears it.

---

## 7. Business model, SDG impact and limitations

### Business model — free for the user, funded by institutions

A **B2B2C** model: the people who most need the companion never pay for it. Revenue comes from the institutions whose accessibility obligations it helps meet.

| Stream                                      | Figure                    | Status                                                                                |
| ------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------- |
| Accessibility pilots                        | ৳25,000–৳50,000 per pilot | ⚠️ **Illustrative assumption** from the team brief — not a quoted or contracted price |
| Institutional subscription                  | ৳15,000–৳30,000/month     | ⚠️ **Illustrative assumption** from the team brief — not a quoted or contracted price |
| Integration & accessibility-audit contracts | Project-based             | No figure assumed; scope would be set per partner                                     |

### SDG alignment and planned measures

| Target                                                               | Mapping                                                                                                                                                                             |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **8.10** — expand access to banking and financial services for all   | Mobile money is already widely used in Bangladesh. The gap we target is not availability but _independent_ use: completing a transfer without handing the device to another person. |
| **10.2** — empower and promote inclusion, irrespective of disability | The interface is designed around masked details, explicit approval and a keyboard-operable alternative to the scripted voice flow.                                                  |

| Planned measure                   | How it would be assessed                                                                                   | Status               |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------- |
| Task completion rate              | Share of attempted sample transfers reaching the completion screen in a moderated session                  | ⚠️ Not yet measured  |
| Unassisted completion             | Share completed with no sighted assistance, recorded by the facilitator                                    | ⚠️ Not yet measured  |
| Recipient and amount accuracy     | Approved request compared against the task card given to the participant                                   | ⚠️ Not yet measured  |
| Ability to stop before approval   | Share of participants who can abandon a flow on request, at any step                                       | ⚠️ Not yet measured  |
| Safe handling of sensitive values | Check that public announcements carry general status and that sample data stays hidden while reveal is off | UI verification item |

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
python -m http.server 8000
```

Run the command from the folder containing `index.html`, then open `http://localhost:8000`. You can also open `index.html` directly in a browser.

### Stack and file map

|                          |                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------- |
| **Runtime stack**        | HTML5, CSS3 (custom properties, grid, flexbox), vanilla ES5-compatible JavaScript |
| **Runtime dependencies** | **None.** No framework, no bundler, no package manager, no CDN                    |
| **Fonts**                | System font stacks only; Bengali falls back to any locally installed Bengali face |
| **Graphics**             | Self-authored SVG and CSS; no stock imagery, no AI-generated images               |

```
drishti-pay/
├── index.html              # the entire site — one page, semantic HTML
├── styles.css              # design tokens, layout, dark + high-contrast themes
├── app.js                  # screen-state model, fixtures, bilingual strings
├── assets/
│   └── favicon.svg         # self-authored eye-and-waveform mark
├── docs/media/             # capture output used by this README
│   ├── demo.gif            # silent capture of the scripted demo
│   ├── demo-poster.png     # still frame of the completed flow
│   ├── review-private.png  # Transaction Guardian in private mode
│   └── shot-*.png          # walkthrough, desktop, mobile and language examples
├── tools/
│   └── capture.py          # local documentation capture tooling
├── .nojekyll               # serve files beginning with _ on GitHub Pages
├── LICENSE                 # MIT
└── README.md
```

### Static hosting

The site can be hosted on GitHub Pages or Vercel. Use the folder containing `index.html` as the project root. On Vercel, use the **Other** preset and an empty build command. Open the production site in a logged-out browser to verify access.

### Regenerate the demo media

```bash
pip install playwright && python -m playwright install chromium
python tools/capture.py          # writes docs/media/demo.gif + demo-poster.png
```

Requires FFmpeg on `PATH`. Bangla glyphs render only if the capture machine has a Bengali font installed.

<details>
<summary><strong>Verification checklist</strong></summary>

- Start from a masked session, reveal the example details, then hide them again.
- Verify the sample recipient, check **৳500 + ৳5 = ৳505**, and confirm once. The completed fixture should show **৳4,495**.
- Try repeated approval, Cancel, Stop during listening, and Reset.
- Switch between Bangla and English and test the text shortcut with a keyboard.
- Confirm the GIF and screenshots match the deployed build and that their relative README paths resolve.
- Check the public GitHub repository creation date against **25 November 2026**.

**Further validation:** screen-reader tests, physical mobile-device checks and usability sessions with blind and low-vision participants.

</details>

### Team

**Team Bela Biscuit** · Aethermind 2026 National Innovation Challenge

License: [MIT](LICENSE) — which requires an open-source license such as MIT or Apache 2.0. The team retains 100 % ownership of the product and code.

---

## 9. AI, API and third-party disclosure

**The project idea, product decisions and demo direction come from Team Bela Biscuit.** See [§10](#10-ai-assisted-development-tools) for the tools that assisted the team.

Rulebook §7.2 disclosure:

| Item                               | Used for                                                 | Version / provenance                                                                                                                                                           | License                                                        |
| ---------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| **Playwright and Chromium**        | Capture-only: screenshots and GIF frames from the mockup | Local documentation capture                                                                                                                                                    | Playwright: Apache-2.0; Chromium: bundled open-source licenses |
| **FFmpeg**                         | Capture-only: GIF palette generation and encoding        | System binary at capture time                                                                                                                                                  | LGPL/GPL (as distributed)                                      |
| **Runtime dependencies**           | —                                                        | **None.** No framework, library, CDN, font file or remote asset is loaded by the deployed site                                                                                 | —                                                              |
| **Outside APIs**                   | —                                                        | The static demo makes no external API calls                                                                                                                                    | —                                                              |
| **Speech / LLM / TTS services**    | —                                                        | **None used.** Listed in [§5](#5-planned-architecture-and-the-model-authority-boundary) as _proposed_ build-phase components only; no provider has been selected or integrated | —                                                              |
| **Repository media**               | Shows the scripted frontend                              | `docs/media/` contains GIF and screenshot captures of the mockup with fictional data                                                                                           | MIT (this repo)                                                |
| **Analytics / tracking / cookies** | —                                                        | **None.** No cookies, no `localStorage`, no telemetry                                                                                                                          | —                                                              |

> **Pitch architecture.** React/Vite, FastAPI, SQLite, speech recognition and private audio describe the proposed build-phase system. The submitted Round 1 demo runs as a static frontend.

<details>
<summary><strong>Planned technical stack (build phase only — not in this repository)</strong></summary>

| Layer          | Proposed                                           | Note                                                |
| -------------- | -------------------------------------------------- | --------------------------------------------------- |
| Client         | React + Vite, as a PWA                             | Would replace this static page after 11 Dec         |
| API            | Python, FastAPI                                    | Written inside the build window                     |
| Storage        | SQLite                                             | Written inside the build window                     |
| Speech-to-text | To be selected, with Bangla support                | **No provider chosen or contacted**                 |
| Intent parsing | LLM constrained to emit a structured intent object | Never granted approval or execution authority       |
| Wallet         | Simulated MFS wallet                               | Real integration only under an approved partnership |

None of the above exists in this repository today, and none may be written before 11 December 2026, 12:00 PM Bangladesh time.

</details>

---

## 10. AI-Assisted Development Tools (For Round 1)

AI tools supported different stages of project development and content creation.

| Tool               | Purpose                                                                        |
| ------------------ | ------------------------------------------------------------------------------ |
| Claude (Anthropic) | YouTube project video creation                                                 |
| GPT (ChatGPT)      | Pitch deck content and design assistance                                       |
| GPT (ChatGPT)      | Frontend development assistance, UI concepts, project brief and README editing |
| Claude (Anthropic) | Frontend development assistance, documentation and capture tooling             |

Our team used these tools for development, content preparation and presentation. The deployed Round 1 demo runs entirely as a static frontend. Rulebook §7.2 requires a visible label or watermark on fully AI-generated images or videos.

---

## 11. Proposed Technology Stack

| Component          | Technology                                  |
| ------------------ | ------------------------------------------- |
| Backend            | Python + FastAPI                            |
| Database           | PostgreSQL / Supabase                       |
| Speech-to-Text     | OpenAI Whisper Small                        |
| Alternative ASR    | AI4Bharat IndicConformer                    |
| Text-to-Speech     | Mithi Tiny                                  |
| Alternative TTS    | Tiny-Swara                                  |
| Intent Recognition | Python-based rule system                    |
| Optional NLP Model | BanglaBERT Small                            |
| ML Framework       | PyTorch + Hugging Face                      |
| Experimentation    | Kaggle / Google Colab                       |
| Version Control    | GitHub                                      |
| Deployment         | Vercel / Netlify + suitable backend hosting |

Model choices are preliminary and subject to evaluation, compatibility and license verification.

---

## 12. AI Models

দৃষ্টি Pay uses pretrained, openly available models to minimize paid API dependency and computational costs.

### Speech-to-Text (ASR)

**Primary: Whisper Small**

Converts the user's spoken Bangla into text.

Alternative:

- AI4Bharat IndicConformer (Bengali)

### Text-to-Speech (TTS)

**Primary: Mithi Tiny**

Converts the assistant's text responses into spoken Bangla.

Alternative:

- Tiny-Swara

### Intent Recognition

**Primary: Rule-based Python system**

Identifies user commands and extracts relevant information.

Examples:

- "আমার ব্যালেন্স দেখাও" → CHECK_BALANCE
- "রহিমকে ৫০০ টাকা পাঠাও" → SEND_MONEY
- "শেষের লেনদেন দেখাও" → TRANSACTION_HISTORY

Optional upgrade:

- BanglaBERT Small, fine-tuned for financial command classification if required.

### Transaction Processing

A custom Python-based workflow engine handles:

- Recipient validation
- Amount validation
- Fee calculation
- Transaction confirmation
- Simulated transaction processing

Financial authorization is handled through deterministic application logic, not generative AI.

---

## 13. AI Training Strategy

We do not plan to train large AI models from scratch.

Our approach:

1. Download and use pretrained models.
2. Benchmark their performance using Bangla financial conversations.
3. Identify weaknesses in speech recognition, pronunciation and command understanding.
4. Fine-tune selected models only if necessary.
5. Evaluate the results before choosing the final models.

| Model            | Initial Approach     | Possible Training                            |
| ---------------- | -------------------- | -------------------------------------------- |
| Whisper Small    | Pretrained inference | ASR fine-tuning if justified                 |
| IndicConformer   | Pretrained inference | ASR fine-tuning if justified                 |
| Mithi Tiny       | Pretrained inference | Bengali TTS adaptation if supported          |
| Tiny-Swara       | Pretrained inference | Bengali TTS adaptation if supported          |
| BanglaBERT Small | Optional             | Fine-tuning for financial intent recognition |

Fine-tuning will depend on dataset availability, computational resources and evaluation results.

---

## 14. AI Communication Architecture

The models will run through our Python backend rather than relying on paid external AI APIs.

### Communication Flow

1. React captures the user's microphone input.
2. Audio is sent to the FastAPI backend.
3. Whisper processes the audio and returns text.
4. The conversation manager maintains the current conversation context.
5. Intent recognition identifies the requested action and extracts relevant details.
6. The transaction engine validates and processes the requested workflow.
7. Mithi generates spoken Bangla responses.
8. The generated audio is returned to the frontend and played to the user.

### Proposed Backend Endpoints

| Endpoint                   | Purpose                           |
| -------------------------- | --------------------------------- |
| `/api/speech-to-text`      | Processes audio through Whisper   |
| `/api/command`             | Extracts user intent and entities |
| `/api/text-to-speech`      | Generates speech through Mithi    |
| `/api/transaction/confirm` | Confirms simulated transactions   |

The backend coordinates the models. Whisper and Mithi do not communicate directly with each other.

---

## 15. Real-Time Conversational Workflow

দৃষ্টি Pay is designed to support natural, back-and-forth voice conversations.

### Example Interaction

**User:** "রহিমকে ৫০০ টাকা পাঠাও।"

**AI:** "রহিম আহমেদকে ৫০০ টাকা পাঠাতে চান?"

**User:** "হ্যাঁ, কিন্তু চার্জ কত?"

**AI:** "চার্জ ৫ টাকা। মোট ৫০৫ টাকা দিতে হবে।"

**User:** "ঠিক আছে, পাঠাও।"

**AI:** Requests explicit final confirmation before processing the simulated transaction.

The conversation manager maintains context so users can ask follow-up questions without restarting the entire workflow.

### Interaction Approach

The initial MVP will use turn-based conversational voice:

- User speaks.
- AI processes the request.
- AI responds through speech.
- User speaks again.

Continuous streaming, voice activity detection and interruption support may be introduced in future versions.

---

## 16. Transaction Safety & Privacy

Financial accessibility must not compromise user security.

Our proposed safeguards include:

- Read back the recipient, amount, fee and total.
- Require explicit confirmation before irreversible actions.
- Provide Confirm and Cancel controls.
- Never speak, transcribe or send PINs to an AI model.
- Keep authentication separate from AI processing.
- Provide voice cancellation and privacy-aware audio output.
- Use accessible interface elements and test compatibility with screen readers.

The initial prototype will demonstrate these safeguards using simulated transactions.

---

## 17. Model Evaluation

Models will be evaluated independently before selecting the final configuration.

| Component            | Evaluation Metrics                                 |
| -------------------- | -------------------------------------------------- |
| Speech-to-Text       | Word Error Rate (WER), name and amount recognition |
| Text-to-Speech       | Pronunciation clarity and intelligibility          |
| Intent Recognition   | Precision, Recall and F1-score                     |
| Transaction Guardian | Recipient and amount verification accuracy         |
| Complete Workflow    | Successful task completion rate                    |

Special attention will be given to Bangla pronunciation, regional accents, background noise, financial names and numeric expressions.

If a model performs poorly, we will document its limitations, investigate possible improvements and compare alternative models.

---

## 18. Development & Experimentation

- Pretrained model files will be obtained from official repositories or Hugging Face.
- Kaggle and Google Colab may be used for experimentation and fine-tuning, subject to free-tier availability.
- PyTorch and Hugging Face will support model evaluation and optional fine-tuning.
- No paid AI API dependency is planned for the core MVP inference pipeline.
- Model licenses and redistribution requirements will be checked before deployment.

Free experimentation environments are not intended to serve as permanent production infrastructure.

---

**Project Vision**  
Financial independence should not depend on sight.

<div align="center">

---

**Round 1 · Simulated demo** — static mockup, fictional data, no microphone, no audio, no real money.
Built by **Team Bela Biscuit** for Aethermind 2026, hosted by BRAC University Computer Club.

</div>
