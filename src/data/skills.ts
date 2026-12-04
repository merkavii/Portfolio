import type { SkillCategory, TechStackNode } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: {
      en: "Programming",
      fa: "برنامه‌نویسی",
    },
    subtitle: {
      en: "Core languages for data pipelines, modeling, and web interfaces",
      fa: "زبان‌های اصلی برای پایپ‌لاین‌های داده، مدل‌سازی و رابط‌های وب",
    },
    iconKey: "code",
    items: [
      { id: "python", name: "Python", iconKey: "python" },
      { id: "javascript", name: "JavaScript", iconKey: "javascript" },
    ],
  },
  {
    id: "machine-learning",
    title: {
      en: "Machine Learning",
      fa: "یادگیری ماشین",
    },
    subtitle: {
      en: "Statistical modeling, feature engineering, and numerical analysis",
      fa: "مدل‌سازی آماری، مهندسی ویژگی و تحلیل عددی داده‌ها",
    },
    iconKey: "ml",
    items: [
      { id: "scikit-learn", name: "Scikit-learn", iconKey: "scikit" },
      { id: "numpy", name: "NumPy", iconKey: "numpy" },
      { id: "pandas", name: "Pandas", iconKey: "pandas" },
      { id: "matplotlib", name: "Matplotlib", iconKey: "matplotlib" },
    ],
  },
  {
    id: "deep-learning",
    title: {
      en: "Deep Learning",
      fa: "یادگیری عمیق",
    },
    subtitle: {
      en: "Neural architectures for representation learning and perception",
      fa: "معماری‌های شبکه‌های عصبی برای یادگیری بازنمایی و ادراک",
    },
    iconKey: "dl",
    items: [
      { id: "pytorch", name: "PyTorch", iconKey: "pytorch" },
      { id: "tensorflow", name: "TensorFlow", iconKey: "tensorflow" },
      { id: "neural-networks", name: "Neural Networks", iconKey: "neural" },
      { id: "cnn", name: "CNN", iconKey: "cnn" },
      { id: "vision-transformers", name: "Vision Transformers", iconKey: "vit" },
    ],
  },
  {
    id: "computer-vision",
    title: {
      en: "Computer Vision",
      fa: "بینایی ماشین",
    },
    subtitle: {
      en: "Image processing, multimodal embeddings, and visual similarity search",
      fa: "پردازش تصویر، امبدینگ‌های چندوجهی و جستجوی شباهت بصری",
    },
    iconKey: "cv",
    items: [
      { id: "opencv", name: "OpenCV", iconKey: "opencv" },
      { id: "clip", name: "CLIP", iconKey: "clip" },
      { id: "faiss", name: "FAISS", iconKey: "faiss" },
      { id: "image-retrieval", name: "Image Retrieval", iconKey: "retrieval" },
    ],
  },
  {
    id: "nlp-llm",
    title: {
      en: "NLP & LLM",
      fa: "پردازش زبان و LLM",
    },
    subtitle: {
      en: "Semantic retrieval, vector indexing, and grounded generation",
      fa: "بازیابی معنایی، ایندکس‌گذاری برداری و تولید پاسخ مستند",
    },
    iconKey: "nlp",
    items: [
      { id: "nlp", name: "NLP", iconKey: "nlp" },
      { id: "embeddings", name: "Embeddings", iconKey: "embeddings" },
      { id: "rag", name: "RAG", iconKey: "rag" },
      { id: "vector-search", name: "Vector Search", iconKey: "vector" },
      { id: "llm-apis", name: "LLM APIs", iconKey: "llm" },
    ],
  },
  {
    id: "backend",
    title: {
      en: "Backend Development",
      fa: "توسعه Backend",
    },
    subtitle: {
      en: "Serving ML models and retrieval pipelines through clean services",
      fa: "ارائه مدل‌های یادگیری ماشین و پایپ‌لاین‌های بازیابی از طریق سرویس‌های وب",
    },
    iconKey: "backend",
    items: [
      { id: "fastapi", name: "FastAPI", iconKey: "fastapi" },
      { id: "flask", name: "Flask", iconKey: "flask" },
      { id: "rest-apis", name: "REST APIs", iconKey: "api" },
    ],
  },
  {
    id: "tools",
    title: {
      en: "Tools & Workflow",
      fa: "ابزارها و جریان کار",
    },
    subtitle: {
      en: "Version control, experimentation, and daily engineering environment",
      fa: "کنترل نسخه، آزمایش‌های سریع و محیط توسعه روزانه",
    },
    iconKey: "tools",
    items: [
      { id: "git", name: "Git", iconKey: "git" },
      { id: "github", name: "GitHub", iconKey: "github" },
      { id: "jupyter", name: "Jupyter Notebook", iconKey: "jupyter" },
      { id: "vscode", name: "VS Code", iconKey: "vscode" },
    ],
  },
];

