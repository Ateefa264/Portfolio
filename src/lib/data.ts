export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Experience", hash: "#experience" },
  { name: "Contact", hash: "#contact" },
] as const;

export const profile = {
  name: "Ateefa Hafeez",
  firstName: "Ateefa",
  role: "Mobile & Full-Stack Engineer",
  specialization: "Flutter, Android, MERN Stack & Machine Learning",
  location: "London, UK",
  phone: "(+44) 7356290970",
  email: "ateefa.hafeez412@gmail.com",
  linkedin: "https://www.linkedin.com/in/ateefa-hafeez/",
  github: "https://github.com/Ateefa264",
  education: {
    degree: "Bachelor's in Computer Science",
    institution: "FAST(NUCES) - Lahore",
    period: "2022 - 2026",
  },
} as const;

export type GalleryKey = "khiladi" | "poncho" | "diagnoskin" | "quickfix";

export type GalleryImageItem = {
  src: string;
  title: string;
  caption: string;
  aspect?: "portrait" | "landscape";
};

export type ApkReleaseItem = {
  file: string;
  label: string;
  arch: string;
  size: string;
  recommended?: boolean;
};

export const diagnoskinLinks = {
  github: "https://github.com/Ateefa264/diagnoSkin",
  releases: "https://github.com/Ateefa264/diagnoSkin/releases",
} as const;

export function getDiagnoskinApkHref(file: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_DIAGNOSKIN_APK_BASE_URL?.replace(
    /\/+$/,
    ""
  );
  if (baseUrl) {
    return `${baseUrl}/${encodeURIComponent(file)}`;
  }
  return `/api/diagnoskin-apk?file=${encodeURIComponent(file)}`;
}

export const diagnoskinApks: ApkReleaseItem[] = [
  {
    file: "app-arm64-v8a-release.apk",
    label: "ARM64-v8a Release",
    arch: "Modern Android phones (64-bit)",
    size: "92.7 MB",
    recommended: true,
  },
  {
    file: "app-armeabi-v7a-release.apk",
    label: "ARMv7a Release",
    arch: "Legacy Android devices (32-bit)",
    size: "72.1 MB",
  },
  {
    file: "app-x86_64-release.apk",
    label: "x86_64 Release",
    arch: "Android emulators & tablets",
    size: "80.0 MB",
  },
  {
    file: "app-release.apk",
    label: "Universal Release APK",
    arch: "All Android architectures bundled",
    size: "239.9 MB",
  },
];

export const khiladiGalleryImages: GalleryImageItem[] = [
  {
    src: "/projects/khiladi/splash.jpeg",
    title: "Splash Screen",
    caption: "Branded cricket stadium launch screen — Level Up Your Game.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/onboarding-1.jpeg",
    title: "Onboarding — AI Pitch Action",
    caption: "Onboarding flow introducing smartphone-based AI bowling analysis.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/onboarding-2.jpeg",
    title: "Onboarding — Athlete Flow",
    caption: "Secondary onboarding step with dynamic sports visuals.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/ai-result.jpeg",
    title: "AI Biomechanics Result",
    caption: "Joint angle breakdown (Elbow, Wrist, Shoulder, Knee, Hip) with coaching notes.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/urdu-translation.jpeg",
    title: "Urdu Localization",
    caption: "Full RTL Urdu translation support across app screens.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/questionnaire-1.jpeg",
    title: "Athlete Profile — Step 1",
    caption: "Illustrated player onboarding questionnaire (Gender selection).",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/questionnaire-2.jpeg",
    title: "Athlete Profile — Step 2",
    caption: "Cricket role and skill-level personalization step.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/questionnaire-3.jpeg",
    title: "Athlete Profile — Step 3",
    caption: "Training goals and preference calibration.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/instructions.jpeg",
    title: "Recording Instructions",
    caption: "Guided camera setup instructions prior to AI bowling capture.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/login.jpeg",
    title: "Login Screen",
    caption: "Supabase-backed authentication screen.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/sign-up.jpeg",
    title: "Create Account",
    caption: "User registration flow with clean form validation.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/signin-alt.jpeg",
    title: "Khiladi Sign In",
    caption: "Alternate branded sign-in layout.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/edit-profile.jpeg",
    title: "Edit Profile",
    caption: "Player profile management backed by Supabase.",
    aspect: "portrait",
  },
  {
    src: "/projects/khiladi/settings.jpeg",
    title: "Account & Settings",
    caption: "Notifications, privacy, security, friends, points, and language settings.",
    aspect: "portrait",
  },
];

