export type ProjectCategory =
  | "All"
  | "Full-Stack & Web"
  | "Blockchain & Web3"
  | "AI & ML"
  | "DSA & Algorithms";

export interface ProjectItem {
  id: string;
  title: string;
  repoName?: string;
  category: Exclude<ProjectCategory, "All">;
  tag: string;
  accent: "--color-violet" | "--color-coral" | "--color-cyan" | "--color-gold" | "--color-accent";
  rotate: string;
  summary: string;
  description: string;
  languages: string[];
  repoUrl?: string;
  liveUrl?: string;
  extraUrl?: { label: string; url: string };
  featured?: boolean;
  isFork?: boolean;
}

export const GITHUB_PROFILE = {
  username: "syedareeb06",
  url: "https://github.com/syedareeb06",
  publicReposCount: 21,
  liveDeploymentsCount: 17,
  languagesCount: 12,
};

/**
 * Every language detected across https://github.com/syedareeb06 repositories
 * plus core systems/academic languages used across projects.
 */
export const GITHUB_LANGUAGES: Array<{
  name: string;
  source: "GitHub" | "Core";
  accent: string;
  tilt: string;
}> = [
  { name: "TypeScript", source: "GitHub", accent: "--color-cyan", tilt: "-rotate-2" },
  { name: "JavaScript", source: "GitHub", accent: "--color-gold", tilt: "rotate-2" },
  { name: "HTML", source: "GitHub", accent: "--color-coral", tilt: "-rotate-1" },
  { name: "CSS", source: "GitHub", accent: "--color-violet", tilt: "rotate-2" },
  { name: "Python", source: "GitHub", accent: "--color-accent", tilt: "-rotate-2" },
  { name: "Solidity", source: "GitHub", accent: "--color-violet", tilt: "rotate-1" },
  { name: "PLpgSQL", source: "GitHub", accent: "--color-cyan", tilt: "-rotate-2" },
  { name: "Rust", source: "GitHub", accent: "--color-coral", tilt: "rotate-2" },
  { name: "Shell", source: "GitHub", accent: "--color-accent", tilt: "-rotate-1" },
  { name: "Nix", source: "GitHub", accent: "--color-cyan", tilt: "rotate-2" },
  { name: "Batchfile", source: "GitHub", accent: "--color-gold", tilt: "-rotate-2" },
  { name: "Inno Setup", source: "GitHub", accent: "--color-coral", tilt: "rotate-1" },
  { name: "C", source: "Core", accent: "--color-violet", tilt: "-rotate-1" },
  { name: "C++", source: "Core", accent: "--color-cyan", tilt: "rotate-2" },
  { name: "SQL", source: "Core", accent: "--color-accent", tilt: "-rotate-2" },
  { name: "8086 Assembly", source: "Core", accent: "--color-gold", tilt: "rotate-1" },
];

