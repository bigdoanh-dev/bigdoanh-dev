export const links = {
  github: "https://github.com/bigdoanh-dev",
  linkedin: "https://www.linkedin.com/in/nguyễn-viết-doanh-0425093ab/",
  email: "mailto:vietdoanhk5@gmail.com",
  docprep: "https://github.com/bigdoanh-dev/Docprep",
  memory: "https://github.com/bigdoanh-dev/Docprep/tree/feat/multi-turn-memory-fixes",
  ailss: "https://github.com/bigdoanh-dev/AILSS-AI-Powered-Learning-Support-System.",
  ocr: "https://github.com/bigdoanh-dev/OCR_test",
};

export const projects = [
  {
    number: "01", title: "DocPrep", type: "AI · Backend", period: "10/2026 – Hiện tại",
    description: "Nền tảng hỗ trợ học tập với truy xuất tài liệu và hội thoại nhiều lượt. Tham gia phát triển luồng xử lý ngữ cảnh, quản lý bộ nhớ và kiểm thử các tình huống tham chiếu.",
    tags: ["Python", "FastAPI", "RAG", "PostgreSQL", "Redis"],
    url: links.docprep,
  },
  {
    number: "02", title: "AILSS", type: "Hệ thống học tập", period: "07/2026 – Hiện tại",
    description: "Hệ thống hỗ trợ học tập tích hợp AI. Nghiên cứu kiến trúc microservice dùng RabbitMQ cho xử lý bất đồng bộ và quản lý ngân hàng câu hỏi.",
    tags: ["RabbitMQ", "Microservices", "Generative AI"],
    url: links.ailss,
  },
  {
    number: "03", title: "OCR & chữ ký số", type: "Xử lý tài liệu", period: "06/2026 – 12/2026",
    description: "Nghiên cứu quy trình nhận dạng công văn tiếng Việt, hiệu chỉnh kết quả OCR và tích hợp chữ ký số trong quản lý văn bản đi, đến.",
    tags: ["OCR", "Document AI", "PDF/CMS"],
    url: links.ocr,
  },
];

export const papers = [
  {
    title: "Security Features in MariaDB and PostgreSQL and Applying in Software Engineering",
    venue: "EEE-AM 2025 · IEEE Xplore", status: "Đã xuất bản",
    url: "https://doi.org/10.1109/EEE-AM66675.2025.11473793",
  },
  {
    title: "Applying Security Features of Apache Spark and Elasticsearch Platforms for Encrypted Document Management, Storage, and Retrieval",
    venue: "IC3T 2026 · Springer Nature", status: "Đã chấp nhận",
  },
  {
    title: "A RabbitMQ-Driven Microservice Architecture Integrated with Generative AI for Educational Question Bank Management",
    venue: "ICMEET 2026 · Springer Nature", status: "Đã chấp nhận", award: "Best Paper Award – Top 5%",
  },
  {
    title: "A Workflow-Centric System Integrating Domain-Adapted OCR and PDF/CMS Digital Signatures for Incoming and Outgoing Vietnamese Official Documents",
    venue: "Innovations in Systems and Software Engineering · Springer Nature", status: "Đã nộp · Chờ phản biện",
  },
];

export const skills = [
  { name: "AI & xử lý tài liệu", items: ["RAG", "LLM", "OCR", "Embeddings", "Truy xuất lai"] },
  { name: "Backend & dữ liệu", items: ["Python", "FastAPI", "PostgreSQL", "Redis", "RabbitMQ"] },
  { name: "Công cụ & triển khai", items: ["Git", "Docker", "React", "TypeScript", "GitHub Actions"] },
];