export const quickfixGalleryImages: GalleryImageItem[] = [
  {
    src: "/projects/quickfix/wish-skills.png",
    title: "Client Home — Your Wish, Their Skills",
    caption: "Service request hub with active requests and bid tracking.",
    aspect: "landscape",
  },
  {
    src: "/projects/quickfix/place-request.png",
    title: "Place a Service Request",
    caption: "Select service category, urgency (Standard/Urgent), time slot, location, and budget.",
    aspect: "landscape",
  },
  {
    src: "/projects/quickfix/view-bids.png",
    title: "View & Accept Technician Bids",
    caption: "Real-time Socket.io bidding comparison with technician experience and instant accept.",
    aspect: "landscape",
  },
  {
    src: "/projects/quickfix/professional-dashboard.png",
    title: "Technician Dashboard — Bid Smart, Earn Big",
    caption: "Available jobs board, active bids tracker, and upcoming scheduled jobs.",
    aspect: "landscape",
  },
  {
    src: "/projects/quickfix/client-details.png",
    title: "Client Details & Ratings",
    caption: "Detailed job brief, location details, and client star ratings.",
    aspect: "landscape",
  },
  {
    src: "/projects/quickfix/your-requests.png",
    title: "Request Overview",
    caption: "Quick summary card of client requests, service categories, and time slots.",
    aspect: "landscape",
  },
];

export const ponchoLinks = {
  playStore: "https://play.google.com/store/apps/details?id=app.poncho.android",
  generic: "https://play.google.com/store/apps/details?id=app.poncho.android",
} as const;

export const quickfixLinks = {
  github: "https://github.com/Ateefa264/quickFix-",
} as const;

export type ProjectItem = {
  id: "diagnoskin" | "poncho" | "khiladi" | "quickfix" | "educast";
  galleryKey?: GalleryKey;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  metrics: string[];
  tags: string[];
  links?: {
    label: string;
    url: string;
    variant?: "primary" | "secondary";
  }[];
};

