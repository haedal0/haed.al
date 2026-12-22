import type { LinkIconName, ShortcutIconName } from "../components/Icons";

export type Locale = "ko" | "en";

export interface ProfileLink {
  label: string;
  href: string;
  icon: LinkIconName;
  external?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  icon?: ShortcutIconName;
}

export interface ProjectVersion {
  version: string;
  summary: string;
}

export interface ProjectItem {
  title: string;
  year: string;
  description: string;
  versions?: ProjectVersion[];
  stack: string[];
  href?: string;
  links?: ProjectLink[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export interface CertificationItem {
  date: string;
  title: string;
  issuer: string;
}

export interface GameStat {
  label: string;
  value: string;
  copyable?: boolean;
}

export interface GameItem {
  name: string;
  stats: GameStat[];
  host?: string;
  href?: string;
}

export interface ProfileContent {
  pageTitle: string;
  domain: string;
  avatar: string;
  avatarAlt: string;
  name: string;
  handle: string;
  tagline: string;
  nav: {
    ariaLabel: string;
    about: string;
    projects: string;
    experience: string;
    contact: string;
  };
  sections: {
    now: string;
    projects: string;
    skills: string;
    experience: string;
    certifications: string;
    games: string;
  };
  ui: {
    copied: string;
    copyTitle: (label: string) => string;
    copyAriaLabel: (game: string, label: string, value: string) => string;
  };
  bio: string[];
  introLinks: ProfileLink[];
  now: {
    updatedAt: string;
    label: string;
    description: string;
  };
  projectsMeta: string;
  projects: ProjectItem[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  games: GameItem[];
  contactNote: string;
  footerLinks: ProfileLink[];
  copyright: string;
}

const sharedLinks: ProfileLink[] = [
  { label: "me@haed.al", href: "mailto:me@haed.al", icon: "mail", external: false },
  { label: "GitHub", href: "https://github.com/haedal0", icon: "github", external: true },
];

const sharedSkills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "Rust", "Java", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["PyTorch", "React", "Svelte", "Tauri"],
  },
];

export const profiles: Record<Locale, ProfileContent> = {
  ko: {
    pageTitle: "송민규 (@haedal)",
    domain: "haed.al",
    avatar: "./favicon.png?v=3",
    avatarAlt: "송민규 프로필 사진",
    name: "송민규",
    handle: "@haedal",
    tagline: "소프트웨어와 AI를 중심으로 여러 분야의 것들을 만듭니다.",
    nav: {
      ariaLabel: "주요 섹션",
      about: "소개",
      projects: "프로젝트",
      experience: "경력",
      contact: "연락",
    },
    sections: {
      now: "요즘",
      projects: "프로젝트",
      skills: "주로 다루는 기술",
      experience: "경력 & 활동",
      certifications: "자격",
      games: "게임",
    },
    ui: {
      copied: "복사됨",
      copyTitle: (label) => `클릭하여 ${label} 복사`,
      copyAriaLabel: (game, label, value) => `${game} ${label} ${value} 복사`,
    },
    bio: [
      "안녕하세요, 송민규(@haedal)입니다. 소프트웨어 엔지니어링과 AI를 중심에 두고 데스크톱 앱, 런처, 모드, 자동화\u00A0도구까지 직접 필요하고 재미있는 것들을 코드로 만들고 있습니다.",
      "한 분야에만 머무르기보다 Rust, TypeScript, Java 등 문제에 맞는 도구를 익혀 끝까지 완성합니다. 새로운\u00A0기술이나 낯선 분야를 직접 부딪히며 탐험하는 것을 좋아합니다.",
    ],
    introLinks: sharedLinks,
    now: {
      updatedAt: "2026.12",
      label: "AI Architecture",
      description:
        "언어모델을 비롯한 인공지능의 내부 구조와 학습 효율을 깊이 파고 있습니다. 같은\u00A0계산\u00A0예산 안에서 모델 아키텍처와 하드웨어 비용이 어떻게 맞물리는지 직접 구현하고 실험하며 탐구합니다.",
    },
    projectsMeta: "github.com/haedal0",
    projects: [
      {
        title: "archlab",
        year: "2026.12",
        description:
          "34M 언어모델·10분 고정 GPU 예산에서 8라운드 자율 AI 아키텍처 탐색과 7nm 하드웨어 에너지 모델(HWSIM), QAT 실측까지 145건의 통제 실험과 정직한 부정 결과를 기록한 연구 프로젝트입니다.",
        stack: ["Python", "PyTorch"],
        href: "https://github.com/haedal0/archlab",
        links: [
          {
            label: "Report",
            href: "https://github.com/haedal0/archlab/blob/main/REPORT.md",
            icon: "report",
          },
        ],
      },
      {
        title: "화보",
        year: "2024.07 — 2026.12",
        description:
          "‘화이트보드’를 줄여 이름 붙인 무한 캔버스 드로잉 프로젝트입니다. 기초 프로토타입부터 하드웨어 가속 엔진까지 버전을 거듭하며 발전시켰습니다.",
        versions: [
          { version: "v1", summary: "기초적인 드로잉 프로토타입" },
          { version: "v2", summary: "레이어 등 편집 기능을 추가한 버전" },
          { version: "v4", summary: "하드웨어 가속화를 적용한 가장 안정적인 버전" },
        ],
        stack: ["TypeScript", "WebGPU", "WebGL2"],
        href: "https://whiteboard.haed.al",
        links: [
          {
            label: "whiteboard.haed.al",
            href: "https://whiteboard.haed.al",
            icon: "web",
          },
        ],
      },
      {
        title: "AquaLauncher",
        year: "2026.07 — 2026.08",
        description:
          "서버 운영자가 배포한 manifest.json 하나로 모드, 리소스팩, 설정이 자동 동기화되는 마인크래프트 런처입니다. 공유 캐시, 멀티 로더(Fabric·Quilt·Forge·NeoForge), CLI 동기화 엔진을 함께 구현했습니다.",
        stack: ["Rust", "Tauri", "Svelte"],
        href: "https://github.com/haedal0/AquaLauncher",
      },
      {
        title: "Desktop Calendar",
        year: "2026.02 — 2026.03",
        description:
          "바탕화면에 가볍게 띄워두고 시스템 트레이에서 스타일과 설정을 커스터마이징할 수 있는 데스크톱 캘린더입니다.",
        stack: ["Svelte", "Tauri", "Rust"],
        href: "https://github.com/haedal0/desktop-calendar",
      },
      {
        title: "Custom Displayname",
        year: "2025.08 — 2026.06",
        description:
          "본인과 다른 플레이어의 닉네임을 Hex 색상과 서식 태그로 로컬에서 꾸밀 수 있는 마인크래프트 모드입니다. 클라이언트 전용으로 동작하며 Modrinth에 배포되어 있습니다.",
        stack: ["Java", "Fabric", "NeoForge"],
        href: "https://github.com/haedal0/custom-displayname",
        links: [
          {
            label: "Modrinth",
            href: "https://modrinth.com/mod/custom-displayname",
            icon: "modrinth",
          },
        ],
      },
    ],
    skills: sharedSkills,
    experience: [
      {
        period: "2025 — 현재",
        role: "Software & AI Builder",
        organization: "개인 프로젝트 · github.com/haedal0",
        description:
          "언어모델 아키텍처 탐색·실험, Rust와 Tauri 기반 데스크톱 런처·유틸리티, 마인크래프트 모드 등 다양한 소프트웨어를 직접 설계하고 만들고 있습니다.",
      },
    ],
    certifications: [
      {
        date: "2025.05.31",
        title: "제57회 SQL 개발자 (SQLD)",
        issuer: "한국데이터산업진흥원",
      },
    ],
    games: [
      {
        name: "maimai DX",
        stats: [
          { label: "레이팅", value: "3894" },
          { label: "친구 코드", value: "102333676454908", copyable: true },
        ],
        host: "maimai.shiftpsh.com",
        href: "https://maimai.shiftpsh.com/profile/haedal/home",
      },
      {
        name: "Minecraft",
        stats: [{ label: "닉네임", value: "haedal", copyable: true }],
      },
    ],
    contactNote:
      "새로운 프로젝트, 소프트웨어·AI 관련 협업, 혹은 가벼운 이야기도 편하게 환영합니다.",
    footerLinks: sharedLinks,
    copyright: "2026 송민규 · South Korea",
  },
  en: {
    pageTitle: "Mingyu Song (@haedal)",
    domain: "haed.al",
    avatar: "./favicon.png?v=3",
    avatarAlt: "Mingyu Song profile photo",
    name: "Mingyu Song",
    handle: "@haedal",
    tagline: "Building across software and AI.",
    nav: {
      ariaLabel: "Primary sections",
      about: "About",
      projects: "Projects",
      experience: "Work",
      contact: "Contact",
    },
    sections: {
      now: "Now",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      certifications: "Certifications",
      games: "Games",
    },
    ui: {
      copied: "Copied",
      copyTitle: (label) => `Click to copy ${label}`,
      copyAriaLabel: (game, label, value) => `Copy ${game} ${label} ${value}`,
    },
    bio: [
      "Hi, I'm Mingyu Song (@haedal). Centered around software engineering and AI, I build desktop apps, launchers, mods, and automation tools that I find genuinely useful and fun.",
      "Rather than staying in one lane, I pick up whatever tools fit the problem—Rust, TypeScript, Java, or Python—and see things through. I enjoy exploring new technologies and unfamiliar territory hands-on.",
    ],
    introLinks: sharedLinks,
    now: {
      updatedAt: "2026.12",
      label: "AI Architecture",
      description:
        "Digging deep into neural network internals and training efficiency for language models. I implement and run controlled experiments to study how model architectures and hardware costs interact under fixed compute budgets.",
    },
    projectsMeta: "github.com/haedal0",
    projects: [
      {
        title: "archlab",
        year: "2026.12",
        description:
          "Autonomous AI language model architecture search (8 rounds + Round 9), 7nm hardware energy modeling (HWSIM), and QAT measurements across 145 controlled experiments—documenting honest negative results under a fixed 10-minute GPU budget.",
        stack: ["Python", "PyTorch"],
        href: "https://github.com/haedal0/archlab",
        links: [
          {
            label: "Report",
            href: "https://github.com/haedal0/archlab/blob/main/REPORT.md",
            icon: "report",
          },
        ],
      },
      {
        title: "Hwabo (화보)",
        year: "2024.07 — 2026.12",
        description:
          "An infinite-canvas whiteboard drawing project (named by shortening “whiteboard” in Korean), evolved from an early prototype to a hardware-accelerated engine.",
        versions: [
          { version: "v1", summary: "Basic drawing prototype" },
          { version: "v2", summary: "Added layers and core editing features" },
          { version: "v4", summary: "Most stable version with hardware acceleration" },
        ],
        stack: ["TypeScript", "WebGPU", "WebGL2"],
        href: "https://whiteboard.haed.al",
        links: [
          {
            label: "whiteboard.haed.al",
            href: "https://whiteboard.haed.al",
            icon: "web",
          },
        ],
      },
      {
        title: "AquaLauncher",
        year: "2026.07 — 2026.08",
        description:
          "Multi-instance Minecraft launcher that syncs mods, resource packs, and configs automatically from a single server-hosted manifest.json. Built with shared caching, multi-loader support (Fabric, Quilt, Forge, NeoForge), and a sync CLI.",
        stack: ["Rust", "Tauri", "Svelte"],
        href: "https://github.com/haedal0/AquaLauncher",
      },
      {
        title: "Desktop Calendar",
        year: "2026.02 — 2026.03",
        description:
          "Lightweight desktop calendar that sits quietly on your wallpaper with customizable appearance and settings from the system tray.",
        stack: ["Svelte", "Tauri", "Rust"],
        href: "https://github.com/haedal0/desktop-calendar",
      },
      {
        title: "Custom Displayname",
        year: "2025.08 — 2026.06",
        description:
          "Client-side Minecraft mod for locally renaming yourself and other players with hex colors and formatting tags. Published on Modrinth.",
        stack: ["Java", "Fabric", "NeoForge"],
        href: "https://github.com/haedal0/custom-displayname",
        links: [
          {
            label: "Modrinth",
            href: "https://modrinth.com/mod/custom-displayname",
            icon: "modrinth",
          },
        ],
      },
    ],
    skills: sharedSkills,
    experience: [
      {
        period: "2025 — Present",
        role: "Software & AI Builder",
        organization: "Independent · github.com/haedal0",
        description:
          "Designing and building language model architecture experiments, Rust & Tauri desktop apps, and Minecraft mods from scratch.",
      },
    ],
    certifications: [
      {
        date: "2025.05.31",
        title: "SQL Developer (SQLD) — 57th",
        issuer: "Korea Data Agency (Kdata)",
      },
    ],
    games: [
      {
        name: "maimai DX",
        stats: [
          { label: "Rating", value: "3894" },
          { label: "Friend Code", value: "102333676454908", copyable: true },
        ],
        host: "maimai.shiftpsh.com",
        href: "https://maimai.shiftpsh.com/profile/haedal/home",
      },
      {
        name: "Minecraft",
        stats: [{ label: "IGN", value: "haedal", copyable: true }],
      },
    ],
    contactNote:
      "Open to new projects, software & AI collaborations, or a casual chat.",
    footerLinks: sharedLinks,
    copyright: "2026 Mingyu Song · South Korea",
  },
};
