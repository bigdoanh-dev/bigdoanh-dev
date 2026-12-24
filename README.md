# Nguyễn Viết Doanh

**AI & Backend Developer · Software Engineering**

Tôi là sinh viên Công nghệ phần mềm tại Trường Đại học Điện lực, hiện thực tập AI / Backend tại AIRC – Viện Công nghệ thông tin, ĐHQGHN. Tôi tập trung vào hệ thống AI hỗ trợ học tập, truy xuất tài liệu và quản lý ngữ cảnh hội thoại.

[GitHub](https://github.com/bigdoanh-dev) · [LinkedIn](https://www.linkedin.com/in/nguyễn-viết-doanh-0425093ab/) · [Email](mailto:vietdoanhk5@gmail.com)

## Kinh nghiệm

### AI / Backend Intern — AIRC

*10/2026 – Hiện tại*

Tham gia phát triển DocPrep, nền tảng AI Tutor hỗ trợ học tập y khoa.

- Tham gia xây dựng giao diện học tập, thi thử và theo dõi tiến độ, tích hợp API trên [nhánh main](https://github.com/bigdoanh-dev/Docprep/tree/main).
- Phát triển và kiểm thử luồng hội thoại nhiều lượt, tham chiếu ngữ cảnh, tóm tắt phiên và quản lý bộ nhớ trên [nhánh feat/multi-turn-memory-fixes](https://github.com/bigdoanh-dev/Docprep/tree/feat/multi-turn-memory-fixes).

## Dự án

| Dự án | Thời gian | Nội dung | Mã nguồn |
| --- | --- | --- | --- |
| DocPrep | 10/2026 – Hiện tại | AI Tutor, truy xuất tài liệu và hội thoại nhiều lượt | [Repository](https://github.com/bigdoanh-dev/Docprep) |
| AILSS | 07/2026 – Hiện tại | Hệ thống hỗ trợ học tập tích hợp AI; nghiên cứu kiến trúc microservice với RabbitMQ | [Repository](https://github.com/bigdoanh-dev/AILSS-AI-Powered-Learning-Support-System.) |
| OCR & chữ ký số | 06/2026 – 12/2026 | Nhận dạng công văn tiếng Việt, hiệu chỉnh OCR và tích hợp chữ ký số | [Repository](https://github.com/bigdoanh-dev/OCR_test) |

## Nghiên cứu khoa học

1. **Security Features in MariaDB and PostgreSQL and Applying in Software Engineering**  
   EEE-AM 2025 · IEEE Xplore · Đã xuất bản · [DOI](https://doi.org/10.1109/EEE-AM66675.2025.11473793)
2. **Applying Security Features of Apache Spark and Elasticsearch Platforms for Encrypted Document Management, Storage, and Retrieval**  
   IC3T 2026 · Springer Nature · Đã chấp nhận
3. **A RabbitMQ-Driven Microservice Architecture Integrated with Generative AI for Educational Question Bank Management**  
   ICMEET 2026 · Springer Nature · Đã chấp nhận · **Best Paper Award – Top 5%**
4. **A Workflow-Centric System Integrating Domain-Adapted OCR and PDF/CMS Digital Signatures for Incoming and Outgoing Vietnamese Official Documents**  
   Innovations in Systems and Software Engineering · Springer Nature · Đã nộp, chờ phản biện

## Kỹ năng và học vấn

- **AI & xử lý tài liệu** — RAG, LLM, OCR, embeddings, truy xuất lai
- **Backend & dữ liệu** — Python, FastAPI, PostgreSQL, Redis, RabbitMQ
- **Công cụ** — Git, Docker, React, TypeScript, GitHub Actions
- **Trường Đại học Điện lực** — Công nghệ phần mềm, 09/2023 – Hiện tại, GPA 3.43/4

## Website portfolio

Giao diện được xây dựng bằng React và Vite. Sau khi bật GitHub Pages với nguồn **GitHub Actions**, website sẽ được triển khai tại [bigdoanh-dev.github.io/Profile-ca-nhan](https://bigdoanh-dev.github.io/Profile-ca-nhan/).

Chạy trên máy với Node.js 22 và npm

~~~sh
npm ci
npm run dev
~~~

Tạo và xem bản build

~~~sh
npm run build
npm run preview
~~~

Dữ liệu website nằm trong `src/app/content.ts`. Giao diện nằm trong `src/app/App.tsx` và `src/styles/portfolio.css`. Workflow `.github/workflows/deploy.yml` triển khai khi có thay đổi trên `main`.
