import type { ProjectItem } from "@/types/portfolio";

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "sensor-anomaly-detection",
    slug: "sensor-anomaly-detection",
    emblemKey: "sensor",
    categories: ["ai-ml", "web-dev"],
    repoName: "SensorAnomalyDetection",
    repoUrl: "https://github.com/merkavii/SensorAnomalyDetection",
    status: "completed",
    title: {
      en: "Sensor Anomaly Detection",
      fa: "تشخیص ناهنجاری سنسورهای صنعتی",
    },
    shortDescription: {
      en: "An industrial predictive maintenance system designed to detect abnormal patterns in sensor data, including temperature, vibration, and pressure.",
      fa: "یک سیستم نگهداری پیش‌بینانه صنعتی برای شناسایی الگوهای غیرعادی در داده‌های سنسور از جمله دما، ارتعاش و فشار.",
    },
    techStack: ["Python", "Machine Learning", "Data Analysis"],
    modal: {
      problem: {
        en: "Industrial machinery generates multivariate sensor streams where single-variable Z-score thresholds trigger excessive false alarms and fail to pinpoint which sensor caused an anomaly.",
        fa: "تجهیزات صنعتی جریان‌های چندمتغیره سنسور تولید می‌کنند که در آن‌ها روش‌های ساده آستانه Z-Score خطای مثبت کاذب بالایی دارند و نمی‌توانند سنسور عامل ناهنجاری را مشخص کنند.",
      },
      solution: {
        en: "Implemented an unsupervised Isolation Forest pipeline trained strictly on leak-free normal telemetry (9,405 SKAB baseline records), combined with per-sensor Z-score root-cause attribution and a FastAPI monitoring service.",
        fa: "یک پایپ‌لاین بدون نظارت با الگوریتم Isolation Forest روی داده‌های کاملاً سالم پایه (۹٬۴۰۵ رکورد بنچمارک SKAB) بدون نشت داده آموزش داده شد و همراه با ریشه‌یابی Z-Score برای هر سنسور و سرویس FastAPI پیاده‌سازی گردید.",
      },
      architectureSummary: {
        en: "SKAB Telemetry Ingestion → Leak-Free Baseline Fitting (IsolationForest + Sensor Statistics) → Predictor with Z-Score Attribution → FastAPI Service (/predict, /history, /drift, /dashboard) + SQLite Persistence.",
        fa: "ورود داده‌های SKAB ← آموزش بدون نشت روی داده سالم (IsolationForest + آمار پایه) ← موتور استنتاج با ریشه‌یابی سنسور ← سرویس FastAPI (/predict، /history، /drift، /dashboard) و ذخیره‌سازی SQLite.",
      },
      architectureFlow: [
        {
          label: "SKAB Loader",
          detail: {
            en: "Time-series ingestion & feature/label splitting",
            fa: "خواندن سری زمانی و تفکیک ویژگی‌ها",
          },
        },
        {
          label: "IsolationForest",
          detail: {
            en: "Multivariate anomaly scoring on clean baseline",
            fa: "امتیازدهی ناهنجاری چندمتغیره روی خط پایه سالم",
          },
        },
        {
          label: "Root-Cause Z-Score",
          detail: {
            en: "Isolates top contributing sensor per event",
            fa: "تشخیص سنسور دارای بیشترین انحراف",
          },
        },
        {
          label: "FastAPI + SQLite",
          detail: {
            en: "Inference, drift checks & Chart.js dashboard",
            fa: "استنتاج بلادرنگ، تشخیص Drift و داشبورد",
          },
        },
      ],
      technologies: [
        "Python",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "FastAPI",
        "Pydantic",
        "SQLite",
        "Pytest",
      ],
      challenges: {
        en: [
          "Eliminating target leakage by fitting scaling statistics and Isolation Forest strictly on normal baseline telemetry.",
          "Reducing false positives compared to the univariate Z-score baseline (0.00 normal recall) to >0.90 normal recall on valve1_0.csv.",
          "Detecting statistical data drift across incoming windows when sensor distributions shift more than 2 standard deviations.",
        ],
        fa: [
          "جلوگیری از نشت داده با محاسبه میانگین، انحراف معیار و آموزش مدل صرفاً روی داده‌های سالم پایه.",
          "کاهش چشمگیر هشدارهای کاذب نسبت به روش پایه Z-Score و افزایش بازخوانی وضعیت عادی به بالای ۰.۹۰ روی داده valve1_0.csv.",
          "پایش تغییر توزیع داده‌ها (Data Drift) در پنجره زمانی اخیر برای هشدار انحراف بیش از ۲ انحراف معیار.",
        ],
      },
      features: {
        en: [
          "Leak-free unsupervised Isolation Forest model serialized with joblib",
          "Real-time top-contributing sensor isolation via Z-score deviation",
          "FastAPI endpoints (/health, /predict, /history, /drift, /dashboard) with Pydantic validation",
          "SQLite prediction logging and statistical Data Drift monitoring",
          "Automated unit and integration tests using pytest",
        ],
        fa: [
          "مدل Isolation Forest بدون نشت داده با ذخیره‌سازی پایپ‌لاین استنتاج",
          "ریشه‌یابی لحظه‌ای سنسور عامل ناهنجاری با محاسبه انحراف Z-Score",
          "سرویس FastAPI شامل مسیرهای /predict، /history، /drift و /dashboard با اعتبارسنجی Pydantic",
          "ثبت تاریخچه پیش‌بینی‌ها در SQLite و پایش آماری Data Drift",
          "تست‌های خودکار واحد و یکپارچه‌سازی با pytest",
        ],
      },
    },
  },
  {
    id: "company-knowledge-assistant",
    slug: "company-knowledge-assistant",
    emblemKey: "knowledge",
    categories: ["ai-ml", "deep-learning", "web-dev"],
    repoName: "CompanyKnowledgeAssistant",
    repoUrl: "https://github.com/merkavii/CompanyKnowledgeAssistant",
    status: "completed",
    title: {
      en: "Company Knowledge Assistant",
      fa: "دستیار هوشمند دانش سازمانی",
    },
    shortDescription: {
      en: "An AI-powered knowledge assistant designed to retrieve and organize information from company documents using semantic search and vector-based retrieval.",
      fa: "یک دستیار هوشمند دانش برای بازیابی و سازمان‌دهی اطلاعات از اسناد سازمانی با استفاده از جستجوی معنایی و بازیابی برداری.",
    },
    techStack: ["Python", "Embeddings", "Vector Search", "RAG"],
    modal: {
      problem: {
        en: "Internal organizational knowledge is scattered across PDF and text files with different departmental permissions, making keyword search brittle and creating access-control risks.",
        fa: "دانش سازمانی در فایل‌های پراکنده PDF و متنی با سطوح دسترسی متفاوت نگهداری می‌شود که جستجوی کلیدواژه‌ای را ناکارآمد کرده و ریسک دسترسی غیرمجاز ایجاد می‌کند.",
      },
      solution: {
        en: "Built an enterprise-oriented RAG backend with FastAPI featuring Role-Based Access Control (RBAC), overlapping text chunking, normalized 384-D BAAI/bge-small-en-v1.5 embeddings, local persistent vector storage, and citation-enforced LLM answers.",
        fa: "یک سیستم RAG مبتنی بر FastAPI با کنترل دسترسی مبتنی بر نقش (RBAC)، قطعه‌بندی هم‌پوشان متن، امبدینگ‌های ۳۸۴ بعدی BAAI/bge-small-en-v1.5، ذخیره‌سازی برداری پایدار محلی و تولید پاسخ با ذکر منبع دقیق پیاده‌سازی شد.",
      },
      architectureSummary: {
        en: "PDF/TXT Upload (/ingest) → TextChunker (overlap=20) → DocumentEmbedder (bge-small-en-v1.5) → LocalPersistentVectorStore (.npy + JSON with RBAC filter) → Grounded LLM Generator (/ask).",
        fa: "بارگذاری PDF/TXT (/ingest) ← قطعه‌بندی متن ← تولید امبدینگ (bge-small-en-v1.5) ← مخزن برداری محلی با فیلتر نقش‌های مجاز ← تولید پاسخ مستند به منبع (/ask).",
      },
      architectureFlow: [
        {
          label: "Document Ingestion",
          detail: {
            en: "Extracts PDF/TXT text & assigns RBAC roles",
            fa: "استخراج متن PDF/TXT و تخصیص نقش‌های دسترسی",
          },
        },
        {
          label: "Text Chunker",
          detail: {
            en: "Splits documents with configurable overlap",
            fa: "تقسیم متن به قطعات با هم‌پوشانی کنترل‌شده",
          },
        },
        {
          label: "Embedder + Vector Store",
          detail: {
            en: "bge-small-en-v1.5 + cosine search & role filtering",
            fa: "امبدینگ و جستجوی کسینوسی همراه با فیلتر RBAC",
          },
        },
        {
          label: "Grounded Generator",
          detail: {
            en: "Zero-temperature synthesis with file citations",
            fa: "تولید پاسخ قطعی با ارجاع به نام فایل منبع",
          },
        },
      ],
      technologies: [
        "Python",
        "FastAPI",
        "SentenceTransformers",
        "NumPy",
        "Pydantic",
        "PyPDF",
        "OpenAI SDK",
      ],
      challenges: {
        en: [
          "Enforcing Role-Based Access Control directly during vector similarity ranking so unauthorized chunks never reach the LLM context.",
          "Preventing model hallucinations by applying a similarity threshold (0.3) and zero-temperature system prompts requiring inline source file citations.",
          "Persisting chunks and embeddings cleanly on disk (chunks.json + embeddings.npy) for fast local reloads.",
        ],
        fa: [
          "اعمال کنترل دسترسی مبتنی بر نقش (RBAC) در لحظه رتبه‌بندی بردارها تا اسناد غیرمجاز وارد زمینه مدل نشوند.",
          "کاهش توهم مدل زبانی با تعریف آستانه شباهت (۰.۳)، دمای صفر و اجبار مدل به ذکر نام فایل منبع.",
          "ذخیره‌سازی پایدار بردارها و قطعات متنی روی دیسک (chunks.json و embeddings.npy) برای بارگذاری سریع.",
        ],
      },
      features: {
        en: [
          "Document ingestion endpoint supporting PDF and TXT files with role metadata",
          "Role-Based Access Control (RBAC) filtering during semantic vector search",
          "Normalized embeddings via BAAI/bge-small-en-v1.5 for fast dot-product similarity",
          "Persistent local vector storage and automated evaluation dataset support",
          "Citation tracking returning exact source filenames alongside generated answers",
        ],
        fa: [
          "مسیر /ingest برای دریافت فایل‌های PDF و TXT به همراه نقش‌های دسترسی",
          "فیلتر دسترسی RBAC در حین جستجوی شباهت برداری",
          "تولید بردارهای نرمال‌شده با مدل BAAI/bge-small-en-v1.5 برای جستجوی سریع",
          "ذخیره‌سازی پایدار محلی و ساختار ارزیابی کیفیت پرسش و پاسخ",
          "بازگرداندن نام فایل‌های منبع در کنار پاسخ تولیدشده",
        ],
      },
    },
  },
  {
    id: "visual-search-system",
    slug: "visual-search-system",
    emblemKey: "vision",
    categories: ["ai-ml", "deep-learning", "computer-vision", "web-dev"],
    repoName: "VisualSearchSystem",
    repoUrl: "https://github.com/merkavii/VisualSearchSystem",
    status: "completed",
    title: {
      en: "Visual Search System",
      fa: "سیستم جستجوی بصری تصاویر",
    },
    shortDescription: {
      en: "An image retrieval system that uses CLIP embeddings and FAISS to find visually similar images.",
      fa: "یک سیستم بازیابی تصویر که با استفاده از امبدینگ‌های CLIP و موتور FAISS تصاویر مشابه بصری را پیدا می‌کند.",
    },
    techStack: ["Python", "CLIP", "FAISS", "Computer Vision"],
    modal: {
      problem: {
        en: "Traditional pixel-by-pixel image comparison fails when lighting, viewpoints, or backgrounds change and cannot capture high-level visual semantics.",
        fa: "مقایسه پیکسلی تصاویر در برابر تغییر نور، زاویه یا پس‌زمینه آسیب‌پذیر است و نمی‌تواند شباهت معنایی و بصری تصاویر را درک کند.",
      },
      solution: {
        en: "Created a semantic image retrieval engine that encodes images into 512-dimensional CLIP (clip-ViT-B-32) embeddings and performs fast nearest-neighbor search in Facebook FAISS (IndexFlatL2) via a FastAPI and Streamlit stack.",
        fa: "یک موتور جستجوی معنایی تصویر ساخته شد که تصاویر را به بردارهای ۵۱۲ بعدی CLIP (مدل clip-ViT-B-32) تبدیل کرده و با ایندکس IndexFlatL2 در FAISS نزدیک‌ترین تصاویر را از طریق FastAPI و Streamlit بازیابی می‌کند.",
      },
      architectureSummary: {
        en: "Query Image Upload (Streamlit) → FastAPI (/search) → CLIP ViT-B-32 (512-D Vector) → FAISS IndexFlatL2 Nearest-Neighbor Search → Top-K Images & Distance Scores.",
        fa: "آپلود تصویر (Streamlit) ← سرور FastAPI (/search) ← استخراج بردار ۵۱۲ بعدی CLIP ← جستجوی FAISS IndexFlatL2 ← نمایش K تصویر مشابه و امتیاز فاصله.",
      },
      architectureFlow: [
        {
          label: "Image Upload",
          detail: {
            en: "Validates jpg, jpeg, png, webp query images",
            fa: "اعتبارسنجی تصاویر ورودی در رابط کاربری و API",
          },
        },
        {
          label: "CLIP ViT-B-32",
          detail: {
            en: "Encodes visual semantics into 512-D vectors",
            fa: "تبدیل تصویر به بردار معنایی ۵۱۲ بعدی",
          },
        },
        {
          label: "FAISS IndexFlatL2",
          detail: {
            en: "Fast L2 nearest-neighbor search on persisted index",
            fa: "جستجوی سریع همسایه‌های نزدیک روی ایندکس ذخیره‌شده",
          },
        },
        {
          label: "Top-K Results",
          detail: {
            en: "Maps vector IDs to image paths with distances",
            fa: "نگاشت شناسه‌ها به مسیر تصاویر و نمایش فاصله شباهت",
          },
        },
      ],
      technologies: [
        "Python",
        "CLIP (clip-ViT-B-32)",
        "FAISS",
        "PyTorch",
        "SentenceTransformers",
        "FastAPI",
        "Streamlit",
        "Pillow",
        "NumPy",
      ],
      challenges: {
        en: [
          "Maintaining exact alignment between FAISS vector index positions and image file paths stored on disk.",
          "Supporting persistent index loading/creation so large image collections do not need re-encoding on every startup.",
          "Managing temporary query uploads safely and supporting PyTorch CUDA acceleration when GPU hardware is available.",
        ],
        fa: [
          "حفظ نگاشت دقیق بین اندیس بردارها در FAISS و مسیر فایل تصاویر روی دیسک.",
          "بارگذاری یا ساخت پایدار ایندکس FAISS روی دیسک برای جلوگیری از استخراج مجدد بردارها در هر اجرا.",
          "مدیریت ایمن فایل‌های موقت ورودی و پشتیبانی از شتاب‌دهی GPU با PyTorch CUDA.",
        ],
      },
      features: {
        en: [
          "512-D semantic image embeddings extracted with SentenceTransformers CLIP",
          "Fast similarity search using Facebook FAISS IndexFlatL2",
          "Top-K visually similar retrieval with L2 similarity distance scores",
          "FastAPI /search REST endpoint paired with an interactive Streamlit frontend",
          "PyTorch CUDA support for accelerated embedding generation",
        ],
        fa: [
          "استخراج امبدینگ‌های ۵۱۲ بعدی معنایی با CLIP",
          "جستجوی سریع شباهت برداری با استفاده از FAISS IndexFlatL2",
          "بازگرداندن K تصویر مشابه به همراه مقدار فاصله شباهت",
          "وب‌سرویس FastAPI (/search) در کنار رابط تعاملی Streamlit",
          "پشتیبانی از شتاب‌دهنده سخت‌افزاری CUDA در PyTorch",
        ],
      },
    },
  },
  {
    id: "ai-invoice-processing",
    slug: "ai-invoice-processing",
    emblemKey: "invoice",
    categories: ["ai-ml", "computer-vision"],
    repoName: "IntelliInvoice",
    repoUrl: "https://github.com/merkavii/IntelliInvoice",
    status: "in-progress",
    title: {
      en: "AI-Powered Invoice Processing System",
      fa: "سیستم هوشمند پردازش فاکتورها",
    },
    shortDescription: {
      en: "An intelligent document processing system designed to extract, validate, and structure information from invoices using AI-powered document processing techniques.",
      fa: "یک سیستم هوشمند پردازش اسناد برای استخراج، اعتبارسنجی و ساختاردهی اطلاعات فاکتورها با تکنیک‌های Document AI و OCR.",
    },
    techStack: ["Python", "OCR", "Document AI", "Automation"],
    modal: {
      problem: {
        en: "Invoices arrive across inconsistent vendor layouts, scanned PDFs, and images, making manual data entry slow, repetitive, and prone to transcription errors.",
        fa: "فاکتورها در قالب‌های متنوع، فایل‌های PDF اسکن‌شده و تصاویر دریافت می‌شوند و ورود دستی اطلاعات آن‌ها زمان‌بر و مستعد خطای انسانی است.",
      },
      solution: {
        en: "Currently designing an automated document intelligence workflow that combines OCR extraction, structured field parsing, and arithmetic validation to convert raw invoices into clean, verified JSON records.",
        fa: "در حال طراحی یک جریان کار هوشمند پردازش اسناد با ترکیب OCR، استخراج فیلدهای کلیدی و قوانین اعتبارسنجی عددی برای تبدیل فاکتورهای خام به داده‌های ساختاریافته و معتبر.",
      },
      architectureSummary: {
        en: "Planned Pipeline: Invoice Input (PDF/Image) → Image Preprocessing & OCR → Structured Field Extraction → Validation Checks → Structured Output.",
        fa: "معماری در حال توسعه: دریافت فاکتور (PDF/تصویر) ← پیش‌پردازش و OCR ← استخراج فیلدهای ساختاری ← اعتبارسنجی منطقی و عددی ← خروجی استاندارد.",
      },
      architectureFlow: [
        {
          label: "Document Input",
          detail: {
            en: "Ingests scanned invoice images & PDFs",
            fa: "دریافت تصاویر و فایل‌های PDF فاکتور",
          },
        },
        {
          label: "OCR & Preprocessing",
          detail: {
            en: "Extracts text & spatial layout cues",
            fa: "پیش‌پردازش تصویر و استخراج متن با OCR",
          },
        },
        {
          label: "Field Structuring",
          detail: {
            en: "Maps vendor, date, items & totals to schema",
            fa: "نگاشت فروشنده، تاریخ، اقلام و مبالغ",
          },
        },
        {
          label: "Validation",
          detail: {
            en: "Checks line-item sums & field consistency",
            fa: "اعتبارسنجی جمع مبالغ و صحت فیلدها",
          },
        },
      ],
      technologies: ["Python", "OCR", "Document AI", "Automation"],
      challenges: {
        en: [
          "Handling diverse vendor templates, rotated scans, and varying image quality reliably.",
          "Designing deterministic post-extraction validation rules for taxes, subtotals, and line items.",
        ],
        fa: [
          "مدیریت قالب‌های متفاوت فروشندگان، اسکن‌های دارای چرخش و کیفیت متغیر تصاویر.",
          "طراحی قواعد اعتبارسنجی دقیق برای تطبیق جمع اقلام، مالیات و مبلغ نهایی.",
        ],
      },
      features: {
        en: [
          "Active development — modular OCR and Document AI pipeline",
          "Automated extraction of vendor metadata, line items, and totals",
          "Schema-based validation before exporting structured records",
        ],
        fa: [
          "در حال توسعه فعال — طراحی پایپ‌لاین ماژولار OCR و Document AI",
          "استخراج خودکار اطلاعات فروشنده، اقلام فاکتور و مبالغ کل",
          "اعتبارسنجی مبتنی بر اسکیما پیش از تولید خروجی ساختاریافته",
        ],
      },
    },
  },
];
