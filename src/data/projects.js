import mediKioskImg from '../assets/medikiosk-preview.jpg'
import kitkinImg from '../assets/kitkin-preview.jpg'
import geoFitHeroImg from '../assets/geofitwars/hero.jpg'
import geoFitAppImg from '../assets/geofitwars/app-screenshot.jpg'
import swiftLetterHomeImg from '../assets/swiftletter/home.jpg'
import swiftLetterReaderImg from '../assets/swiftletter/reader.jpg'
import swiftLetterActivityImg from '../assets/swiftletter/activity.jpg'
import simpleNotesImg from '../assets/simplenotes.png'
import emailImg from '../assets/email.jpg'
import funkymanImg from '../assets/funkyman.png'
import dinoImg from '../assets/dinogame.avif'

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ai-healthcare', label: 'AI & Health' },
  { id: 'ios-product', label: 'iOS & Product' },
  { id: 'web-java', label: 'Web & Java' },
]

export const PROJECTS = [
  {
    id: 'medikiosk',
    title: 'MediKiosk',
    category: 'AI-Powered Healthcare Technology',
    badge: 'SIH 2026 Finalist',
    achievementDetail: 'Team ZeroErrorUnit · Problem Statement #26047 · Smart India Hackathon 2026 Finalist',
    tagline: 'Local-first clinical intake & multilingual voice assistance',
    featured: true,
    filterTags: ['ai-healthcare'],
    image: mediKioskImg,
    imageAlt: 'MediKiosk clinical touchscreen preview showing multilingual voice intake, vitals, and triage summary',
    imageCaption: 'Concept interface preview illustrating MediKiosk’s voice intake, vitals, and structured report workflow.',
    shortDescription:
      'An AI-powered hospital patient intake and clinical assistance system that streamlines registration, medical history collection, and preliminary clinical reporting.',
    cardHighlights: [
      'Voice intake supporting Hindi, English, and Hinglish',
      'Adaptive follow-up questioning with vitals integration',
      'Local-first LLM & OCR pipeline for privacy and cost efficiency',
    ],
    overview:
      'MediKiosk streamlines hospital front-desk intake by guiding patients through structured registration, symptom reporting, and medical history collection before they meet a clinician. Built on a local-first AI stack, it keeps sensitive healthcare workflows fast, private, and cost-efficient.',
    problemStatement:
      'Busy hospitals face long patient queues, language barriers, and repetitive manual data entry during registration and initial history-taking. Clinicians spend valuable time capturing baseline information instead of focusing on diagnosis and care.',
    contribution:
      'Contributed to the AI/ML and backend engineering architecture—connecting conversational intake flows, multilingual speech transcription, document OCR extraction, structured data persistence, and automated preliminary clinical report generation.',
    features: [
      'AI-powered conversational patient intake.',
      'Voice-based patient interaction supporting Hindi, English, and Hinglish.',
      'Automated collection of patient information, symptoms, and medical history.',
      'Adaptive questioning based on patient responses.',
      'Integration of medical vitals and patient information.',
      'AI-assisted medical information extraction and report generation.',
      'Local-first architecture designed with privacy and cost efficiency in mind.',
      'Helps reduce administrative workload and improve hospital workflow efficiency.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Ollama',
      'Qwen',
      'MedGemma',
      'Faster-Whisper',
      'PaddleOCR',
      'Prisma',
    ],
    githubUrl: 'https://github.com/omdev009mishra/medikiosk-ai-clinical-history-platform',
    liveUrl: 'https://medikiosk-ai-clinical-history-platf.vercel.app',
  },
  {
    id: 'kitkin',
    title: 'Kitkin',
    category: 'AI-Powered iOS Application',
    status: 'In Development',
    tagline: 'Thoughtful, Apple-inspired cat care & behavior understanding',
    featured: true,
    filterTags: ['ios-product'],
    image: kitkinImg,
    imageAlt: 'Kitkin iOS application concept preview showing cat emotion viewfinder and daily care log',
    imageCaption: 'Concept product preview illustrating Kitkin’s camera-assisted mood scan and daily care tracking experience.',
    shortDescription:
      'An AI-powered cat care iOS app helping owners understand their pets’ emotions, behavior patterns, and everyday health and care routines.',
    cardHighlights: [
      'Cat profile & vaccination record management',
      'Daily tracking for food, sleep, play, litter, and outdoor logs',
      'Planned: camera emotion detection (7 states) & personalized tips',
    ],
    overview:
      'Kitkin is a product-focused iOS application designed around a calm, Apple-inspired interface to help cat owners stay attentive to their pets’ wellbeing. It combines structured daily care workflows with a roadmap for AI-assisted emotion recognition and personalized guidance.',
    problemStatement:
      'Cat behavior and subtle mood changes are often easy to miss, and everyday care details—meals, sleep, playtime, litter habits, and vaccinations—frequently end up scattered across notes or forgotten between vet visits.',
    contribution:
      'Designing and developing Kitkin end-to-end with a focus on clean iOS UX, user-centric product flows, thoughtful backend architecture, and incremental AI integration.',
    statusNote:
      'Kitkin is actively in development. Features are grouped below to clearly separate core product functionality from planned AI and learning capabilities.',
    featureGroups: [
      {
        label: 'Core Features',
        tone: 'done',
        items: [
          'Cat profile management, including breed and vaccination information.',
          'Care tracking for food, sleep, playtime, litter, and outdoor activities.',
          'Breed-aware care and training guides.',
          'Clean, intuitive, Apple-inspired user experience.',
        ],
      },
      {
        label: 'Upcoming / Planned',
        tone: 'upcoming',
        items: [
          'AI-powered cat emotion recognition using camera images.',
          'Recognition of seven different cat emotional states.',
          'Personalized recommendations based on detected behavior.',
          'Interactive visual learning resources.',
        ],
      },
    ],
    technologies: [
      'iOS',
      'AI Integration',
      'Computer Vision',
      'Backend Architecture',
      'Product Design',
    ],
    githubUrl: null,
    liveUrl: null,
    linksNote: 'Currently in active development — public links will be added upon release.',
  },
  {
    id: 'geofit-wars',
    title: 'GeoFit Wars',
    category: 'Health & Fitness Gamification',
    status: 'Live Site',
    featured: false,
    filterTags: ['ai-healthcare'],
    image: geoFitHeroImg,
    imageAlt: 'GeoFit Wars 3D hex territory map preview',
    imageCaption: 'GeoFit Wars territory conquest map — turning real-world runs into strategic clan gameplay.',
    screenshots: [
      {
        src: geoFitHeroImg,
        alt: 'GeoFit Wars 3D hexagonal territory map',
        caption: 'Low-poly 3D hexagonal territory world featured on geofitwars.xyz.',
        fit: 'cover',
        bg: '#3f4552',
      },
      {
        src: geoFitAppImg,
        alt: 'GeoFit Wars mobile Mapbox run tracking screen',
        caption: 'Mobile companion screen with Mapbox tracking, Start Run action, Base, Kingdom, Ranks, and Friends tabs.',
        fit: 'contain',
        bg: '#1c1d22',
      },
    ],
    shortDescription:
      'A fitness gamification platform that turns real-world runs and physical movement into competitive territorial gameplay and clan battles.',
    overview:
      'GeoFit Wars blends physical health and competitive strategy by converting logged runs into territorial energy, map control, and clan events. Alongside the mobile fitness concept, the web platform delivers an interactive 3D command experience backed by Express and SQLite.',
    problemStatement:
      'Sustaining daily running and workout habits is hard without immediate feedback and social motivation. Gamifying outdoor movement with territory control and clan events gives runners a compelling reason to stay active.',
    contribution:
      'Built the GeoFit Wars web experience (React, TypeScript, Three.js / React Three Fiber, GSAP), backend services (Express, SQLite / companion server repo), and contributed to the mobile location-based fitness game architecture.',
    features: [
      'Transforms real-world running distance into territorial conquest energy.',
      'Interactive 3D hexagonal terrain and command modes (Scout, Raid, Defend).',
      'Location-based Mapbox tracking interface with Base, Kingdom, Ranks, and Friends views.',
      'Mission events including sprint blitzes, border defense, and clan raids.',
      'Dedicated Express backend API and SQLite persistence layer.',
      'Companion game and server repositories published on GitHub.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Three.js',
      'Express',
      'SQLite',
      'GSAP',
      'Mapbox',
      'Flutter',
    ],
    githubUrl: 'https://github.com/omdev009mishra/GeoFitWARS',
    liveUrl: 'https://geofitwars.xyz/',
  },
  {
    id: 'swiftletter',
    title: 'SwiftLetter',
    category: 'Native iOS Application',
    status: 'Completed',
    featured: false,
    filterTags: ['ios-product'],
    image: swiftLetterHomeImg,
    imageFit: 'contain',
    imageBg: '#f2f2f0',
    imageAlt: 'SwiftLetter iOS app home feed screenshot',
    imageCaption: 'SwiftLetter (repo: SWIFTTASK) — Apple-native editorial reader built with Swift 6.0 and SwiftUI.',
    screenshots: [
      {
        src: swiftLetterHomeImg,
        alt: 'SwiftLetter home screen with featured edition and category pills',
        caption: 'Home feed with featured edition spotlight, instant category filters, and native iOS tab bar.',
        fit: 'contain',
        bg: '#f2f2f0',
      },
      {
        src: swiftLetterReaderImg,
        alt: 'SwiftLetter editorial article reader screen',
        caption: 'Article reader featuring adjustable typography, reading progress bar, share sheet, and bookmarking.',
        fit: 'contain',
        bg: '#f2f2f0',
      },
      {
        src: swiftLetterActivityImg,
        alt: 'SwiftLetter activity and reading statistics screen',
        caption: 'Activity dashboard tracking articles read, minutes spent, daily streak, and reading history.',
        fit: 'contain',
        bg: '#f2f2f0',
      },
    ],
    shortDescription:
      'An Apple-native iOS reader app (repo: SWIFTTASK) built with SwiftUI, SwiftData, and Supabase for the Swift Coding Club with offline bookmarks and reading stats.',
    overview:
      'SwiftLetter is a zero-dependency native iOS 17+ application engineered with Swift 6.0, SwiftUI Observation, and MVVM + Repository architecture. It delivers clean editorial reading, offline persistence via SwiftData, Supabase sync, and reading analytics.',
    problemStatement:
      'Student developer club newsletters and technical guides are often buried in emails or chat threads without offline reading, structured discovery, or clean mobile typography.',
    contribution:
      'Architected and built the full native iOS app—SwiftUI views, @Observable ViewModels, protocol-based Repository layer, SwiftData offline bookmarking, Supabase REST integration, and XCTest suite.',
    features: [
      'Featured edition feed with pull-to-refresh and live category filtering (Swift, iOS, AI, Club Updates).',
      'Live keyword search and dynamic discovery across publications.',
      'Editorial reader with top progress bar, adjustable text size/typeface, share sheet, and haptic feedback.',
      'Offline bookmarking persisted locally using SwiftData.',
      'Activity dashboard tracking total reads, minutes, daily streak, and topic history.',
      'Zero-dependency Apple-native stack with Supabase cloud sync and offline JSON fallback.',
    ],
    technologies: [
      'Swift 6.0',
      'SwiftUI',
      'SwiftData',
      'iOS 17+',
      'Supabase',
      'PostgreSQL',
      'MVVM',
    ],
    githubUrl: 'https://github.com/omdev009mishra/SWIFTTASK',
    liveUrl: null,
  },
  {
    id: 'simplenotes',
    title: 'SimpleNotes',
    category: 'Desktop / Java Application',
    status: 'Completed',
    featured: false,
    filterTags: ['web-java'],
    image: simpleNotesImg,
    imageFit: 'contain',
    imageBg: '#ffffff',
    imageAlt: 'SimpleNotes Java application preview',
    shortDescription:
      'A straightforward note-taking application built in Java to practice clean core logic and everyday usability.',
    overview:
      'SimpleNotes is a lightweight Java application focused on capturing, organizing, and revisiting personal notes with minimal friction.',
    problemStatement:
      'Built as a focused exercise to create a clean, distraction-free utility while strengthening core Java application fundamentals.',
    contribution:
      'Designed and implemented the application logic, note workflows, and repository documentation in Java.',
    features: [
      'Create and manage notes in a minimal, clutter-free workflow.',
      'Structured Java codebase built for clarity and maintainability.',
      'Open-source repository available on GitHub.',
    ],
    technologies: ['Java'],
    githubUrl: 'https://github.com/omdev009mishra/SimpleNotes',
    liveUrl: null,
  },
  {
    id: 'dino-game',
    title: 'Dino Game',
    category: 'Browser Game',
    status: 'Completed',
    featured: false,
    filterTags: ['web-java'],
    image: dinoImg,
    imageFit: 'contain',
    imageBg: '#f7f7f7',
    imageAlt: 'Browser-based Dino Game preview',
    shortDescription:
      'A browser-based recreation of the classic Chrome Dino endless runner implemented with JavaScript.',
    overview:
      'Dino Game is a lightweight web clone of the well-known endless runner, built to explore game loops, collision handling, and responsive keyboard controls directly in the browser.',
    problemStatement:
      'Recreating an instantly recognizable arcade loop provided a hands-on way to practice real-time browser rendering and state transitions without heavy frameworks.',
    contribution:
      'Implemented the browser game logic, input handling, obstacle progression, and collision checks in JavaScript.',
    features: [
      'Endless runner gameplay inspired by the Chrome Dino game.',
      'Real-time jump controls and obstacle collision detection.',
      'Lightweight browser-based JavaScript implementation.',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/omdev009mishra/dino-game',
    liveUrl: null,
  },
  {
    id: 'email-management-system',
    title: 'Email Management System',
    category: 'Academic Project · Java',
    status: 'Completed',
    featured: false,
    filterTags: ['web-java'],
    image: emailImg,
    imageFit: 'contain',
    imageBg: '#ffffff',
    imageAlt: 'Email Management System preview',
    shortDescription:
      'A first-year college project built in Java for organizing and managing email records efficiently.',
    overview:
      'Developed as a first-year Computer Science project, the Email Management System applies structured object-oriented programming in Java to manage email workflows cleanly.',
    problemStatement:
      'Addresses the academic challenge of modeling user accounts, messages, and organized retrieval flows using foundational software engineering principles.',
    contribution:
      'Built the Java project structure, core data handling flows, and supporting logic for the coursework submission.',
    features: [
      'Structured email organization and management workflow.',
      'Built using object-oriented Java fundamentals.',
      'Source code openly published for reference on GitHub.',
    ],
    technologies: ['Java'],
    githubUrl: 'https://github.com/omdev009mishra/1styearProject_EmailManagementSystem',
    liveUrl: null,
  },
  {
    id: 'funkyman',
    title: 'Funkyman',
    category: 'Creative Exploration',
    status: 'Public Repo',
    featured: false,
    filterTags: ['web-java'],
    image: funkymanImg,
    imageAlt: 'Funkyman creative project preview',
    shortDescription:
      'A creative experimental repository exploring interactive ideas and visual presentation.',
    overview:
      'Funkyman is a public creative sandbox repository showcasing experimentation with visual direction and code-driven project ideas.',
    problemStatement:
      'Created as an open-ended space to prototype creative concepts freely outside formal coursework.',
    contribution:
      'Created and published the project repository on GitHub.',
    features: [
      'Creative visual and interactive concept exploration.',
      'Publicly browsable source repository on GitHub.',
    ],
    technologies: ['Creative Dev', 'GitHub'],
    githubUrl: 'https://github.com/omdev009mishra/funkyman',
    liveUrl: null,
  },
]
