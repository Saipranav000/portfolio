import React, { useState, useEffect } from "react";

const navItems = [
  "About",
  "Work",
  "Skills",
  "Education",
  "Projects",
  "Achievements",
  "Contact Me",
];

const phrases = [
  "a Data Analyst.",
  "passionate about healthcare.",
  "ready to solve complex problems.",
];

function TypingEffect() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentPhrase.substring(0, text.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setText(currentPhrase.substring(0, text.length + 1));
      }, speed);
    }

    if (!isDeleting && text === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex, speed]);

  return (
    <span className="border-r-2 border-teal-400 pr-1 animate-blink-caret text-teal-400 font-semibold">
      {text}
    </span>
  );
}

function Header() {
  return (
    <header className="bg-gradient-to-r from-teal-500 to-blue-600 text-white py-6 sticky top-0 shadow-lg z-50 border-b-4 border-teal-400">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
        {/* Left side: Icon + Name */}
        <div className="flex items-center space-x-3 select-none">
          {/* Placeholder for icon */}
          <div className="h-7 w-7 bg-white rounded-full flex items-center justify-center">
            <span className="text-teal-500 font-bold text-sm">SP</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-wide drop-shadow-lg">
            Sai Pranav Akkala
          </h1>
        </div>

        {/* Right side: Navigation */}
        <nav className="hidden md:flex space-x-8 text-lg font-semibold tracking-wide">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
              className="hover:text-gray-200 transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const newOpacity = Math.max(0, 1 - scrollTop / 300);
      setOpacity(newOpacity);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen bg-black">
      {/* Background with gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-teal-900 to-blue-900"
        style={{
          opacity: opacity,
          transition: "opacity 0.2s ease-out",
        }}
      ></div>

      {/* Content with more left padding */}
      <div className="relative z-10 flex flex-col justify-center h-full px-20 md:px-32 text-white max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="text-white">Hi, I'm </span>
          <span className="text-teal-400">Sai Pranav Akkala</span>
        </h1>
        <h2 className="text-2xl md:text-4xl mb-6 text-white font-semibold">
          I'm <TypingEffect />
        </h2>
        <p className="text-lg md:text-2xl max-w-xl text-gray-300 whitespace-nowrap">
          Bring on the challenges, I'm ready to soak up knowledge!
        </p>
      </div>
    </section>
  );
}

const projects = [
  {
    name: "Healthcare Dashboard",
    link: "#",
    description:
      "Interactive dashboards built using Power BI to visualize healthcare data trends.",
  },
  {
    name: "Anomaly Detection Pipeline",
    link: "#",
    description:
      "Automated pipeline detecting anomalies in pharma datasets using Python.",
  },
  {
    name: "Patient Churn Prediction",
    link: "#",
    description:
      "Predictive model to identify patients at risk of churn using SQL and ML.",
  },
];

