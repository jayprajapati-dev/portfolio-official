import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "choosereview",
    index: "01",
    name: "ChooseReview.com",
    tagline: "AI-powered review generation SaaS",
    status: "Ongoing",
    type: "SaaS Product",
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
        "Ongoing since June 2026. The website choosereview.com is live, but public login/registration is intentionally disabled (Google policy considerations) — not a publicly usable SaaS product yet, and no user metrics are claimed.",
    },
  },
  {
    id: "pastedocs",
    index: "02",
    name: "Paste-Docs",
    tagline: "Offline photo & ID formatter — zero upload",
    status: "Completed",
    type: "Privacy Tool",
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
    status: "Ongoing",
    type: "Web Platform",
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
      "The live URL and a public repository link are not yet confirmed for this page. This case study documents the platform alongside its interface screenshots.",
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
        "Ongoing. The platform provides 274+ tools across 13 categories per its README — no user numbers, traffic, revenue or awards are claimed. The live URL and public repository are not yet linked on this page.",
    },
  },
  {
    id: "metacleanr",
    index: "04",
    name: "Free Metadata Remover",
    tagline: "MetaCleanr — 100% client-side photo & video metadata remover",
    status: "Completed",
    type: "Privacy Tool",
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
    id: "haveli",
    index: "05",
    name: "Haveli",
    tagline: "Everything in order. Simple records. Clear finances. Better management.",
    status: "In Development",
    type: "SaaS / Full-Stack Web Application",
    description:
      "Haveli is a PG and Hostel Management SaaS designed to help property owners manage their daily operations digitally instead of maintaining scattered registers and spreadsheets. It brings room and bed management, tenant records, rent tracking, security deposits, checkout settlements, expenses and reports into one organized platform.",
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
        alt: "Haveli desktop owner dashboard — Deep Teal sidebar navigation, bed occupancy metrics, Today's Tasks and floor-by-floor Bed Overview map",
        caption: "Desktop owner dashboard — multi-property selector, occupancy & pending rent KPIs, Today's Tasks, and floor-by-floor Bed Overview.",
        width: 1921,
        height: 852,
      },
      {
        src: "/screenshots/pg-manage-ss/ss-mobile.png",
        alt: "Haveli mobile dashboard view — responsive property switcher, 2x2 occupancy and rent KPI grid, Today's Tasks and bottom navigation bar",
        caption: "Mobile responsive view — compact occupancy & rent KPI grid, Today's Tasks, and bottom navigation bar (Home, Beds, Tenants, Rent, More).",
        width: 520,
        height: 852,
      },
    ],
    repoUrl: "https://github.com/jayprajapati-dev/pg-manager-web",
    liveUrl: "https://havelipgmanager.vercel.app/",
    liveLabel: "Preview",
    accessNote:
      "In Development — Haveli is currently under active development and backend deployment/configuration is still being finalised. It is not publicly launched as a commercial SaaS yet.",
    caseStudy: {
      introduction:
        "Haveli is a PG and Hostel Management SaaS designed to replace scattered paper registers and spreadsheets with one structured platform. Built around Haveli's calm brand identity (Deep Teal #134E4A, Warm Sand #FAF9F6, Amber #F59E0B, Plus Jakarta Sans & Inter), it keeps daily property operations, tenant stay records and finances clear.",
      problem:
        "PG and hostel owners often manage rooms, bed availability, rent dues, security deposits, expenses and checkout settlements across paper notebooks and disconnected spreadsheets — leading to missed follow-ups, calculation errors and no unified view across properties.",
      objective:
        "Create a multi-property SaaS platform where owners can track rooms, floors and beds, manage tenant stay history, automate monthly rent invoices and deposit settlements, and export clean financial reports.",
      approach:
        "Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui for a responsive desktop, tablet and mobile interface. Authentication and relational data are backed by Supabase Auth and PostgreSQL with Row Level Security (RLS) to isolate property data per owner, paired with Firebase Storage for media/document uploads and Vercel for deployment.",
      features: [
        "Implemented core: Room, floor and bed management with occupancy tracking",
        "Implemented core: Tenant profiles, stay history, monthly rent invoices and payment tracking",
        "Implemented core: Security deposit management, checkout settlement calculations, expense tracking, reports and CSV exports",
        "Implemented core: Multi-property owner dashboard, subscription/trial workflows and Super Admin platform management",
        "In progress: Final backend deployment, environment configuration and production hardening before any public launch",
      ],
      challenges:
        "Enforcing strict multi-property data isolation with PostgreSQL Row Level Security (RLS), modelling accurate checkout settlement math (prorated rent, deposit deductions and refunds), and keeping dense financial tables usable on mobile screens.",
      lessons:
        "Designing relational constraints and RLS policies early prevents multi-tenant data leaks. Financial workflows like rent invoices, deposits and checkout settlements require clear state transitions from day one.",
      statusNote:
        "In Development — active SaaS Project / Full-Stack Development build. Backend deployment and configuration are still pending; not publicly launched and no customer, revenue or performance metrics are claimed.",
    },
  },
  {
    id: "offline-excel-voice-assistant",
    index: "06",
    name: "Offline Excel Voice Assistant",
    tagline: "Multilingual offline voice query engine for local Excel files",
    status: "Completed",
    type: "Data Analytics & Python",
    description:
      "A 100% offline, AI-powered multilingual voice assistant in Python that lets you ask spoken questions in English, Hindi, or Gujarati and get spoken answers directly from local Excel (.xlsx) files — zero internet or cloud APIs required.",
    technologies: [
      "Python 3.12",
      "pandas + openpyxl",
      "Vosk (Offline STT)",
      "eSpeak-NG / pyttsx3",
      "Tkinter",
      "PyInstaller",
    ],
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
    caseStudy: {
      introduction:
        "Offline Excel Voice Assistant is a 100% offline, multilingual voice-driven query engine for local Excel (.xlsx) files. Users can speak questions in English, Hindi, or Gujarati, and the application searches their Excel dataset locally and speaks the matched answer back using offline TTS.",
      problem:
        "Most voice assistants and LLM tools require an internet connection and send sensitive business or personal Excel data to cloud APIs, while rigid local tools lock users into fixed database schemas and fail on regional languages.",
      objective:
        "Build a completely offline, portable Windows desktop engine that works with any Excel file structure and supports English, Hindi, and Gujarati speech recognition and synthesis.",
      approach:
        "Built in Python 3.12 with Tkinter for the desktop UI, pandas and openpyxl for dynamic Excel parsing, Vosk for offline speech-to-text across English, Hindi and Gujarati, pyttsx3/eSpeak-NG for offline text-to-speech, and difflib fuzzy matching with Intent_ID cross-lingual fallback. Packaged with PyInstaller into a standalone executable.",
      features: [
        "100% offline speech recognition (Vosk) and text-to-speech (pyttsx3 + bundled eSpeak-NG)",
        "Works directly on user-provided Excel (.xlsx) files with pandas & openpyxl",
        "Dynamic Settings UI to auto-detect or manually map multiple Question & Answer columns",
        "Cross-lingual Intent_ID fallback matching across English, Hindi, and Gujarati",
        "Configurable fuzzy matching threshold and TTS speaking rate",
        "Packaged with PyInstaller as a portable standalone Windows .exe",
      ],
      challenges:
        "Bundling heavy offline Vosk language models and eSpeak-NG subprocess audio synthesis cleanly into a portable PyInstaller build, while supporting arbitrary Excel column layouts.",
      lessons:
        "Offline-first data tools unlock privacy-sensitive use cases where cloud APIs are a non-starter. Dynamic schema mapping makes a technical Python utility usable by non-technical Excel users.",
      statusNote: "Completed — source code and standalone build documentation available on GitHub.",
    },
  },
  {
    id: "college-portal",
    index: "07",
    name: "MERN College Academic Portal",
    tagline: "Academic management for a real campus",
    status: "Completed",
    type: "Full-stack Web App",
    description:
      "A MERN-stack portal that manages college semesters, branches, subjects, assignments and notices in one place.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    contribution: "Full-stack development — API layer, data models and React interface.",
    visual: "academic",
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
