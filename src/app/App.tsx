import { useState, useEffect, useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import {
  Code,
  Briefcase,
  Database,
  Shield,
  Brain,
  Smartphone,
  Globe,
  GraduationCap,
  Github,
  Mail,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Award,
  Target,
  Users,
  Lightbulb,
  BookOpen,
  CheckCircle2,
  Rocket,
  Search,
  FileText,
  Lock,
  Cpu,
  Server,
  MessageSquare,
  Phone,
  Facebook,
  Linkedin,
  Video,
  Star,
  Zap,
  TrendingUp,
  Sparkles,
} from 'lucide-react';

// Import personal images
import profileImage1 from '/src/imports/9F87094A-F1FC-49AF-8B60-98D5D97E9634_1_105_c.jpeg';
import profileImage2 from '/src/imports/4105936C-596B-47CE-9000-4404BF3A6198_1_105_c.jpeg';
import profileImage3 from '/src/imports/6355C408-0438-49EF-8705-802A2629F96D_1_102_o.jpeg';
import profileImage4 from '/src/imports/F8D396CD-107E-445E-B909-F7DA1E016BA7_1_105_c.jpeg';
import profileImage5 from '/src/imports/CF2CC101-E0F6-43B1-B739-23EE2A83FF0A_4_5005_c.jpeg';
import profileImage6 from '/src/imports/288134AB-D01E-46FD-808E-0270154C748C_1_105_c.jpeg';
import profileImage7 from '/src/imports/77E380B4-E761-4878-BB33-E5A80706ACA4_1_105_c.jpeg';

// Import project images
import projectImage1 from '/src/imports/image.png';
import projectImage2 from '/src/imports/image-1.png';
import projectImage3 from '/src/imports/image-2.png';
import projectImage4 from '/src/imports/image-3.png';
import projectImage5 from '/src/imports/image-4.png';

// Import logo
import logo from '/src/imports/image-6.png';
import epuLogo from '/src/imports/epu-logo.png';

// Custom hook for scroll animations
function useScrollAnimation() {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return { elementRef, isVisible };
}

// Animated Section Component
function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <div
      ref={elementRef}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState<Record<number, boolean>>({});
  const [expandedResearch, setExpandedResearch] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'goals', 'education', 'skills', 'projects', 'research', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navigationItems = [
    { id: 'about', label: 'Về tôi' },
    { id: 'experience', label: 'Kinh nghiệm' },
    { id: 'skills', label: 'Kỹ năng' },
    { id: 'projects', label: 'Dự án' },
    { id: 'research', label: 'Nghiên cứu' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  const socialLinks = [
    { icon: Phone, label: 'Phone/Zalo', href: 'tel:0344939275', color: 'from-green-500 to-emerald-500' },
    { icon: Facebook, label: 'Facebook', href: 'https://web.facebook.com/doanh.nguyen.155218/', color: 'from-blue-600 to-blue-700' },
    { icon: Video, label: 'TikTok', href: 'https://www.tiktok.com/@coding803?lang=vi-VN', color: 'from-pink-600 to-rose-600' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/nguyễn-viết-doanh-0425093ab/', color: 'from-blue-500 to-cyan-600' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/bigdoanh-dev', color: 'from-gray-700 to-gray-900' },
  ];

  const floatingIcons = [
    { Icon: Code, delay: '0s', duration: '20s', top: '10%', left: '10%' },
    { Icon: Database, delay: '2s', duration: '25s', top: '20%', left: '80%' },
    { Icon: Brain, delay: '4s', duration: '22s', top: '60%', left: '15%' },
    { Icon: Shield, delay: '6s', duration: '28s', top: '70%', left: '85%' },
    { Icon: Smartphone, delay: '8s', duration: '24s', top: '40%', left: '90%' },
    { Icon: Cpu, delay: '10s', duration: '26s', top: '80%', left: '20%' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)] animate-pulse"></div>
        <div className="absolute inset-0 opacity-20">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 3 + 'px',
                height: Math.random() * 3 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `twinkle ${Math.random() * 5 + 3}s infinite ${Math.random() * 5}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Floating Tech Icons Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {floatingIcons.map(({ Icon, delay, duration, top, left }, index) => (
          <div
            key={index}
            className="absolute opacity-5"
            style={{
              top,
              left,
              animation: `float ${duration} infinite ${delay}`,
            }}
          >
            <Icon className="w-20 h-20 text-blue-400" />
          </div>
        ))}
      </div>

      {/* Social Media Sidebar */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
            style={{ animation: `slideInRight 0.5s ease-out ${index * 0.1}s both` }}
          >
            <div className={`p-3 rounded-full bg-gradient-to-r ${social.color} shadow-lg hover:scale-110 transition-transform duration-300`}>
              <social.icon className="w-5 h-5 text-white" />
            </div>
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              {social.label}
            </span>
          </a>
        ))}
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0">
                <button
                  onClick={() => scrollToSection('home')}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/60 group-hover:scale-110 transition-all duration-300">
                    <img
                      src={logo}
                      alt="NVD Logo"
                      className="h-10 w-auto brightness-0 invert"
                    />
                  </div>
                </button>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-sm font-medium transition-all duration-300 relative ${
                      activeSection === item.id ? 'text-cyan-400' : 'text-slate-300 hover:text-cyan-400'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 animate-pulse"></span>
                    )}
                  </button>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800" style={{ animation: 'slideDown 0.3s ease-out' }}>
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                      activeSection === item.id ? 'bg-blue-900/50 text-cyan-400' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Text Content */}
              <AnimatedSection>
                <div className="text-left space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full border border-blue-500/30 mb-4">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-sm text-cyan-400">Welcome to my portfolio</span>
                  </div>

                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                    <span className="block mb-2">Xin chào, tôi là</span>
                    <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                      Nguyễn Viết Doanh
                    </span>
                  </h1>

                  <div className="text-xl sm:text-2xl text-slate-300 h-20">
                    <TypeAnimation
                      sequence={[
                        'AI & Fullstack Development Intern tại AIRC',
                        2000,
                        'AI, Backend & RAG',
                        2000,
                        'Web, Mobile, AI',
                        2000,
                        'Database & Security',
                        2000,
                        'Học hỏi công nghệ mới',
                        2000,
                      ]}
                      wrapper="span"
                      speed={50}
                      repeat={Infinity}
                    />
                  </div>

                  <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
                    Sinh viên Công nghệ phần mềm tại Trường Đại học Điện lực, GPA 3.43/4. Tôi thực tập AI & Fullstack tại AIRC, phát triển ứng dụng AI và backend với LLM, RAG, hội thoại đa lượt và quản lý bộ nhớ.
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 py-6">
                    {[
                      { value: '3.43', label: 'GPA' },
                      { value: '5+', label: 'Dự án' },
                      { value: '4', label: 'Bài báo' },
                    ].map((stat, index) => (
                      <div key={index} className="text-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-all" style={{ animation: `fadeInUp 1s ease-out ${index * 0.2 + 0.5}s both` }}>
                        <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                          {stat.value}
                        </div>
                        <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => scrollToSection('projects')}
                      className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all flex items-center gap-2 group"
                    >
                      Xem dự án
                      <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={() => scrollToSection('contact')}
                      className="px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-xl font-medium hover:bg-slate-700 transition-all flex items-center gap-2"
                    >
                      <Mail className="h-5 w-5" />
                      Liên hệ
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href="https://github.com/bigdoanh-dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50">
                      <Github className="w-5 h-5" /> GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/nguyễn-viết-doanh-0425093ab/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50">
                      <Linkedin className="w-5 h-5" /> LinkedIn
                    </a>
                  </div>
                </div>
              </AnimatedSection>

              {/* Right Column - Image */}
              <AnimatedSection delay={300}>
                <div className="relative">
                  <div className="relative w-full max-w-md mx-auto">
                    {/* Animated Ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 blur-3xl opacity-30 animate-pulse"></div>

                    {/* Main Image */}
                    <div className="relative rounded-3xl overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-transform duration-500">
                      <img
                        src={profileImage3}
                        alt="Nguyễn Viết Doanh"
                        className="w-full h-auto object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                    </div>

                    {/* Floating Badges */}
                    <div className="absolute -top-6 -right-6 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-lg" style={{ animation: 'float 3s infinite' }}>
                      <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-white" />
                        <span className="font-semibold text-white">Sẵn sàng học hỏi</span>
                      </div>
                    </div>

                    <div className="absolute -bottom-6 -left-6 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg" style={{ animation: 'float 3s infinite 1.5s' }}>
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-white" />
                        <span className="font-semibold text-white">GPA 3.43</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Về tôi</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
            </AnimatedSection>

            <div className="grid lg:grid-cols-3 gap-8 items-start mb-12">
              {/* Left - Profile Image */}
              <AnimatedSection delay={100}>
                <div className="relative rounded-2xl overflow-hidden aspect-[2/3] group cursor-pointer border-4 border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                  <img
                    src={profileImage7}
                    alt="Nguyễn Viết Doanh"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </AnimatedSection>

              {/* Middle - About Text */}
              <AnimatedSection delay={200} className="lg:col-span-2">
                <div className="space-y-6">
                  <div className="space-y-4 text-slate-300 leading-relaxed">
                    <p className="text-lg">
                      Tôi là <span className="font-semibold text-cyan-400">Nguyễn Viết Doanh</span>, sinh viên Công nghệ phần mềm tại Trường Đại học Điện lực,
                      GPA 3.43/4. Hiện tôi thực tập AI & Fullstack tại AIRC, tập trung vào AI Tutor, RAG và quản lý ngữ cảnh hội thoại.
                    </p>
                    <p>
                      Trong quá trình học tập, tôi đã thực hiện nhiều dự án học phần như hệ thống quản lý nhà trọ bằng .NET và Java,
                      Edu LMS, Mobile EduLMS và hệ thống sàng lọc theo triệu chứng. Các dự án giúp tôi rèn luyện kỹ năng phân tích yêu cầu,
                      thiết kế giao diện, xây dựng chức năng, xử lý dữ liệu và viết báo cáo.
                    </p>
                    <p>
                      Bên cạnh đó, tôi đã tham gia và đang thực hiện các đề tài nghiên cứu khoa học liên quan đến bảo mật cơ sở dữ liệu,
                      Apache Spark, Elasticsearch, RabbitMQ, AI, OCR, chữ ký số và hệ thống thông tin hỗ trợ giáo dục.
                    </p>
                    <p>
                      Tôi mong muốn phát triển theo hướng AI Engineer hoặc Backend Developer, kết hợp kinh nghiệm xây dựng hệ thống Web với nghiên cứu và tích hợp AI.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { title: 'Định hướng', value: 'AI, Backend và hệ thống hỗ trợ học tập' },
                      { title: 'Điểm mạnh', value: 'Tự học, nghiên cứu, phân tích hệ thống và viết báo cáo' },
                      { title: 'Phù hợp', value: 'AI Engineer, Backend Developer' },
                    ].map((item) => (
                      <div key={item.title} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <div className="text-sm font-semibold text-cyan-400 mb-2">{item.title}</div>
                        <p className="text-sm text-slate-300 leading-relaxed">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Skills Progress */}
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 mt-6">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <TrendingUp className="text-cyan-400" />
                      Lĩnh vực tập trung
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { name: 'Phát triển Web', icon: Globe, progress: 85 },
                        { name: 'Phát triển Mobile', icon: Smartphone, progress: 75 },
                        { name: 'Trí tuệ nhân tạo', icon: Brain, progress: 70 },
                        { name: 'Bảo mật Database', icon: Database, progress: 80 },
                        { name: 'Phân tích hệ thống', icon: Cpu, progress: 78 },
                        { name: 'Nghiên cứu & Đổi mới', icon: Lightbulb, progress: 82 },
                      ].map((area, index) => (
                        <div key={area.name} className="group" style={{ animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both` }}>
                          <div className="flex items-center gap-3 mb-2">
                            <area.icon className="h-5 w-5 text-cyan-400" />
                            <span className="text-sm font-medium">{area.name}</span>
                          </div>
                          <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${area.progress}%`, animation: `growWidth 1.5s ease-out ${index * 0.1 + 0.5}s both` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* AIRC experience */}
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Kinh nghiệm làm việc</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
              <div className="max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
                <div className="flex flex-wrap items-start gap-4 mb-5">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500"><Briefcase className="w-6 h-6" /></div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">AI & Fullstack Development Intern</h3>
                    <p className="text-slate-300">AIRC · Viện Công nghệ thông tin, ĐHQGHN</p>
                  </div>
                  <span className="px-3 py-1 bg-cyan-500/20 rounded-full text-sm text-cyan-300">10/2026 – Hiện tại</span>
                </div>
                <p className="text-slate-300 leading-relaxed mb-4">DocPrep – AI Tutor: trợ lý học tập ứng dụng LLM cho giáo dục y học dự phòng.</p>
                <ul className="list-disc pl-5 space-y-2 text-slate-300 leading-relaxed">
                  <li>Phát triển giao diện học tập web và mobile, cải thiện đăng nhập bằng tên tài khoản, mật khẩu và thông báo lỗi.</li>
                  <li>Hoàn thiện luồng thi thử, xem lại đáp án và biểu đồ tiến độ theo chuyên khoa, đề mục, vấn đề; hiển thị trích dẫn học liệu trong phần giải thích.</li>
                  <li>Cải thiện định tuyến hội thoại, giải tham chiếu và chuyển chủ đề; xử lý câu hỏi độc lập và yêu cầu làm rõ.</li>
                  <li>Bổ sung tóm tắt hội thoại bằng trích rút có nguồn, quản lý ngữ cảnh và bộ nhớ liên phiên; tích hợp Nhớ/Quên cùng kiểm tra quyền và sự đồng ý.</li>
                  <li>Kiểm thử hồi quy định tuyến, bộ nhớ và giao diện; rà soát lỗi đăng nhập, tham chiếu và hiển thị trên màn hình nhỏ.</li>
                </ul>
                <p className="mt-4 text-sm text-cyan-300">React · TypeScript · Python · FastAPI · PostgreSQL · pgvector · Redis · Docker · Ollama · BGE-M3 · RAG · SSE</p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a href="https://github.com/bigdoanh-dev/Docprep/tree/main" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 bg-slate-700/50 rounded-lg text-sm text-cyan-300"><Github className="w-4 h-4" /> main <ExternalLink className="w-4 h-4" /></a>
                  <a href="https://github.com/bigdoanh-dev/Docprep/tree/feat/multi-turn-memory-fixes" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 bg-slate-700/50 rounded-lg text-sm text-cyan-300"><Github className="w-4 h-4" /> feat/multi-turn-memory-fixes <ExternalLink className="w-4 h-4" /></a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Career Goals Section */}
        <section id="goals" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background Image - More visible */}
          <div className="absolute -left-20 top-32 w-80 h-80 opacity-40 rounded-3xl overflow-hidden rotate-12 border-4 border-cyan-500/30">
            <img src={profileImage1} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -right-20 bottom-20 w-96 h-96 opacity-40 rounded-3xl overflow-hidden -rotate-12 border-4 border-blue-500/30">
            <img src={profileImage4} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Mục tiêu nghề nghiệp</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
            </AnimatedSection>

            <div className="max-w-4xl mx-auto space-y-8">
              {[
                {
                  title: 'Hiện tại',
                  subtitle: 'Sinh viên IT',
                  description: 'Đang theo học ngành Công nghệ phần mềm tại Trường Đại học Điện lực, tập trung phát triển Web, Mobile, cơ sở dữ liệu, AI và bảo mật.',
                  icon: GraduationCap,
                  color: 'from-blue-500 to-cyan-500',
                },
                {
                  title: 'Mục tiêu ngắn hạn',
                  subtitle: 'AI / Backend Fresher',
                  description: 'Tiếp tục phát triển năng lực xây dựng ứng dụng AI và backend qua triển khai, kiểm thử và làm việc nhóm.',
                  icon: Code,
                  color: 'from-purple-500 to-pink-500',
                },
                {
                  title: 'Mục tiêu tương lai gần',
                  subtitle: 'AI Engineer / Backend Developer',
                  description: 'Phát triển ứng dụng AI và backend, tập trung vào tích hợp LLM, RAG, quản lý ngữ cảnh và bộ nhớ hội thoại.',
                  icon: Smartphone,
                  color: 'from-green-500 to-teal-500',
                },
                {
                  title: 'Mục tiêu dài hạn',
                  subtitle: 'AI Engineer / Backend Developer chuyên sâu',
                  description: 'Phát triển hệ thống AI và backend có khả năng mở rộng, tích hợp bảo mật và vận hành trong sản phẩm thực tế.',
                  icon: Rocket,
                  color: 'from-orange-500 to-red-500',
                },
              ].map((goal, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div className="flex gap-6 items-start group">
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${goal.color} flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <goal.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 group-hover:border-cyan-500/50 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-xl text-white">{goal.title}</h3>
                        <span className="px-3 py-1 bg-cyan-500/20 rounded-full text-sm font-medium text-cyan-400">{goal.subtitle}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{goal.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 relative overflow-hidden">
          {/* Background Image - More visible */}
          <div className="absolute -right-20 top-20 w-96 h-96 opacity-40 rounded-3xl overflow-hidden -rotate-12 border-4 border-purple-500/30">
            <img src={profileImage2} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -left-20 bottom-32 w-80 h-80 opacity-40 rounded-3xl overflow-hidden rotate-12 border-4 border-green-500/30">
            <img src={profileImage6} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Học vấn</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="max-w-4xl mx-auto">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="h-28 w-28 bg-white rounded-2xl p-3 flex-shrink-0 shadow-lg shadow-cyan-500/20 border border-cyan-500/30">
                      <img
                        src={epuLogo}
                        alt="Logo Trường Đại học Điện lực"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-2">Trường Đại học Điện lực</h3>
                      <p className="text-lg text-slate-400 mb-4">Electric Power University</p>
                      <div className="flex flex-wrap gap-3 mb-4">
                        <span className="px-4 py-2 bg-blue-600 rounded-full text-sm font-medium">Công nghệ phần mềm</span>
                        <span className="px-4 py-2 bg-purple-600 rounded-full text-sm font-medium">Sinh viên</span>
                        <span className="px-4 py-2 bg-cyan-600 rounded-full text-sm font-medium">09/2023 - Hiện tại</span>
                        <span className="px-4 py-2 bg-green-600 rounded-full text-sm font-medium">GPA: 3.43</span>
                      </div>
                      <p className="text-slate-300 mb-6">
                        <span className="font-semibold text-cyan-400">Tập trung:</span> Web, Mobile, cơ sở dữ liệu, AI và bảo mật. Đã thực hiện các dự án môn học .NET, Java, Edu LMS, Mobile EduLMS và hệ thống sàng lọc triệu chứng.
                      </p>
                      <div>
                        <h4 className="font-bold text-lg mb-3">Các môn học nổi bật</h4>
                        <div className="flex flex-wrap gap-2">
                          {[
                            'Lập trình .NET',
                            'Lập trình Java',
                            'Lập trình Web nâng cao',
                            'Lập trình thiết bị di động',
                            'Trí tuệ nhân tạo',
                            'Cơ sở dữ liệu',
                            'Phân tích thiết kế hệ thống',
                            'An toàn và bảo mật thông tin',
                          ].map((course, index) => (
                            <span
                              key={course}
                              className="px-3 py-1 bg-slate-700/50 rounded-lg text-sm border border-slate-600 hover:border-cyan-500/50 transition-colors"
                              style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both` }}
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background Images - More visible */}
          <div className="absolute -right-20 top-20 w-96 h-96 opacity-40 rounded-3xl overflow-hidden rotate-12 border-4 border-cyan-500/30">
            <img src={profileImage3} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -left-20 bottom-20 w-80 h-80 opacity-40 rounded-3xl overflow-hidden -rotate-12 border-4 border-orange-500/30">
            <img src={profileImage5} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Kỹ năng chuyên môn</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
            </AnimatedSection>

            <div className="grid lg:grid-cols-3 gap-6">
              {[
                {
                  category: 'AI Engineering', icon: Brain, color: 'from-blue-500 to-cyan-500',
                  description: 'Tích hợp mô hình và quản lý hội thoại.',
                  items: ['LLM Integration', 'RAG', 'Multi-turn Dialogue', 'Conversational Memory', 'Context Management', 'Prompt Engineering', 'Ollama', 'BGE-M3'],
                },
                {
                  category: 'Backend & API', icon: Server, color: 'from-purple-500 to-pink-500',
                  description: 'Phát triển dịch vụ và tích hợp API.',
                  items: ['Python', 'FastAPI', 'Node.js', 'ASP.NET Core', 'REST API', 'SSE'],
                },
                {
                  category: 'Database & Search', icon: Database, color: 'from-green-500 to-teal-500',
                  description: 'Lưu trữ và truy xuất dữ liệu.',
                  items: ['PostgreSQL', 'pgvector', 'Redis', 'Cassandra', 'MySQL', 'Elasticsearch'],
                },
                {
                  category: 'Architecture', icon: Code, color: 'from-orange-500 to-red-500',
                  description: 'Kiến trúc và xử lý bất đồng bộ.',
                  items: ['Microservices', 'RabbitMQ', 'Event-driven', 'Docker Compose'],
                },
                {
                  category: 'Security', icon: Shield, color: 'from-blue-500 to-cyan-500',
                  description: 'Bảo mật ứng dụng và dữ liệu.',
                  items: ['Authentication', 'Authorization', 'RBAC', 'JWT', 'Encryption', 'Audit Logging'],
                },
                {
                  category: 'Frontend & Tools', icon: Smartphone, color: 'from-purple-500 to-pink-500',
                  description: 'Giao diện và công cụ phát triển.',
                  items: ['React', 'React Native', 'Expo', 'JavaScript', 'TypeScript', 'Git', 'GitHub', 'Postman', 'Figma', 'PlantUML'],
                },
                {
                  category: 'Kỹ năng mềm & ngoại ngữ', icon: Users, color: 'from-green-500 to-teal-500',
                  description: 'Kỹ năng làm việc nhóm và nghiên cứu.',
                  items: ['Thích nghi nhanh', 'Thuyết trình', 'Viết báo cáo', 'Làm việc nhóm', 'Tiếng Anh sơ cấp'],
                },
              ].map((skill, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div className="h-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-cyan-500/50 hover:scale-105 transition-all group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${skill.color}`}>
                        <skill.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold">{skill.category}</h3>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{skill.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-slate-700/50 rounded-lg text-sm hover:bg-cyan-500/20 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 relative overflow-hidden">
          {/* Background Images - More visible with borders */}
          <div className="absolute -left-24 top-20 w-96 h-96 opacity-40 rounded-3xl overflow-hidden rotate-12 border-4 border-blue-500/30">
            <img src={profileImage6} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -right-24 top-1/2 w-80 h-80 opacity-40 rounded-3xl overflow-hidden -rotate-12 border-4 border-pink-500/30">
            <img src={profileImage7} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute left-1/3 bottom-20 w-72 h-72 opacity-40 rounded-3xl overflow-hidden rotate-6 border-4 border-purple-500/30">
            <img src={profileImage2} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Dự án</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  period: '10/2026 - Hiện tại',
                  title: 'DocPrep – AI Tutor',
                  description: 'Trợ lý học tập ứng dụng LLM cho giáo dục y học dự phòng, truy xuất học liệu và hội thoại theo ngữ cảnh.',
                  role: 'Phát triển giao diện học tập web và mobile, đăng nhập, thi thử, xem lại đáp án và biểu đồ tiến độ. Cải thiện định tuyến, giải tham chiếu, chuyển chủ đề, tóm tắt có nguồn và bộ nhớ liên phiên Nhớ/Quên với kiểm tra quyền và sự đồng ý. Kiểm thử hồi quy và giao diện màn hình nhỏ.',
                  tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'Docker', 'Ollama', 'BGE-M3', 'RAG', 'SSE'],
                  github: 'https://github.com/bigdoanh-dev/Docprep',
                  branches: [
                    { name: 'main', url: 'https://github.com/bigdoanh-dev/Docprep/tree/main' },
                    { name: 'feat/multi-turn-memory-fixes', url: 'https://github.com/bigdoanh-dev/Docprep/tree/feat/multi-turn-memory-fixes' },
                  ],
                  icon: Brain,
                  color: 'from-blue-500 to-cyan-500',
                  image: null,
                },
                {
                  period: '07/2026 - Hiện tại',
                  title: 'AILSS – Hệ thống hỗ trợ học tập tích hợp AI',
                  description: 'Nền tảng web và mobile dùng AI tạo bản nháp câu hỏi từ tài liệu để giảng viên rà soát và phê duyệt.',
                  role: 'Thiết kế microservices với API Gateway, Cassandra, RabbitMQ và MinIO. Xây dựng AI Studio nhận tài liệu, cấu hình và kiểm tra câu hỏi theo mức độ nhận thức; cung cấp giao diện phê duyệt và AI Tutor có nguồn. Kết nối kết quả kiểm tra với đề xuất ôn tập. Thiết kế xử lý AI bất đồng bộ, kiểm soát quyền, xử lý lỗi LLM và ngăn tác vụ lặp.',
                  tech: ['TypeScript', 'Node.js', 'Express', 'React', 'React Native', 'Cassandra', 'RabbitMQ', 'MinIO', 'LLM API', 'Docker Compose', 'Vitest', 'Playwright'],
                  github: 'https://github.com/bigdoanh-dev/AILSS-AI-Powered-Learning-Support-System.',
                  icon: MessageSquare,
                  color: 'from-purple-500 to-pink-500',
                  image: null,
                },
                {
                  period: '06/2026 - 12/2026',
                  title: 'Quản lý công văn với OCR và chữ ký số',
                  description: 'Hệ thống thử nghiệm số hóa quy trình quản lý công văn đi và đến với OCR và chữ ký số.',
                  role: 'Xây dựng giao diện tiếp nhận, đối soát OCR và chỉnh metadata; phát triển màn hình phân công, phê duyệt, trình ký và phát hành. Triển khai workflow và kiểm soát vai trò ở giao diện, kiểm tra thẩm quyền ký và ủy quyền; xây dựng tra cứu, lịch sử và quản lý người dùng.',
                  tech: ['PaddleOCR', 'VietOCR', 'LayoutLMv3', 'OpenCV', 'scikit-image', 'PAdES', 'REST API'],
                  github: 'https://github.com/bigdoanh-dev/OCR_test',
                  icon: FileText,
                  color: 'from-red-500 to-rose-500',
                  image: null,
                },
                {
                  period: '03/2026 - 05/2026',
                  title: 'Hệ thống sàng lọc theo triệu chứng',
                  description: 'Đây là đề tài báo cáo môn học. Xây dựng Web app hỗ trợ sàng lọc bệnh theo triệu chứng. Người dùng nhập thông tin cá nhân, triệu chứng, mức độ nghiêm trọng và thời gian xuất hiện; hệ thống dùng knowledge base và inference engine để suy luận, xếp hạng kết quả và lưu lịch sử sàng lọc.',
                  role: 'Phân tích bài toán sàng lọc dựa trên triệu chứng và xây dựng luồng người dùng nhập thông tin. Xây dựng chức năng nhập triệu chứng, chọn mức độ nghiêm trọng, thời gian mắc và xử lý câu hỏi follow-up. Tích hợp inference engine để suy luận kết quả dựa trên triệu chứng đã chọn. Thiết kế luồng lưu dữ liệu bệnh nhân và kết quả sàng lọc. Xây dựng giao diện Web. Viết báo cáo.',
                  tech: ['Python', 'Flask', 'Inference Engine', 'Knowledge Base', 'SQLite/PostgreSQL'],
                  github: 'https://github.com/bigdoanh-dev/hethongsangloctheotrieuchung.git',
                  icon: Brain,
                  color: 'from-indigo-500 to-blue-500',
                  image: projectImage5,
                },
                {
                  period: '02/2026 - 05/2026',
                  title: 'Mobile EduLMS - Ứng dụng học tập trực tuyến trên thiết bị di động',
                  description: 'Đây là dự án cuối môn học. Mobile EduLMS là ứng dụng di động hỗ trợ người học truy cập nội dung học tập, xem danh sách khóa học, theo dõi thông tin khóa học và sử dụng các chức năng cơ bản của hệ thống học tập trực tuyến trên thiết bị di động.',
                  role: 'Thiết kế giao diện ứng dụng mobile thân thiện với người dùng. Xây dựng các màn hình đăng nhập, danh sách khóa học, chi tiết khóa học và nội dung học tập. Phân tích luồng điều hướng giữa các màn hình. Tìm hiểu cách xử lý dữ liệu người dùng và tích hợp với hệ thống backend. Rèn luyện tư duy thiết kế trải nghiệm người dùng.',
                  tech: ['React Native', 'Expo', 'TypeScript', 'Tailwind CSS', 'API Integration', 'UI/UX'],
                  github: 'https://github.com/bigdoanh-dev/MobileEduLMS.git',
                  icon: Smartphone,
                  color: 'from-orange-500 to-red-500',
                  image: projectImage4,
                },
                {
                  period: '01/2026 - 04/2026',
                  title: 'Edu LMS - Hệ thống quản lý học tập trực tuyến',
                  description: 'Đây là đồ án cuối môn học. Edu LMS là hệ thống Web hỗ trợ quản lý đào tạo trực tuyến, phục vụ các nhóm người dùng gồm quản trị viên, giảng viên và người học. Hệ thống hỗ trợ quản lý khóa học, bài học, người dùng, tiến độ học tập và phân quyền theo vai trò.',
                  role: 'Phân tích yêu cầu và nghiệp vụ của hệ thống học tập trực tuyến. Thiết kế các chức năng chính cho Admin, Instructor và Learner. Xây dựng giao diện và chức năng quản lý khóa học, bài học, người dùng. Thiết kế cơ sở dữ liệu và luồng xử lý cho hệ thống. Áp dụng phân quyền người dùng theo vai trò. Viết báo cáo phân tích thiết kế.',
                  tech: ['ASP.NET MVC', 'Entity Framework Core', 'MySQL', 'ASP.NET Identity', 'Bootstrap 5', 'Docker'],
                  github: 'https://github.com/bigdoanh-dev/Edu_LMS.git',
                  icon: GraduationCap,
                  color: 'from-green-500 to-teal-500',
                  image: projectImage3,
                },
                {
                  period: '09/2025 - 12/2025',
                  title: 'Quản lý nhà trọ Java',
                  description: 'Hệ thống quản lý nhà trọ sử dụng Java, tập trung vào lập trình hướng đối tượng, quản lý dữ liệu và xử lý các chức năng nghiệp vụ cơ bản.',
                  role: 'Tôi áp dụng lập trình hướng đối tượng để xây dựng các lớp xử lý dữ liệu, xây dựng chức năng quản lý phòng trọ, khách thuê, hợp đồng và hóa đơn; kết nối cơ sở dữ liệu, thao tác CRUD, tổ chức cấu trúc chương trình theo nhóm chức năng, kiểm tra lỗi và hoàn thiện chức năng.',
                  tech: ['Java', 'JavaFX', 'OOP', 'JDBC', 'SQL', 'Database', 'CRUD'],
                  github: 'https://github.com/bigdoanh-dev/Quanlynhatrojava.git',
                  icon: Code,
                  color: 'from-purple-500 to-pink-500',
                  image: projectImage2,
                },
                {
                  period: '09/2025 - 12/2025',
                  title: 'Quản lý nhà trọ .NET',
                  description: 'Hệ thống quản lý nhà trọ bằng .NET, hỗ trợ quản lý phòng trọ, khách thuê, hợp đồng, hóa đơn và các nghiệp vụ cơ bản trong vận hành nhà trọ.',
                  role: 'Tôi phân tích nghiệp vụ quản lý nhà trọ, thiết kế cơ sở dữ liệu cho phòng trọ, khách thuê, hợp đồng và hóa đơn; xây dựng chức năng thêm, sửa, xóa, tìm kiếm, hiển thị dữ liệu và xử lý logic nghiệp vụ trong quá trình quản lý thông tin.',
                  tech: ['C#', '.NET', 'MVC', 'SQL', 'Database Design', 'CRUD'],
                  github: 'https://github.com/bigdoanh-dev/Quanlynhatro.net.git',
                  icon: Server,
                  color: 'from-blue-500 to-cyan-500',
                  image: projectImage1,
                },
              ].map((project, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 hover:scale-105 transition-all">
                    {/* Project Image Header */}
                    <div className="relative h-56 overflow-hidden bg-slate-900">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className={`flex h-full items-center justify-center bg-gradient-to-br ${project.color}`}>
                          <project.icon className="w-16 h-16 text-white" />
                        </div>
                      )}
                      <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60 group-hover:opacity-40 transition-opacity`}></div>
                      <div className="absolute top-4 right-4 p-3 bg-slate-900/80 backdrop-blur-sm rounded-xl">
                        <project.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-2 inline-flex items-center rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30">
                        {project.period}
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                      <p className="text-sm text-slate-400 mb-4 leading-relaxed">{project.description}</p>
                      <button
                        type="button"
                        onClick={() => setExpandedProjects((current) => ({ ...current, [index]: !current[index] }))}
                        className="mb-4 flex w-full items-center justify-between rounded-xl bg-slate-900/60 border border-slate-700/50 px-3 py-2 text-left hover:border-cyan-500/50 transition-colors"
                        aria-expanded={!!expandedProjects[index]}
                      >
                        <span className="text-xs font-semibold uppercase tracking-wide text-cyan-400">Tôi đã làm</span>
                        <ChevronRight className={`h-4 w-4 text-cyan-400 transition-transform ${expandedProjects[index] ? 'rotate-90' : ''}`} />
                      </button>
                      {expandedProjects[index] && (
                        <div className="mb-4 rounded-xl bg-slate-900/60 border border-slate-700/50 p-3">
                          <p className="text-sm text-slate-300 leading-relaxed">{project.role}</p>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs border border-slate-600/50 hover:border-cyan-500/50 transition-colors">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {'branches' in project && project.branches && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.branches.map((branch) => (
                            <a key={branch.name} href={branch.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-cyan-300 bg-slate-700/50 rounded-lg px-2 py-1 break-all">
                              <Github className="w-3 h-3" /> {branch.name} <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-slate-700 to-slate-600 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all group-hover:scale-105 font-medium"
                      >
                        <Github className="w-5 h-5" />
                        Xem trên GitHub
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Research Section */}
        <section id="research" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background Images - More visible */}
          <div className="hidden lg:block absolute -left-20 top-40 w-96 h-96 opacity-40 rounded-3xl overflow-hidden rotate-12 border-4 border-green-500/30">
            <img src={profileImage4} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="hidden lg:block absolute -right-20 bottom-20 w-80 h-80 opacity-40 rounded-3xl overflow-hidden -rotate-12 border-4 border-red-500/30">
            <img src={profileImage1} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-3xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Nghiên cứu khoa học</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
              <p className="text-center text-sm sm:text-base text-slate-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
                Các đề tài không chỉ dừng ở tìm hiểu lý thuyết. Tôi có tham gia xây dựng sản phẩm thử nghiệm, demo chức năng,
                kiểm tra luồng xử lý và trình bày kết quả theo hướng có thể ứng dụng.
              </p>
            </AnimatedSection>

            <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
              {[
                {
                  title: 'Nghiên cứu bảo mật trên MariaDB và PostgreSQL',
                  period: '12/2024 – 05/2025 · Nhóm 4 thành viên',
                  description: 'Nghiên cứu và đánh giá cơ chế bảo mật qua ứng dụng web quản lý hội thảo.',
                  contribution: 'Nghiên cứu và so sánh Authentication, Access Control, Encryption, Audit Logging, Backup/Recovery và SQL Injection Testing. Xây dựng ứng dụng web thử nghiệm bằng ASP.NET Core và Blazor Server; tham gia tổng hợp kết quả, viết báo cáo và hoàn thiện tài liệu khoa học.',
                  paper: 'Security Features in MariaDB and PostgreSQL and Applying in Software Engineering · EEE-AM 2025 · 12/2025',
                  status: 'Đã xuất bản trên IEEE',
                  type: 'published',
                  link: 'https://ieeexplore.ieee.org/document/11473793',
                  icon: Database,
                  color: 'from-green-500 to-emerald-500',
                  keywords: ['MariaDB', 'PostgreSQL', 'Database Security', 'Access Control'],
                },
                {
                  title: 'Hệ thống quản lý, lưu trữ và tìm kiếm tài liệu mã hóa trên Apache Spark & Elasticsearch',
                  period: '09/2025 – 02/2026 · Nhóm 9 thành viên',
                  description: 'Hệ thống lưu trữ tài liệu mã hóa, tìm kiếm trên metadata bằng Elasticsearch và đồng bộ dữ liệu bằng Apache Spark.',
                  contribution: 'Phân tích kiến trúc Spark và Elasticsearch, xây dựng luồng dữ liệu giữa web, MySQL, Spark và Elasticsearch. Tham gia xây dựng tìm kiếm metadata, kiểm soát truy cập và ghi nhật ký; nghiên cứu tìm kiếm trên metadata mã hóa và tổng hợp kết quả báo cáo.',
                  paper: 'Applying Security Features of Apache Spark and Elasticsearch Platforms for Encrypted Document Management, Storage, and Retrieval · IC3T 2026 · 07/2026 · Paper 28',
                  status: 'Đã chấp nhận · Chờ xuất bản',
                  type: 'completed',
                  icon: Search,
                  color: 'from-blue-500 to-cyan-500',
                  keywords: ['Apache Spark', 'Elasticsearch', 'Encrypted Documents', 'Search Engine'],
                },
                {
                  title: 'Hệ thống quản lý thông điệp RabbitMQ kết hợp AI',
                  period: '06/2026 – 12/2026 · Nhóm 6 thành viên',
                  paper: 'A RabbitMQ-Driven Microservice Architecture Integrated with Generative AI for Educational Question Bank Management · ICMEET 2026 · 08/2026 · Paper 109',
                  award: 'Best Paper Award – Top 5% bài trình bày',
                  repo: 'https://github.com/bigdoanh-dev/AILSS-AI-Powered-Learning-Support-System.',
                  description: 'Nghiên cứu hệ thống tạo sinh và quản lý ngân hàng câu hỏi trắc nghiệm bằng Generative AI và RabbitMQ.',
                  contribution: 'Phát triển API tiếp nhận yêu cầu sinh câu hỏi, cho phép giảng viên cấu hình số lượng và loại câu hỏi. Phân tích nghiệp vụ quản lý câu hỏi, đáp án, chủ đề, độ khó và trạng thái duyệt. Thiết kế xử lý bất đồng bộ bằng RabbitMQ, nghiên cứu microservices, cấu hình Docker Compose và script thiết lập môi trường.',

                  status: 'Đã chấp nhận · Chờ xuất bản',
                  type: 'completed',
                  icon: MessageSquare,
                  color: 'from-purple-500 to-pink-500',
                  keywords: ['RabbitMQ', 'AI', 'Question Bank', 'Message Queue'],
                },
                {
                  title: 'Hệ thống tư vấn tuyển sinh tích hợp AI và Security',
                  description: 'Đề tài cấp trường phát triển sản phẩm tư vấn tuyển sinh, chọn ngành/chuyên ngành cho Trường Đại học Điện lực.',
                  contribution: 'Tôi đang tham gia phân tích nhu cầu thí sinh, chuẩn bị dữ liệu ngành học/chuyên ngành, xây dựng luồng hỏi đáp tư vấn, kiểm tra câu trả lời gợi ý và bổ sung các yêu cầu bảo mật cho thông tin người dùng.',
                  status: 'Đề tài cấp trường - Đang thực hiện',
                  type: 'ongoing',
                  icon: Lightbulb,
                  color: 'from-orange-500 to-red-500',
                  keywords: ['AI Consulting', 'Security', 'Admission System', 'Career Guidance'],
                },
                {
                  title: 'Hệ thống quản lý công văn ứng dụng OCR và chữ ký số',
                  period: '06/2026 – 12/2026 · Nhóm 9 thành viên',
                  paper: 'A Workflow-Centric System Integrating Domain-Adapted OCR and PDF/CMS Digital Signatures for Incoming and Outgoing Vietnamese Official Documents',
                  repo: 'https://github.com/bigdoanh-dev/OCR_test',
                  description: 'Nghiên cứu hệ thống số hóa quy trình quản lý công văn đi và đến với OCR và chữ ký số.',
                  contribution: 'Xây dựng giao diện tiếp nhận, tải tài liệu, đối soát OCR và chỉnh metadata trước khi ghi sổ. Phát triển màn hình phân công, phê duyệt, trình ký, phát hành; kiểm tra thẩm quyền ký và ủy quyền ở giao diện. Xây dựng tra cứu toàn văn, lịch sử, tóm tắt và quản lý người dùng, vai trò, phòng ban; viết tài liệu quy trình.',

                  status: 'Đã nộp · Chờ phản biện',
                  type: 'ongoing',
                  icon: FileText,
                  color: 'from-red-500 to-rose-500',
                  keywords: ['OCR', 'Digital Signature', 'Document Management', 'Automation'],
                },
              ].map((research, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-slate-700/50 group-hover:border-cyan-500/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className={`p-3 sm:p-4 rounded-2xl bg-gradient-to-r ${research.color} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <research.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </div>
                        <h3 className="text-base sm:text-lg font-bold leading-snug break-words min-w-0">{research.title}</h3>
                      </div>
                      <span className={`w-fit px-3 py-1 rounded-full text-xs font-bold ${
                          research.type === 'published' ? 'bg-green-500/20 text-green-400' :
                          research.type === 'completed' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {research.status}
                      </span>
                    </div>
                    {'period' in research && <p className="text-xs text-cyan-300 mb-2">{research.period}</p>}
                    {'paper' in research && <p className="text-sm text-slate-300 mb-3 leading-relaxed">{research.paper}</p>}
                    {'award' in research && <p className="inline-flex items-center gap-2 text-sm text-yellow-300 mb-3"><Award className="w-4 h-4" /> {research.award}</p>}
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">{research.description}</p>
                    <button
                      type="button"
                      onClick={() => setExpandedResearch((current) => ({ ...current, [index]: !current[index] }))}
                      className="mb-4 flex w-full items-center justify-between rounded-xl bg-slate-900/60 border border-slate-700/50 px-3 py-2 text-left hover:border-cyan-500/50 transition-colors"
                      aria-expanded={!!expandedResearch[index]}
                    >
                      <span className="text-xs font-semibold uppercase tracking-wide text-cyan-400">Vai trò của tôi</span>
                      <ChevronRight className={`h-4 w-4 text-cyan-400 transition-transform ${expandedResearch[index] ? 'rotate-90' : ''}`} />
                    </button>
                    {expandedResearch[index] && (
                      <div className="mb-4 rounded-xl bg-slate-900/60 border border-slate-700/50 p-3">
                        <p className="text-sm text-slate-300 leading-relaxed">{research.contribution}</p>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {research.keywords.map((keyword, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-700/50 rounded text-xs text-slate-300">
                          {keyword}
                        </span>
                      ))}
                    </div>
                    {'repo' in research && research.repo && (
                      <a href={research.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300">
                        <Github className="w-4 h-4" /> Xem mã nguồn GitHub <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {research.link && (
                      <a
                        href={research.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-2 text-sm sm:text-base text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <Award className="w-4 h-4 flex-shrink-0" />
                        <span className="break-words">Xem bài nghiên cứu trên IEEE</span>
                        <ExternalLink className="w-4 h-4 flex-shrink-0" />
                      </a>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 relative overflow-hidden">
          {/* Background Images */}
          <div className="absolute -left-20 top-20 w-80 h-80 opacity-40 rounded-3xl overflow-hidden rotate-12 border-4 border-cyan-500/30">
            <img src={profileImage5} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -right-20 bottom-20 w-96 h-96 opacity-40 rounded-3xl overflow-hidden -rotate-12 border-4 border-blue-500/30">
            <img src={profileImage3} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-7xl mx-auto relative">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Liên hệ & Kết nối</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-12"></div>
            </AnimatedSection>

            <div className="max-w-5xl mx-auto">
              <AnimatedSection delay={200}>
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold mb-6">Thông tin liên hệ</h3>

                      <div className="space-y-4">
                        <a href="tel:0344939275" className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-xl hover:bg-slate-700 transition-all group">
                          <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
                            <Phone className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-sm text-slate-400">Điện thoại / Zalo</div>
                            <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">0344939275</div>
                          </div>
                        </a>

                        <a href="mailto:Vietdoanhk5@gmail.com" className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-xl hover:bg-slate-700 transition-all group">
                          <div className="p-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-full">
                            <Mail className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-sm text-slate-400">Email</div>
                            <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">Vietdoanhk5@gmail.com</div>
                          </div>
                        </a>
                      </div>

                      <div className="pt-6">
                        <h4 className="text-lg font-semibold mb-4">Mạng xã hội</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {socialLinks.map((social, index) => (
                            <a
                              key={index}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r ${social.color} hover:scale-105 transition-transform`}
                            >
                              <social.icon className="w-5 h-5 text-white" />
                              <span className="text-sm font-medium text-white">{social.label}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* GitHub & Research Links */}
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold mb-6">Dự án & Nghiên cứu</h3>

                      <a
                        href="https://ieeexplore.ieee.org/document/11473793"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl hover:shadow-lg hover:shadow-green-500/50 transition-all group"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <Award className="w-6 h-6 text-white" />
                          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold text-white">IEEE Publication</span>
                        </div>
                        <h4 className="font-semibold text-white mb-2">Nghiên cứu bảo mật Database</h4>
                        <p className="text-sm text-white/80 mb-3">Nghiên cứu bảo mật trên MariaDB & PostgreSQL</p>
                        <div className="flex items-center gap-2 text-white font-medium">
                          Xem bài nghiên cứu
                          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </a>

                      <div className="space-y-3">
                        <h4 className="font-semibold">GitHub Projects</h4>
                        {[
                          { name: 'DocPrep · main', url: 'https://github.com/bigdoanh-dev/Docprep/tree/main' },
                          { name: 'DocPrep · multi-turn-memory-fixes', url: 'https://github.com/bigdoanh-dev/Docprep/tree/feat/multi-turn-memory-fixes' },
                          { name: 'AILSS · RabbitMQ & AI', url: 'https://github.com/bigdoanh-dev/AILSS-AI-Powered-Learning-Support-System.' },
                          { name: 'OCR & chữ ký số', url: 'https://github.com/bigdoanh-dev/OCR_test' },
                          { name: 'Dự án .NET', url: 'https://github.com/bigdoanh-dev/Quanlynhatro.net.git' },
                          { name: 'Edu LMS Web', url: 'https://github.com/bigdoanh-dev/Edu_LMS.git' },
                          { name: 'Mobile EduLMS', url: 'https://github.com/bigdoanh-dev/MobileEduLMS.git' },
                        ].map((project, index) => (
                          <a
                            key={index}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-all group"
                          >
                            <span className="text-sm font-medium">{project.name}</span>
                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-950 border-t border-slate-800">
          <div className="max-w-7xl mx-auto text-center">
            <AnimatedSection>
              <div className="mb-6">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  Nguyễn Viết Doanh
                </h3>
                <p className="text-slate-400">AI & Fullstack Development Intern | AI & Backend</p>
              </div>

              <div className="flex justify-center gap-4 mb-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800 rounded-full hover:scale-110 transition-transform"
                  >
                    <social.icon className="w-5 h-5 text-slate-400 hover:text-cyan-400 transition-colors" />
                  </a>
                ))}
              </div>

              <div className="border-t border-slate-800 pt-6">
                <p className="text-slate-500 text-sm">
                  © 2026 Nguyễn Viết Doanh. Được xây dựng với ❤️ và công nghệ hiện đại.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </footer>
      </div>

      {/* Global Styles for Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes growWidth {
          from {
            width: 0;
          }
        }
      `}</style>
    </div>
  );
}