const skills = [
  "Python",
  "SQL",
  "Power BI / Tableau",
  "AWS",
  "Data Governance (HIPAA, GDPR)",
  "A/B Testing & Churn Analysis",
];

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />

      <main>
        <HeroSection />

        {/* Main Content */}
        <div className="max-w-5xl mx-auto p-6 space-y-16">
          {/* About Section */}
          <section id="about" className="pt-12">
            <h2 className="mb-1 text-3xl font-semibold text-gray-300">
              Introduction
            </h2>
            <h3 className="text-5xl font-extrabold text-teal-400 mb-6">
              Overview.
            </h3>
            <p className="max-w-3xl leading-relaxed text-lg text-gray-300">
              Business Data Analyst with 3+ years of experience working with healthcare and pharma data. I've built dashboards using Power BI and Tableau, cleaned and joined large datasets using SQL, and automated reports using Python, Power Query, and AWS. I've worked on A/B testing, churn models, and anomaly detection while writing clear documentation and supporting agile teams across US and India. My work has helped reduce manual tasks, improve data quality, and speed up reporting for clinical and commercial teams.
            </p>
            <button
              onClick={() => alert("Resume download would be available in production")}
              className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded shadow hover:from-blue-600 hover:to-teal-500 transition"
            >
              Download Resume
            </button>
          </section>

          {/* Work Experience Section */}
          <section id="work" className="pt-12">
            <h2 className="mb-1 text-3xl font-semibold text-gray-300">
              My Journey
            </h2>
            <h3 className="text-5xl font-extrabold text-teal-400 mb-8">
              Work Experience.
            </h3>
            
            <div className="space-y-8">
              {/* EnsoData */}
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-teal-400">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-teal-400">Business Data Analyst</h4>
                    <p className="text-xl text-gray-200 font-semibold">EnsoData</p>
                  </div>
                  <div className="text-gray-300 font-medium mt-2 sm:mt-0">
                    <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">Jan 2025 – Current</span>
                  </div>
                </div>
                <ul className="text-gray-300 space-y-2 leading-relaxed">
                  <li>• Designed six Power BI dashboards using DAX and Power Query, reducing manual reporting by 65% and enabling faster access to clinical insights for 120+ diagnostic and operations users</li>
                  <li>• Built a Python-based anomaly detection model using Scikit-learn, increasing post-validation identification of false-negative diagnostic results by 27%</li>
                  <li>• Automated over 100 clinic data ingestions using AWS S3 and Lambda, reducing manual upload effort by 80% and cutting average data processing time from 5 hours to 45 minutes</li>
                  <li>• Conducted A/B testing using Python statsmodels and Excel, validating scoring algorithm enhancements that improved match accuracy by 18%</li>
                  <li>• Partnered with QA team to test scoring logic outputs, identifying 70+ defects early and ensuring 100% accuracy in production reporting modules</li>
                </ul>
              </div>

              {/* IQVIA */}
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-blue-400">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-blue-400">Business Data Analyst</h4>
                    <p className="text-xl text-gray-200 font-semibold">IQVIA</p>
                  </div>
                  <div className="text-gray-300 font-medium mt-2 sm:mt-0">
                    <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">Jan 2021 – Aug 2023</span>
                  </div>
                </div>
                <ul className="text-gray-300 space-y-2 leading-relaxed">
                  <li>• Delivered 25 Tableau dashboards with calculated fields and parameters, helping five pharma clients track onboarding, compliance, and churn while reducing ad-hoc report dependency by 40%</li>
                  <li>• Queried and joined 12+ source systems using PostgreSQL to calculate patient journey KPIs, reducing weekly data refresh time from 9 hours to 2.5 hours</li>
                  <li>• Built Python logistic regression model to predict patient churn; improved early outreach targeting accuracy by 22% across two high-volume therapy areas</li>
                  <li>• Automated Excel-based client reports using Power Query and VBA; saved 30 analyst hours per month and reduced reporting inconsistencies by 90%</li>
                  <li>• Led internal SQL and dashboard logic training for five new hires, reducing analyst ramp-up time by 35%</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects">
            <h2 className="text-4xl font-semibold mb-8 text-gray-100">
              Projects
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map(({ name, link, description }) => (
                <div
                  key={name}
                  className="block p-6 bg-gray-800 rounded shadow hover:shadow-lg transition cursor-pointer"
                  onClick={() => alert(`${name} project details would be shown here`)}
                >
                  <h3 className="text-2xl font-semibold mb-2 text-gray-100">
                    {name}
                  </h3>
                  <p className="text-gray-300">{description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills">
            <h2 className="mb-1 text-3xl font-semibold text-gray-300">
              My Expertise
            </h2>
            <h3 className="text-5xl font-extrabold text-teal-400 mb-8">
              Technical Skills.
            </h3>
            
            <div className="flex justify-center">
              <div className="hexagon-container">
                <div className="hexagon color-python">
                  <span className="text-white font-bold text-xs text-center">Python</span>
                </div>
                <div className="hexagon color-css">
                  <span className="text-white font-bold text-xs text-center">SQL</span>
                </div>
                <div className="hexagon color-angular">
                  <span className="text-white font-bold text-xs text-center">Power BI</span>
                </div>
                <div className="hexagon color-vuejs">
                  <span className="text-white font-bold text-xs text-center">Tableau</span>
                </div>
                <div className="hexagon color-javascript">
                  <span className="text-black font-bold text-xs text-center">AWS</span>
                </div>
                <div className="hexagon color-bootstrap">
                  <span className="text-white font-bold text-xs text-center">Azure</span>
                </div>
                <div className="hexagon color-git">
                  <span className="text-white font-bold text-xs text-center">Excel</span>
                </div>
                <div className="hexagon color-sass">
                  <span className="text-white font-bold text-xs text-center">Pandas</span>
                </div>
                <div className="hexagon color-haskell">
                  <span className="text-white font-bold text-xs text-center">NumPy</span>
                </div>
                <div className="hexagon color-webpack">
                  <span className="text-black font-bold text-xs text-center">BigQuery</span>
                </div>
                <div className="hexagon color-rails">
                  <span className="text-white font-bold text-xs text-center">Redshift</span>
                </div>
                <div className="hexagon color-meteor">
                  <span className="text-white font-bold text-xs text-center">JIRA</span>
                </div>
                <div className="hexagon color-atom">
                  <span className="text-white font-bold text-xs text-center">Git</span>
                </div>
                <div className="hexagon color-circleci">
                  <span className="text-white font-bold text-xs text-center">ML</span>
                </div>
                <div className="hexagon color-gulp">
                  <span className="text-white font-bold text-xs text-center">A/B Test</span>
                </div>
                <div className="hexagon color-html">
                  <span className="text-white font-bold text-xs text-center">HIPAA</span>
                </div>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section id="education">
            <h2 className="mb-1 text-3xl font-semibold text-gray-300">
              Academic Foundation
            </h2>
            <h3 className="text-5xl font-extrabold text-teal-400 mb-8">
              Education.
            </h3>
            
            <div className="space-y-6">
              {/* Master's Degree */}
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-teal-400">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-teal-400 mb-2">Master of Science in Information Technology</h4>
                    <p className="text-xl text-gray-200 font-semibold mb-2">Clark University</p>
                    <p className="text-gray-300">Worcester, MA, USA</p>
                  </div>
                  <div className="text-gray-300 font-medium mt-4 sm:mt-0">
                    <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">May 2025</span>
                  </div>
                </div>
              </div>

              {/* Bachelor's Degree */}
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-blue-400">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-blue-400 mb-2">Bachelor of Technology in Computer Science</h4>
                    <p className="text-xl text-gray-200 font-semibold mb-2">Jawaharlal Nehru Technological University</p>
                    <p className="text-gray-300">Hyderabad, India</p>
                  </div>
                  <div className="text-gray-300 font-medium mt-4 sm:mt-0">
                    <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">May 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Achievements Section */}
          <section id="achievements">
            <h2 className="mb-1 text-3xl font-semibold text-gray-300">
              Recognition
            </h2>
            <h3 className="text-5xl font-extrabold text-teal-400 mb-8">
              Achievements.
            </h3>
            
            <div className="grid gap-6 md:grid-cols-2">
              {/* Certifications */}
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-xl">🏆</span>
                  </div>
                  <h4 className="text-xl font-bold text-teal-400">Salesforce Certified</h4>
                </div>
                <p className="text-gray-300">Tableau Desktop Foundations</p>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-xl">🎖️</span>
                  </div>
                  <h4 className="text-xl font-bold text-blue-400">Microsoft Certified</h4>
                </div>
                <p className="text-gray-300">Azure Developer Associate (AZ-204)</p>
              </div>

              {/* Key Achievements */}
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg md:col-span-2">
                <h4 className="text-xl font-bold text-teal-400 mb-4">Key Accomplishments</h4>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-teal-400 mb-2">65%</div>
                    <p className="text-gray-300 text-sm">Reduction in Manual Reporting</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-blue-400 mb-2">80%</div>
                    <p className="text-gray-300 text-sm">Automation of Data Ingestion</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-teal-400 mb-2">27%</div>
                    <p className="text-gray-300 text-sm">Improvement in Anomaly Detection</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-blue-400 mb-2">25</div>
                    <p className="text-gray-300 text-sm">Tableau Dashboards Delivered</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-teal-400 mb-2">22%</div>
                    <p className="text-gray-300 text-sm">Churn Prediction Accuracy</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-blue-400 mb-2">10M+</div>
                    <p className="text-gray-300 text-sm">Patient Records Processed</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="pb-16">
            <h2 className="text-4xl font-semibold mb-4 text-gray-100">
              Contact Me
            </h2>
            <p className="mb-4 text-gray-300">
              Feel free to reach out via email at{" "}
              <a
                href="mailto:akkalasaipranav@gmail.com"
                className="text-blue-400 hover:underline"
              >
                akkalasaipranav@gmail.com
              </a>
              .
            </p>
            <div className="max-w-md space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border border-gray-700 bg-gray-800 rounded text-gray-200 placeholder-gray-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border border-gray-700 bg-gray-800 rounded text-gray-200 placeholder-gray-400"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full p-3 border border-gray-700 bg-gray-800 rounded text-gray-200 placeholder-gray-400"
              ></textarea>
              <button
                onClick={() => alert("Thanks for reaching out! I will get back to you soon.")}
                className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded hover:from-blue-600 hover:to-teal-500 transition"
              >
                Send
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-gray-800 text-gray-200 py-4 text-center">
        © 2025 Sai Pranav Akkala. All rights reserved.
      </footer>

      {/* Custom Styles */}
      <style>{`
        :root {
          /* Hexagon variables */
          --hex-width: 90px; 
          --hex-between: 8px;
          
          /* Other hexagon dimensions */
          --hex-height: calc(var(--hex-width) / 1.73);
          --hex-margin: calc(var(--hex-width) / 2);
          --hex-border: calc(var(--hex-margin) / 1.73);
          --hex-transition: all .2s ease;
          
          /* Colors */
          --color-hex-default: #374151;
          --color-hex-hover:   #FFFFFF;
          --color-angular:     #DD0031;
          --color-atom:        #66595C;
          --color-bootstrap:   #563D7C;
          --color-circleci:    #343434;
          --color-css:         #1572B6;
          --color-git:         #F14E32;
          --color-gulp:        #DA4648;
          --color-haskell:     #5D4F85;
          --color-html:        #E34F26;
          --color-javascript:  #F7DF1E;
          --color-meteor:      #DE4F4F;
          --color-python:      #3776AB;
          --color-rails:       #CC0000;
          --color-sass:        #CC6699;
          --color-vuejs:       #4FC08D;
          --color-webpack:     #8DD6F9;
        }

        /* Hexagons */
        .hexagon-container {
          display: grid;
          grid-template-columns: repeat(4, var(--hex-width));
          grid-auto-rows: calc(var(--hex-width) - 14.43px);
          grid-gap: var(--hex-between) var(--hex-between);
          padding-bottom: var(--hex-border);
          justify-content: center;
        }
        
        .hexagon {
          align-items: center;
          background-color: var(--color-hex-default);
          cursor: pointer;
          display: flex;
          height: var(--hex-height);
          justify-content: center;
          margin: var(--hex-border) 0;
          position: relative;
          transition: var(--hex-transition);
          width: var(--hex-width);
        }

        .hexagon::after,
        .hexagon::before {
          border-left: var(--hex-margin) solid transparent;
          border-right: var(--hex-margin) solid transparent;
          content: "";
          left: 0;
          position: absolute;
          transition: var(--hex-transition);
          width: 0;
        }
        
        .hexagon::after {
          border-top: var(--hex-border) solid var(--color-hex-default);
          top: 100%;
        }
        
        .hexagon::before {
          border-bottom: var(--hex-border) solid var(--color-hex-default);
          bottom: 100%;
        }
          
        .hexagon:hover {
          background-color: var(--color-hex-hover);
          color: #000;
        }
        
        .hexagon:hover::after,
        .hexagon:hover::before {
          border-top-color: var(--color-hex-hover);
          border-bottom-color: var(--color-hex-hover);
        }
         
        .hexagon:nth-child(8n + 5),
        .hexagon:nth-child(8n + 6),
        .hexagon:nth-child(8n + 7),
        .hexagon:nth-child(8n + 8) {
          margin-left: calc(var(--hex-width) / 2 + var(--hex-between) / 2);
        }

        /* Color classes */
        .color-python { background-color: var(--color-python); }
        .color-python::after, .color-python::before { border-top-color: var(--color-python); border-bottom-color: var(--color-python); }
        
        .color-css { background-color: var(--color-css); }
        .color-css::after, .color-css::before { border-top-color: var(--color-css); border-bottom-color: var(--color-css); }
        
        .color-angular { background-color: var(--color-angular); }
        .color-angular::after, .color-angular::before { border-top-color: var(--color-angular); border-bottom-color: var(--color-angular); }
        
        .color-vuejs { background-color: var(--color-vuejs); }
        .color-vuejs::after, .color-vuejs::before { border-top-color: var(--color-vuejs); border-bottom-color: var(--color-vuejs); }
        
        .color-javascript { background-color: var(--color-javascript); }
        .color-javascript::after, .color-javascript::before { border-top-color: var(--color-javascript); border-bottom-color: var(--color-javascript); }
        
        .color-bootstrap { background-color: var(--color-bootstrap); }
        .color-bootstrap::after, .color-bootstrap::before { border-top-color: var(--color-bootstrap); border-bottom-color: var(--color-bootstrap); }
        
        .color-git { background-color: var(--color-git); }
        .color-git::after, .color-git::before { border-top-color: var(--color-git); border-bottom-color: var(--color-git); }
        
        .color-sass { background-color: var(--color-sass); }
        .color-sass::after, .color-sass::before { border-top-color: var(--color-sass); border-bottom-color: var(--color-sass); }
        
        .color-haskell { background-color: var(--color-haskell); }
        .color-haskell::after, .color-haskell::before { border-top-color: var(--color-haskell); border-bottom-color: var(--color-haskell); }
        
        .color-webpack { background-color: var(--color-webpack); }
        .color-webpack::after, .color-webpack::before { border-top-color: var(--color-webpack); border-bottom-color: var(--color-webpack); }
        
        .color-rails { background-color: var(--color-rails); }
        .color-rails::after, .color-rails::before { border-top-color: var(--color-rails); border-bottom-color: var(--color-rails); }
        
        .color-meteor { background-color: var(--color-meteor); }
        .color-meteor::after, .color-meteor::before { border-top-color: var(--color-meteor); border-bottom-color: var(--color-meteor); }
        
        .color-atom { background-color: var(--color-atom); }
        .color-atom::after, .color-atom::before { border-top-color: var(--color-atom); border-bottom-color: var(--color-atom); }
        
        .color-circleci { background-color: var(--color-circleci); }
        .color-circleci::after, .color-circleci::before { border-top-color: var(--color-circleci); border-bottom-color: var(--color-circleci); }
        
        .color-gulp { background-color: var(--color-gulp); }
        .color-gulp::after, .color-gulp::before { border-top-color: var(--color-gulp); border-bottom-color: var(--color-gulp); }
        
        .color-html { background-color: var(--color-html); }
        .color-html::after, .color-html::before { border-top-color: var(--color-html); border-bottom-color: var(--color-html); }

        /* Typing caret blink animation */
        @keyframes blink-caret {
          0%, 100% { border-color: transparent; }
          50% { border-color: #14b8a6; }
        }
        .animate-blink-caret {
          animation: blink-caret 1s step-end infinite;
        }
      `}</style>
    </div>
  );
}

export default App;