export const FRAMEWORKS_AND_TOOLS: Array<{
  name: string;
  accent: string;
  tilt: string;
}> = [
  { name: "React & Next.js", accent: "--color-cyan", tilt: "-rotate-2" },
  { name: "Tailwind CSS", accent: "--color-accent", tilt: "rotate-2" },
  { name: "Vite", accent: "--color-violet", tilt: "-rotate-1" },
  { name: "FastAPI & Streamlit", accent: "--color-coral", tilt: "rotate-2" },
  { name: "PostgreSQL & Supabase", accent: "--color-accent", tilt: "-rotate-2" },
  { name: "Firebase & Genkit", accent: "--color-gold", tilt: "rotate-1" },
  { name: "Gemini · Groq · Llama Vision", accent: "--color-violet", tilt: "-rotate-2" },
  { name: "Hugging Face · OpenCV · YOLO", accent: "--color-coral", tilt: "rotate-2" },
  { name: "Solana · Ethereum · Web3", accent: "--color-cyan", tilt: "-rotate-1" },
  { name: "PyQt6 & Tkinter", accent: "--color-gold", tilt: "rotate-2" },
  { name: "GSAP & Lenis", accent: "--color-accent", tilt: "-rotate-2" },
  { name: "Git · GitHub · Kaggle", accent: "--color-violet", tilt: "rotate-1" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "portfolio",
    title: "Developer Portfolio",
    repoName: "Portfolio",
    category: "Full-Stack & Web",
    tag: "React · WebGL2 · ReactBits",
    accent: "--color-accent",
    rotate: "-rotate-1",
    featured: true,
    summary:
      "Interactive developer portfolio with ReactBits WebGL2 animations (CrystalizedBall, DotField, SwarmCursor) and all GitHub repos & languages.",
    description:
      "Built with React 19, TypeScript, Tailwind CSS v4, OGL, Motion, GSAP, and Lenis. Features an interactive WebGL2 DotField background, crackling CrystalizedBall orb, fluid SwarmCursor + custom dot-and-ring cursor, and a filterable catalog of all GitHub repositories.",
    languages: ["TypeScript", "CSS", "HTML", "JavaScript"],
    repoUrl: "https://github.com/syedareeb06/Portfolio",
    liveUrl: "https://syedareeb06.github.io/Portfolio/",
  },
  {
    id: "shop-management",
    title: "ShopKhata (ShopFlow Pro)",
    repoName: "Shop_Management",
    category: "Full-Stack & Web",
    tag: "Full-Stack SaaS · PWA",
    accent: "--color-accent",
    rotate: "-rotate-1",
    featured: true,
    summary:
      "Digital operating system for small dairies & general stores with milk sheets, udhaar credit ledgers, billing, salaries, and inventory.",
    description:
      "Full-stack PWA built with React, TypeScript, Tailwind CSS, Vite, and PostgreSQL (Supabase/PLpgSQL) to replace paper registers for neighborhood dairies and general stores — supporting daily milk charts, customer credit (udhaar) ledgers, monthly billing, staff salaries, inventory, and reports.",
    languages: ["TypeScript", "CSS", "PLpgSQL", "JavaScript", "HTML"],
    repoUrl: "https://github.com/syedareeb06/Shop_Management",
    liveUrl: "https://shopkhatamilk.vercel.app",
  },
  {
    id: "pharmatrace",
    title: "PharmaTrace",
    repoName: "PharmaTrace-using-blockchain",
    category: "Blockchain & Web3",
    tag: "Solana · Next.js",
    accent: "--color-violet",
    rotate: "rotate-1",
    featured: true,
    isFork: true,
    summary:
      "Blockchain-based pharmaceutical supply chain traceability platform built with Next.js, TypeScript, Solana (Rust), and Supabase.",
    description:
      "Pharmaceutical supply chain traceability platform tracking batches from manufacturer to pharmacy on Solana using Next.js, TypeScript, Rust smart contracts, Supabase, Tailwind CSS, and Radix UI.",
    languages: ["TypeScript", "Rust", "JavaScript", "CSS", "Shell"],
    repoUrl: "https://github.com/syedareeb06/PharmaTrace-using-blockchain",
    liveUrl: "https://pharma-trace.vercel.app",
  },
  {
    id: "smart-food-safety",
    title: "SnackScan — Smart Food Safety",
    repoName: "Smart-Food-Safety-App",
    category: "AI & ML",
    tag: "Gemini OCR · Genkit",
    accent: "--color-coral",
    rotate: "-rotate-1",
    featured: true,
    isFork: true,
    summary:
      "AI food label scanner using Gemini OCR and Genkit to evaluate packaged ingredients against personal health conditions.",
    description:
      "AI-driven web app built with Next.js, TypeScript, Tailwind CSS, Firebase, Gemini OCR, and Genkit. Scans packaged food labels and evaluates ingredients against user health profiles (diabetes, blood pressure, allergies) with Safe / Moderate / Not Safe verdicts.",
    languages: ["TypeScript", "CSS", "Nix", "JavaScript"],
    repoUrl: "https://github.com/syedareeb06/Smart-Food-Safety-App",
    liveUrl: "https://snack-scan.vercel.app",
  },
  {
    id: "plant-disease-detect",
    title: "Leaf Disease Detection",
    repoName: "plant-diseases-detect",
    category: "AI & ML",
    tag: "FastAPI · Llama Vision",
    accent: "--color-cyan",
    rotate: "rotate-1",
    featured: true,
    isFork: true,
    summary:
      "AI plant leaf disease diagnosis system with FastAPI + Streamlit powered by Meta Llama Vision via Groq.",
    description:
      "Dual-interface agricultural AI system with a FastAPI backend and Streamlit UI. Integrates Llama Vision via Groq to identify 500+ plant diseases, assess severity, and provide treatment recommendations.",
    languages: ["Python"],
    repoUrl: "https://github.com/syedareeb06/plant-diseases-detect",
    liveUrl: "https://leaf-diseases-detect5.streamlit.app",
  },
  {
    id: "release-guard",
    title: "ReleaseGuard — Supply Chain Monitor",
    repoName: "software-supply-chain-monitor",
    category: "Blockchain & Web3",
    tag: "Solidity · ECDSA",
    accent: "--color-violet",
    rotate: "-rotate-1",
    featured: true,
    summary:
      "Software supply-chain integrity ledger requiring K-of-N maintainer ECDSA signatures, SBOM Merkle roots, and build attestations.",
    description:
      "Browser-run Solidity & Web3 integrity ledger where releases publish only after K-of-N maintainers sign the artifact hash, commit, and SBOM Merkle root verified via ecrecover.",
    languages: ["JavaScript", "Solidity", "CSS", "HTML"],
    repoUrl: "https://github.com/syedareeb06/software-supply-chain-monitor",
    liveUrl: "https://syedareeb06.github.io/software-supply-chain-monitor/",
  },
  {
    id: "project-jarvis",
    title: "JARVIS AI Assistant",
    repoName: "Project_JARVIS",
    category: "AI & ML",
    tag: "Python · PyQt6 · Groq",
    accent: "--color-gold",
    rotate: "rotate-1",
    featured: true,
    isFork: true,
    summary:
      "Modular voice-controlled AI desktop assistant with a PyQt6 Arc Reactor HUD, Groq LLM, YOLO vision, and Gemini Live.",
    description:
      "Voice and text AI assistant built with Python and PyQt6 featuring an animated HUD, speech recognition/TTS, Groq LLM inference, YOLO real-time object detection, WhatsApp/email automation, and Gemini Live support.",
    languages: ["Python"],
    repoUrl: "https://github.com/syedareeb06/Project_JARVIS",
  },
  {
    id: "project-ledger",
    title: "ProjectLedger — Inter-College Verification",
    repoName: "inter-college-project-verification",
    category: "Blockchain & Web3",
    tag: "Solidity · MinHash",
    accent: "--color-cyan",
    rotate: "-rotate-1",
    summary:
      "Consortium blockchain for inter-college final-year project verification with MinHash near-duplicate detection and printable certificates.",
    description:
      "Multi-college consortium ledger where final-year projects become verified when K-of-N colleges endorse them, scanning SHA-256 & 128-byte MinHash fingerprints across institutions to prevent duplicate submissions.",
    languages: ["JavaScript", "CSS", "Solidity", "HTML"],
    repoUrl: "https://github.com/syedareeb06/inter-college-project-verification",
    liveUrl: "https://syedareeb06.github.io/inter-college-project-verification/",
  },
  {
    id: "gigsafe",
    title: "GigSafe — Freelance Escrow",
    repoName: "freelance-payment-escrow",
    category: "Blockchain & Web3",
    tag: "Solidity · Escrow",
    accent: "--color-accent",
    rotate: "rotate-1",
    summary:
      "Smart-contract freelance payment escrow with SHA-256 deliverable proofs, timed auto-release, and 2-of-3 arbiter resolution.",
    description:
      "Decentralized escrow where clients lock milestone budgets on-chain, freelancers commit SHA-256 deliverable hashes, payments auto-release after deadlines, and 3 arbiters settle disputes.",
    languages: ["JavaScript", "Solidity", "CSS", "HTML"],
    repoUrl: "https://github.com/syedareeb06/freelance-payment-escrow",
    liveUrl: "https://syedareeb06.github.io/freelance-payment-escrow/",
  },
  {
    id: "custody-chain",
    title: "CustodyChain — Evidence Integrity",
    repoName: "digital-evidence-integrity",
    category: "Blockchain & Web3",
    tag: "Solidity · SHA3-256",
    accent: "--color-coral",
    rotate: "-rotate-1",
    summary:
      "Blockchain chain-of-custody register for police, labs, and courts with SHA-256/SHA3-256 verification and tamper alarms.",
    description:
      "Digital evidence register fingerprinting files with SHA-256 and SHA3-256. Every agency hand-over requires the receiver to re-hash its copy, recording immutable tamper alarms if mismatched.",
    languages: ["JavaScript", "CSS", "Solidity", "HTML"],
    repoUrl: "https://github.com/syedareeb06/digital-evidence-integrity",
    liveUrl: "https://syedareeb06.github.io/digital-evidence-integrity/",
  },
  {
    id: "bounty-chain",
    title: "BountyChain — Bug Bounty Platform",
    repoName: "bug-bounty-disclosure-platform",
    category: "Blockchain & Web3",
    tag: "Solidity · AES + RSA",
    accent: "--color-violet",
    rotate: "rotate-1",
    summary:
      "Responsible disclosure platform with escrowed rewards, hybrid AES-256-GCM/RSA-OAEP encrypted reports, and arbiter payouts.",
    description:
      "Enables companies to escrow tiered bug bounty rewards while researchers commit timestamped SHA-256 hashes of encrypted vulnerability reports, backed by neutral arbiter enforcement.",
    languages: ["JavaScript", "Solidity", "CSS", "HTML"],
    repoUrl: "https://github.com/syedareeb06/bug-bounty-disclosure-platform",
    liveUrl: "https://syedareeb06.github.io/bug-bounty-disclosure-platform/",
  },
  {
    id: "model-passport",
    title: "ModelPassport — AI Provenance",
    repoName: "ai-model-provenance-registry",
    category: "Blockchain & Web3",
    tag: "Solidity · Merkle",
    accent: "--color-cyan",
    rotate: "-rotate-1",
    summary:
      "Consortium blockchain assigning AI models verifiable passports with dataset Merkle roots, lineage tracking, and ECDSA signatures.",
    description:
      "Records dataset chunk Merkle roots, fine-tuning parent lineage, and developer ECDSA weight signatures on-chain so teams can audit model provenance and trace unsafe derivatives.",
    languages: ["JavaScript", "CSS", "Solidity", "HTML"],
    repoUrl: "https://github.com/syedareeb06/ai-model-provenance-registry",
    liveUrl: "https://syedareeb06.github.io/ai-model-provenance-registry/",
  },
  {
    id: "true-frame",
    title: "TrueFrame — Media Authenticity",
    repoName: "media-authenticity-registry",
    category: "Blockchain & Web3",
    tag: "Solidity · dHash",
    accent: "--color-gold",
    rotate: "rotate-1",
    summary:
      "Deepfake-proof media registry pairing SHA3-256 cryptographic hashes, 64-bit perceptual dHash, and publisher ECDSA signatures.",
    description:
      "Allows admitted news publishers to sign and anchor original image hashes and perceptual dHashes on-chain so anyone can verify whether an image is original, edited, or unverified.",
    languages: ["JavaScript", "CSS", "Solidity", "HTML"],
    repoUrl: "https://github.com/syedareeb06/media-authenticity-registry",
    liveUrl: "https://syedareeb06.github.io/media-authenticity-registry/",
  },
  {
    id: "exam-shield",
    title: "ExamShield — Leak-Proof Exams",
    repoName: "leak-proof-exam-paper",
    category: "Blockchain & Web3",
    tag: "Solidity · Shamir SSS",
    accent: "--color-coral",
    rotate: "-rotate-1",
    summary:
      "Time-locked exam paper distribution using AES-256-GCM, 2-of-3 Shamir's Secret Sharing, and centre-level invisible watermarks.",
    description:
      "Encrypts question papers until exam start time, splits keys across 3 custodians via Shamir's Secret Sharing enforced by smart contract timestamps, and embeds centre-specific watermarks.",
    languages: ["JavaScript", "CSS", "Solidity", "HTML"],
    repoUrl: "https://github.com/syedareeb06/leak-proof-exam-paper",
    liveUrl: "https://syedareeb06.github.io/leak-proof-exam-paper/",
  },
  {
    id: "saa-aquatic-v2",
    title: "SAA Aquatic World (Updated)",
    repoName: "fish-site-updated",
    category: "Full-Stack & Web",
    tag: "Business Website · v2",
    accent: "--color-gold",
    rotate: "rotate-1",
    summary:
      "Updated website for my family's aquarium and pet-supply store showcasing live fish, filters, medicines, and care products.",
    description:
      "Refreshed responsive storefront built with HTML, CSS, and JavaScript for SAA Aquatic World, featuring product showcases for ornamental fish, aquarium filters, food, and grooming supplies.",
    languages: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/syedareeb06/fish-site-updated",
    liveUrl: "https://syedareeb06.github.io/fish-site-updated/",
  },
  {
    id: "saa-aquatic-v1",
    title: "SAA Aquatic World (Original)",
    repoName: "projec-fish-selling.github.io",
    category: "Full-Stack & Web",
    tag: "Business Website · v1",
    accent: "--color-cyan",
    rotate: "-rotate-1",
    summary:
      "First-generation web catalog for SAA Aquatic World built with pure HTML, CSS, and JavaScript.",
    description:
      "Initial responsive website built for SAA Aquatic World to present aquarium fish species, tanks, food, and pet accessories online.",
    languages: ["CSS", "HTML", "JavaScript"],
    repoUrl: "https://github.com/syedareeb06/projec-fish-selling.github.io",
    liveUrl: "https://syedareeb06.github.io/projec-fish-selling.github.io/",
  },
  {
    id: "candidate-elimination",
    title: "Candidate Elimination Algorithm Tool",
    repoName: "candidate-elimination-algorithm",
    category: "AI & ML",
    tag: "Python · Tkinter ML",
    accent: "--color-accent",
    rotate: "rotate-1",
    isFork: true,
    summary:
      "Python Tkinter desktop GUI implementing the Candidate Elimination concept-learning algorithm on CSV datasets.",
    description:
      "Interactive ML teaching & analysis tool that loads CSV datasets, maintains Specific (S) and General (G) hypothesis boundaries, checks consistency, and exports learning histories (packaged with Inno Setup & Batch scripts).",
    languages: ["Python", "Inno Setup", "Batchfile"],
    repoUrl: "https://github.com/syedareeb06/candidate-elimination-algorithm",
  },
  {
    id: "portfolio-sixth",
    title: "3D & GSAP Interactive Portfolio",
    repoName: "Portfolio-Sixth",
    category: "Full-Stack & Web",
    tag: "React · Three.js · GSAP",
    accent: "--color-violet",
    rotate: "-rotate-1",
    isFork: true,
    summary:
      "Open-source interactive 3D portfolio exploration built with React, TypeScript, GSAP, Three.js, and WebGL.",
    description:
      "Forked and customized interactive portfolio experiment utilizing React, TypeScript, CSS, GSAP animations, and Three.js / WebGL scenes.",
    languages: ["TypeScript", "CSS", "JavaScript", "HTML"],
    repoUrl: "https://github.com/syedareeb06/Portfolio-Sixth",
    liveUrl: "https://huzaif-ahmed-portfolio-sixth.vercel.app",
  },
  {
    id: "sequential-search-ada",
    title: "Sequential Search Visualizer (ADA)",
    repoName: "syedareeb06-Sequential-Search-for-ADA",
    category: "DSA & Algorithms",
    tag: "HTML · Algorithms",
    accent: "--color-coral",
    rotate: "rotate-1",
    summary:
      "Interactive Analysis & Design of Algorithms (ADA) sequential search step-by-step visualization.",
    description:
      "Single-page interactive algorithm visualizer demonstrating linear/sequential search comparisons and step progression for Analysis & Design of Algorithms coursework.",
    languages: ["HTML"],
    repoUrl: "https://github.com/syedareeb06/syedareeb06-Sequential-Search-for-ADA",
    liveUrl: "https://syedareeb06.github.io/syedareeb06-Sequential-Search-for-ADA/",
  },
  {
    id: "dsa-binary-search",
    title: "DSA Binary Search Project",
    repoName: "DSA-Binary-Search-Project",
    category: "DSA & Algorithms",
    tag: "JavaScript · DSA",
    accent: "--color-cyan",
    rotate: "-rotate-1",
    summary:
      "Interactive Data Structures & Algorithms binary search visual demonstration built with HTML, CSS, and JavaScript.",
    description:
      "Visualizes binary search partitioning, mid-point checks, and search space narrowing interactively in the browser.",
    languages: ["JavaScript", "CSS", "HTML"],
    repoUrl: "https://github.com/syedareeb06/DSA-Binary-Search-Project",
    liveUrl: "https://syedareeb06.github.io/DSA-Binary-Search-Project/",
  },
  {
    id: "binary-search-tree",
    title: "Binary Search Tree Visualizer",
    repoName: "binary-search",
    category: "DSA & Algorithms",
    tag: "JavaScript · Trees",
    accent: "--color-gold",
    rotate: "rotate-1",
    summary:
      "Interactive binary tree & binary search representation visualizer built with HTML, CSS, and JavaScript.",
    description:
      "Demonstrates how binary trees and binary search operate with live node examples, originally prototyped on CodePen and published via GitHub Pages.",
    languages: ["JavaScript", "CSS", "HTML"],
    repoUrl: "https://github.com/syedareeb06/binary-search",
    liveUrl: "https://syedareeb06.github.io/binary-search/",
    extraUrl: {
      label: "CodePen",
      url: "https://codepen.io/syed_areeb_06/pen/VYZMyjN",
    },
  },
  {
    id: "farm-management-dbms",
    title: "Farm Management System",
    category: "Full-Stack & Web",
    tag: "DBMS Mini Project",
    accent: "--color-accent",
    rotate: "-rotate-1",
    summary:
      "Multi-table relational DBMS schema covering Farmers, Farms, Crops, Weather, Pest Management, Market Prices & Irrigation.",
    description:
      "Relational database mini-project covering Farmers, Farms, Crops, Activities, Weather, Crop Rotation, Pest Management, Market Prices, and Irrigation Schedule, populated with 50 India-specific records per table for realistic analytical querying.",
    languages: ["SQL"],
  },
];