export const TECH_STACK_NODES: TechStackNode[] = [
  {
    id: "ts-python",
    name: "Python",
    iconKey: "python",
    layer: "core",
    role: { en: "Primary AI & Backend Language", fa: "زبان اصلی هوش مصنوعی و بک‌اند" },
  },
  {
    id: "ts-js",
    name: "JavaScript",
    iconKey: "javascript",
    layer: "core",
    role: { en: "Web UI & Dashboards", fa: "رابط وب و داشبوردها" },
  },
  {
    id: "ts-pytorch",
    name: "PyTorch",
    iconKey: "pytorch",
    layer: "ml",
    role: { en: "Deep Learning & CUDA Inference", fa: "یادگیری عمیق و استنتاج GPU" },
  },
  {
    id: "ts-tensorflow",
    name: "TensorFlow",
    iconKey: "tensorflow",
    layer: "ml",
    role: { en: "Neural Network Training", fa: "آموزش شبکه‌های عصبی" },
  },
  {
    id: "ts-scikit",
    name: "Scikit-learn",
    iconKey: "scikit",
    layer: "ml",
    role: { en: "Classical ML & Anomaly Models", fa: "یادگیری ماشین کلاسیک و تشخیص ناهنجاری" },
  },
  {
    id: "ts-numpy",
    name: "NumPy",
    iconKey: "numpy",
    layer: "ml",
    role: { en: "Vector & Matrix Computation", fa: "محاسبات برداری و ماتریسی" },
  },
  {
    id: "ts-pandas",
    name: "Pandas",
    iconKey: "pandas",
    layer: "ml",
    role: { en: "Tabular & Time-Series Prep", fa: "آماده‌سازی داده‌های جدولی و سری زمانی" },
  },
  {
    id: "ts-opencv",
    name: "OpenCV",
    iconKey: "opencv",
    layer: "vision-nlp",
    role: { en: "Image Processing & OCR Prep", fa: "پردازش تصویر و آماده‌سازی OCR" },
  },
  {
    id: "ts-clip",
    name: "CLIP",
    iconKey: "clip",
    layer: "vision-nlp",
    role: { en: "512-D Multimodal Embeddings", fa: "امبدینگ‌های معنایی ۵۱۲ بعدی" },
  },
  {
    id: "ts-faiss",
    name: "FAISS",
    iconKey: "faiss",
    layer: "vision-nlp",
    role: { en: "Nearest-Neighbor Vector Search", fa: "جستجوی سریع بردارهای همسایه" },
  },
  {
    id: "ts-rag",
    name: "RAG & Embeddings",
    iconKey: "rag",
    layer: "vision-nlp",
    role: { en: "Semantic Retrieval & Citations", fa: "بازیابی معنایی و ارجاع به منابع" },
  },
  {
    id: "ts-fastapi",
    name: "FastAPI",
    iconKey: "fastapi",
    layer: "backend-tools",
    role: { en: "Typed Inference REST APIs", fa: "سرویس‌های استنتاج تایپ‌شده" },
  },
  {
    id: "ts-flask",
    name: "Flask",
    iconKey: "flask",
    layer: "backend-tools",
    role: { en: "Lightweight Web Services", fa: "سرویس‌های وب سبک" },
  },
  {
    id: "ts-git",
    name: "Git & GitHub",
    iconKey: "github",
    layer: "backend-tools",
    role: { en: "Version Control & Workflows", fa: "کنترل نسخه و همکاری کدنویسی" },
  },
  {
    id: "ts-jupyter",
    name: "Jupyter",
    iconKey: "jupyter",
    layer: "backend-tools",
    role: { en: "Experiments & Evaluation", fa: "آزمایش مدل و ارزیابی نتایج" },
  },
  {
    id: "ts-vscode",
    name: "VS Code",
    iconKey: "vscode",
    layer: "backend-tools",
    role: { en: "Primary Engineering IDE", fa: "محیط توسعه اصلی" },
  },
];
