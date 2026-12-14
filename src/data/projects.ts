import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "choosereview",
    index: "01",
    name: "ChooseReview.com",
    tagline: "AI-powered review generation SaaS",
    status: "Completed",
    type: "SaaS Product",
    categories: ["Full-Stack & SaaS", "Data & AI"],
    description:
      "An AI-powered review generation platform using QR workflows and Google Business Profile integration, with an admin panel for prompt management.",
    technologies: ["Next.js", "TypeScript", "AI APIs", "Google Business Profile", "QR Workflows"],
    contribution: "Product design, development and prompt engineering — built as an independent SaaS initiative.",
    visual: "qr",
    screenshots: [
      {
        src: "/screenshots/choose-review/01-website.jpeg",
        alt: "ChooseReview.com landing page — hero headline “Automate Google Reviews with AI Precision” with Get Started Free call to action",
        caption: "Landing page — hero with the “Automate Google Reviews with AI Precision” headline and Get Started Free CTA.",
        width: 1600,
        height: 900,
      },
      {
        src: "/screenshots/choose-review/02-features.jpeg",
        alt: "ChooseReview.com features section — cards for Smart AI Review Generation, Google Business Integration and QR Code Campaigns",
        caption: "Features section — Smart AI Review Generation, Google Business Integration and QR Code Campaigns.",
        width: 1600,
        height: 900,
      },
    ],
    liveUrl: "https://choosereview.com",
    liveLabel: "Website / Preview",
    accessNote:
      "The website is live, but public login/registration is intentionally not enabled yet due to Google policy considerations. It is not a publicly usable SaaS product at this stage.",
    caseStudy: {
      introduction:
        "ChooseReview.com is an ongoing SaaS product that helps local businesses collect more authentic customer reviews. Customers scan a QR code, and a guided AI-assisted flow helps them write a genuinely better review — which then flows towards their Google Business Profile.",
      problem:
        "Small businesses struggle to collect reviews: satisfied customers forget, unhappy ones don't. Generic review requests get ignored, and businesses have no systematic way to improve review quality or volume.",
      objective:
        "Build a lightweight, affordable review-generation workflow — QR-based entry, AI-assisted review writing, and centralised control for the business owner.",
      approach:
        "I designed the product around a simple QR-to-review funnel, integrated the Google Business Profile API for review flow, and built an admin panel where I manage and tune the prompts that guide review writing. Development has been AI-assisted throughout — I plan, prompt, review and refine what the tools generate.",
      features: [
        "QR-code workflow that routes customers to a guided review experience",
        "AI-assisted review generation driven by centrally managed prompts",
        "Google Business Profile integration",
        "Admin prompt management system",
      ],
      challenges:
        "Designing prompts that genuinely help customers express real opinions — without writing fake reviews. Balancing automation with authenticity is the core product challenge.",
      lessons:
        "Prompt quality is a product feature, not a technical detail. Building a SaaS from zero teaches product scoping: every added feature must survive the 'will this ship?' test.",
      statusNote:
        "Completed — the website choosereview.com is live, though public login/registration is intentionally disabled due to strict Google policy considerations. No user metrics are claimed.",
    },
  },
  {
    id: "pastedocs",
    index: "02",
    name: "Paste-Docs",
    tagline: "Offline photo & ID formatter — zero upload",
    status: "Completed",
    type: "Privacy Tool",
    categories: ["Privacy & Client-Side", "Student & Gov"],
    description:
      "A privacy-focused formatter that instantly prepares photos and IDs for admission or government portals — 100% offline, zero server uploads, no account needed.",
    technologies: ["TypeScript", "Offline Processing", "Privacy-first Architecture"],
    contribution: "Complete design and implementation as a finished, working tool.",
    visual: "privacy",
    screenshots: [
      {
        src: "/screenshots/paste-docs/01-home.jpeg",
        alt: "PasteDocs landing page — “Any Document to Any Requirement” headline with the drag-and-drop upload zone and 100% client-side badge",
        caption: "Landing page — “Any Document to Any Requirement” with the upload dropzone and 100% client-side badge.",
        width: 1600,
        height: 900,
      },
      {
        src: "/screenshots/paste-docs/02-upload.jpeg",
        alt: "PasteDocs tool screen — uploaded file list with the requirements text field and Process Now button",
        caption: "Tool screen — uploaded file list, requirements field and the Process Now action.",
        width: 1600,
        height: 900,
      },
      {
        src: "/screenshots/paste-docs/03-processed.jpeg",
        alt: "PasteDocs tool screen — detected requirements shown as chips: JPEG format, max 500 KB, 500x500 px dimensions",
        caption: "Detected requirements — format, size and dimension chips parsed from the pasted rules.",
        width: 1600,
        height: 900,
      },
    ],
    repoUrl: "https://github.com/jayprajapati-dev/paste-docs",
    liveUrl: "https://pastedocs.vercel.app/",
    liveLabel: "Live Demo",
    caseStudy: {
      introduction:
        "Paste-Docs solves a tedious everyday problem: formatting photos and documents to the exact specifications of Indian admission and government portals — entirely in the browser.",
      problem:
        "Every portal demands different photo dimensions, file sizes and formats. Users end up with random online tools that upload their IDs to unknown servers — a real privacy risk for personal documents.",
      objective:
        "Build a zero-upload formatter: paste the rules, get the correctly sized file instantly, and keep the document on the user's device at all times.",
      approach:
        "I kept every processing step client-side and offline: no account, no upload, no server-side storage. The interface follows the 'paste the rules, we do the rest' principle — the user enters portal requirements and the tool outputs a compliant file.",
      features: [
        "Instant photo and ID formatting for portal specifications",
        "100% offline processing — nothing leaves the device",
        "No account or sign-up required",
        "Zero-upload privacy architecture",
      ],
      challenges:
        "Handling varied portal rules (dimensions, compression, formats) with a single simple interface, while guaranteeing that no network request ever carries user data.",
      lessons:
        "Privacy can be the core feature, not a marketing line. Finishing a small tool completely taught me more about shipping than starting five big ones.",
      statusNote: "Completed — live at pastedocs.vercel.app and publicly available on GitHub.",
    },
  },
  {
    id: "auratools",
    index: "03",
    name: "AuraTools",
    tagline: "Free, privacy-first online utilities platform",
    status: "Completed",
    type: "Web Platform",
    categories: ["Privacy & Client-Side", "Full-Stack & SaaS"],
    description:
      "A free, privacy-first, all-in-one online utilities platform — 274+ tools across 13 categories, from PDF and image tools to developer utilities, calculators, SEO tools, AI prompt libraries and file converters. Core tools run entirely in the browser.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Browser Web APIs (Canvas, Web Crypto, Web Workers)",
    ],
    contribution:
      "Product design and implementation — tools, categories, searchable directory and interface.",
    visual: "tools",
    screenshots: [
      {
        src: "/screenshots/aura-tools/1.png",
        alt: "AuraTools landing page — “Every Online Tool You Need, Built for Speed & Privacy” hero with tool search bar and Top Picks",
        caption: "Landing page — “Every Online Tool You Need, Built for Speed & Privacy” hero with live search and Top Picks.",
        width: 1921,
        height: 898,
      },
      {
        src: "/screenshots/aura-tools/2.png",
        alt: "AuraTools Tools Directory — category filter pills and utility cards including Word Counter, JSON Formatter and Password Generator",
        caption: "Tools Directory — category filter pills and quick-launch cards for popular client-side utilities.",
        width: 1921,
        height: 898,
      },
      {
        src: "/screenshots/aura-tools/3.png",
        alt: "AuraTools Browse by Category section — 13 tool suites and 100% In-Browser Privacy, Instant Execution and Dual Currency Engine cards",
        caption: "Browse by Category — 13 specialized tool suites with in-browser WebAssembly privacy and dual currency support.",
        width: 1921,
        height: 898,
      },
      {
        src: "/screenshots/aura-tools/4.png",
        alt: "AuraTools footer — Popular Tools, Categories, Explore & Legal links and 100% Client-Side Privacy badge",
        caption: "Footer navigation — Popular Tools, Categories, Explore & Legal directory with 100% Client-Side Privacy badge.",
        width: 1921,
        height: 898,
      },
      {
        src: "/screenshots/aura-tools/5.png",
        alt: "AuraTools individual tool page — Add PDF Watermark dropzone, usage instructions, key features, FAQs and Related Tools",
        caption: "Individual tool page — Add PDF Watermark with drag-and-drop zone, step-by-step guide, FAQs and related tools.",
        width: 1921,
        height: 3249,
      },
      {
        src: "/screenshots/aura-tools/6.png",
        alt: "AuraTools All Tools directory — search bar, Category Grouped vs Flat Grid (274) toggle and grouped utility cards",
        caption: "All Tools directory — searchable 274-tool catalog with Category Grouped and Flat Grid views.",
        width: 1921,
        height: 898,
      },
    ],
    accessNote:
      "Completed — not publicly hosted yet due to domain/hosting cost and other considerations. This case study documents the platform alongside its real interface screenshots.",
    caseStudy: {
      introduction:
        "AuraTools is a free, privacy-first, all-in-one online utilities platform. It provides 274+ tools across 13 categories — PDF tools, image tools, text & writing, developer utilities, calculators, SEO & web utilities, AI image/video prompts, article & writing prompts, website development prompts, social media tools, file converters and general utilities.",
      problem:
        "Everyday digital chores — converting a file, resizing an image, cleaning text, checking SEO parameters — usually mean juggling scattered websites full of ads, sign-up walls and tools that quietly upload your files to third-party servers.",
      objective:
        "Build one free platform where everyday utilities work instantly in the browser: no account, no uploads, no third-party paid APIs for the core tools.",
      approach:
        "I built AuraTools with React 19, TypeScript, Vite and Tailwind CSS, and kept core processing on the client using browser Web APIs — Canvas for image work, Web Crypto, Web Workers and FileReader for file handling. The platform is organised as a searchable tools directory with category-based browsing, and every tool has its own page with instructions, features, FAQs and related tools. It ships a responsive interface with dark and light themes.",
      features: [
        "274+ tools across 13 categories",
        "Client-side browser processing — files stay on the device",
        "No account required, no third-party paid APIs for core tools",
        "Searchable tools directory with category-based browsing",
        "Individual tool pages with instructions, features and FAQs",
        "Responsive interface with dark and light themes",
      ],
      challenges:
        "Keeping 274+ tools consistent — each with its own page, instructions and behaviour — while staying performant in the browser. Privacy is an architectural constraint, not a checkbox: it means rethinking tools so they never depend on server-side processing.",
      lessons:
        "Browser Web APIs (Canvas, Web Crypto, Web Workers) can replace paid server-side services for most utility tasks. Doing one thing well 274 times requires a disciplined, repeatable tool structure.",
      statusNote:
        "Completed — 274+ tools across 13 categories are built, though not publicly hosted yet due to domain cost and other considerations. No user numbers, traffic, revenue or awards are claimed.",
    },
  },
  {
    id: "metacleanr",
    index: "04",
    name: "Free Metadata Remover",
    tagline: "MetaCleanr — 100% client-side photo & video metadata remover",
    status: "Completed",
    type: "Privacy Tool",
    categories: ["Privacy & Client-Side"],
    description:
      "Remove AI metadata, hidden location data, and camera info from your photos and videos before posting. 100% free, private, and runs entirely in your browser.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Container-level Byte Stripping",
      "Browser File APIs",
    ],
    contribution:
      "Complete product design and client-side implementation — metadata stripping studio, batch ZIP export, guides and FAQ.",
    visual: "privacy",
    screenshots: [
      {
        src: "/screenshots/metacleanr-client-side/1.png",
        alt: "MetaCleanr Free Metadata Remover hero — drag-and-drop studio supporting up to 20 images or videos locally in the browser",
        caption: "Studio hero — drag-and-drop upload for up to 20 images or videos (PNG, JPEG, WebP, GIF, TIFF, HEIC, AVIF, MP4, MOV) with 100% local processing.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/metacleanr-client-side/2.png",
        alt: "MetaCleanr Why Use This Tool section — cards for Remove AI Labels, Protect Your Privacy and Zero Quality Loss",
        caption: "Why Use This Tool — Remove AI Labels, Protect Your Privacy (GPS & camera EXIF), and Zero Quality Loss.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/metacleanr-client-side/3.png",
        alt: "MetaCleanr How It Works section — 3-step workflow: Upload up to 20 files, Clean locally in browser, Download individually or as ZIP",
        caption: "How It Works — 3-step local workflow with batch cleaning and individual or ZIP download.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/metacleanr-client-side/4.png",
        alt: "MetaCleanr Screenshot vs Our Tool comparison — 100% Original Quality, Instant container-level byte stripping and Batch Support",
        caption: "Screenshot vs Our Tool — container-level byte stripping preserves 100% original quality without re-encoding pixels.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/metacleanr-client-side/5.png",
        alt: "MetaCleanr Why Platforms Label AI Content guide — explaining C2PA Content Credentials and IPTC digital source tags",
        caption: "Platform provenance guide — explains C2PA Content Credentials and IPTC tags read by social platforms.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/metacleanr-client-side/6.png",
        alt: "MetaCleanr Frequently Asked Questions — accordion covering batch limits, quality preservation, video support and privacy",
        caption: "Frequently Asked Questions — answers on batch limits (20 files, 50 MB each), video support, and quality preservation.",
        width: 1921,
        height: 852,
      },
    ],
    repoUrl: "https://github.com/jayprajapati-dev/metacleanr-client-side",
    liveUrl: "https://metacleanr-client-side.vercel.app/",
    liveLabel: "Live Demo",
    caseStudy: {
      introduction:
        "Free Metadata Remover (MetaCleanr) is a 100% client-side privacy tool that strips hidden EXIF, GPS location, camera info, and AI provenance metadata (such as C2PA Content Credentials and IPTC tags) from photos and videos directly in the browser.",
      problem:
        "Photos and videos carry invisible metadata — GPS coordinates, device models, edit history, and AI provenance tags — that social platforms scan or expose. Taking a screenshot to strip metadata degrades resolution and re-compresses pixels, while server-based cleaners require uploading private media.",
      objective:
        "Deliver a fast, zero-upload metadata cleaner that removes container-level metadata in the browser with zero quality loss, supporting both images and videos in batches.",
      approach:
        "Built around container-level byte stripping in the browser so pixels are never re-encoded and files never leave the user's device. Supports batch processing up to 20 files (max 50 MB each) across PNG, JPEG, WebP, GIF, TIFF, HEIC, AVIF, MP4 and MOV, with individual or ZIP export.",
      features: [
        "100% client-side processing — files never leave the user's device",
        "Container-level byte stripping with zero pixel re-encoding or quality loss",
        "Removes EXIF, GPS location, camera details, and AI edit-history/C2PA tags",
        "Batch support for up to 20 images or videos (up to 50 MB each) with ZIP export",
        "Supports PNG, JPEG, WebP, GIF, TIFF, HEIC, AVIF, MP4, and MOV",
        "Includes educational guides on C2PA/IPTC provenance and FAQ",
      ],
      challenges:
        "Stripping metadata cleanly across diverse image and video container formats in the browser without re-encoding media streams or degrading visual quality.",
      lessons:
        "Container-level byte manipulation in browser APIs gives users true privacy and lossless speed that screenshot workarounds or server-side tools cannot match.",
      statusNote: "Completed — live at metacleanr-client-side.vercel.app and available on GitHub.",
    },
  },
  {
    id: "pg-manager",
    index: "05",
    name: "PG & Hostel Management SaaS",
    tagline: "Everything in order. Simple records. Clear finances. Better management.",
    status: "Completed",
    type: "SaaS / Full-Stack Web Application",
    categories: ["Full-Stack & SaaS"],
    description:
      "A PG and Hostel Management SaaS designed to help property owners manage their daily operations digitally instead of maintaining scattered registers and spreadsheets. It brings room and bed management, tenant records, rent tracking, security deposits, checkout settlements, expenses and reports into one organized platform.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase Authentication",
      "PostgreSQL + RLS",
      "Firebase Storage",
      "Vercel",
    ],
    contribution:
      "Full-Stack Developer / Project Developer — multi-property schema with Row Level Security, financial workflows, owner dashboard and UI.",
    visual: "property",
    screenshots: [
      {
        src: "/screenshots/pg-manage-ss/ss-desktop.png",
        alt: "PG & Hostel Management SaaS desktop owner dashboard — Deep Teal sidebar navigation, bed occupancy metrics, Today's Tasks and floor-by-floor Bed Overview map",
        caption: "Desktop owner dashboard — multi-property selector, occupancy & pending rent KPIs, Today's Tasks, and floor-by-floor Bed Overview.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/pg-manage-ss/ss-mobile.png",
        alt: "PG & Hostel Management SaaS mobile dashboard view — responsive property switcher, 2x2 occupancy and rent KPI grid, Today's Tasks and bottom navigation bar",
        caption: "Mobile responsive view — compact occupancy & rent KPI grid, Today's Tasks, and bottom navigation bar (Home, Beds, Tenants, Rent, More).",
        width: 520,
        height: 852,
      },
    ],
    repoUrl: "https://github.com/jayprajapati-dev/pg-manager-web",
    liveUrl: "https://havelipgmanager.vercel.app/",
    liveLabel: "Preview",
    accessNote:
      "Completed build — live preview is deployed on Vercel; backend configuration is set up for demonstration rather than commercial public launch.",
    caseStudy: {
      introduction:
        "This PG and Hostel Management SaaS is designed to replace scattered paper registers and spreadsheets with one structured platform. Built around a calm Deep Teal (#134E4A), Warm Sand (#FAF9F6) and Amber (#F59E0B) interface, it keeps daily property operations, tenant stay records and finances clear.",
      problem:
        "PG and hostel owners often manage rooms, bed availability, rent dues, security deposits, expenses and checkout settlements across paper notebooks and disconnected spreadsheets — leading to missed follow-ups, calculation errors and no unified view across properties.",
      objective:
        "Create a multi-property SaaS platform where owners can track rooms, floors and beds, manage tenant stay history, automate monthly rent invoices and deposit settlements, and export clean financial reports.",
      approach:
        "Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui for a responsive desktop, tablet and mobile interface. Authentication and relational data are backed by Supabase Auth and PostgreSQL with Row Level Security (RLS) to isolate property data per owner, paired with Firebase Storage for media/document uploads and Vercel for deployment.",
      features: [
        "Room, floor and bed management with occupancy tracking",
        "Tenant profiles, stay history, monthly rent invoices and payment tracking",
        "Security deposit management, checkout settlement calculations, expense tracking, reports and CSV exports",
        "Multi-property owner dashboard, subscription/trial workflows and Super Admin platform management",
      ],
      challenges:
        "Enforcing strict multi-property data isolation with PostgreSQL Row Level Security (RLS), modelling accurate checkout settlement math (prorated rent, deposit deductions and refunds), and keeping dense financial tables usable on mobile screens.",
      lessons:
        "Designing relational constraints and RLS policies early prevents multi-tenant data leaks. Financial workflows like rent invoices, deposits and checkout settlements require clear state transitions from day one.",
      statusNote:
        "Completed — preview live on Vercel and source code available on GitHub.",
    },
  },
  {
    id: "offline-excel-voice-assistant",
    index: "06",
    name: "Offline Excel Voice Assistant",
    tagline: "Multilingual Offline Excel Query Engine",
    status: "Completed",
    type: "Data Analytics & Python",
    categories: ["Data & AI"],
    description:
      "A 100% offline, privacy-first desktop voice assistant that turns local Excel (.xlsx) files into a smart multilingual Q&A search engine supporting English, Hindi, and Gujarati without cloud APIs.",
    technologies: ["Python", "Pandas", "OpenPyXL", "Vosk STT", "eSpeak-NG", "Tkinter"],
    contribution:
      "Complete desktop application — Excel column-mapping engine, multilingual Vosk STT & offline TTS pipeline, and standalone .exe packaging.",
    visual: "academic",
    screenshots: [
      {
        src: "/screenshots/offline-excel-voice-assistant/1.jpeg",
        alt: "Offline Excel Voice Assistant main window — offline status indicator, loaded qa_data.xlsx database, Hindi voice selector, and spoken Q&A panels",
        caption: "Main desktop interface — 100% offline status, loaded Excel database info, language selector (English/Hindi/Gujarati), and spoken Q&A.",
        width: 1600,
        height: 900,
      },
      {
        src: "/screenshots/offline-excel-voice-assistant/2.png",
        alt: "Offline Excel Voice Assistant Settings dialog — Excel file & sheet selector, Question/Answer column mapping, and fuzzy matching threshold",
        caption: "Settings & Column Mapping — dynamic Excel sheet selection, multi-column Question/Answer mapping, and fuzzy match threshold.",
        width: 478,
        height: 537,
      },
    ],
    repoUrl: "https://github.com/jayprajapati-dev/offline-excel-voice-assistant",
    repoLabel: "View Source / Docs",
    caseStudy: {
      introduction:
        "Offline Excel Voice Assistant is a 100% offline, privacy-first desktop voice assistant that turns local Excel (.xlsx) files into a smart multilingual Q&A search engine supporting English, Hindi, and Gujarati without cloud APIs.",
      problem:
        "Most voice assistants and LLM tools require an internet connection and send sensitive business or personal Excel data to cloud APIs, while rigid local tools lock users into fixed database schemas and fail on regional languages.",
      objective:
        "Build a completely offline, portable Windows desktop engine that works with any Excel file structure and supports English, Hindi, and Gujarati speech recognition and synthesis.",
      approach:
        "Built in Python with Tkinter for the desktop UI, Pandas and OpenPyXL for dynamic Excel parsing, Vosk STT for offline speech-to-text across English, Hindi and Gujarati, eSpeak-NG / pyttsx3 for offline text-to-speech, and difflib fuzzy matching with cross-lingual Intent_ID fallback. Packaged as a standalone Windows .exe via PyInstaller.",
      features: [
        "100% offline speech-to-text (Vosk) and regional text-to-speech (eSpeak-NG / pyttsx3) with zero API costs.",
        "Dynamic Excel column mapping UI to query any custom .xlsx dataset using fuzzy string matching (difflib) and cross-lingual Intent_ID fallback.",
        "Packaged as a portable standalone Windows executable (.exe) via PyInstaller.",
      ],
      challenges:
        "Bundling heavy offline Vosk language models and eSpeak-NG subprocess audio synthesis cleanly into a portable PyInstaller build, while supporting arbitrary Excel column layouts.",
      lessons:
        "Offline-first data tools unlock privacy-sensitive use cases where cloud APIs are a non-starter. Dynamic schema mapping makes a technical Python utility usable by non-technical Excel users.",
      statusNote: "Completed — source code and standalone build documentation available on GitHub.",
    },
  },
  {
    id: "ai-creator-video-engine",
    index: "07",
    name: "AI Creator Video Engine",
    tagline: "Programmatic 9:16 Bilingual Video Generation Engine",
    status: "Completed",
    type: "Full-Stack & Media Automation",
    categories: ["Full-Stack & SaaS", "Data & AI"],
    description:
      "A production-grade, automated 9:16 vertical video engine built with Remotion, React, TypeScript, and Edge TTS that generates technical explainer reels and bilingual storytelling shorts with zero manual timeline editing.",
    technologies: ["Remotion", "React", "TypeScript", "Python", "Edge TTS"],
    contribution:
      "Complete programmatic video pipeline — rigged SVG avatar, Python phonetic speech normalizer, procedural 92 BPM audio engine and Remotion composition.",
    visual: "desktop",
    repoUrl: "https://github.com/jayprajapati-dev/ai-creator-video-engine",
    repoLabel: "View Source / Docs",
    caseStudy: {
      introduction:
        "AI Creator Video Engine is a programmatic 9:16 vertical video generation system built with Remotion, React, TypeScript, Python, and Edge TTS. It turns structured scripts into technical explainer reels and bilingual storytelling shorts without manual timeline editing.",
      problem:
        "Creating consistent technical reels and bilingual shorts manually in video editors is slow, and standard TTS engines mispronounce developer terms like Next.js, Claude 3.5, DeepSeek, or GPT-4o while lacking frame-accurate audio ducking and avatar lip-sync.",
      objective:
        "Automate the full short-form production pipeline — from phonetic text normalization and Edge TTS synthesis to procedural background beats, SFX ducking, and a phoneme-synced SVG creator avatar in Remotion.",
      approach:
        "Combined a Python preprocessing pipeline (phonetic normalizer + Edge TTS + procedural 92 BPM chill-hop beat synthesizer + frame-accurate audio ducking and manifest generation) with a Remotion + React + TypeScript composition featuring a modular rigged SVG avatar.",
      features: [
        "Modular rigged SVG creator avatar with phoneme-synced mouth animations, natural blinking, and contextual arm gestures.",
        "Python phonetic speech normalizer that converts technical terms (Next.js, Claude 3.5, DeepSeek, GPT-4o) so TTS never stutters or misspells words.",
        "Procedural 92 BPM chill-hop beat synthesizer and layered UI sound effects with automated frame-accurate audio ducking and manifest generation.",
      ],
      challenges:
        "Keeping phoneme-level mouth shapes, UI sound effects, and background music ducking tightly synchronized to exact video frames across bilingual scripts.",
      lessons:
        "Generating a deterministic timing manifest in Python before Remotion renders decouples speech/audio synthesis from React frame rendering and keeps renders reproducible.",
      statusNote:
        "Completed — runs locally via Remotion Studio and CLI rendering scripts; full source and documentation available on GitHub.",
    },
  },
  {
    id: "busyque",
    index: "08",
    name: "BusyQue",
    tagline: "Intelligent QR-Powered Queue & Virtual Waiting-List Platform",
    status: "Completed",
    type: "Full-Stack SaaS",
    categories: ["Full-Stack & SaaS"],
    description:
      "A multi-tenant SaaS platform that replaces physical waiting lines with app-free QR check-ins, real-time live token tracking, and a multi-counter operator cockpit for clinics, salons, and service counters.",
    technologies: ["Next.js 16", "React", "TypeScript", "Tailwind CSS", "Supabase PostgreSQL", "Vercel"],
    contribution:
      "Full-stack SaaS architecture — atomic PostgreSQL RPC concurrency locking, Row-Level Security (RLS), operator cockpit, TV display board and subscription engine.",
    visual: "qr",
    liveUrl: "https://busyque.vercel.app",
    liveLabel: "Live Demo",
    accessNote: "Live demo available on Vercel; source repository is private.",
    caseStudy: {
      introduction:
        "BusyQue is a multi-tenant SaaS platform that replaces crowded physical waiting lines with app-free QR check-ins, real-time live token tracking, and a multi-counter operator cockpit built for clinics, salons, and service counters.",
      problem:
        "Walk-in service businesses struggle with chaotic physical queues, manual token slips, and customers crowding reception desks because they have no live visibility into wait times or counter status.",
      objective:
        "Build a zero-app, real-time virtual queue platform with safe multi-tenant data isolation, concurrency-safe token numbering, and commercial subscription management.",
      approach:
        "Built with Next.js 16, React, TypeScript, and Tailwind CSS on Vercel, backed by Supabase PostgreSQL. Atomic PostgreSQL RPCs prevent duplicate token race conditions under concurrent check-ins, while strict Row-Level Security (RLS) isolates each tenant's counters, tokens, and license state.",
      features: [
        "Frictionless app-free QR check-in with dual operation modes (Self-Join & Reception Counter-Only) plus 10-digit mobile number token lookup.",
        "Real-time operator cockpit with 1-tap ticket calling, audio chime alerts, fullscreen TV display board, and print-ready A4 QR poster generation.",
        "Atomic PostgreSQL RPC concurrency locking, strict Supabase Row-Level Security (RLS), and a complete commercial subscription & license engine with a 7-day grace period.",
      ],
      challenges:
        "Preventing race conditions during simultaneous QR check-ins and multi-counter ticket calling, while keeping the live TV display and mobile token tracker responsive in real time.",
      lessons:
        "Moving token sequencing into atomic PostgreSQL RPC functions eliminates concurrency bugs at the database layer instead of patching them in the UI.",
      statusNote: "Completed — live demo deployed at busyque.vercel.app (private repository).",
    },
  },
  {
    id: "mistakemaster",
    index: "09",
    name: "MistakeMaster",
    tagline: "Smart MCQ Practice & Auto-Mastery Learning Platform",
    status: "Completed",
    type: "EdTech & Competitive Exam Prep",
    categories: ["Full-Stack & SaaS", "Student & Gov"],
    description:
      "An intelligent MCQ practice and test management web app built for DDCET, placement prep, and government exam aspirants that tracks accuracy per question and automatically filters out mastered concepts so learners focus only on weak areas.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Supabase"],
    contribution:
      "Full-stack development — bulk MCQ smart parser, Auto-Mastery consecutive-accuracy engine, timed mock test runner and Supabase backend.",
    visual: "academic",
    repoUrl: "https://github.com/jayprajapati-dev/mistakemaster",
    repoLabel: "View Source / Docs",
    caseStudy: {
      introduction:
        "MistakeMaster is an intelligent MCQ practice and test management web application built for DDCET, placement preparation, and government exam aspirants. Instead of repeating already-known questions, it tracks per-question accuracy and filters out mastered concepts so learners focus on weak areas.",
      problem:
        "Competitive exam students waste hours re-solving easy questions in static PDFs and test apps without knowing which specific topics or questions still cause repeated mistakes.",
      objective:
        "Build a fast MCQ practice platform with bulk question importing, automated mastery filtering, and timed mock exams with clear accuracy analytics.",
      approach:
        "Built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui backed by Supabase. Includes a bulk MCQ smart parser for rapid multi-topic question import, an Auto-Mastery engine with Auto and Admin-Review modes, and a timed mock test runner.",
      features: [
        "Bulk MCQ smart parser supporting instant import of hundreds of questions with options, answers, explanations, and multi-level folder/topic tagging.",
        "Consecutive-accuracy tracking and Auto-Mastery engine that moves repeatedly solved questions into a Mastered list (with Auto and Admin-Review modes).",
        "Timed mock tests (Subject-wise, Chapter-wise, Random, and Full Mock) with instant scorecards, accuracy analytics, and weak-topic identification.",
      ],
      challenges:
        "Parsing messy pasted MCQ blocks reliably into structured options, answers, explanations, and nested topic folders while keeping consecutive-accuracy state consistent.",
      lessons:
        "Adaptive filtering turns static question banks into targeted practice; separating mastered items from active review loops saves learners significant prep time.",
      statusNote: "Completed — source code and documentation available on GitHub.",
    },
  },
  {
    id: "pdf-filter-tool",
    index: "10",
    name: "PDF Filter Tool",
    tagline: "Client-Side PDF Table Parser & Interactive Filter Engine",
    status: "Completed",
    type: "Data Analytics & Gov Utility",
    categories: ["Data & AI", "Privacy & Client-Side", "Student & Gov"],
    description:
      "A 100% browser-based data utility that converts static government and institutional PDF tables (merit lists, rank sheets, result PDFs) into searchable, filterable, sortable, and CSV-exportable web tables with zero server uploads.",
    technologies: ["React 18", "TypeScript", "Tailwind CSS v4", "PDF.js (pdfjs-dist)", "Radix UI", "Vite"],
    contribution:
      "Complete client-side implementation — geometric pdfjs-dist table parser, dynamic filter sidebar, URL state encoding and CSV export.",
    visual: "privacy",
    repoUrl: "https://github.com/jayprajapati-dev/PDF-Filter-Tool",
    repoLabel: "View Source / Docs",
    caseStudy: {
      introduction:
        "PDF Filter Tool is a 100% browser-based data utility that converts static government and institutional PDF tables — such as merit lists, rank sheets, and result PDFs — into searchable, filterable, sortable, and CSV-exportable web tables without uploading files to any server.",
      problem:
        "Students and applicants regularly receive hundreds of pages of static PDF merit lists or result tables where finding specific categories, ranks, or cutoffs requires slow manual Ctrl+F searching with no sorting, multi-column filtering, or CSV export.",
      objective:
        "Parse multi-page PDF tables deterministically in the browser using geometric coordinates and turn them into an interactive, privacy-first analytics table.",
      approach:
        "Built with React 18, TypeScript, Tailwind CSS v4, Radix UI, and Vite using pdfjs-dist. The geometric parser detects header anchors, merges multi-line wrapped cells, deduplicates repeated page headers, and builds dynamic filter controls with shareable URL state.",
      features: [
        "Coordinate-based geometric PDF parsing engine (pdfjs-dist) that auto-detects header anchors, handles multi-line wrapped cells, and deduplicates repeated page headers without AI/LLM latency.",
        "Dynamic column role configuration (Filter, Show, Hide, inline rename) with automatic filter-sidebar generation, numeric-aware sorting, and global search.",
        "Shareable URL state encoding (filters, search query, sort order) and one-click CSV export or print-ready view—running 100% client-side for complete data privacy.",
      ],
      challenges:
        "Handling multi-line wrapped cells, inconsistent column spacing, and repeated table headers across dozens of PDF pages purely from geometric text coordinates.",
      lessons:
        "Deterministic geometric parsing via pdfjs-dist is faster, cheaper, and more reliable for structured institutional PDFs than sending documents through LLM pipelines.",
      statusNote: "Completed — source code and documentation available on GitHub.",
    },
  },
  {
    id: "vmp-construction",
    index: "11",
    name: "VMP Construction Management System",
    tagline: "Local-First Construction & Contractor Accounting PWA",
    status: "Completed",
    type: "Full-Stack & Offline PWA",
    categories: ["Full-Stack & SaaS", "Privacy & Client-Side"],
    description:
      "A mobile-first Progressive Web App built for construction contractors and material suppliers to manage workers, daily attendance, multi-site expenses, shop ledgers, and account settlements—with full offline sync, 4-digit PIN security, and multilingual PDF reporting.",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Firebase Firestore",
      "PWA",
      "jsPDF",
    ],
    contribution:
      "Full-stack PWA development — offline-first Firestore/IndexedDB sync, attendance & ledger workflows, PIN lock and multilingual PDF statements.",
    visual: "property",
    accessNote: "Private repository — source code is private; architecture and case study are documented here.",
    caseStudy: {
      introduction:
        "VMP Construction Management System is a mobile-first Progressive Web App built for construction contractors and material suppliers to manage workers, daily attendance, multi-site expenses, shop ledgers, and account settlements — with full offline sync, 4-digit PIN security, and multilingual PDF reporting.",
      problem:
        "Construction contractors and field supervisors work on sites with unreliable internet and shared devices, relying on paper registers for daily wages, overtime, site expenses, and supplier hisab that easily get lost or miscalculated.",
      objective:
        "Deliver an offline-first mobile PWA that records attendance, expenses, and supplier ledgers without connectivity, syncs reliably when online, and generates branded multilingual PDF statements.",
      approach:
        "Built with React 18, TypeScript, Vite, Tailwind CSS, and Zustand, backed by Firebase Firestore with persistent local cache and IndexedDB sync queues. Added a fast 4-digit PIN lock for shared devices and Unicode-compliant jsPDF + autoTable exports in English, Hindi, and Gujarati.",
      features: [
        "Local-first offline architecture using Firebase Firestore persistent local cache and IndexedDB sync queues so field entries work seamlessly without internet access.",
        "Complete contractor operations suite: worker daily wage & attendance tracking (Half-day, Overtime, Leave), site expenses, supplier shop ledgers, and 1-click \"Clear Hisab\" account settlements.",
        "Unicode-compliant branded PDF statement generation (jsPDF + autoTable) with full English, Hindi, and Gujarati localization and a fast 4-digit PIN lock for shared field devices.",
      ],
      challenges:
        "Maintaining deterministic balance and \"Clear Hisab\" settlement calculations across offline IndexedDB queues, and rendering Hindi/Gujarati Unicode scripts cleanly inside jsPDF tables.",
      lessons:
        "Local-first persistence with explicit sync queues makes field software genuinely usable on construction sites where connectivity is intermittent.",
      statusNote: "Completed — private repository; built as a production field accounting PWA.",
    },
  },
  {
    id: "self-push-system",
    index: "12",
    name: "Self-Push System",
    tagline: "Self-Hosted Multi-Domain Web Push Notification Platform",
    status: "Completed",
    type: "Full-Stack SaaS & Backend Infrastructure",
    categories: ["Full-Stack & SaaS"],
    description:
      "A production-ready, self-hosted web push notification engine built with Laravel, MySQL, and Firebase Cloud Messaging (HTTP v1) featuring a multi-website admin dashboard, custom JavaScript SDK, and real-time delivery analytics.",
    technologies: [
      "Laravel (PHP 8.1+)",
      "MySQL",
      "Firebase Cloud Messaging (HTTP v1)",
      "JavaScript SDK",
      "Service Worker",
      "Docker",
    ],
    contribution:
      "Full-stack SaaS & backend infrastructure — Laravel multi-domain API, FCM HTTP v1 delivery engine, sdk.js & Service Worker integration, and campaign analytics.",
    visual: "desktop",
    accessNote: "Private repository — source code is private; architecture and case study are documented here.",
    caseStudy: {
      introduction:
        "Self-Push System is a self-hosted web push notification platform built with Laravel, MySQL, and Firebase Cloud Messaging (HTTP v1). It gives site owners a multi-website admin dashboard, a lightweight JavaScript SDK, and real-time campaign delivery analytics without relying on recurring third-party push SaaS fees.",
      problem:
        "Third-party web push providers lock subscriber lists behind expensive tiers and external data pipelines, while raw FCM setups lack multi-domain key isolation, permission prompt customization, and per-campaign click analytics.",
      objective:
        "Build a self-hosted, multi-domain web push engine with origin-restricted API security, a drop-in sdk.js + Service Worker client, and automated token hygiene.",
      approach:
        "Built on Laravel (PHP 8.1+), MySQL, and Docker using FCM HTTP v1 for delivery. Added site-specific API keys with CORS origin checks, encrypted FCM token storage, a lightweight sdk.js + Service Worker pair, and Laravel cron jobs for token cleanup and deduplication.",
      features: [
        "Multi-domain management with site-specific API keys, origin-restricted CORS security, encrypted FCM token storage, and customizable browser permission prompts.",
        "Lightweight client-side JavaScript SDK (sdk.js) and Service Worker integration for background push delivery with rich icons, banner images, and silent push support.",
        "Real-time campaign tracking (sent, failed, and per-subscriber click tracking) alongside automated Laravel cron jobs for invalid token cleanup and deduplication.",
      ],
      challenges:
        "Securing multi-domain subscriber endpoints with strict CORS and encrypted token storage while keeping sdk.js lightweight and handling FCM invalid-token cleanup cleanly via cron.",
      lessons:
        "Separating origin-validated ingestion from background batch dispatch and scheduled token pruning keeps delivery throughput predictable at scale.",
      statusNote: "Completed — private repository; production-ready self-hosted push notification engine.",
    },
  },
  {
    id: "college-portal",
    index: "13",
    name: "MERN College Academic Portal",
    tagline: "Academic management for a real campus",
    status: "Completed",
    type: "Full-stack Web App",
    categories: ["Full-Stack & SaaS", "Student & Gov"],
    description:
      "A MERN-stack portal that manages college semesters, branches, subjects, assignments and notices in one place.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    contribution: "Full-stack development — API layer, data models and React interface.",
    visual: "academic",
    screenshots: [
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-01-Landing-Home.png",
        alt: "SmartAcademics MERN College Academic Portal landing page — “Modern Academic Platform Built For Daily Campus Workflow” hero and 3-step Academic Explorer",
        caption: "Landing page — SmartAcademics hero with role-based login and 3-step Academic Explorer.",
        width: 1920,
        height: 827,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-02-Landing-Academic-Explorer.png",
        alt: "SmartAcademics Academic Explorer — semester, branch and subject browsing interface",
        caption: "Academic Explorer — browse subjects and study materials by semester and branch.",
        width: 1275,
        height: 871,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-07-Admin-Dashboard.png",
        alt: "SmartAcademics Admin Dashboard — control center for campus operations with student, teacher, HOD and academic unit metrics",
        caption: "Admin Dashboard — campus operations command deck with user and academic unit metrics.",
        width: 1920,
        height: 827,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-08-UserManagement.png",
        alt: "SmartAcademics User Management — role-based accounts for Admin, HOD, Teacher and Student",
        caption: "User Management — role-based account administration for Admin, HOD, Teacher and Student.",
        width: 1920,
        height: 827,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-11-Branches.png",
        alt: "SmartAcademics Branches management — academic departments and branch configuration",
        caption: "Branches — manage academic departments and branch records.",
        width: 1920,
        height: 1329,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-12-Semesters.png",
        alt: "SmartAcademics Semesters management — semester structure and active term setup",
        caption: "Semesters — organize academic terms and semester mappings.",
        width: 1920,
        height: 1139,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-13-Subjects.png",
        alt: "SmartAcademics Subjects management — subject catalog mapped to branches and semesters",
        caption: "Subjects — manage subjects linked to branches, semesters and faculty.",
        width: 1920,
        height: 1131,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-15-Rooms-Management.png",
        alt: "SmartAcademics Rooms Management — classroom and lab allocation",
        caption: "Rooms Management — classroom and lab directory for timetable scheduling.",
        width: 1920,
        height: 950,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-17-Student-Dashboard.png",
        alt: "SmartAcademics Student Dashboard — study materials, unread notices, learning toolkit and update stream",
        caption: "Student Dashboard — study materials, notices, learning toolkit and assignment updates.",
        width: 1920,
        height: 1460,
      },
      {
        src: "/screenshots/MERN-College-Academic-Portal-ss/SS-23-Timetable-Weekly.png",
        alt: "SmartAcademics Weekly Timetable — formatted department timetable grid with lecture slots, faculty codes and rooms",
        caption: "Weekly Timetable — structured department schedule with faculty codes and room assignments.",
        width: 1166,
        height: 829,
      },
    ],
    repoUrl: "https://github.com/jayprajapati-dev/college-academic-portal",
    caseStudy: {
      introduction:
        "A web portal that puts an entire academic structure — branches, semesters, subjects, assignments and notices — into one manageable system for students and staff.",
      problem:
        "Academic information at small colleges is scattered across notice boards, photocopies and WhatsApp groups. Students miss assignments; staff can't track what was issued when.",
      objective:
        "Model the real academic hierarchy (branch → semester → subject → assignment/notice) in a single MERN application.",
      approach:
        "Classic MERN architecture: Express REST API with MongoDB document models mirroring the academic hierarchy, consumed by a React frontend. This was where I consolidated everything the diploma and internship taught me.",
      features: [
        "Branch, semester and subject management",
        "Assignment creation and tracking",
        "Central notice board",
        "REST API with structured data models",
      ],
      challenges:
        "Modelling the nested academic hierarchy so it stays queryable, and keeping the REST API simple enough for a React client to consume cleanly.",
      lessons:
        "Data modelling is 80% of a CRUD product's quality. The internship habits — Git workflow, component structure — transferred directly here.",
      statusNote: "Completed as a working full-stack project, publicly available on GitHub.",
    },
  },
];