export const projectsData: ProjectItem[] = [
  {
    id: "diagnoskin",
    galleryKey: "diagnoskin",
    title: "DiagnoSkin",
    subtitle: "AI-Based Skin Disease Detection System (FYP)",
    badge: "4 APK Releases Available",
    description:
      "End-to-end Flutter diagnostic app featuring image capture, real-time ML inference, doctor consultation, in-app calling, and nearest-doctor discovery—achieving 93% accuracy with a hierarchical MobileNetV2 CNN.",
    highlights: [
      "Built end-to-end Flutter diagnostic app with image capture/upload, real-time inference, diagnostic UI, doctor consultation, in-app call system, and nearest-doctor discovery integrated with backend ML APIs.",
      "Implemented hierarchical CNN (10 classes, 32 subclasses) using MobileNetV2 fine-tuning on 32.7k images (10.1GB) with augmentation and normalization.",
      "Achieved 93% accuracy through structured training, validation, and fine-tuning optimized for consistency, low variance, and production-ready inference.",
    ],
    metrics: ["93% Accuracy", "32.7k Images (10.1GB)", "10 Classes / 32 Subclasses"],
    tags: ["Flutter", "Dart", "Python", "Machine Learning", "MobileNetV2", "Supabase"],
  },
  {
    id: "poncho",
    galleryKey: "poncho",
    title: "poncho.pk",
    subtitle: "Production-Scale Sports Booking App (Telerelations)",
    badge: "Live on Google Play",
    description:
      "Production Flutter sports booking platform featuring court discovery, real-time slot selection, matches & tournaments, REST API integration via Provider, and responsive rendering across devices.",
    highlights: [
      "Built complete booking flows including court discovery, slot selection, and matches/tournaments with reusable Flutter widgets.",
      "Integrated REST APIs with Provider state management and implemented real-time slot availability & scheduling.",
      "Optimized rendering and navigation latency while ensuring responsive UI across mobile screen sizes.",
    ],
    metrics: ["Production App", "Real-Time Slots", "Telerelations"],
    tags: ["Flutter", "Dart", "Provider", "API Integration"],
    links: [
      {
        label: "Google Play (Android)",
        url: ponchoLinks.playStore,
        variant: "primary",
      },
      {
        label: "Open Poncho App",
        url: ponchoLinks.generic,
        variant: "secondary",
      },
    ],
  },
  {
    id: "khiladi",
    galleryKey: "khiladi",
    title: "Khiladi",
    subtitle: "Cricket Coaching & AI Analysis Mobile App",
    badge: "14 App Screenshots",
    description:
      "Feature-rich cricket mobile app built in Dart/Flutter with 30+ screens, AI bowling biomechanics analysis, full Urdu translation, Supabase authentication, Provider state management, and Figma UI.",
    highlights: [
      "Developed the Khiladi cricket app in Dart with 30+ screens, reusable custom widgets, and Supabase user management.",
      "Delivered AI bowling action feedback screens, multi-step athlete onboarding, and Urdu localization.",
      "Managed state via Provider, set up Git CI/CD workflows, and prototyped UI in Figma.",
    ],
    metrics: ["30+ Screens", "Urdu Localization", "Supabase Auth"],
    tags: ["Flutter", "Dart", "Provider", "Supabase", "Figma", "Git"],
  },
  {
    id: "quickfix",
    galleryKey: "quickfix",
    title: "QuickFix",
    subtitle: "Technician Booking & Live Bidding Platform",
    badge: "UI Gallery + GitHub",
    description:
      "Scalable MERN platform with Node.js/Express APIs connecting clients to skilled technicians, featuring real-time updates and Socket.io price negotiation that boosted bookings by 40%.",
    highlights: [
      "Built scalable MERN platform with Node.js/Express APIs (authentication, services, real-time updates) connecting users to technicians.",
      "Implemented Socket.io-based live bid negotiation, boosting completed bookings by 40%.",
      "Designed dual Client & Technician dashboards ('Your Wish, Their Skills!' & 'Bid Smart, Earn Big!') with responsive React UI.",
    ],
    metrics: ["+40% Bookings", "Socket.io Live Bids", "MERN Stack"],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "API Integration"],
    links: [
      {
        label: "GitHub Repository",
        url: quickfixLinks.github,
        variant: "primary",
      },
    ],
  },
  {
    id: "educast",
    title: "EduCast",
    subtitle: "Student Performance Prediction Model",
    badge: "88% Accuracy ML",
    description:
      "Random Forest machine learning model trained on 500+ records and 13+ features achieving 88% accuracy, paired with an automated preprocessing pipeline cutting data prep time by 70%.",
    highlights: [
      "Trained a Random Forest predictive model on 500+ student records across 13+ engineered features, achieving 88% accuracy.",
      "Built an automated preprocessing pipeline reducing data preparation time by 70%.",
      "Uncovered actionable EDA-driven feature insights using Pandas and Seaborn visualizations.",
    ],
    metrics: ["88% Accuracy", "70% Faster Data Prep", "500+ Records / 13+ Features"],
    tags: ["Python", "Scikit-learn", "Pandas", "Seaborn", "Machine Learning"],
  },
];

