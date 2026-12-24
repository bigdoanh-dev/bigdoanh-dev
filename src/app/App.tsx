import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import portrait from "../imports/9F87094A-F1FC-49AF-8B60-98D5D97E9634_1_105_c.jpeg";
import { links, projects, papers, skills } from "./content";

const navigation = [
  ["kinh-nghiem", "Kinh nghiệm"],
  ["du-an", "Dự án"],
  ["nghien-cuu", "Nghiên cứu"],
  ["ky-nang", "Kỹ năng"],
];

function ExternalLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle: string }) {
  return <div className="section-heading"><span className="section-index">{index} /</span><div><h2>{title}</h2><p>{subtitle}</p></div></div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="nav-wrap shell">
          <a className="brand" href="#trang-chu" aria-label="Nguyễn Viết Doanh, về đầu trang" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">ND<span>.</span></span><span className="brand-name">Viết Doanh</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Đóng menu" : "Mở menu"} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav id="site-nav" className={menuOpen ? "nav open" : "nav"} aria-label="Điều hướng chính">
            {navigation.map(([id, label]) => <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-contact" href="#lien-he" onClick={() => setMenuOpen(false)}>Liên hệ <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>
      <main id="trang-chu">
        <section className="hero shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> Đang thực tập tại AIRC</div>
            <p className="hero-kicker">PORTFOLIO CÁ NHÂN</p>
            <h1>Nguyễn Viết Doanh<span className="hero-role">AI &amp; Backend Developer</span></h1>
            <p className="hero-description">Sinh viên Công nghệ phần mềm tại EPU, tập trung vào hệ thống AI, xử lý tài liệu và backend. Tôi kết hợp nghiên cứu với triển khai sản phẩm thực tế.</p>
            <div className="hero-actions">
              <a className="button primary" href="#du-an">Khám phá dự án <ArrowDown size={17} /></a>
              <a className="button secondary" href="#lien-he">Liên hệ <ArrowRight size={17} /></a>
            </div>
            <div className="socials">
              <a href={links.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <span><MapPin size={17} /> Hà Nội, Việt Nam</span>
            </div>
          </div>
          <div className="portrait-panel">
            <div className="portrait-frame"><img src={portrait} alt="Nguyễn Viết Doanh đang đọc sách" /></div>
            <div className="portrait-caption"><span className="caption-line" /><span>Nguyễn Viết Doanh<small>Software Engineering</small></span></div>
          </div>
        </section>
        <div className="facts-band">
          <div className="shell facts">
            <div><strong>3.43 <small>/ 4</small></strong><span>GPA tại EPU</span></div>
            <div><strong>04</strong><span>Bài báo khoa học</span></div>
            <div><strong>Top 5%</strong><span>Best Paper Award · ICMEET 2026</span></div>
          </div>
        </div>
        <section className="section shell" id="kinh-nghiem">
          <SectionHeading index="01" title="Kinh nghiệm làm việc" subtitle="Công việc và đóng góp trong quá trình thực tập." />
          <article className="experience">
            <div className="experience-top">
              <div className="icon-box"><BriefcaseBusiness size={22} /></div>
              <div className="experience-title"><h3>AI / Backend Intern</h3><p>AIRC · Viện Công nghệ thông tin, ĐHQGHN</p></div>
              <span className="date">10/2026 – Hiện tại</span>
            </div>
            <p className="experience-intro">Tham gia phát triển AI Tutor / DocPrep, từ phân tích luồng học tập đến triển khai backend và cải thiện khả năng trả lời theo ngữ cảnh.</p>
            <div className="work-grid">
              <div><h4><Check size={17} /> Backend &amp; tích hợp</h4><p>Tham gia xây dựng API, xử lý tài liệu, truy xuất nguồn và tích hợp luồng học, luyện tập, ôn tập.</p></div>
              <div><h4><Check size={17} /> Hội thoại nhiều lượt</h4><p>Phát triển và kiểm thử luồng tham chiếu ngữ cảnh, tóm tắt phiên và quản lý bộ nhớ theo sự đồng ý của người dùng.</p></div>
            </div>
            <div className="branch-links"><span>Nhánh DocPrep</span><ExternalLink href={links.docprep + "/tree/main"}>main</ExternalLink><ExternalLink href={links.memory}>feat/multi-turn-memory-fixes</ExternalLink></div>
          </article>
        </section>
        <section className="section section-tint" id="du-an">
          <div className="shell">
            <SectionHeading index="02" title="Dự án tiêu biểu" subtitle="Các hệ thống AI, backend và xử lý tài liệu tôi đã tham gia." />
            <div className="project-grid">{projects.map(project =>
              <article className="project-card" key={project.title}>
                <div className="card-meta"><span>{project.type}</span><span>{project.number}</span></div>
                <h3>{project.title}</h3><p className="project-date">{project.period}</p>
                <p className="project-desc">{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <ExternalLink href={project.url} className="repo-link"><Github size={16} /> Xem repository</ExternalLink>
              </article>
            )}</div>
          </div>
        </section>
        <section className="section shell" id="nghien-cuu">
          <SectionHeading index="03" title="Nghiên cứu khoa học" subtitle="Công bố, bài được chấp nhận và bản thảo đang chờ kết quả." />
          <div className="paper-list">{papers.map((paper, i) =>
            <article className="paper" key={paper.title}>
              <span className="paper-number">0{i + 1}</span>
              <div><div className="paper-meta"><span>{paper.venue}</span><span className="paper-status">{paper.status}</span></div>
                <h3>{paper.title}</h3>
                {"award" in paper && <p className="award"><Award size={16} /> {paper.award}</p>}
                {"url" in paper && <ExternalLink href={paper.url} className="text-link">Xem bài báo</ExternalLink>}
              </div>
            </article>
          )}</div>
        </section>
        <section className="section section-tint" id="ky-nang">
          <div className="shell">
            <SectionHeading index="04" title="Kỹ năng & học vấn" subtitle="Nền tảng kỹ thuật và quá trình đào tạo." />
            <div className="skills-grid">{skills.map(group => <div className="skill-group" key={group.name}><h3>{group.name}</h3><div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
            <div className="education"><div className="icon-box"><GraduationCap size={23} /></div><div><h3>Trường Đại học Điện lực</h3><p>Công nghệ phần mềm · 09/2023 – Hiện tại</p></div><span className="date">GPA 3.43 / 4</span></div>
          </div>
        </section>
        <section className="contact-section" id="lien-he">
          <div className="shell contact-inner"><div><span className="contact-label"><Mail size={16} /> LIÊN HỆ</span><h2>Cùng trao đổi về dự án.</h2><p>Liên hệ với tôi qua email hoặc các hồ sơ bên dưới.</p></div>
            <div className="contact-links"><a className="button primary" href={links.email}><Mail size={17} /> vietdoanhk5@gmail.com</a><div className="socials"><a href={links.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a></div></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="shell"><span>© Nguyễn Viết Doanh</span><a href="#trang-chu">Về đầu trang ↑</a></div></footer>
    </>
  );
}

