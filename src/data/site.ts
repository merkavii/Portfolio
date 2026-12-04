export const SITE_CONFIG = {
  brand: "MH.",
  name: {
    en: "Mohammad Hossein",
    fa: "محمدحسین",
  },
  role: {
    en: "AI Engineer | Machine Learning Developer",
    fa: "مهندس هوش مصنوعی | توسعه‌دهنده یادگیری ماشین",
  },
  githubUsername: "merkavii",
  githubUrl: "https://github.com/merkavii",
  email: "mohammadho3in2010@gmail.com",
  // Add your LinkedIn URL here when available, e.g. "https://linkedin.com/in/..."
  linkedinUrl: "" as string,
  terminalLines: [
    { type: "command" as const, text: "$ python build_something.py" },
    { type: "output" as const, text: "Initializing AI systems..." },
    { type: "success" as const, text: "Ready to create something meaningful." },
  ],
};