export type SkillCategory = "all" | "mobile" | "web" | "ml" | "tools";

export type SkillItem = {
  name: string;
  category: Exclude<SkillCategory, "all">;
};

export const skillsData: SkillItem[] = [
  { name: "Flutter", category: "mobile" },
  { name: "Dart", category: "mobile" },
  { name: "Kotlin", category: "mobile" },
  { name: "Jetpack Compose", category: "mobile" },
  { name: "Android Studio", category: "mobile" },
  { name: "Provider", category: "mobile" },
  { name: "React.js", category: "web" },
  { name: "Node.js", category: "web" },
  { name: "Express.js", category: "web" },
  { name: "MongoDB", category: "web" },
  { name: "MERN Stack", category: "web" },
  { name: "Socket.io", category: "web" },
  { name: "Supabase", category: "web" },
  { name: "ASP.NET Framework", category: "web" },
  { name: "SQL", category: "web" },
  { name: "SQLite", category: "web" },
  { name: "HTML", category: "web" },
  { name: "CSS", category: "web" },
  { name: "Python", category: "ml" },
  { name: "Scikit-learn", category: "ml" },
  { name: "Pandas", category: "ml" },
  { name: "Seaborn", category: "ml" },
  { name: "Machine Learning", category: "ml" },
  { name: "C++", category: "ml" },
  { name: "C", category: "ml" },
  { name: "Assembly", category: "ml" },
  { name: "Figma", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "API Integration", category: "tools" },
  { name: "Agile Development", category: "tools" },
  { name: "Visual Studio", category: "tools" },
  { name: "DOSBOX", category: "tools" },
];

export const softSkillsData = [
  "Public Speaking",
  "Leadership Training",
  "Networking",
  "Negotiation Skills",
] as const;

export type ExperienceItem = {
  title: string;
  organization: string;
  date: string;
  type: "work" | "education";
  bullets: string[];
  links?: {
    label: string;
    url: string;
  }[];
};

export const experiencesData: ExperienceItem[] = [
  {
    title: "Flutter App Developer",
    organization: "Telerelations",
    date: "January 2026 – March 2026",
    type: "work",
    bullets: [
      "Contributed to production-scale Flutter sports booking app poncho.pk: built booking flows (court discovery, slot selection, matches/tournaments), reusable widgets, and integrated REST APIs using Provider for state management.",
      "Implemented real-time slot availability & scheduling; optimized rendering, improved navigation latency, and ensured responsive UI across device sizes.",
    ],
    links: [
      {
        label: "Google Play (Android)",
        url: ponchoLinks.playStore,
      },
      {
        label: "poncho.pk App Link",
        url: ponchoLinks.generic,
      },
    ],
  },
  {
    title: "Mobile App Developer Intern",
    organization: "Khiladi",
    date: "July 2025 – August 2025",
    type: "work",
    bullets: [
      "Developed the Khiladi cricket app in Dart with 30+ screens, reusable widgets, and Supabase for users.",
      "Managed state via Provider, set up CI/CD with Git, and prototyped UI screens in Figma.",
    ],
  },
  {
    title: "Android App Developer Intern",
    organization: "Analyzinn Solutions",
    date: "July 2024 – August 2024",
    type: "work",
    bullets: [
      "Built 5+ Android apps using Kotlin and Android Studio.",
      "Implemented MVVM architecture, RecyclerView, Fragments, SQLite local persistence, and UI/UX prototyping in Figma.",
    ],
  },
  {
    title: "Bachelor's in Computer Science",
    organization: "FAST(NUCES) - Lahore",
    date: "2022 – 2026",
    type: "education",
    bullets: [
      "Focused on mobile engineering, full-stack web architectures, machine learning, and systems programming.",
      "Completed Final Year Project (DiagnoSkin): an AI-based skin disease detection mobile platform.",
    ],
  },
];
