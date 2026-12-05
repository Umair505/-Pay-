/* =========================================================================
   দৃষ্টি Pay — Round 1 static simulated demo
   Team Bela Biscuit · Aethermind 2026 · Category 2.4

   Layout: "Conversation Desk" (design reference 09) in the "Bangla First"
   palette (design reference 04).

   This file contains NO backend logic, NO database, NO API integration and
   NO AI/ML implementation. It is a synchronous client-side screen-state
   model over fixed, fictional data. It requests no permissions, captures no
   audio, plays no audio, stores nothing and makes no network requests.
   ========================================================================= */
(function () {
  'use strict';

  /* ----------------------------------------------------------------
     1. Fixtures — every value below is fictional and illustrative.
     ---------------------------------------------------------------- */
  var CONTACTS = {
    ahmed: { en: 'Rahim Ahmed', bn: 'রহিম আহমেদ', acc: '2418', initial: 'R' },
    khan:  { en: 'Rahim Khan',  bn: 'রহিম খান',   acc: '9063', initial: 'R' }
  };

  var FIXTURE = {
    defaultPick: 'ahmed',          /* the published walkthrough uses Rahim Ahmed */
    amount: 500,
    fee: 5,
    total: 505,
    balanceStart: 5000,
    balanceAfter: 4495,
    reference: 'DP-SIM-4471',
    commandEn: 'Send ৳500 to Rahim.',
    commandBn: 'রহিমকে ৫০০ টাকা পাঠাও।',
    history: [
      { labelEn: 'Mobile recharge',  labelBn: 'মোবাইল রিচার্জ',  amount: 120,  when: '02 Dec', whenBn: '০২ ডিসে' },
      { labelEn: 'Sent to Nasima',   labelBn: 'নাসিমাকে পাঠানো', amount: 300,  when: '29 Nov', whenBn: '২৯ নভে' },
      { labelEn: 'Cash in (agent)',  labelBn: 'ক্যাশ ইন (এজেন্ট)', amount: 1000, when: '24 Nov', whenBn: '২৪ নভে' }
    ]
  };

  /* ----------------------------------------------------------------
     2. Translations
     ---------------------------------------------------------------- */
  var I18N = {
    en: {
      'brand.sub': 'Team Bela Biscuit',
      'nav.demo': 'Demo', 'nav.how': 'How it works', 'nav.privacy': 'Privacy',
      'nav.impact': 'Impact', 'nav.roadmap': 'Roadmap', 'nav.contrast': 'High contrast',
      'sim.label': 'Round 1 · Simulated demo',
      'sim.short': 'Simulated demo',
      'sim.note': 'Static mockup · fictional data · no microphone, no audio, no real money',

      'hero.eyebrow': 'Aethermind 2026 · Microfinance & Financial Inclusion (2.4)',
      'hero.h1a': 'Your money,', 'hero.h1b': 'in your own words.',
      'hero.tagline': 'Your voice. Your privacy. Your financial independence.',
      'hero.lede': 'দৃষ্টি Pay is a privacy-first voice companion for mobile money, built with blind and low-vision people in Bangladesh in mind. Speak a request, check the recipient and the full amount, then approve it yourself — with sensitive details hidden until you choose to reveal them.',
      'hero.try': 'Try the demo', 'hero.watch': 'Watch walkthrough', 'hero.watchHint': 'silent · 40s',
      'hero.t1': 'You approve every transfer',
      'hero.t2': 'Details stay masked by default',
      'hero.t3': 'Keyboard and screen-reader first',
      'hero.f1': 'Category', 'hero.f1v': '2.4 — Microfinance & Financial Inclusion',
      'hero.f2': 'SDG targets',
      'hero.f3': 'Round 1 build', 'hero.f3v': 'HTML, CSS and vanilla JS — zero dependencies',
      'hero.f4': 'Backend', 'hero.f4v': 'None until 11 Dec 2026, 12:00 PM BST',

      'demo.kicker': 'Interactive mockup',
      'demo.h': 'The conversation and the pending transfer, side by side',
      'demo.lede': 'Every control below is a scripted simulation. Start the voice demo, or use the text shortcut if you prefer the keyboard. The transfer panel on the right never acts on its own.',
      'rail.title': 'Demo steps',
      'rail.1': 'Listen', 'rail.2': 'Verify recipient', 'rail.3': 'Review',
      'rail.4': 'Authorize', 'rail.5': 'Complete',
      'desk.h': 'Voice conversation', 'desk.sub': 'Sample transfer',
      'demo.start': 'Start voice demo', 'demo.stop': 'Stop', 'demo.reset': 'Reset',
      'demo.text': 'Text shortcut', 'demo.balance': 'Check balance',
      'demo.stopFlow': 'Stop the demo flow',
      'demo.readyNote': 'The microphone graphic is a button for this scripted walkthrough. No recording happens, and no permission is requested.',

      'composer.idle': 'Sample conversation', 'composer.ready': 'Ready',
      'composer.listening': 'Listening to a sample request…', 'composer.live': 'Live',
      'composer.choose': 'Choose which contact you meant', 'composer.pending': 'Review pending',
      'composer.verify': 'Verify the recipient',
      'composer.review': 'Check the transfer summary',
      'composer.auth': 'Your approval is required', 'composer.approval': 'Approval pending',
      'composer.done': 'Sample conversation', 'composer.complete': 'Complete',
      'composer.balance': 'Balance ready',

      'msg.bot': 'দৃষ্টি Pay', 'msg.you': 'You · Sample request',
      'msg.greet': 'How can I help?',
      'msg.reqMasked': 'Sample request received. Details hidden — turn on private reveal to read it.',
      'msg.ambiguous': 'Two saved contacts have that name. Which one did you mean?',
      'msg.chooseLocked': 'Turn on private reveal to see the two contacts and choose.',
      'msg.pickedMasked': 'Contact chosen. Details hidden.',
      'msg.askVerify': 'Confirm this is the right person, then I will show you the summary.',
      'msg.verified': 'Check the transfer summary before approving.',
      'msg.authPrompt': 'Nothing has been sent. Approve it yourself when the recipient and the total look right.',
      'msg.done': 'Simulated transfer complete. In the planned product this confirmation would also be read back privately through your chosen audio output.',
      'msg.cancelled': 'Cancelled. Nothing was sent and the demo wallet is unchanged.',
      'msg.stopped': 'Stopped. Unconfirmed work was cleared and the demo wallet is unchanged.',
      'msg.balanceMasked': 'Balance ready. Turn on private reveal to see the sample balance.',
      'msg.balanceShown': 'Balance ready.',

      'privacy.off': 'Private reveal off · Details hidden',
      'privacy.on': 'Private reveal on · Details visible',
      'privacy.toggle': 'Private reveal',
      'privacy.toggleSub': 'Check your surroundings before revealing sample details on this screen.',

      'guard.h': 'Transaction Guardian',
      'guard.g1': 'Request understood', 'guard.g2': 'Recipient verified by you',
      'guard.g3': 'Amount and fee checked', 'guard.g4': 'Explicit approval given',
      'guard.foot': 'In the planned build, these checks run against trusted application data — never against the model’s own output.',
      'guard.empty': 'No pending transfer. Start a sample request to see one here.',
      'guard.listening': 'Waiting for a sample request…',
      'guard.choosing': 'Waiting for you to choose which contact you meant.',
      'guard.wallet': 'Demo wallet',

      'hist.h': 'Sample transaction history',
      'hist.foot': 'Fictional records. Amounts and contacts stay masked until private reveal is on.',

      'status.ready': 'Ready. Press start for a sample request.',
      'status.listening': 'Listening to a sample request…',
      'status.heard': 'Sample request received.',
      'status.choose': 'Two contacts match. A choice is needed.',
      'status.picked': 'Contact chosen. Verification needed.',
      'status.verified': 'Recipient verified. Review the transfer.',
      'status.auth': 'Approval step. Nothing has been sent.',
      'status.complete': 'Simulated transfer complete.',
      'status.cancelled': 'Cancelled. Nothing was sent and the demo wallet is unchanged.',
      'status.stopped': 'Stopped. Unconfirmed work was cleared.',
      'status.reset': 'New masked session started.',
      'status.balance': 'Balance ready.',
      'status.needreveal': 'Approval needs private reveal switched on first.',

      'verify.cta': 'Verify recipient',
      'verify.note': 'Nothing is sent yet. Verification only confirms the sample contact you intended.',
      'verify.masked': 'Contact hidden',
      'verify.maskedAcc': 'Account hidden until private reveal',
      'review.to': 'Recipient', 'review.acc': 'Account',
      'review.amt': 'Amount', 'review.fee': 'Illustrative fee', 'review.total': 'Total to send',
      'review.noaction': 'No action has occurred. Nothing has been sent.',
      'review.cta': 'Continue to approval',
      'review.hidden': 'Hidden',
      'auth.approve': 'Approve demo transfer', 'auth.cancel': 'Cancel transfer',
      'auth.gate': 'Approval unlocks after the recipient is verified, the summary is reached, and private reveal is on.',
      'done.title': 'Simulated transfer complete',
      'done.sent': 'Sent', 'done.ref': 'Reference', 'done.newbal': 'Demo wallet after',
      'done.reset': 'Start a new masked session',
      'bal.head': 'Balance ready',
      'bal.masked': 'Turn on private reveal to see the sample balance.',
      'bal.shown': 'Fictional sample balance. The simulated transfer state is unchanged.',
      'bal.back': 'Back to the conversation',

      'wt.h': 'Silent walkthrough',
      'wt.sub': 'A no-audio tour of the same five steps. Nothing here is a recording of a real transaction.',
      'wt.prev': 'Back', 'wt.next': 'Next', 'wt.pause': 'Pause', 'wt.play': 'Play',
      'wt.1h': 'Step 1 · Listen', 'wt.1b': 'The user presses start and says a request in Bangla or English. The conversation shows “Sample request received”, and the words themselves stay hidden until private reveal is on.',
      'wt.2h': 'Step 2 · Verify recipient', 'wt.2b': 'Two saved contacts share the name, so the Guardian stops and asks which one was meant. After the user chooses, they confirm the recipient explicitly.',
      'wt.3h': 'Step 3 · Review', 'wt.3b': 'The transfer panel shows ৳500, a ৳5 illustrative fee and a ৳505 total, with a clear reminder that nothing has been sent yet.',
      'wt.4h': 'Step 4 · Authorize', 'wt.4b': 'A separate approval step. Approve or cancel — no PIN, no OTP, no automatic skip, and no way to approve by accident.',
      'wt.5h': 'Step 5 · Complete', 'wt.5b': 'The simulated transfer completes once. The demo wallet moves from ৳5,000 to ৳4,495 and a static receipt is shown.',

      'prob.kicker': 'Problem & audience · 30% + 25% of Round 1',
      'prob.h': 'Why a voice companion, and why in Bangladesh',
      'prob.lede': 'Mobile financial services reach a very large share of adults in Bangladesh. For people who are blind or have low vision, some of those flows still depend on small controls, crowded menus and details that are hard to read — or on handing the phone to someone else.',
      'prob.p1h': 'Interfaces that assume sight',
      'prob.p1b': 'Dense menus, small targets and low-contrast numerals make a routine transfer slow and error-prone. A wrong digit in an account number is expensive and hard to undo.',
      'prob.p2h': 'Privacy you cannot control',
      'prob.p2b': 'Balances and amounts read aloud in a shop or a bus can be overheard. Privacy becomes a choice between knowing your own balance and keeping it to yourself.',
      'prob.p3h': 'Dependence on sighted help',
      'prob.p3b': 'Asking a relative, shopkeeper or agent to operate the device exposes the PIN, the balance and the contact list — and makes everyday independence conditional on someone else being available.',
      'prob.cmpH': 'What changes with a guided, masked flow',
      'prob.cmpA': 'Navigating a general-purpose screen reader',
      'prob.cmpA1': 'The whole screen is read out, including the balance, wherever you are.',
      'prob.cmpA2': 'The user assembles the task from many small labels and menus.',
      'prob.cmpA3': 'A mistyped account number is only caught by reading it back digit by digit.',
      'prob.cmpB': 'দৃষ্টি Pay, as designed',
      'prob.cmpB1': 'Only the public status is announced; amounts appear after a deliberate reveal.',
      'prob.cmpB2': 'One spoken request becomes a structured task with a named recipient.',
      'prob.cmpB3': 'A verification step and a separate approval step sit between intent and action.',
      'prob.caveat': 'We make no claim that any particular provider or screen reader fails its users, and no claim to be first in this market. Market sizing, adoption figures and user outcomes are <strong>unvalidated</strong> until the pilot described in the roadmap is run with consenting participants.',

      'how.kicker': 'Technical feasibility · 15% of Round 1',
      'how.h': 'Speak → Understand → Assist → Confirm',
      'how.lede': 'The mental model users hold, and the architecture proposed for the build phase. <strong>Everything on this page today is static.</strong> No backend, database, API or AI code is in this repository before 11 December 2026, 12:00 PM Bangladesh time.',
      'how.m1h': 'Speak', 'how.m1b': 'The user states a task in Bangla or English, in their own words.',
      'how.m2h': 'Understand', 'how.m2b': 'Speech becomes text; the model proposes a structured intent — and nothing more.',
      'how.m3h': 'Assist', 'how.m3b': 'The task manager fills in the recipient and amount from trusted app data and asks for anything missing.',
      'how.m4h': 'Confirm', 'how.m4b': 'The Guardian validates the request; only an explicit human approval releases it.',
      'how.archCap': 'Proposed build-phase architecture. The model’s authority ends at structured intent.',
      'how.laneA': 'Interpretation · model-assisted',
      'how.laneAnote': 'Authority ends here. The model proposes; it never approves or executes.',
      'how.laneB': 'Deterministic application logic',
      'how.laneBnote': 'Validates recipient, amount and fee against trusted application data.',
      'how.laneC': 'Action & response',
      'how.laneCnote': 'Private audio output is a planned UI decision. A web page cannot prove which device is listening, or who is nearby.',
      'how.n1': 'Voice input', 'how.n2': 'Speech-to-text', 'how.n3': 'Structured intent',
      'how.n4': 'Task Manager', 'how.n5': 'Transaction Guardian',
      'how.n6': 'Simulated MFS wallet', 'how.n7': 'Private feedback',
      'how.gate': 'Explicit user authorization — required, never automatic',
      'how.scopeH': 'Round 1 scope — what runs today',
      'how.c1': 'Capability', 'how.c2': 'Today (5 Dec 2026)', 'how.c3': 'Planned (11–20 Dec 2026)',
      'how.r1': 'Voice input', 'how.r1a': 'Scripted button. No microphone access requested.', 'how.r1b': 'Speech-to-text with Bangla support.',
      'how.r2': 'Intent understanding', 'how.r2a': 'Fixed strings in the page script.', 'how.r2b': 'LLM producing a structured intent object only.',
      'how.r3': 'Backend / database', 'how.r3a': 'None. No server, no API call, no storage.', 'how.r3b': 'FastAPI service with SQLite, written in the build window.',
      'how.r4': 'Money movement', 'how.r4a': 'Fictional numbers held in page memory.', 'how.r4b': 'Simulated MFS wallet; real integration only with an approved partner.',
      'how.r5': 'Audio output', 'how.r5a': 'None. The page is silent.', 'how.r5b': 'User-confirmed private output, illustrated behaviour.',
      'how.r6': 'Authorization', 'how.r6a': 'Explicit on-screen approval, already enforced.', 'how.r6b': 'Same rule, enforced server-side as well.',

      'pv.kicker': 'Adaptive privacy', 'pv.h': 'Three tiers of information',
      'pv.lede': 'The demo treats every value as belonging to one of three tiers. The tier decides whether it appears on screen, whether a screen reader announces it, and whether it is ever requested at all.',
      'pv.c1': 'Tier', 'pv.c2': 'Examples', 'pv.c3': 'How the demo handles it',
      'pv.t1': 'Public status', 'pv.t1a': '“Sample request received”, “Balance ready”, “Needs verification”',
      'pv.t1b': 'Shown and announced freely. Carries no amount, name or account number.',
      'pv.t2': 'Opt-in private detail', 'pv.t2a': 'Sample balance, recipient name, account suffix, ৳505 total',
      'pv.t2b': 'Absent from the page text until private reveal is switched on, and removed again the moment it is switched off. Live announcements stay public either way.',
      'pv.t3': 'Never requested', 'pv.t3a': 'PIN, OTP, password, real account number, biometrics',
      'pv.t3b': 'No field exists for these anywhere in the mockup, and none is planned for the browser client.',
      'pv.n1h': 'Reveal is always deliberate, and always reversible',
      'pv.n1b': 'Private reveal is off on every fresh load and after every reset. Turning it on takes one explicit action, and the viewer can hide the details again from the conversation, the transfer panel and the history list without losing their place in the flow.',
      'pv.n2h': 'What a browser cannot promise',
      'pv.n2b': 'The planned product reads confirmations back through the audio device the user has confirmed. A web page cannot verify which device is connected, or who is standing nearby, so we describe private audio as a planned behaviour rather than a guarantee.',

      'sdg.kicker': 'UN SDG alignment · 10% of Round 1', 'sdg.h': 'Targets 8.10 and 10.2',
      'sdg.lede': 'Each target is paired with a measure we intend to collect in the pilot. None of these is an achieved result.',
      'sdg.h8': 'Expand access to banking and financial services for all',
      'sdg.b8': 'Mobile money is already widely used in Bangladesh. The gap we target is not availability but <em>independent</em> use: completing a transfer without handing the device to another person.',
      'sdg.h10': 'Empower and promote inclusion, irrespective of disability',
      'sdg.b10': 'Design decisions are made with blind and low-vision users rather than retro-fitted: masked by default, explicit approval, keyboard parity with voice.',
      'sdg.c1': 'Planned measure', 'sdg.c2': 'How it would be assessed', 'sdg.c3': 'Status',
      'sdg.m1': 'Task completion rate', 'sdg.m1a': 'Share of attempted sample transfers reaching the completion screen in a moderated session.',
      'sdg.m2': 'Unassisted completion', 'sdg.m2a': 'Share completed with no sighted assistance, recorded by the facilitator.',
      'sdg.m3': 'Recipient and amount accuracy', 'sdg.m3a': 'Approved request compared against the task card given to the participant.',
      'sdg.m4': 'Ability to stop before approval', 'sdg.m4a': 'Share of participants who can abandon a flow on request, at any step.',
      'sdg.m5': 'Safe handling of sensitive values', 'sdg.m5a': 'Audit that no amount or name appears in public announcements while reveal is off.',
      'sdg.pending': 'Not yet measured', 'sdg.partial': 'Checked in this mockup',

      'rm.kicker': 'Business model & scalability · 20% of Round 1',
      'rm.h': 'Free for the user, funded by institutions',
      'rm.lede': 'A B2B2C model: the people who most need the companion never pay for it. Revenue comes from the institutions whose accessibility obligations it helps meet.',
      'rm.r1h': 'Accessibility pilots', 'rm.r1f': '৳25,000–৳50,000',
      'rm.r1b': 'A scoped pilot with a disability-inclusion organisation or an MFS provider, run with consenting participants.',
      'rm.r2h': 'Institutional subscription', 'rm.r2f': '৳15,000–৳30,000/month',
      'rm.r2b': 'Ongoing access for a partner’s customers, with support and updates.',
      'rm.r3h': 'Integration & audit work', 'rm.r3f': 'Project-based',
      'rm.r3b': 'Provider-specific integration modules and accessibility audits of existing flows.',
      'rm.illus': 'Illustrative assumption from the team brief. Not a quoted or contracted price.',
      'rm.illus2': 'No figure assumed. Scope would be set per partner.',
      'rm.t1w': 'Now · Round 1', 'rm.t1h': 'Static mockup & validation plan',
      'rm.t1b': 'This deployed frontend, the pitch and the documented plan. No backend code exists yet.',
      'rm.t2w': '11–20 Dec 2026', 'rm.t2h': 'Build phase',
      'rm.t2b': 'If qualified: React/Vite client, FastAPI service, SQLite, speech-to-text and intent parsing — all written inside the window, committed on at least 8 of the 10 days, from each coding member’s own account.',
      'rm.t3w': 'Post-competition', 'rm.t3h': 'Small moderated pilot',
      'rm.t3b': 'A handful of consenting blind and low-vision participants, with a disability-inclusion partner, measuring the indicators above.',
      'rm.t4w': 'Later', 'rm.t4h': 'Approved provider partnership',
      'rm.t4b': 'Only with an authorised MFS or banking partner, under their compliance review. No provider has committed to anything today.',
      'rm.t5w': 'Scale', 'rm.t5h': 'Reusable provider modules',
      'rm.t5b': 'A shared companion layer that additional providers can adopt without rebuilding the guardian or the privacy model.',
      'rm.limH': 'Known limitations we are not hiding',
      'rm.lim1': 'No user research has been completed yet; every usability claim here is a design intention.',
      'rm.lim2': 'Bangla speech recognition quality across dialects is unproven for this use case.',
      'rm.lim3': 'No MFS provider has reviewed, approved or agreed to integrate with this project.',
      'rm.lim4': 'Market size, revenue figures and outcome data in this submission are unvalidated assumptions.',
      'rm.lim5': 'A browser cannot guarantee that audio output is private, so that remains a planned behaviour.',

      'foot.team': 'Built by Team Bela Biscuit for Aethermind 2026, hosted by BRAC University Computer Club. Category 2.4 — Microfinance & Financial Inclusion.',
      'foot.linksH': 'On this page', 'foot.discH': 'Disclosure',
      'foot.disc': 'This page is a static simulated mockup. It makes no network requests, requests no permissions, stores nothing, plays no audio and moves no money. All names, balances and account numbers are fictional. AI, API and dependency disclosures are in the repository README, as required by Rulebook §7.2.',
      'foot.licence': 'Source released under the MIT License.'
    },

    bn: {
      'brand.sub': 'টিম বেলা বিস্কুট',
      'nav.demo': 'ডেমো', 'nav.how': 'কীভাবে কাজ করে', 'nav.privacy': 'গোপনীয়তা',
      'nav.impact': 'প্রভাব', 'nav.roadmap': 'ভবিষ্যৎ পরিকল্পনা', 'nav.contrast': 'উচ্চ কনট্রাস্ট',
      'sim.label': 'রাউন্ড ১ · সিমুলেটেড ডেমো',
      'sim.short': 'সিমুলেটেড ডেমো',
      'sim.note': 'স্ট্যাটিক মকআপ · কাল্পনিক তথ্য · মাইক্রোফোন নেই, অডিও নেই, আসল টাকা নেই',

      'hero.eyebrow': 'এথারমাইন্ড ২০২৬ · মাইক্রোফাইন্যান্স ও আর্থিক অন্তর্ভুক্তি (২.৪)',
      'hero.h1a': 'আপনার টাকা,', 'hero.h1b': 'আপনার কথায়।',
      'hero.tagline': 'আপনার কণ্ঠ। আপনার গোপনীয়তা। আপনার আর্থিক স্বাধীনতা।',
      'hero.lede': 'দৃষ্টি Pay একটি গোপনীয়তা-প্রথম ভয়েস কম্প্যানিয়ন, যা বাংলাদেশের দৃষ্টিপ্রতিবন্ধী ও ক্ষীণদৃষ্টি মানুষের কথা ভেবে তৈরি। বাংলায় বলুন, প্রাপক ও মোট টাকা যাচাই করুন, তারপর নিজের সিদ্ধান্তে অনুমোদন দিন — ব্যক্তিগত তথ্য ততক্ষণ আড়ালেই থাকে, যতক্ষণ না আপনি নিজে দেখাতে চান।',
      'hero.try': 'ডেমো চালান', 'hero.watch': 'নীরব ওয়াকথ্রু দেখুন', 'hero.watchHint': 'শব্দহীন · ৪০ সেকেন্ড',
      'hero.t1': 'প্রতিটি ট্রান্সফারে আপনার অনুমোদন লাগে',
      'hero.t2': 'তথ্য ডিফল্টভাবে আড়ালে থাকে',
      'hero.t3': 'কিবোর্ড ও স্ক্রিন রিডার আগে',
      'hero.f1': 'ক্যাটাগরি', 'hero.f1v': '২.৪ — মাইক্রোফাইন্যান্স ও আর্থিক অন্তর্ভুক্তি',
      'hero.f2': 'এসডিজি লক্ষ্য',
      'hero.f3': 'রাউন্ড ১ বিল্ড', 'hero.f3v': 'HTML, CSS ও ভ্যানিলা JS — কোনো নির্ভরতা নেই',
      'hero.f4': 'ব্যাকএন্ড', 'hero.f4v': '১১ ডিসে ২০২৬ দুপুর ১২টার আগে নেই',

      'demo.kicker': 'ইন্টারেক্টিভ মকআপ',
      'demo.h': 'কথোপকথন আর অপেক্ষমাণ ট্রান্সফার, পাশাপাশি',
      'demo.lede': 'নিচের প্রতিটি নিয়ন্ত্রণ একটি স্ক্রিপ্টেড সিমুলেশন। ভয়েস ডেমো শুরু করুন, অথবা কিবোর্ড পছন্দ করলে টেক্সট শর্টকাট ব্যবহার করুন। ডানদিকের ট্রান্সফার প্যানেল নিজে থেকে কিছুই করে না।',
      'rail.title': 'ডেমোর ধাপ',
      'rail.1': 'শুনছে', 'rail.2': 'প্রাপক যাচাই', 'rail.3': 'পর্যালোচনা',
      'rail.4': 'অনুমোদন', 'rail.5': 'সম্পন্ন',
      'desk.h': 'ভয়েস কথোপকথন', 'desk.sub': 'নমুনা ট্রান্সফার',
      'demo.start': 'ভয়েস ডেমো শুরু করুন', 'demo.stop': 'থামান', 'demo.reset': 'রিসেট',
      'demo.text': 'টেক্সট শর্টকাট', 'demo.balance': 'ব্যালেন্স দেখুন',
      'demo.stopFlow': 'ডেমো প্রবাহ থামান',
      'demo.readyNote': 'মাইক্রোফোনের ছবিটি এই স্ক্রিপ্টেড ওয়াকথ্রুর একটি বোতাম মাত্র। কোনো রেকর্ডিং হয় না, কোনো অনুমতিও চাওয়া হয় না।',

      'composer.idle': 'নমুনা কথোপকথন', 'composer.ready': 'প্রস্তুত',
      'composer.listening': 'নমুনা অনুরোধ শোনা হচ্ছে…', 'composer.live': 'চলছে',
      'composer.choose': 'কোন পরিচিতি বোঝাতে চেয়েছেন বেছে নিন', 'composer.pending': 'পর্যালোচনা বাকি',
      'composer.verify': 'প্রাপক যাচাই করুন',
      'composer.review': 'লেনদেনের সারাংশ দেখে নিন',
      'composer.auth': 'আপনার অনুমোদন প্রয়োজন', 'composer.approval': 'অনুমোদন বাকি',
      'composer.done': 'নমুনা কথোপকথন', 'composer.complete': 'সম্পন্ন',
      'composer.balance': 'ব্যালেন্স প্রস্তুত',

      'msg.bot': 'দৃষ্টি Pay', 'msg.you': 'আপনি · নমুনা অনুরোধ',
      'msg.greet': 'কীভাবে সাহায্য করব?',
      'msg.reqMasked': 'নমুনা অনুরোধ পাওয়া গেছে। বিবরণ আড়ালে — পড়তে প্রাইভেট রিভিল চালু করুন।',
      'msg.ambiguous': 'এই নামে দুটি সংরক্ষিত পরিচিতি আছে। আপনি কাকে বোঝাতে চেয়েছেন?',
      'msg.chooseLocked': 'দুটি পরিচিতি দেখে বেছে নিতে প্রাইভেট রিভিল চালু করুন।',
      'msg.pickedMasked': 'পরিচিতি বেছে নেওয়া হয়েছে। বিবরণ আড়ালে।',
      'msg.askVerify': 'এটিই সঠিক ব্যক্তি কিনা নিশ্চিত করুন, তারপর আমি সারাংশ দেখাব।',
      'msg.verified': 'অনুমোদনের আগে লেনদেনের সারাংশ দেখে নিন।',
      'msg.authPrompt': 'এখনো কিছু পাঠানো হয়নি। প্রাপক ও মোট টাকা ঠিক মনে হলে নিজে অনুমোদন দিন।',
      'msg.done': 'সিমুলেটেড ট্রান্সফার সম্পন্ন। পরিকল্পিত পণ্যে এই নিশ্চিতকরণ আপনার নির্বাচিত অডিও ডিভাইসে ব্যক্তিগতভাবে শোনানো হবে।',
      'msg.cancelled': 'বাতিল হয়েছে। কিছু পাঠানো হয়নি, ডেমো ওয়ালেট অপরিবর্তিত।',
      'msg.stopped': 'থামানো হয়েছে। অননুমোদিত কাজ মুছে ফেলা হয়েছে, ডেমো ওয়ালেট অপরিবর্তিত।',
      'msg.balanceMasked': 'ব্যালেন্স প্রস্তুত। নমুনা ব্যালেন্স দেখতে প্রাইভেট রিভিল চালু করুন।',
      'msg.balanceShown': 'ব্যালেন্স প্রস্তুত।',

      'privacy.off': 'প্রাইভেট রিভিল বন্ধ · তথ্য আড়ালে',
      'privacy.on': 'প্রাইভেট রিভিল চালু · তথ্য দৃশ্যমান',
      'privacy.toggle': 'প্রাইভেট রিভিল',
      'privacy.toggleSub': 'এই স্ক্রিনে নমুনা তথ্য দেখানোর আগে আশপাশ দেখে নিন।',

      'guard.h': 'ট্রানজেকশন গার্ডিয়ান',
      'guard.g1': 'অনুরোধ বোঝা হয়েছে', 'guard.g2': 'আপনি প্রাপক যাচাই করেছেন',
      'guard.g3': 'টাকা ও ফি মিলিয়ে দেখা হয়েছে', 'guard.g4': 'স্পষ্ট অনুমোদন দেওয়া হয়েছে',
      'guard.foot': 'পরিকল্পিত সংস্করণে এই যাচাইগুলো চলবে বিশ্বস্ত অ্যাপ্লিকেশন ডেটার বিপরীতে — মডেলের নিজের উত্তরের বিপরীতে নয়।',
      'guard.empty': 'কোনো অপেক্ষমাণ ট্রান্সফার নেই। একটি নমুনা অনুরোধ শুরু করুন।',
      'guard.listening': 'নমুনা অনুরোধের অপেক্ষায়…',
      'guard.choosing': 'আপনি কোন পরিচিতি বোঝাতে চেয়েছেন, তার অপেক্ষায়।',
      'guard.wallet': 'ডেমো ওয়ালেট',

      'hist.h': 'নমুনা লেনদেনের ইতিহাস',
      'hist.foot': 'কাল্পনিক রেকর্ড। প্রাইভেট রিভিল চালু না করা পর্যন্ত টাকা ও নাম আড়ালেই থাকে।',

      'status.ready': 'প্রস্তুত। নমুনা অনুরোধের জন্য শুরু চাপুন।',
      'status.listening': 'নমুনা অনুরোধ শোনা হচ্ছে…',
      'status.heard': 'নমুনা অনুরোধ পাওয়া গেছে।',
      'status.choose': 'দুটি পরিচিতি মিলেছে। একটি বেছে নেওয়া প্রয়োজন।',
      'status.picked': 'পরিচিতি বেছে নেওয়া হয়েছে। যাচাই প্রয়োজন।',
      'status.verified': 'প্রাপক যাচাই হয়েছে। এবার লেনদেন পর্যালোচনা করুন।',
      'status.auth': 'অনুমোদনের ধাপ। এখনো কিছু পাঠানো হয়নি।',
      'status.complete': 'সিমুলেটেড ট্রান্সফার সম্পন্ন।',
      'status.cancelled': 'বাতিল হয়েছে। কিছু পাঠানো হয়নি, ডেমো ওয়ালেট অপরিবর্তিত।',
      'status.stopped': 'থামানো হয়েছে। অননুমোদিত কাজ মুছে ফেলা হয়েছে।',
      'status.reset': 'নতুন আড়াল-করা সেশন শুরু হয়েছে।',
      'status.balance': 'ব্যালেন্স প্রস্তুত।',
      'status.needreveal': 'অনুমোদনের আগে প্রাইভেট রিভিল চালু করতে হবে।',

      'verify.cta': 'প্রাপক যাচাই করুন',
      'verify.note': 'এখনো কিছু পাঠানো হয়নি। যাচাই শুধু নিশ্চিত করে যে এটিই আপনার কাঙ্ক্ষিত পরিচিতি।',
      'verify.masked': 'পরিচিতি আড়ালে',
      'verify.maskedAcc': 'প্রাইভেট রিভিল না করা পর্যন্ত অ্যাকাউন্ট আড়ালে',
      'review.to': 'প্রাপক', 'review.acc': 'অ্যাকাউন্ট',
      'review.amt': 'পরিমাণ', 'review.fee': 'নমুনা ফি', 'review.total': 'মোট পাঠানো হবে',
      'review.noaction': 'কোনো কিছু ঘটেনি। কিছুই পাঠানো হয়নি।',
      'review.cta': 'অনুমোদনে যান',
      'review.hidden': 'আড়ালে',
      'auth.approve': 'ডেমো ট্রান্সফার অনুমোদন করুন', 'auth.cancel': 'ট্রান্সফার বাতিল করুন',
      'auth.gate': 'প্রাপক যাচাই, সারাংশ দেখা এবং প্রাইভেট রিভিল চালু হলে তবেই অনুমোদন খুলবে।',
      'done.title': 'সিমুলেটেড ট্রান্সফার সম্পন্ন',
      'done.sent': 'পাঠানো হয়েছে', 'done.ref': 'রেফারেন্স', 'done.newbal': 'ডেমো ওয়ালেট এখন',
      'done.reset': 'নতুন আড়াল-করা সেশন শুরু করুন',
      'bal.head': 'ব্যালেন্স প্রস্তুত',
      'bal.masked': 'নমুনা ব্যালেন্স দেখতে প্রাইভেট রিভিল চালু করুন।',
      'bal.shown': 'কাল্পনিক নমুনা ব্যালেন্স। সিমুলেটেড ট্রান্সফারের অবস্থা অপরিবর্তিত।',
      'bal.back': 'কথোপকথনে ফিরুন',

      'wt.h': 'নীরব ওয়াকথ্রু',
      'wt.sub': 'একই পাঁচ ধাপের শব্দহীন ভ্রমণ। এটি কোনো আসল লেনদেনের রেকর্ডিং নয়।',
      'wt.prev': 'পেছনে', 'wt.next': 'পরবর্তী', 'wt.pause': 'বিরতি', 'wt.play': 'চালান',
      'wt.1h': 'ধাপ ১ · শুনছে', 'wt.1b': 'ব্যবহারকারী শুরু চাপেন এবং বাংলা বা ইংরেজিতে অনুরোধ বলেন। কথোপকথনে দেখায় “নমুনা অনুরোধ পাওয়া গেছে”, আর প্রাইভেট রিভিল চালু না করা পর্যন্ত কথাগুলো আড়ালেই থাকে।',
      'wt.2h': 'ধাপ ২ · প্রাপক যাচাই', 'wt.2b': 'একই নামে দুটি পরিচিতি থাকায় গার্ডিয়ান থেমে জিজ্ঞেস করে কাকে বোঝানো হয়েছে। বেছে নেওয়ার পর ব্যবহারকারী স্পষ্টভাবে প্রাপক নিশ্চিত করেন।',
      'wt.3h': 'ধাপ ৩ · পর্যালোচনা', 'wt.3b': 'ট্রান্সফার প্যানেলে দেখা যায় ৫০০ টাকা, ৫ টাকা নমুনা ফি এবং মোট ৫০৫ টাকা — সঙ্গে স্পষ্ট মনে করিয়ে দেওয়া যে এখনো কিছু পাঠানো হয়নি।',
      'wt.4h': 'ধাপ ৪ · অনুমোদন', 'wt.4b': 'আলাদা একটি অনুমোদনের ধাপ। অনুমোদন বা বাতিল — কোনো পিন নেই, ওটিপি নেই, স্বয়ংক্রিয়ভাবে এড়িয়ে যাওয়ার সুযোগ নেই।',
      'wt.5h': 'ধাপ ৫ · সম্পন্ন', 'wt.5b': 'সিমুলেটেড ট্রান্সফার একবারই সম্পন্ন হয়। ডেমো ওয়ালেট ৫,০০০ থেকে ৪,৪৯৫ টাকায় যায় এবং একটি স্থির রসিদ দেখানো হয়।',

      'prob.kicker': 'সমস্যা ও ব্যবহারকারী · রাউন্ড ১-এর ৩০% + ২৫%',
      'prob.h': 'কেন ভয়েস কম্প্যানিয়ন, আর কেন বাংলাদেশে',
      'prob.lede': 'বাংলাদেশে মোবাইল আর্থিক সেবা বিপুলসংখ্যক প্রাপ্তবয়স্ক মানুষের কাছে পৌঁছেছে। কিন্তু দৃষ্টিপ্রতিবন্ধী বা ক্ষীণদৃষ্টি মানুষের জন্য এর কিছু ধাপ এখনো ছোট বোতাম, ঠাসা মেনু ও কষ্টে পড়া তথ্যের ওপর নির্ভরশীল — কিংবা অন্য কারও হাতে ফোন তুলে দেওয়ার ওপর।',
      'prob.p1h': 'দৃষ্টি ধরে নেওয়া ইন্টারফেস',
      'prob.p1b': 'ঠাসা মেনু, ছোট টার্গেট ও কম কনট্রাস্টের সংখ্যা সাধারণ একটি ট্রান্সফারকেও ধীর ও ভুলপ্রবণ করে তোলে। অ্যাকাউন্ট নম্বরের একটি ভুল অঙ্ক ব্যয়বহুল এবং ফেরানো কঠিন।',
      'prob.p2h': 'গোপনীয়তা যা আপনার হাতে নেই',
      'prob.p2b': 'দোকানে বা বাসে জোরে পড়া ব্যালেন্স ও টাকার অঙ্ক অন্যরা শুনে ফেলতে পারে। তখন নিজের ব্যালেন্স জানা আর তা গোপন রাখার মধ্যে একটিকে বেছে নিতে হয়।',
      'prob.p3h': 'অন্যের সাহায্যের ওপর নির্ভরতা',
      'prob.p3b': 'আত্মীয়, দোকানদার বা এজেন্টকে ফোন চালাতে দিলে পিন, ব্যালেন্স ও পরিচিতির তালিকা উন্মুক্ত হয়ে যায় — এবং দৈনন্দিন স্বাধীনতা অন্য কারও উপস্থিতির ওপর নির্ভরশীল হয়ে পড়ে।',
      'prob.cmpH': 'নির্দেশিত ও আড়াল-করা প্রবাহে কী বদলায়',
      'prob.cmpA': 'সাধারণ স্ক্রিন রিডারে চলাচল',
      'prob.cmpA1': 'আপনি যেখানেই থাকুন, ব্যালেন্সসহ পুরো স্ক্রিন পড়ে শোনানো হয়।',
      'prob.cmpA2': 'ব্যবহারকারীকে অনেক ছোট লেবেল ও মেনু থেকে কাজটি জোড়া লাগাতে হয়।',
      'prob.cmpA3': 'ভুল টাইপ করা অ্যাকাউন্ট নম্বর ধরা পড়ে কেবল অঙ্ক ধরে ধরে পড়লে।',
      'prob.cmpB': 'দৃষ্টি Pay, যেভাবে ডিজাইন করা',
      'prob.cmpB1': 'শুধু সাধারণ স্ট্যাটাস ঘোষণা হয়; টাকার অঙ্ক দেখা যায় ইচ্ছাকৃত রিভিলের পর।',
      'prob.cmpB2': 'একটি বলা অনুরোধ থেকেই নামসহ কাঠামোবদ্ধ কাজ তৈরি হয়।',
      'prob.cmpB3': 'ইচ্ছা ও কাজের মাঝখানে থাকে যাচাইয়ের ধাপ ও আলাদা অনুমোদনের ধাপ।',
      'prob.caveat': 'আমরা দাবি করছি না যে কোনো নির্দিষ্ট প্রোভাইডার বা স্ক্রিন রিডার ব্যর্থ, কিংবা আমরাই এই বাজারে প্রথম। রোডম্যাপে বর্ণিত পাইলট সম্মতিপ্রাপ্ত অংশগ্রহণকারীদের নিয়ে না চালানো পর্যন্ত বাজারের আকার, গ্রহণযোগ্যতা ও ফলাফলের সংখ্যা <strong>অযাচাইকৃত</strong>।',

      'how.kicker': 'কারিগরি সম্ভাব্যতা · রাউন্ড ১-এর ১৫%',
      'how.h': 'বলুন → বোঝা → সহায়তা → নিশ্চিতকরণ',
      'how.lede': 'ব্যবহারকারীর মানসিক মডেল, এবং বিল্ড পর্বের জন্য প্রস্তাবিত আর্কিটেকচার। <strong>আজ এই পাতার সবকিছুই স্ট্যাটিক।</strong> ১১ ডিসেম্বর ২০২৬ দুপুর ১২টার আগে এই রিপোজিটরিতে কোনো ব্যাকএন্ড, ডেটাবেস, এপিআই বা এআই কোড নেই।',
      'how.m1h': 'বলুন', 'how.m1b': 'ব্যবহারকারী নিজের ভাষায় বাংলা বা ইংরেজিতে কাজটি বলেন।',
      'how.m2h': 'বোঝা', 'how.m2b': 'কথা লেখায় রূপ নেয়; মডেল কেবল একটি কাঠামোবদ্ধ ইনটেন্ট প্রস্তাব করে — এর বেশি কিছু নয়।',
      'how.m3h': 'সহায়তা', 'how.m3b': 'টাস্ক ম্যানেজার বিশ্বস্ত অ্যাপ ডেটা থেকে প্রাপক ও পরিমাণ বসায়, বাকিটা জিজ্ঞেস করে।',
      'how.m4h': 'নিশ্চিতকরণ', 'how.m4b': 'গার্ডিয়ান অনুরোধ যাচাই করে; কেবল স্পষ্ট মানবিক অনুমোদনেই তা ছাড়া পায়।',
      'how.archCap': 'প্রস্তাবিত বিল্ড-পর্বের আর্কিটেকচার। মডেলের কর্তৃত্ব কাঠামোবদ্ধ ইনটেন্টেই শেষ।',
      'how.laneA': 'বিশ্লেষণ · মডেল-সহায়ক',
      'how.laneAnote': 'কর্তৃত্ব এখানেই শেষ। মডেল প্রস্তাব করে; কখনো অনুমোদন বা সম্পাদন করে না।',
      'how.laneB': 'নির্ধারিত অ্যাপ্লিকেশন লজিক',
      'how.laneBnote': 'বিশ্বস্ত অ্যাপ্লিকেশন ডেটার বিপরীতে প্রাপক, পরিমাণ ও ফি যাচাই করে।',
      'how.laneC': 'কাজ ও প্রতিক্রিয়া',
      'how.laneCnote': 'ব্যক্তিগত অডিও আউটপুট একটি পরিকল্পিত ইউআই সিদ্ধান্ত। কোন ডিভাইস শুনছে বা আশপাশে কে আছে, ওয়েব পাতা তা প্রমাণ করতে পারে না।',
      'how.n1': 'ভয়েস ইনপুট', 'how.n2': 'স্পিচ-টু-টেক্সট', 'how.n3': 'কাঠামোবদ্ধ ইনটেন্ট',
      'how.n4': 'টাস্ক ম্যানেজার', 'how.n5': 'ট্রানজেকশন গার্ডিয়ান',
      'how.n6': 'সিমুলেটেড এমএফএস ওয়ালেট', 'how.n7': 'ব্যক্তিগত প্রতিক্রিয়া',
      'how.gate': 'ব্যবহারকারীর স্পষ্ট অনুমোদন — বাধ্যতামূলক, কখনো স্বয়ংক্রিয় নয়',
      'how.scopeH': 'রাউন্ড ১-এর পরিসর — আজ কী চলছে',
      'how.c1': 'সক্ষমতা', 'how.c2': 'আজ (৫ ডিসে ২০২৬)', 'how.c3': 'পরিকল্পিত (১১–২০ ডিসে ২০২৬)',
      'how.r1': 'ভয়েস ইনপুট', 'how.r1a': 'স্ক্রিপ্টেড বোতাম। মাইক্রোফোনের অনুমতি চাওয়া হয় না।', 'how.r1b': 'বাংলা সমর্থনসহ স্পিচ-টু-টেক্সট।',
      'how.r2': 'ইনটেন্ট বোঝা', 'how.r2a': 'পাতার স্ক্রিপ্টে নির্দিষ্ট লেখা।', 'how.r2b': 'এলএলএম কেবল একটি কাঠামোবদ্ধ ইনটেন্ট তৈরি করবে।',
      'how.r3': 'ব্যাকএন্ড / ডেটাবেস', 'how.r3a': 'নেই। সার্ভার নেই, এপিআই কল নেই, সংরক্ষণ নেই।', 'how.r3b': 'বিল্ড উইন্ডোতে লেখা FastAPI সার্ভিস ও SQLite।',
      'how.r4': 'টাকার চলাচল', 'how.r4a': 'পাতার মেমোরিতে রাখা কাল্পনিক সংখ্যা।', 'how.r4b': 'সিমুলেটেড এমএফএস ওয়ালেট; আসল ইন্টিগ্রেশন কেবল অনুমোদিত অংশীদারের সঙ্গে।',
      'how.r5': 'অডিও আউটপুট', 'how.r5a': 'নেই। পাতাটি নীরব।', 'how.r5b': 'ব্যবহারকারীর নিশ্চিত করা ব্যক্তিগত আউটপুট, উদাহরণ হিসেবে দেখানো।',
      'how.r6': 'অনুমোদন', 'how.r6a': 'স্ক্রিনে স্পষ্ট অনুমোদন, এখনই কার্যকর।', 'how.r6b': 'একই নিয়ম, সার্ভারেও প্রয়োগ হবে।',

      'pv.kicker': 'অভিযোজিত গোপনীয়তা', 'pv.h': 'তথ্যের তিনটি স্তর',
      'pv.lede': 'ডেমোতে প্রতিটি মানকে তিনটি স্তরের একটিতে রাখা হয়। স্তরই ঠিক করে তা স্ক্রিনে দেখা যাবে কি না, স্ক্রিন রিডার তা পড়বে কি না, এবং আদৌ তা চাওয়া হবে কি না।',
      'pv.c1': 'স্তর', 'pv.c2': 'উদাহরণ', 'pv.c3': 'ডেমো যেভাবে সামলায়',
      'pv.t1': 'সাধারণ স্ট্যাটাস', 'pv.t1a': '“নমুনা অনুরোধ পাওয়া গেছে”, “ব্যালেন্স প্রস্তুত”, “যাচাই প্রয়োজন”',
      'pv.t1b': 'অবাধে দেখানো ও ঘোষণা করা হয়। এতে কোনো অঙ্ক, নাম বা অ্যাকাউন্ট নম্বর থাকে না।',
      'pv.t2': 'ইচ্ছাকৃত ব্যক্তিগত তথ্য', 'pv.t2a': 'নমুনা ব্যালেন্স, প্রাপকের নাম, অ্যাকাউন্টের শেষ অংশ, ৫০৫ টাকা মোট',
      'pv.t2b': 'প্রাইভেট রিভিল চালু না করা পর্যন্ত পাতার লেখাতেই থাকে না, আর বন্ধ করলেই সঙ্গে সঙ্গে সরে যায়। লাইভ ঘোষণা দুই ক্ষেত্রেই সাধারণ থাকে।',
      'pv.t3': 'কখনোই চাওয়া হয় না', 'pv.t3a': 'পিন, ওটিপি, পাসওয়ার্ড, আসল অ্যাকাউন্ট নম্বর, বায়োমেট্রিক',
      'pv.t3b': 'মকআপের কোথাও এগুলোর জন্য কোনো ঘর নেই, ব্রাউজার ক্লায়েন্টে রাখারও পরিকল্পনা নেই।',
      'pv.n1h': 'রিভিল সবসময় ইচ্ছাকৃত, এবং ফিরিয়ে নেওয়া যায়',
      'pv.n1b': 'প্রতিবার পাতা খুললে ও প্রতিটি রিসেটের পর প্রাইভেট রিভিল বন্ধ থাকে। চালু করতে একটি স্পষ্ট পদক্ষেপ লাগে, আর কথোপকথন, ট্রান্সফার প্যানেল ও ইতিহাস থেকে যেকোনো সময় আবার আড়াল করা যায় — প্রবাহে জায়গা না হারিয়ে।',
      'pv.n2h': 'ব্রাউজার যা প্রতিশ্রুতি দিতে পারে না',
      'pv.n2b': 'পরিকল্পিত পণ্যে নিশ্চিতকরণ শোনানো হবে ব্যবহারকারীর নিশ্চিত করা অডিও ডিভাইসে। কোন ডিভাইস যুক্ত বা কে পাশে দাঁড়িয়ে, ওয়েব পাতা তা যাচাই করতে পারে না — তাই ব্যক্তিগত অডিওকে আমরা প্রতিশ্রুতি নয়, পরিকল্পিত আচরণ বলছি।',

      'sdg.kicker': 'জাতিসংঘ এসডিজি সংযোগ · রাউন্ড ১-এর ১০%', 'sdg.h': 'লক্ষ্য ৮.১০ ও ১০.২',
      'sdg.lede': 'প্রতিটি লক্ষ্যের সঙ্গে একটি করে পরিমাপ যুক্ত, যা আমরা পাইলটে সংগ্রহ করতে চাই। এর কোনোটিই অর্জিত ফল নয়।',
      'sdg.h8': 'সবার জন্য ব্যাংকিং ও আর্থিক সেবার সুযোগ বাড়ানো',
      'sdg.b8': 'বাংলাদেশে মোবাইল মানি এরই মধ্যে ব্যাপকভাবে ব্যবহৃত। আমাদের লক্ষ্য সহজলভ্যতা নয়, <em>স্বাধীন</em> ব্যবহার: অন্য কারও হাতে ফোন না দিয়ে ট্রান্সফার শেষ করা।',
      'sdg.h10': 'প্রতিবন্ধিতা নির্বিশেষে অন্তর্ভুক্তি ও ক্ষমতায়ন',
      'sdg.b10': 'ডিজাইনের সিদ্ধান্ত পরে জোড়া লাগানো নয়, শুরু থেকেই দৃষ্টিপ্রতিবন্ধী ব্যবহারকারীদের কথা ভেবে: ডিফল্টে আড়াল, স্পষ্ট অনুমোদন, ভয়েসের সমান কিবোর্ড সুবিধা।',
      'sdg.c1': 'পরিকল্পিত পরিমাপ', 'sdg.c2': 'যেভাবে যাচাই হবে', 'sdg.c3': 'অবস্থা',
      'sdg.m1': 'কাজ সম্পন্নের হার', 'sdg.m1a': 'পর্যবেক্ষিত সেশনে চেষ্টা করা নমুনা ট্রান্সফারের কত অংশ সম্পন্ন স্ক্রিনে পৌঁছায়।',
      'sdg.m2': 'সাহায্য ছাড়া সম্পন্ন', 'sdg.m2a': 'দৃষ্টিসম্পন্ন কারও সাহায্য ছাড়া সম্পন্ন হওয়ার হার, সঞ্চালক লিখে রাখবেন।',
      'sdg.m3': 'প্রাপক ও পরিমাণের নির্ভুলতা', 'sdg.m3a': 'অনুমোদিত অনুরোধ অংশগ্রহণকারীকে দেওয়া কাজের কার্ডের সঙ্গে মেলানো হবে।',
      'sdg.m4': 'অনুমোদনের আগে থামানোর সক্ষমতা', 'sdg.m4a': 'অনুরোধ করলে যেকোনো ধাপে প্রবাহ ছেড়ে আসতে পারার হার।',
      'sdg.m5': 'সংবেদনশীল তথ্যের নিরাপদ ব্যবস্থাপনা', 'sdg.m5a': 'রিভিল বন্ধ থাকলে সাধারণ ঘোষণায় কোনো অঙ্ক বা নাম আসে কি না তার অডিট।',
      'sdg.pending': 'এখনো মাপা হয়নি', 'sdg.partial': 'এই মকআপে যাচাই করা',

      'rm.kicker': 'ব্যবসায়িক মডেল ও সম্প্রসারণ · রাউন্ড ১-এর ২০%',
      'rm.h': 'ব্যবহারকারীর জন্য বিনামূল্যে, প্রতিষ্ঠানের অর্থায়নে',
      'rm.lede': 'একটি B2B2C মডেল: যাদের এটি সবচেয়ে বেশি দরকার, তাদের কখনো টাকা দিতে হবে না। আয় আসবে সেই প্রতিষ্ঠানগুলো থেকে, যাদের প্রবেশগম্যতার দায়িত্ব পালনে এটি সাহায্য করে।',
      'rm.r1h': 'প্রবেশগম্যতা পাইলট', 'rm.r1f': '৳২৫,০০০–৳৫০,০০০',
      'rm.r1b': 'কোনো প্রতিবন্ধী-অন্তর্ভুক্তি সংস্থা বা এমএফএস প্রোভাইডারের সঙ্গে সীমিত পরিসরের পাইলট, সম্মতিপ্রাপ্ত অংশগ্রহণকারীদের নিয়ে।',
      'rm.r2h': 'প্রাতিষ্ঠানিক সাবস্ক্রিপশন', 'rm.r2f': '৳১৫,০০০–৳৩০,০০০/মাস',
      'rm.r2b': 'অংশীদারের গ্রাহকদের জন্য চলমান অ্যাক্সেস, সহায়তা ও হালনাগাদসহ।',
      'rm.r3h': 'ইন্টিগ্রেশন ও অডিট', 'rm.r3f': 'প্রকল্পভিত্তিক',
      'rm.r3b': 'প্রোভাইডার-নির্দিষ্ট ইন্টিগ্রেশন মডিউল এবং বিদ্যমান প্রবাহের প্রবেশগম্যতা অডিট।',
      'rm.illus': 'টিম ব্রিফ থেকে নেওয়া উদাহরণমূলক অনুমান। কোনো উদ্ধৃত বা চুক্তিবদ্ধ মূল্য নয়।',
      'rm.illus2': 'কোনো অঙ্ক ধরা হয়নি। পরিসর অংশীদার অনুযায়ী ঠিক হবে।',
      'rm.t1w': 'এখন · রাউন্ড ১', 'rm.t1h': 'স্ট্যাটিক মকআপ ও যাচাই পরিকল্পনা',
      'rm.t1b': 'এই ডেপ্লয় করা ফ্রন্টএন্ড, পিচ এবং নথিভুক্ত পরিকল্পনা। এখনো কোনো ব্যাকএন্ড কোড নেই।',
      'rm.t2w': '১১–২০ ডিসে ২০২৬', 'rm.t2h': 'বিল্ড পর্ব',
      'rm.t2b': 'উত্তীর্ণ হলে: React/Vite ক্লায়েন্ট, FastAPI সার্ভিস, SQLite, স্পিচ-টু-টেক্সট ও ইনটেন্ট পার্সিং — সবই উইন্ডোর ভেতরে লেখা, ১০ দিনের অন্তত ৮ দিনে কমিট, প্রত্যেক কোডিং সদস্যের নিজের অ্যাকাউন্ট থেকে।',
      'rm.t3w': 'প্রতিযোগিতার পরে', 'rm.t3h': 'ছোট পরিসরে পরিচালিত পাইলট',
      'rm.t3b': 'কয়েকজন সম্মতিপ্রাপ্ত দৃষ্টিপ্রতিবন্ধী ও ক্ষীণদৃষ্টি অংশগ্রহণকারী, একটি অন্তর্ভুক্তি সংস্থার সঙ্গে, উপরের সূচকগুলো মেপে।',
      'rm.t4w': 'পরবর্তীতে', 'rm.t4h': 'অনুমোদিত প্রোভাইডার অংশীদারিত্ব',
      'rm.t4b': 'কেবল অনুমোদিত এমএফএস বা ব্যাংক অংশীদারের সঙ্গে, তাদের কমপ্লায়েন্স পর্যালোচনায়। আজ পর্যন্ত কোনো প্রোভাইডার কিছুতে সম্মত হয়নি।',
      'rm.t5w': 'সম্প্রসারণ', 'rm.t5h': 'পুনর্ব্যবহারযোগ্য প্রোভাইডার মডিউল',
      'rm.t5b': 'একটি সাধারণ কম্প্যানিয়ন স্তর, যা নতুন প্রোভাইডাররা গার্ডিয়ান বা গোপনীয়তার মডেল নতুন করে না বানিয়েই নিতে পারবে।',
      'rm.limH': 'যে সীমাবদ্ধতাগুলো আমরা লুকাচ্ছি না',
      'rm.lim1': 'এখনো কোনো ব্যবহারকারী গবেষণা শেষ হয়নি; এখানে প্রতিটি ব্যবহারযোগ্যতার দাবি একটি ডিজাইন অভিপ্রায়।',
      'rm.lim2': 'বিভিন্ন আঞ্চলিক উচ্চারণে বাংলা স্পিচ রিকগনিশনের মান এই ব্যবহারের জন্য অপ্রমাণিত।',
      'rm.lim3': 'কোনো এমএফএস প্রোভাইডার এই প্রকল্প পর্যালোচনা, অনুমোদন বা ইন্টিগ্রেশনে সম্মতি দেয়নি।',
      'rm.lim4': 'এই জমায় বাজারের আকার, আয়ের অঙ্ক ও ফলাফলের তথ্য অযাচাইকৃত অনুমান।',
      'rm.lim5': 'ব্রাউজার অডিও আউটপুট ব্যক্তিগত থাকার নিশ্চয়তা দিতে পারে না, তাই সেটি পরিকল্পিত আচরণ হিসেবেই থাকছে।',

      'foot.team': 'এথারমাইন্ড ২০২৬-এর জন্য টিম বেলা বিস্কুটের তৈরি, আয়োজনে ব্র্যাক ইউনিভার্সিটি কম্পিউটার ক্লাব। ক্যাটাগরি ২.৪ — মাইক্রোফাইন্যান্স ও আর্থিক অন্তর্ভুক্তি।',
      'foot.linksH': 'এই পাতায়', 'foot.discH': 'ঘোষণা',
      'foot.disc': 'এই পাতাটি একটি স্ট্যাটিক সিমুলেটেড মকআপ। এটি কোনো নেটওয়ার্ক অনুরোধ করে না, কোনো অনুমতি চায় না, কিছু সংরক্ষণ করে না, কোনো শব্দ বাজায় না এবং কোনো টাকা সরায় না। সব নাম, ব্যালেন্স ও অ্যাকাউন্ট নম্বর কাল্পনিক। রুলবুক §৭.২ অনুযায়ী এআই, এপিআই ও নির্ভরতার ঘোষণা রিপোজিটরির README-তে আছে।',
      'foot.licence': 'সোর্স কোড MIT লাইসেন্সে প্রকাশিত।'
    }
  };

  /* ----------------------------------------------------------------
     3. Helpers
     ---------------------------------------------------------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function toBn(str) { return String(str).replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; }); }
  function money(n) {
    var s = '৳' + Number(n).toLocaleString('en-US');
    return state.lang === 'bn' ? toBn(s) : s;
  }
  function t(key) {
    var pack = I18N[state.lang] || I18N.en;
    return pack[key] !== undefined ? pack[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  }
  function elm(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  /* ----------------------------------------------------------------
     4. State
     ---------------------------------------------------------------- */
  var state = {
    lang: 'bn',                 /* Bangla-first by default; EN is one tap away */
    screen: 'ready',            /* ready | listening | choose | verify | review | authorize | complete | balanceview */
    reveal: false,
    pick: null,                 /* 'ahmed' | 'khan' */
    verified: false,
    reviewed: false,
    completed: false,
    typing: false,
    balance: FIXTURE.balanceStart,
    msgs: [],
    timers: []
  };

  function clearTimers() {
    state.timers.forEach(function (id) { clearTimeout(id); });
    state.timers = [];
  }
  function later(fn, ms) { var id = setTimeout(fn, ms); state.timers.push(id); return id; }

  function contact() { return state.pick ? CONTACTS[state.pick] : null; }
  function contactName(c) { return state.lang === 'bn' ? c.bn : c.en; }
  function contactAcc(c) { return '••' + (state.lang === 'bn' ? toBn(c.acc) : c.acc); }

  /* ----------------------------------------------------------------
     5. DOM references
     ---------------------------------------------------------------- */
  var el = {};
  function cacheDom() {
    el.html = document.documentElement;
    el.thread = $('#thread');
    el.live = $('#liveRegion');
    el.rail = $$('#rail .rail-step');
    el.guardBody = $('#guardBody');
    el.guardList = $$('#guardList li');
    el.privacyToggle = $('#privacyToggle');
    el.privacyChip = $('#privacyChip');
    el.privacyChipText = $('#privacyChipText');
    el.composer = $('.composer');
    el.composerText = $('#composerText');
    el.composerState = $('#composerState');
    el.histList = $('#histList');
    el.stopDock = $('#stopDock');
    el.startBtn = $('#startBtn');
  }

  /* ----------------------------------------------------------------
     6. Conversation model
        Each entry is re-rendered from state, so masking and language
        changes are applied to the whole transcript consistently.
     ---------------------------------------------------------------- */
  function push(id, who, key, opts) {
    if (state.msgs.some(function (m) { return m.id === id; })) return;
    var m = { id: id, who: who, key: key };
    if (opts) { for (var k in opts) { if (Object.prototype.hasOwnProperty.call(opts, k)) m[k] = opts[k]; } }
    state.msgs.push(m);
  }
  function dropFrom(id) {
    var i = state.msgs.findIndex(function (m) { return m.id === id; });
    if (i > -1) state.msgs = state.msgs.slice(0, i);
  }

  /* text of one message, honouring the current mask state */
  function msgText(m) {
    if (m.kind === 'request') {
      return state.reveal
        ? (state.lang === 'bn' ? FIXTURE.commandBn : FIXTURE.commandEn)
        : t('msg.reqMasked');
    }
    if (m.kind === 'picked') {
      var c = contact();
      if (!c) return t('msg.pickedMasked');
      return state.reveal ? contactName(c) + ' · ' + contactAcc(c) : t('msg.pickedMasked');
    }
    if (m.kind === 'balance') {
      return state.reveal
        ? t('msg.balanceShown') + ' ' + t('guard.wallet') + ': ' + money(state.balance)
        : t('msg.balanceMasked');
    }
    return t(m.key);
  }
  function msgIsMasked(m) {
    return !state.reveal && (m.kind === 'request' || m.kind === 'picked' || m.kind === 'balance');
  }

  var BOT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<g stroke="#FFFCF8" stroke-width="2.2" stroke-linecap="round">' +
    '<line x1="5" y1="10" x2="5" y2="14"/><line x1="9.5" y1="7" x2="9.5" y2="17"/>' +
    '<line x1="14.5" y1="5" x2="14.5" y2="19"/><line x1="19" y1="9" x2="19" y2="15"/></g></svg>';
  var YOU_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="8.5" r="3.6" fill="#FFFCF8"/>' +
    '<path d="M4.8 20c.6-3.8 3.6-6 7.2-6s6.6 2.2 7.2 6" fill="#FFFCF8"/></svg>';

  function renderThread() {
    var frag = document.createDocumentFragment();
    var seen = {};

    state.msgs.forEach(function (m) {
      seen[m.id] = true;
      var node = el.thread.querySelector('[data-mid="' + m.id + '"]');
      var fresh = !node;

      if (m.type === 'choices') {
        node = node || elm('div', 'choice-wrap');
        node.setAttribute('data-mid', m.id);
        node.innerHTML = '';
        if (!state.reveal) {
          var lock = elm('div', 'choice-locked');
          lock.appendChild(elm('span', null, '🔒'));
          lock.appendChild(elm('span', null, t('msg.chooseLocked')));
          node.appendChild(lock);
        } else {
          var wrap = elm('div', 'choices');
          wrap.setAttribute('role', 'group');
          wrap.setAttribute('aria-label', t('msg.ambiguous'));
          ['ahmed', 'khan'].forEach(function (key) {
            var c = CONTACTS[key];
            var b = elm('button', 'choice');
            b.type = 'button';
            b.setAttribute('data-pick', key);
            b.setAttribute('aria-pressed', state.pick === key ? 'true' : 'false');
            b.appendChild(elm('span', null, contactName(c)));
            b.appendChild(elm('span', 'choice-acc', contactAcc(c)));
            wrap.appendChild(b);
          });
          node.appendChild(wrap);
        }
      } else {
        node = node || elm('div', 'msg');
        node.setAttribute('data-mid', m.id);
        node.className = 'msg' + (m.who === 'user' ? ' is-user' : m.who === 'sys' ? ' is-sys' : '') +
                         (msgIsMasked(m) ? ' is-masked' : '');
        node.innerHTML = '';
        if (m.who !== 'sys') {
          var av = elm('span', 'msg-av');
          av.setAttribute('aria-hidden', 'true');
          av.innerHTML = m.who === 'user' ? YOU_SVG : BOT_SVG;
          node.appendChild(av);
        }
        var bub = elm('div', 'msg-bub');
        if (m.who !== 'sys') bub.appendChild(elm('span', 'msg-who', m.who === 'user' ? t('msg.you') : t('msg.bot')));
        bub.appendChild(elm('p', 'msg-text', msgText(m)));
        node.appendChild(bub);
      }
      if (fresh) frag.appendChild(node);
    });

    /* remove nodes no longer in the model */
    $$('[data-mid]', el.thread).forEach(function (n) {
      if (!seen[n.getAttribute('data-mid')]) n.remove();
    });

    var typingNode = $('#typing', el.thread);
    if (typingNode) typingNode.remove();
    el.thread.appendChild(frag);

    if (state.typing) {
      var tn = elm('div', 'msg');
      tn.id = 'typing';
      var av2 = elm('span', 'msg-av'); av2.setAttribute('aria-hidden', 'true'); av2.innerHTML = BOT_SVG;
      var b2 = elm('div', 'msg-bub');
      var dots = elm('span', 'typing');
      dots.setAttribute('aria-hidden', 'true');
      dots.innerHTML = '<i></i><i></i><i></i>';
      b2.appendChild(dots);
      tn.appendChild(av2); tn.appendChild(b2);
      el.thread.appendChild(tn);
    }

    el.thread.scrollTop = el.thread.scrollHeight;
  }

  /* ----------------------------------------------------------------
     7. Guardian panel
     ---------------------------------------------------------------- */
  function row(label, value, cls) {
    var d = elm('div', 'r-row' + (cls ? ' ' + cls : ''));
    d.appendChild(elm('dt', null, label));
    d.appendChild(elm('dd', null, value));
    return d;
  }
  function recipientRow() {
    var c = contact();
    var wrap = elm('div', 'recipient-row');
    var av = elm('span', 'avatar', state.reveal && c ? c.initial : '•');
    av.setAttribute('aria-hidden', 'true');
    var body = elm('span', 'rc-body');
    body.appendChild(elm('span', 'rc-name', state.reveal && c ? contactName(c) : t('verify.masked')));
    body.appendChild(elm('span', 'rc-acc', state.reveal && c ? contactAcc(c) : t('verify.maskedAcc')));
    wrap.appendChild(av); wrap.appendChild(body);
    return wrap;
  }
  function amountRows() {
    var dl = elm('dl', 'pending-rows');
    dl.appendChild(row(t('review.amt'), state.reveal ? money(FIXTURE.amount) : t('review.hidden')));
    dl.appendChild(row(t('review.fee'), state.reveal ? money(FIXTURE.fee) : t('review.hidden')));
    dl.appendChild(row(t('review.total'), state.reveal ? money(FIXTURE.total) : t('review.hidden'), 'r-total'));
    return dl;
  }
  function noteLine(text) {
    var p = elm('p', 'pending-note');
    var tick = elm('span', 'tick', '●'); tick.setAttribute('aria-hidden', 'true');
    p.appendChild(tick); p.appendChild(elm('span', null, text));
    return p;
  }
  function actionBtn(cls, action, label) {
    var b = elm('button', 'btn ' + cls + ' btn-block', label);
    b.type = 'button';
    b.setAttribute('data-action', action);
    return b;
  }

  function renderGuard() {
    var g = el.guardBody;
    g.innerHTML = '';

    if (state.screen === 'ready') {
      g.appendChild(elm('p', 'guard-empty', t('guard.empty')));
      return;
    }
    if (state.screen === 'listening') {
      g.appendChild(elm('p', 'guard-empty', t('guard.listening')));
      return;
    }
    if (state.screen === 'choose') {
      g.appendChild(elm('p', 'guard-empty', t('guard.choosing')));
      return;
    }
    if (state.screen === 'balanceview') {
      var bc = elm('div', 'pending-card bal-card');
      bc.appendChild(elm('p', 'wallet-label', t('guard.wallet')));
      bc.appendChild(elm('p', 'bb-value', state.reveal ? money(state.balance) : '৳ ••••'));
      bc.appendChild(elm('p', 'bb-sub', state.reveal ? t('bal.shown') : t('bal.masked')));
      var back = elm('div', 'guard-actions');
      back.appendChild(actionBtn('btn-outline', 'backready', t('bal.back')));
      bc.appendChild(back);
      g.appendChild(bc);
      return;
    }

    var card = elm('div', 'pending-card');
    card.appendChild(recipientRow());

    if (state.screen === 'verify') {
      card.appendChild(noteLine(t('verify.note')));
      var a1 = elm('div', 'guard-actions');
      a1.appendChild(actionBtn('btn-primary', 'verify', t('verify.cta')));
      card.appendChild(a1);
      g.appendChild(card);
      return;
    }

    if (state.screen === 'complete') {
      var head = elm('div', 'done-head');
      var tick = elm('span', 'done-tick', '✓'); tick.setAttribute('aria-hidden', 'true');
      head.appendChild(tick);
      head.appendChild(elm('h4', 'done-title', t('done.title')));
      card.insertBefore(head, card.firstChild);
      var dl = elm('dl', 'pending-rows');
      dl.appendChild(row(t('done.sent'), state.reveal ? money(FIXTURE.total) : t('review.hidden')));
      dl.appendChild(row(t('done.ref'), state.reveal ? FIXTURE.reference : t('review.hidden')));
      dl.appendChild(row(t('done.newbal'), state.reveal ? money(state.balance) : t('review.hidden'), 'r-total'));
      card.appendChild(dl);
      var a4 = elm('div', 'guard-actions');
      a4.appendChild(actionBtn('btn-outline', 'reset', t('done.reset')));
      card.appendChild(a4);
      g.appendChild(card);
      return;
    }

    /* review + authorize share the receipt */
    card.appendChild(amountRows());
    card.appendChild(noteLine(t('review.noaction')));
    var acts = elm('div', 'guard-actions');

    if (state.screen === 'review') {
      acts.appendChild(actionBtn('btn-primary', 'toauth', t('review.cta')));
    } else {
      var ok = state.verified && state.reviewed && state.reveal && !state.completed;
      var ap = actionBtn('btn-approve', 'approve', t('auth.approve'));
      ap.disabled = !ok;
      ap.setAttribute('aria-disabled', ok ? 'false' : 'true');
      acts.appendChild(ap);
      acts.appendChild(actionBtn('btn-outline', 'cancel', t('auth.cancel')));
      if (!ok) acts.appendChild(elm('p', 'guard-gate', t('auth.gate')));
    }
    card.appendChild(acts);
    g.appendChild(card);
  }

  /* ----------------------------------------------------------------
     8. Other rendering
     ---------------------------------------------------------------- */
  var RAIL_ORDER = ['listen', 'verify', 'review', 'authorize', 'complete'];
  function railFor(s) {
    if (s === 'listening') return 'listen';
    if (s === 'choose' || s === 'verify') return 'verify';
    if (s === 'review') return 'review';
    if (s === 'authorize') return 'authorize';
    if (s === 'complete') return 'complete';
    return 'listen';
  }
  function renderRail() {
    var active = state.screen !== 'ready' && state.screen !== 'balanceview';
    var idx = RAIL_ORDER.indexOf(railFor(state.screen));
    el.rail.forEach(function (li, i) {
      li.classList.remove('is-current', 'is-done');
      if (!active) { if (i === 0) li.classList.add('is-current'); return; }
      if (i < idx || (state.screen === 'complete' && i <= idx)) li.classList.add('is-done');
      else if (i === idx) li.classList.add('is-current');
    });
  }

  var COMPOSER = {
    ready:       ['composer.idle', 'composer.ready', false],
    listening:   ['composer.listening', 'composer.live', true],
    choose:      ['composer.choose', 'composer.pending', true],
    verify:      ['composer.verify', 'composer.pending', true],
    review:      ['composer.review', 'composer.pending', true],
    authorize:   ['composer.auth', 'composer.approval', true],
    complete:    ['composer.done', 'composer.complete', false],
    balanceview: ['composer.balance', 'composer.ready', false]
  };
  function renderComposer() {
    var c = COMPOSER[state.screen] || COMPOSER.ready;
    el.composerText.textContent = t(c[0]);
    el.composerState.textContent = t(c[1]);
    el.composer.setAttribute('data-live', c[2] ? 'true' : 'false');
  }

  function renderPrivacy() {
    var on = state.reveal;
    el.privacyToggle.setAttribute('aria-checked', on ? 'true' : 'false');
    el.privacyChip.setAttribute('data-state', on ? 'on' : 'off');
    el.privacyChipText.textContent = on ? t('privacy.on') : t('privacy.off');
  }

  function renderChecks() {
    var map = {
      intent: state.screen !== 'ready' && state.screen !== 'balanceview',
      recipient: state.verified,
      amount: state.reviewed,
      consent: state.completed
    };
    el.guardList.forEach(function (li) {
      li.classList.toggle('is-ok', !!map[li.getAttribute('data-check')]);
    });
  }

  function renderHistory() {
    if (!el.histList) return;
    el.histList.innerHTML = '';
    FIXTURE.history.forEach(function (h) {
      var li = elm('li');
      var when = state.lang === 'bn' ? h.whenBn : h.when;
      var label = state.reveal ? (state.lang === 'bn' ? h.labelBn : h.labelEn) : t('review.hidden');
      li.appendChild(elm('span', null, label + ' · ' + when));
      li.appendChild(elm('span', 'hist-amt', state.reveal ? money(h.amount) : '৳ ••••'));
      el.histList.appendChild(li);
    });
  }

  function renderStopDock() {
    var active = ['listening', 'choose', 'verify', 'review', 'authorize'].indexOf(state.screen) !== -1;
    el.stopDock.hidden = !active;
  }

  function render() {
    renderRail();
    renderThread();
    renderGuard();
    renderComposer();
    renderPrivacy();
    renderChecks();
    renderHistory();
    renderStopDock();
  }

  /* Only public wording ever reaches the live region. */
  function announce(key) {
    var msg = t(key);
    el.live.textContent = '';
    later(function () { el.live.textContent = msg; }, 60);
  }

  function focusGuard() {
    var b = el.guardBody.querySelector('button:not([disabled])');
    if (b) b.focus({ preventScroll: true });
  }

  /* ----------------------------------------------------------------
     9. i18n application
     ---------------------------------------------------------------- */
  var RICH_KEYS = { 'prob.caveat': 1, 'how.lede': 1, 'sdg.b8': 1 };
  function applyLang() {
    el.html.setAttribute('lang', state.lang);
    $$('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      var val = t(key);
      if (RICH_KEYS[key]) { node.innerHTML = val; } else { node.textContent = val; }
    });
    $$('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    labelTables();
    render();
  }
  function labelTables() {
    $$('.data-table').forEach(function (tb) {
      var heads = $$('thead th', tb).map(function (h) { return h.textContent; });
      $$('tbody tr', tb).forEach(function (tr) {
        $$('td', tr).forEach(function (td, i) { td.setAttribute('data-label', heads[i + 1] || ''); });
      });
    });
  }

  /* ----------------------------------------------------------------
     10. Flow
     ---------------------------------------------------------------- */
  function resetConversation() {
    state.msgs = [];
    push('greet', 'bot', 'msg.greet');
  }

  function goReady() {
    clearTimers();
    state.typing = false;
    state.screen = 'ready';
    render();
    announce('status.ready');
  }

  function startListening(fast) {
    if (state.completed) { resetSession(); }
    clearTimers();
    state.typing = false;
    state.screen = 'listening';
    dropFrom('req');
    render();
    announce('status.listening');

    var d1 = fast ? 120 : 1500;
    later(function () {
      if (state.screen !== 'listening') return;
      push('req', 'user', null, { kind: 'request' });
      state.typing = true;
      render();
      announce('status.heard');

      later(function () {
        if (state.screen !== 'listening') return;
        state.typing = false;
        state.screen = 'choose';
        push('ambig', 'bot', 'msg.ambiguous');
        state.msgs.push({ id: 'choices', type: 'choices' });
        render();
        announce('status.choose');
      }, fast ? 160 : 1100);
    }, d1);
  }

  function pickContact(key) {
    if (state.screen !== 'choose' && state.screen !== 'verify') return;
    if (!state.reveal) { announce('status.needreveal'); return; }
    clearTimers();
    state.pick = key;
    state.verified = false;
    dropFrom('picked');
    push('picked', 'user', null, { kind: 'picked' });
    push('askVerify', 'bot', 'msg.askVerify');
    state.screen = 'verify';
    render();
    announce('status.picked');
    focusGuard();
  }

  function verifyRecipient() {
    if (state.screen !== 'verify' || !state.pick) return;
    clearTimers();
    state.verified = true;
    state.reviewed = true;
    state.screen = 'review';
    push('verified', 'bot', 'msg.verified');
    render();
    announce('status.verified');
    focusGuard();
  }

  function toAuthorize() {
    if (state.screen !== 'review') return;
    clearTimers();
    state.screen = 'authorize';
    push('auth', 'bot', 'msg.authPrompt');
    render();
    announce(state.reveal ? 'status.auth' : 'status.needreveal');
    focusGuard();
  }

  function approve() {
    if (state.screen !== 'authorize') return;
    if (!(state.verified && state.reviewed && state.reveal)) { announce('status.needreveal'); return; }
    if (state.completed) return;                  /* duplicate clicks do nothing */
    clearTimers();
    state.completed = true;
    state.balance = FIXTURE.balanceAfter;         /* applied exactly once */
    state.screen = 'complete';
    push('done', 'bot', 'msg.done');
    render();
    announce('status.complete');
    focusGuard();
  }

  function endFlow(msgId, msgKey, statusKey) {
    clearTimers();
    state.typing = false;
    state.pick = null;
    state.verified = false;
    state.reviewed = false;
    state.screen = 'ready';
    resetConversation();
    push(msgId, 'sys', msgKey);
    render();
    announce(statusKey);
  }
  function cancelFlow() { endFlow('cancelled', 'msg.cancelled', 'status.cancelled'); }
  function stopAll() {
    if (state.completed) {                        /* Stop after completion keeps the example */
      clearTimers();
      state.screen = 'complete';
      render();
      announce('status.complete');
      return;
    }
    endFlow('stopped', 'msg.stopped', 'status.stopped');
  }

  function resetSession() {
    clearTimers();
    state.screen = 'ready';
    state.reveal = false;
    state.pick = null;
    state.verified = false;
    state.reviewed = false;
    state.completed = false;
    state.typing = false;
    state.balance = FIXTURE.balanceStart;
    resetConversation();
    render();
    announce('status.reset');
  }

  function showBalance() {
    clearTimers();
    state.typing = false;
    state.screen = 'balanceview';
    dropFrom('bal');
    push('bal', 'bot', null, { kind: 'balance' });
    render();
    announce('status.balance');
    focusGuard();
  }

  /* ----------------------------------------------------------------
     11. Events
     ---------------------------------------------------------------- */
  function wire() {
    document.addEventListener('click', function (ev) {
      var pick = ev.target.closest('[data-pick]');
      if (pick) { pickContact(pick.getAttribute('data-pick')); return; }

      var btn = ev.target.closest('[data-action]');
      if (!btn) return;
      var a = btn.getAttribute('data-action');
      if (a === 'start') { startListening(false); }
      else if (a === 'textdemo') { startListening(true); }
      else if (a === 'balance') { showBalance(); }
      else if (a === 'verify') { verifyRecipient(); }
      else if (a === 'toauth') { toAuthorize(); }
      else if (a === 'approve') { approve(); }
      else if (a === 'cancel') { cancelFlow(); }
      else if (a === 'stop') { stopAll(); }
      else if (a === 'reset') { resetSession(); }
      else if (a === 'backready') { goReady(); }
    });

    el.privacyToggle.addEventListener('click', function () {
      state.reveal = !state.reveal;
      render();
      el.live.textContent = state.reveal ? t('privacy.on') : t('privacy.off');
    });

    $$('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        state.lang = b.getAttribute('data-lang');
        applyLang();
        buildWalkthrough();
      });
    });

    var ct = $('#contrastToggle');
    ct.addEventListener('click', function () {
      var on = el.html.getAttribute('data-theme') === 'hc';
      el.html.setAttribute('data-theme', on ? 'warm' : 'hc');
      ct.setAttribute('aria-pressed', on ? 'false' : 'true');
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (!$('#walkthrough').hidden) { closeWalkthrough(); return; }
      if (state.screen !== 'ready' && state.screen !== 'complete') { stopAll(); }
    });
  }

  /* ----------------------------------------------------------------
     12. Silent walkthrough (text only — no audio, no media autoplay)
     ---------------------------------------------------------------- */
  var wt = { i: 0, playing: true, timer: null, steps: [] };
  function buildWalkthrough() {
    wt.steps = [1, 2, 3, 4, 5].map(function (n) {
      return { head: t('wt.' + n + 'h'), body: t('wt.' + n + 'b') };
    });
    if (!$('#walkthrough').hidden) renderWt();
  }
  function renderWt() {
    var s = wt.steps[wt.i];
    if (!s) return;
    $('#wtStep').textContent = s.head;
    $('#wtBody').textContent = s.body;
    $('#wtBar').style.width = Math.round(((wt.i + 1) / wt.steps.length) * 100) + '%';
    $('#wtPlay').textContent = wt.playing ? t('wt.pause') : t('wt.play');
  }
  function wtTick() {
    clearTimeout(wt.timer);
    if (!wt.playing) return;
    wt.timer = setTimeout(function () {
      if (wt.i < wt.steps.length - 1) { wt.i++; renderWt(); wtTick(); }
      else { wt.playing = false; renderWt(); }
    }, 7000);
  }
  function openWalkthrough() {
    wt.i = 0; wt.playing = true;
    buildWalkthrough(); renderWt();
    $('#walkthrough').hidden = false;
    $('#wtNext').focus();
    wtTick();
  }
  function closeWalkthrough() {
    clearTimeout(wt.timer);
    wt.playing = false;
    $('#walkthrough').hidden = true;
    $('#openWalkthrough').focus();
  }
  function wireWalkthrough() {
    $('#openWalkthrough').addEventListener('click', openWalkthrough);
    $$('#walkthrough [data-close]').forEach(function (n) { n.addEventListener('click', closeWalkthrough); });
    $('#wtNext').addEventListener('click', function () {
      if (wt.i < wt.steps.length - 1) { wt.i++; } else { closeWalkthrough(); return; }
      renderWt(); wtTick();
    });
    $('#wtPrev').addEventListener('click', function () {
      if (wt.i > 0) { wt.i--; renderWt(); wtTick(); }
    });
    $('#wtPlay').addEventListener('click', function () { wt.playing = !wt.playing; renderWt(); wtTick(); });
  }

  /* ----------------------------------------------------------------
     13. Boot
     ---------------------------------------------------------------- */
  function boot() {
    cacheDom();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.setAttribute('data-motion', 'reduce');
    }
    wire();
    wireWalkthrough();
    resetConversation();
    applyLang();
    buildWalkthrough();
    goReady();
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
