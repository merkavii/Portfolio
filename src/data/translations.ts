import type { Language } from "@/types/portfolio";

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    expertise: string;
    projects: string;
    github: string;
    contact: string;
    toggleLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    label: string;
    heading: string;
    role: string;
    description: string;
    exploreProjects: string;
    visitGithub: string;
    terminalTitle: string;
    terminalReplay: string;
    terminalStatus: string;
    visualCaption: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  techStack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    layers: {
      core: string;
      ml: string;
      "vision-nlp": string;
      "backend-tools": string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusCompleted: string;
    statusInProgress: string;
    viewDetails: string;
    viewRepo: string;
    modal: {
      close: string;
      problem: string;
      solution: string;
      architecture: string;
      technologies: string;
      challenges: string;
      features: string;
      openGithub: string;
    };
  };
  github: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveBadge: string;
    fallbackBadge: string;
    profileCta: string;
    stats: {
      publicRepos: string;
      recentEvents: string;
      followers: string;
      stars: string;
    };
    recentEventsNote: string;
    languagesTitle: string;
    latestReposTitle: string;
    noDescription: string;
    updatedLabel: string;
    loadingText: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    githubLabel: string;
    githubSubtitle: string;
    emailLabel: string;
    emailSubtitle: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    navigationTitle: string;
    connectTitle: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      title: "Mohammad Hossein — AI Engineer & Machine Learning Developer",
      description:
        "Personal portfolio of Mohammad Hossein (merkavii), an AI Engineer building intelligent systems, machine learning pipelines, RAG assistants, and computer vision applications.",
    },
    nav: {
      home: "Home",
      about: "About",
      expertise: "Expertise",
      projects: "Projects",
      github: "GitHub",
      contact: "Contact",
      toggleLabel: "Switch language to Persian",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      label: "HELLO, WORLD_",
      heading: "Mohammad Hossein.",
      role: "AI Engineer | Machine Learning Developer",
      description:
        "I build intelligent systems and transform machine learning concepts into practical, real-world applications.",
      exploreProjects: "Explore My Projects",
      visitGithub: "Visit GitHub",
      terminalTitle: "merkavii@ai-lab: ~/workspace",
      terminalReplay: "Replay",
      terminalStatus: "online",
      visualCaption: "Embedding Space • Inference Graph",
    },
    about: {
      eyebrow: "01 / ABOUT",
      title: "A Little About Me",
      paragraph1:
        "I'm an aspiring AI Engineer passionate about Machine Learning, Deep Learning, and building intelligent software systems.",
      paragraph2:
        "I enjoy solving real-world problems through code, experimenting with modern AI technologies, and continuously improving my engineering skills.",
      pillars: [
        {
          title: "Applied ML Systems",
          description:
            "Designing reproducible pipelines from raw telemetry and preprocessing to inference and evaluation.",
        },
        {
          title: "Embeddings & Retrieval",
          description:
            "Building semantic search, vector indexing, and grounded RAG workflows across text and visual data.",
        },
        {
          title: "Backend Engineering",
          description:
            "Exposing models through clean, validated REST APIs built with FastAPI, Pydantic, and structured persistence.",
        },
      ],
    },
    expertise: {
      eyebrow: "02 / EXPERTISE",
      title: "Technical Expertise",
      subtitle:
        "Core languages, frameworks, and AI workflows I actively work with to build and ship software systems.",
    },
    techStack: {
      eyebrow: "03 / STACK ARCHITECTURE",
      title: "Engineering Stack Visualization",
      subtitle:
        "How the tools in my workflow connect across data preparation, modeling, retrieval, and API delivery.",
      layers: {
        core: "Core Languages",
        ml: "ML & Deep Learning",
        "vision-nlp": "Vision, NLP & Retrieval",
        "backend-tools": "APIs & Workflow",
      },
    },
    projects: {
      eyebrow: "04 / FEATURED WORK",
      title: "Featured Projects",
      subtitle:
        "Selected engineering projects from my GitHub repositories, documented with real architecture and implementation details.",
      statusCompleted: "Implemented",
      statusInProgress: "In Progress",
      viewDetails: "Architecture & Details",
      viewRepo: "GitHub Repository",
      modal: {
        close: "Close project details",
        problem: "Problem Statement",
        solution: "Solution",
        architecture: "System Architecture",
        technologies: "Technologies Used",
        challenges: "Engineering Challenges",
        features: "Key Features",
        openGithub: "Open GitHub Repository",
      },
    },
    github: {
      eyebrow: "05 / OPEN SOURCE",
      title: "GitHub Activity & Repositories",
      subtitle:
        "Real repository metrics, primary languages, and recent updates fetched from GitHub for @merkavii.",
      liveBadge: "Live GitHub Data",
      fallbackBadge: "Verified Snapshot",
      profileCta: "View Full GitHub Profile",
      stats: {
        publicRepos: "Public Repositories",
        recentEvents: "Public Events (90d)",
        followers: "Followers",
        stars: "Total Stars",
      },
      recentEventsNote:
        "Public push, PR & repo events in GitHub's 90-day public feed",
      languagesTitle: "Most Used Languages",
      latestReposTitle: "Latest Repositories",
      noDescription: "Active engineering repository on GitHub.",
      updatedLabel: "Updated",
      loadingText: "Syncing with GitHub API...",
    },
    contact: {
      eyebrow: "06 / CONTACT",
      title: "Let's Build Something Together.",
      description:
        "Have an interesting idea or want to collaborate? Feel free to reach out.",
      githubLabel: "GitHub",
      githubSubtitle: "github.com/merkavii",
      emailLabel: "Email",
      emailSubtitle: "mohammadho3in2010@gmail.com",
      copyEmail: "Copy Email",
      copiedEmail: "Copied!",
      sendEmail: "Send Email",
    },
    footer: {
      tagline: "Designed & Built with passion for technology.",
      copyright: "© 2026 Mohammad Hossein. All rights reserved.",
      navigationTitle: "Navigation",
      connectTitle: "Connect",
    },
  },
  fa: {
    meta: {
      title: "محمدحسین — مهندس هوش مصنوعی و توسعه‌دهنده یادگیری ماشین",
      description:
        "پورتفولیوی شخصی محمدحسین (merkavii)، مهندس هوش مصنوعی؛ طراحی و توسعه سیستم‌های هوشمند، پایپ‌لاین‌های یادگیری ماشین، دستیارهای RAG و بینایی ماشین.",
    },
    nav: {
      home: "خانه",
      about: "درباره من",
      expertise: "تخصص‌ها",
      projects: "پروژه‌ها",
      github: "گیت‌هاب",
      contact: "تماس",
      toggleLabel: "تغییر زبان به انگلیسی",
      openMenu: "باز کردن منوی ناوبری",
      closeMenu: "بستن منوی ناوبری",
    },
    hero: {
      label: "HELLO, WORLD_",
      heading: "محمدحسین.",
      role: "مهندس هوش مصنوعی | توسعه‌دهنده یادگیری ماشین",
      description:
        "من سیستم‌های هوشمند می‌سازم و مفاهیم یادگیری ماشین را به راهکارهای کاربردی در دنیای واقعی تبدیل می‌کنم.",
      exploreProjects: "مشاهده پروژه‌ها",
      visitGithub: "مشاهده گیت‌هاب",
      terminalTitle: "merkavii@ai-lab: ~/workspace",
      terminalReplay: "اجرای مجدد",
      terminalStatus: "فعال",
      visualCaption: "فضای برداری • گراف استنتاج",
    },
    about: {
      eyebrow: "۰۱ / درباره من",
      title: "کمی درباره من",
      paragraph1:
        "من علاقه‌مند به مهندسی هوش مصنوعی، یادگیری ماشین، یادگیری عمیق و ساخت سیستم‌های نرم‌افزاری هوشمند هستم.",
      paragraph2:
        "از حل مسائل واقعی با برنامه‌نویسی، آزمایش تکنولوژی‌های جدید هوش مصنوعی و توسعه مهارت‌های مهندسی خودم لذت می‌برم.",
      pillars: [
        {
          title: "سیستم‌های کاربردی ML",
          description:
            "طراحی پایپ‌لاین‌های قابل تکرار از پیش‌پردازش داده‌ها و آموزش مدل تا استنتاج و ارزیابی دقیق.",
        },
        {
          title: "بردارها و بازیابی هوشمند",
          description:
            "پیاده‌سازی جستجوی معنایی، ایندکس‌گذاری برداری و سیستم‌های RAG مبتنی بر اسناد و تصویر.",
        },
        {
          title: "توسعه Backend و API",
          description:
            "ارائه مدل‌های هوش مصنوعی در قالب سرویس‌های تمیز و استاندارد با FastAPI، اعتبارسنجی داده و ذخیره‌سازی ساختاریافته.",
        },
      ],
    },
    expertise: {
      eyebrow: "۰۲ / تخصص‌های فنی",
      title: "تخصص‌ها و مهارت‌های فنی",
      subtitle:
        "زبان‌ها، فریم‌ورک‌ها و تکنولوژی‌هایی که به‌صورت عملی در توسعه سیستم‌های هوش مصنوعی و نرم‌افزار از آن‌ها استفاده می‌کنم.",
    },
    techStack: {
      eyebrow: "۰۳ / معماری ابزارها",
      title: "نمای بصری استک فنی",
      subtitle:
        "ارتباط تکنولوژی‌ها در جریان کار من از پردازش داده و مدل‌سازی تا بازیابی برداری و ارائه API.",
      layers: {
        core: "زبان‌های پایه",
        ml: "یادگیری ماشین و عمیق",
        "vision-nlp": "بینایی، NLP و بازیابی",
        "backend-tools": "سرویس‌ها و ابزارهای کار",
      },
    },
    projects: {
      eyebrow: "۰۴ / پروژه‌های برگزیده",
      title: "پروژه‌های شاخص",
      subtitle:
        "مجموعه‌ای از پروژه‌های مهندسی من در گیت‌هاب با جزئیات واقعی معماری، چالش‌ها و پیاده‌سازی.",
      statusCompleted: "پیاده‌سازی‌شده",
      statusInProgress: "در حال توسعه",
      viewDetails: "معماری و جزئیات",
      viewRepo: "مخزن گیت‌هاب",
      modal: {
        close: "بستن جزئیات پروژه",
        problem: "بیان مسئله",
        solution: "راه‌حل مهندسی",
        architecture: "معماری سیستم",
        technologies: "تکنولوژی‌های استفاده‌شده",
        challenges: "چالش‌های فنی",
        features: "ویژگی‌های کلیدی",
        openGithub: "مشاهده مخزن در گیت‌هاب",
      },
    },
    github: {
      eyebrow: "۰۵ / متن‌باز",
      title: "فعالیت و مخازن گیت‌هاب",
      subtitle:
        "اطلاعات واقعی مخازن عمومی، زبان‌های پراستفاده و آخرین بروزرسانی‌های پروفایل @merkavii در گیت‌هاب.",
      liveBadge: "داده زنده GitHub API",
      fallbackBadge: "داده ثبت‌شده معتبر",
      profileCta: "مشاهده پروفایل کامل گیت‌هاب",
      stats: {
        publicRepos: "مخازن عمومی",
        recentEvents: "رویدادهای عمومی (۹۰ روز)",
        followers: "دنبال‌کنندگان",
        stars: "مجموع ستاره‌ها",
      },
      recentEventsNote:
        "رویدادهای عمومی ۹۰ روز اخیر در فید رسمی گیت‌هاب",
      languagesTitle: "زبان‌های پراستفاده",
      latestReposTitle: "آخرین مخازن",
      noDescription: "مخزن فعال مهندسی در گیت‌هاب.",
      updatedLabel: "بروزرسانی",
      loadingText: "در حال همگام‌سازی با GitHub API...",
    },
    contact: {
      eyebrow: "۰۶ / ارتباط با من",
      title: "بیایید چیزی ارزشمند بسازیم.",
      description:
        "ایده جذابی دارید یا مایل به همکاری در پروژه‌های هوش مصنوعی هستید؟ خوشحال می‌شوم با من در ارتباط باشید.",
      githubLabel: "گیت‌هاب",
      githubSubtitle: "github.com/merkavii",
      emailLabel: "ایمیل",
      emailSubtitle: "mohammadho3in2010@gmail.com",
      copyEmail: "کپی ایمیل",
      copiedEmail: "کپی شد!",
      sendEmail: "ارسال ایمیل",
    },
    footer: {
      tagline: "طراحی و توسعه با علاقه به دنیای تکنولوژی.",
      copyright: "© ۲۰۲۶ محمدحسین. تمامی حقوق محفوظ است.",
      navigationTitle: "دسترسی سریع",
      connectTitle: "ارتباط",
    },
  },
};
