import { motion } from "framer-motion";
import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import html2pdf from "html2pdf.js";

export default function About() {
  const navigate = useNavigate();
  const text = "About Myself";

  const [displayedText, setDisplayedText] = useState("");
  const [countdown, setCountdown] = useState(null);
  const [downloading, setDownloading] = useState(false);

  // TYPING EFFECT
  useEffect(() => {
    let index = 0;
    let interval;

    const startTyping = () => {
      setDisplayedText("");
      interval = setInterval(() => {
        index++;
        setDisplayedText(text.slice(0, index));

        if (index === text.length) {
          clearInterval(interval);
          setTimeout(() => {
            index = 0;
            startTyping();
          }, 5000);
        }
      }, 120);
    };

    startTyping();
    return () => clearInterval(interval);
  }, []);

  // DOWNLOAD FUNCTION - FIXED
  const handleDownload = () => {
    if (downloading) return;

    setDownloading(true);
    setCountdown(3);

    let time = 3;

    const timer = setInterval(() => {
      time--;
      setCountdown(time);

      if (time <= 0) {
        clearInterval(timer);

        // Create a complete HTML document for PDF
        const resumeHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sandeep Kumar Resume</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html, body {
            width: 100%;
            height: 100%;
        }

        body {
            font-family: 'Segoe UI', 'Helvetica Neue', Tahoma, Geneva, Verdana, sans-serif;
            background: #000000;
            padding: 20px;
            min-height: 100vh;
            overflow-x: hidden;
        }

        .container {
            max-width: 900px;
            margin: 0 auto;
        }

        .resume-wrapper {
            background: #0d0d0d;
            border: 1px solid #222222;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8);
        }

        .header {
            background: #000000;
            border-bottom: 2px solid #333333;
            padding: 45px 40px;
            display: flex;
            gap: 40px;
            align-items: flex-start;
        }

        .profile-photo {
            width: 150px;
            height: 150px;
            border-radius: 12px;
            border: 3px solid #444444;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
            flex-shrink: 0;
            object-fit: cover;
            transition: all 0.3s ease;
        }

        .profile-photo:hover {
            border-color: #666666;
            box-shadow: 0 12px 32px rgba(255, 255, 255, 0.1);
            transform: translateY(-3px);
        }

        .header-content {
            flex: 1;
        }

        .header-content h1 {
            font-size: 42px;
            margin-bottom: 8px;
            font-weight: 700;
            letter-spacing: -0.5px;
            color: #ffffff;
        }

        .header-content .title {
            font-size: 16px;
            color: #b0b0b0;
            margin-bottom: 18px;
            font-weight: 400;
            letter-spacing: 0.5px;
        }

        .contact-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            font-size: 13px;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px;
            background: #1a1a1a;
            border-radius: 6px;
            border: 1px solid #333333;
            transition: all 0.3s ease;
        }

        .contact-item:hover {
            background: #252525;
            border-color: #444444;
        }

        .contact-icon {
            width: 18px;
            height: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #fffcfc;
        }

        .contact-item a {
            color: #ffffff;
            text-decoration: none;
            word-break: break-all;
            transition: color 0.3s ease;
        }

        .contact-item a:hover {
            color: #a1a1a1;
        }

        .content {
            padding: 40px;
            background: #0d0d0d;
        }

        .section {
            margin-bottom: 35px;
        }

        .section:last-child {
            margin-bottom: 0;
        }

        .section-title {
            font-size: 18px;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 20px;
            padding-bottom: 12px;
            border-bottom: 2px solid #333333;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .section-content {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }

        .summary-text {
            color: #d0d0d0;
            line-height: 1.8;
            font-size: 14px;
            background: #1a1a1a;
            padding: 20px;
            border-left: 3px solid #444444;
            border-radius: 6px;
            border: 1px solid #2a2a2a;
            border-left: 3px solid #555555;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.02);
        }

        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }

        .skill-category {
            background: #1a1a1a;
            padding: 20px;
            border-radius: 8px;
            border: 1px solid #2a2a2a;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.02);
            transition: all 0.3s ease;
        }

        .skill-category:hover {
            background: #1f1f1f;
            border-color: #333333;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.04);
        }

        .skill-category h3 {
            color: #ffffff;
            font-size: 14px;
            margin-bottom: 15px;
            font-weight: 600;
            letter-spacing: 0.5px;
        }

        .skill-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .skill-tag {
            background: #2a2a2a;
            color: #e0e0e0;
            padding: 8px 14px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
            border: 1px solid #3a3a3a;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
            transition: all 0.3s ease;
            cursor: default;
        }

        .skill-tag:hover {
            background: #333333;
            border-color: #444444;
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
        }

        .project {
            background: #1a1a1a;
            padding: 18px;
            border-radius: 6px;
            border: 1px solid #2a2a2a;
            border-left: 3px solid #444444;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.02);
            transition: all 0.3s ease;
        }

        .project:hover {
            background: #1f1f1f;
            border-color: #333333;
            border-left-color: #555555;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.04);
        }

        .project h3 {
            color: #ffffff;
            font-size: 15px;
            margin-bottom: 10px;
            font-weight: 600;
        }

        .project p {
            color: #b0b0b0;
            font-size: 13px;
            line-height: 1.6;
        }

        .project p + p {
            margin-top: 8px;
        }

        .education-item {
            background: #1a1a1a;
            padding: 18px;
            border-radius: 6px;
            border: 1px solid #2a2a2a;
            border-left: 3px solid #444444;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.02);
            margin-bottom: 15px;
        }

        .education-item:last-child {
            margin-bottom: 0;
        }

        .education-item h3 {
            color: #ffffff;
            font-size: 15px;
            margin-bottom: 8px;
            font-weight: 600;
        }

        .education-item p {
            color: #b0b0b0;
            font-size: 13px;
            line-height: 1.6;
        }

        .strengths-list {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
        }

        .strength-item {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            padding: 14px;
            background: #1a1a1a;
            border-radius: 6px;
            border: 1px solid #2a2a2a;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.02);
            transition: all 0.3s ease;
        }

        .strength-item:hover {
            background: #1f1f1f;
            border-color: #333333;
        }

        .strength-icon {
            color: #808080;
            font-weight: bold;
            margin-top: 2px;
            font-size: 16px;
        }

        .strength-item p {
            color: #d0d0d0;
            font-size: 13px;
            font-weight: 500;
        }

        .objective-box {
            background: #1a1a1a;
            border: 1px solid #333333;
            color: #d0d0d0;
            padding: 24px;
            border-radius: 8px;
            font-size: 14px;
            line-height: 1.8;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.02);
        }

        @media print {
            body {
                background: #000000;
                padding: 0;
            }
            .resume-wrapper {
                box-shadow: none;
            }
            .header {
                page-break-after: avoid;
            }
            .section {
                page-break-inside: avoid;
            }
        }

        @media (max-width: 768px) {
            .header {
                flex-direction: column;
                align-items: center;
                text-align: center;
                padding: 30px 20px;
            }

            .header-content h1 {
                font-size: 32px;
            }

            .contact-info {
                grid-template-columns: 1fr;
            }

            .skills-grid {
                grid-template-columns: 1fr;
            }

            .strengths-list {
                grid-template-columns: 1fr;
            }

            .content {
                padding: 25px;
            }
        }

        ::-webkit-scrollbar {
            width: 10px;
        }

        ::-webkit-scrollbar-track {
            background: #1a1a1a;
        }

        ::-webkit-scrollbar-thumb {
            background: #333333;
            border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: #444444;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="resume-wrapper">
            <!-- Header -->
            <div class="header">
                <img src="/assets/sandeep.png" alt="Sandeep Kumar Tiparthi" class="profile-photo">
                <div class="header-content">
                    <h1>SANDEEP KUMAR TIPARTHI</h1>
                    <p class="title">Full-Stack Software Developer</p>
                    <div class="contact-info">
                        <div class="contact-item">
                            <span class="contact-icon">🏠︎</span>
                            <span>Tadepalligudem, Andhra Pradesh, India</span>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">✉︎</span>
                            <a href="mailto:sandeep9912020@gmail.com">sandeep9912020@gmail.com</a>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">🆆</span>
                            <a href="https://sandeepkumartiparthi.github.io" target="_blank">Portfolio</a>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">⛆</span>
                            <a href="https://www.linkedin.com/in/sandeep-kumar-tiparthi-2452a5405?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">LinkedIn</a>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">🐙</span>
                            <a href="https://github.com/sandeepkumartiparthi" target="_blank">GitHub</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Main Content -->
            <div class="content">
                <!-- Professional Summary -->
                <section class="section">
                    <h2 class="section-title">Professional Summary</h2>
                    <div class="summary-text">
                        Full-stack developer skilled across the MERN stack, Python, and Django, graduating April 2027. Built and deployed IRSA, a full-stack Agri-Tech platform integrating real-time weather telemetry, offline-first data synchronization, and a generative AI assistant, and engineered a quad-modal deepfake and misinformation forensics system achieving 98.6% classification accuracy. Strong fundamentals in data structures, algorithms, and DBMS — seeking a full-time Software Developer / SDE role.
                    </div>
                </section>

                <!-- Technical Skills -->
                <section class="section">
                    <h2 class="section-title">Technical Skills</h2>
                    <div class="skills-grid">
                        <div class="skill-category">
                            <h3>Languages</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">Java</span>
                                <span class="skill-tag">Python</span>
                                <span class="skill-tag">C++</span>
                                <span class="skill-tag">JavaScript</span>
                                <span class="skill-tag">PHP</span>
                            </div>
                        </div>
                        <div class="skill-category">
                            <h3>Frontend</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">React</span>
                                <span class="skill-tag">Next.js</span>
                                <span class="skill-tag">TailwindCSS</span>
                                <span class="skill-tag">HTML</span>
                                <span class="skill-tag">CSS</span>
                            </div>
                        </div>
                        <div class="skill-category">
                            <h3>Backend & APIs</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">Node.js</span>
                                <span class="skill-tag">Express</span>
                                <span class="skill-tag">Django</span>
                            </div>
                        </div>
                        <div class="skill-category">
                            <h3>Databases</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">MySQL</span>
                                <span class="skill-tag">MongoDB</span>
                                <span class="skill-tag">SQLite</span>
                                <span class="skill-tag">Supabase</span>
                            </div>
                        </div>
                        <div class="skill-category">
                            <h3>AI / ML</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">PyTorch</span>
                                <span class="skill-tag">Transformers</span>
                                <span class="skill-tag">NumPy</span>
                                <span class="skill-tag">Pandas</span>
                                <span class="skill-tag">Scikit-Learn</span>
                                <span class="skill-tag">Matplotlib</span>
                            </div>
                        </div>
                        <div class="skill-category">
                            <h3>Tools & Deployment</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">Git</span>
                                <span class="skill-tag">GitHub</span>
                                <span class="skill-tag">GitHub Actions</span>
                                <span class="skill-tag">Docker</span>
                                <span class="skill-tag">Vercel</span>
                                <span class="skill-tag">Render</span>
                                <span class="skill-tag">Netlify</span>
                            </div>
                        </div>
                        <div class="skill-category">
                            <h3>Core CS</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">DSA</span>
                                <span class="skill-tag">DBMS</span>
                                <span class="skill-tag">Operating Systems</span>
                                <span class="skill-tag">Networks</span>
                                <span class="skill-tag">OOP</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Key Projects -->
                <section class="section">
                    <h2 class="section-title">Key Projects</h2>
                    <div class="section-content">
                        <div class="project">
                            <h3>IRSA — Intelligent Resource Ecosystem (Agri-Tech Platform) <span style="font-size: 13px; color: #888; font-weight: normal;">| MERN, OpenWeather API</span></h3>
                            <p>• Built a full-stack MERN app with offline-first sync (IndexedDB/LocalStorage) and an Agro-Climate-Risk Matrix delivering real-time, traffic-light risk alerts from live weather telemetry.</p>
                            <p>• Implemented blockchain-secured digital escrow with QR verification for trade handshakes, integrated Agmarknet market indices, and deployed on Render with a generative AI assistant agent.</p>
                        </div>
                        <div class="project">
                            <h3>Multimodal Deepfake & Misinformation Forensics <span style="font-size: 13px; color: #888; font-weight: normal;">| Python, PyTorch, C2PA, Hugging Face, SciPy</span></h3>
                            <p>• Engineered a real-time quad-modal forensic system using 3D-DWT high-pass wavelet extraction, cross-attention feature fusion, and local FAISS vector caching to detect deepfakes, manipulated audio, and out-of-context news.</p>
                            <p>• Deployed C2PA cryptographic fast-path validation and 4-bit AWQ inference on NVIDIA edge hardware, reaching 98.6% classification accuracy and 0.992 AUC-ROC over 98,000+ records at 108 ms latency within 1.8 GB VRAM.</p>
                        </div>
                    </div>
                </section>

                <!-- Other Projects -->
                <section class="section">
                    <h2 class="section-title">Other Projects</h2>
                    <div class="section-content">
                        <div class="project">
                            <h3>Django College ERP System <span style="font-size: 13px; color: #888; font-weight: normal;">| Django, Python, SQLite</span></h3>
                            <p>• Built a multi-role (Admin, HOD, Teacher, Student) ERP portal with attendance tracking and department-level analytics.</p>
                        </div>
                        <div class="project">
                            <h3>Fake Profile Detection in Social Media Networks <span style="font-size: 13px; color: #888; font-weight: normal;">| Scikit-Learn, Pandas</span></h3>
                            <p>• Built an ML pipeline to classify fraudulent social media profiles via feature engineering and classification models.</p>
                        </div>
                        <div class="project">
                            <h3>Transfer Certificate (TC) Generator System <span style="font-size: 13px; color: #888; font-weight: normal;">| PHP, MySQL</span></h3>
                            <p>• Built a secure web portal to digitize and automate Transfer Certificate generation and student record retrieval.</p>
                        </div>
                    </div>
                </section>

                <!-- Experience -->
                <section class="section">
                    <h2 class="section-title">Experience</h2>
                    <div class="education-item">
                        <h3>Software Development Intern — NIT Andhra Pradesh (Remote)</h3>
                        <p style="color: #00d2ff; font-size: 13px; margin-bottom: 6px;">May 2026 – Jul 2026</p>
                        <p>• Contributed to project development, technical documentation, and research activities within an agile team environment.</p>
                        <p>• Collaborated with team members to collect, analyze, and organize project data to support development milestones.</p>
                        <p>• Gained hands-on exposure to collaborative software development workflows and version-controlled codebases.</p>
                    </div>
                </section>

                <!-- Education -->
                <section class="section">
                    <h2 class="section-title">Education</h2>
                    <div class="education-item">
                        <h3>B.Tech in Computer Science & Engineering</h3>
                        <p>Sasi Institute of Technology, Tadepalligudem | Expected Apr 2027</p>
                        <p>CGPA: 8.52 / 10</p>
                    </div>
                    <div class="education-item">
                        <h3>Diploma in Computer Science Engineering</h3>
                        <p>Smt. B. Seetha Polytechnic, Bhimavaram | Jan 2024</p>
                        <p>Percentage: 90.22%</p>
                    </div>
                </section>

                <!-- Certifications -->
                <section class="section">
                    <h2 class="section-title">Certifications</h2>
                    <div class="skills-grid">
                        <div class="skill-category" style="grid-column: span 2;">
                            <h3>Professional Credentials</h3>
                            <div class="skill-tags">
                                <span class="skill-tag">Oracle — Agentic AI Certified Foundations Associate</span>
                                <span class="skill-tag">Cisco Networking Academy — Cybersecurity Essentials</span>
                                <span class="skill-tag">NPTEL — Internet of Things (IoT)</span>
                                <span class="skill-tag">Cisco Networking Academy — Python Essentials</span>
                                <span class="skill-tag">Cisco Networking Academy — Intro to Computer Skills</span>
                                <span class="skill-tag">MyAccess — Python Programming</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        const blob = new Blob([resumeHTML], {
          type: "text/html"
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "Sandeep_Kumar_Resume.html";

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.open(url, "_blank");
        setTimeout(() => URL.revokeObjectURL(url), 10000);

        setDownloading(false);
        setCountdown(null);
      }
    }, 1000);
  };


  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white px-4 sm:px-6 py-10">
      {/* ANIMATED BACKGROUND EFFECTS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl opacity-20" />
      </div>

      {/* BACK BUTTON */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onClick={() => navigate(-1)}
        className="
          fixed
          top-5
          left-5
          z-50
          flex
          items-center
          gap-2
          px-4
          py-2
          rounded-full
          border
          border-white/15
          bg-white/8
          backdrop-blur-xl
          hover:bg-white/15
          hover:border-white/30
          transition-all
          duration-300
          shadow-lg
        "
      >
        <ArrowLeft size={18} />
        <span className="hidden sm:inline">Back</span>
      </motion.button>

      {/* MAIN CONTENT */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen gap-8">

        {/* IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col items-center"
        >
          <img
            src="/assets/sandeep.png"
            alt="Sandeep Kumar"
            className="
              w-[200px]
              sm:w-[280px]
              md:w-[320px]
              rounded-2xl
              border
              border-white/15
              object-cover
              shadow-[0_20px_60px_rgba(0,0,0,0.6)]
              hover:border-white/25
              transition-all
              duration-300
            "
          />

          {/* DIVIDER LINE */}
          <div
            className="
              mt-6
              h-[1px]
              bg-gradient-to-r
              from-transparent
              via-white/20
              to-transparent
              w-[90vw]
              sm:w-[400px]
              md:w-[500px]
            "
          />
        </motion.div>

        {/* GLASS BOX CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            w-full
            max-w-4xl
            h-[500px]
            sm:h-[550px]
            md:h-[600px]
            rounded-3xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-3xl
            overflow-hidden
            shadow-[0_20px_70px_rgba(0,0,0,0.5)]
            group
          "
        >
          {/* GLASS LIGHT EFFECT */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

          {/* HEADER SECTION */}
          <div
            className="
              relative
              z-20
              flex
              items-center
              justify-center
              px-6
              py-6
              sm:py-8
              border-b
              border-white/10
              bg-black/30
              backdrop-blur-2xl
            "
          >
            <h1
              className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                font-extrabold
                tracking-tight
              "
            >
              {displayedText}
              <span className="animate-pulse ml-2">|</span>
            </h1>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div
            className="
              relative
              z-10
              h-[calc(100%-80px)]
              overflow-y-auto
              px-6
              sm:px-10
              md:px-12
              py-8
              scrollbar-thin
              scrollbar-track-transparent
              scrollbar-thumb-white/10
              hover:scrollbar-thumb-white/20
            "
          >
            <div
              className="
                text-white/70
                text-sm
                sm:text-base
                leading-8
                tracking-wide
                space-y-6
              "
            >
              <p>
                I am a passionate Full-Stack Software Developer and Computer Science Engineering
                student graduating in April 2027. My journey in technology started
                during school, which led me to pursue a Diploma in Computer Science
                Engineering at Smt. B. Seetha Polytechnic, graduating in 2024 with a 90.22% score.
              </p>

              <p>
                Currently, I am pursuing my B.Tech in CSE at Sasi Institute of
                Technology, Tadepalligudem, maintaining an 8.52/10 CGPA.
              </p>

              <p>
                As a Software Development Intern at <strong>NIT Andhra Pradesh (Remote)</strong>,
                I contributed to project development, technical documentation, and agile
                workflows on version-controlled codebases.
              </p>

              <p>
                Over the years, I have developed deep expertise across the MERN stack, Python, Django,
                database management, and AI/ML architectures. I genuinely enjoy designing clean, scalable,
                and user-centric systems that solve high-impact, real-world problems.
              </p>

              <p>
                My key projects include <strong>IRSA (Intelligent Resource Ecosystem)</strong>, 
                a full-stack Agri-Tech platform deployed with an offline-first sync engine and 
                generative AI assistant agent, and a real-time <strong>Multimodal Deepfake & Misinformation Forensics</strong> 
                system achieving 98.6% classification accuracy. I have also built the <strong>Django College ERP System</strong>, 
                a <strong>Fake Profile Detection ML Pipeline</strong>, and a <strong>Transfer Certificate Generator</strong>.
              </p>

              <p>
                I continuously expand my technical domain, certified in Oracle Agentic AI,
                Cisco Cybersecurity & Python Essentials, NPTEL IoT, and MyAccess Python Programming.
              </p>
            </div>
          </div>
        </motion.div>

        {/* DOWNLOAD BUTTON */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          onClick={handleDownload}
          disabled={downloading}
          className="
            group
            relative
            overflow-hidden
            flex
            items-center
            justify-center
            gap-3
            px-8
            sm:px-10
            py-3
            sm:py-4
            rounded-2xl
            border
            border-white/15
            bg-white/8
            backdrop-blur-xl
            hover:bg-white/15
            hover:border-white/30
            disabled:opacity-50
            disabled:cursor-not-allowed
            transition-all
            duration-300
            shadow-[0_10px_40px_rgba(0,0,0,0.4)]
            hover:shadow-[0_15px_50px_rgba(255,255,255,0.08)]
          "
        >
          {/* BUTTON GLOW EFFECT */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-all duration-500" />

          {/* BUTTON CONTENT */}
          <div className="relative z-10 flex items-center gap-3">
            <Download
              size={20}
              className="
                group-hover:scale-110
                group-hover:-translate-y-1
                transition-all
                duration-300
              "
            />
            <span className="font-semibold tracking-wide">
              {downloading ? `Downloading in ${countdown}s` : "Download Resume"}
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  );
}