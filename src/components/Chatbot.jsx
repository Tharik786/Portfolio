// src/components/Chatbot.jsx
import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Bot, Minimize2, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ChatGPT-style Panel Chatbot (Local knowledge, NO API)
 *
 * - Option 2: wide messages, left-aligned bot messages for readability
 * - Clean numbered project list + detailed formatted responses
 * - Quick suggestion chips
 * - Responsive & accessible
 */

/* ======================
   KNOWLEDGE (LOCAL DATA)
   ====================== */
const KNOWLEDGE = {
  name: "Mohammed Tharik",
  title: "Full-Stack Web Developer",
  about:
    "Mohammed Tharik builds modern, performant, and accessible web applications using React, Tailwind CSS, Python, and MySQL. He focuses on clean UI, responsive design, and maintainable code.",
  email: "tharik.official007@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohdtharik",
  github: "https://github.com/Tharik786",
  resume: "/Tharik Resume.pdf",
  experience:
    "Hands-on experience building full-stack applications with React, Python (Flask), and relational databases. Familiar with REST APIs, authentication flows, and responsive frontends.",
  skills: {
    frontend: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "Bootstrap", level: 85 },
      { name: "ReactJS", level: 80 },
      { name: "Tailwind CSS", level: 78 },
    ],
    backend: [
      { name: "Python", level: 85 },
      { name: "Flask", level: 80 },
    ],
    database: [
      { name: "MySQL", level: 85 },
      { name: "SQLite", level: 70 },
    ],
    tools: ["Git", "GitHub", "VS Code", "Postman", "Figma (basic)"],
  },

  projects: [
    {
      name: "Portfolio Website",
      slug: "portfolio",
      summary:
        "Personal portfolio built with React and Tailwind CSS; showcases skills, projects, blog posts and contact form (EmailJS).",
      features: [
        "Responsive design",
        "Interactive project cards",
        "Contact form with EmailJS integration",
      ],
      repo: "https://github.com/Tharik786/Portfolio",
      category: "Portfolio",
    },
    {
      name: "ZanConfig Webpage",
      slug: "zanconfig-webpage",
      summary:
        "Configuration management web interface with focused UI/UX for internal tooling and settings management.",
      features: ["Clean UI", "Settings UI", "Responsive components"],
      repo: "https://github.com/Tharik786/ZanConfigWebpage",
      category: "Web UI",
    },
    {
      name: "Portfolio-Website (Older Version)",
      slug: "portfolio-website-v1",
      summary:
        "Older version of the portfolio implemented using vanilla HTML, CSS and JavaScript with responsive behavior.",
      features: ["Static pages", "Responsive layout"],
      repo: "https://github.com/Tharik786/Portfolio-Website",
      category: "Portfolio",
    },
    {
      name: "Health Insurance Gateway",
      slug: "health-insurance-gateway",
      summary:
        "A frontend gateway to browse health insurance plans and compare features and pricing.",
      features: ["Search & filters", "Plan comparison UI"],
      repo: "https://github.com/Tharik786/Health-Insurance-Gateway",
      category: "Frontend App",
    },
    {
      name: "BookSky App",
      slug: "booksky-app",
      summary: "A book cataloging application to add, manage and search a personal book collection.",
      features: ["CRUD operations", "Search functionality"],
      repo: "https://github.com/Tharik786/BookSky-App",
      category: "Utility",
    },
    {
      name: "Currency Conversion Using API",
      slug: "currency-conversion",
      summary:
        "Real-time currency converter that uses a live exchange-rate API and displays conversion results with good UX and error handling.",
      features: ["Live API integration", "Error handling"],
      repo: "https://github.com/Tharik786/Currency-Conversion-Using-API",
      category: "API App",
    },
    {
      name: "Weather App",
      slug: "weather-app",
      summary:
        "Weather forecast application using OpenWeather API to display current weather and forecasts.",
      features: ["API fetch", "Forecast display", "Responsive UI"],
      repo: "https://github.com/Tharik786/Weather-App",
      category: "API App",
    },
    {
      name: "QR Scanner App",
      slug: "qr-scanner-app",
      summary:
        "A QR code scanning app built with web camera access and a scanner library to detect and parse QR codes.",
      features: ["Camera access", "Real-time scanning"],
      repo: "https://github.com/Tharik786/QR-Scanner-App",
      category: "Utility",
    },
    {
      name: "Digital Clock",
      slug: "digital-clock",
      summary: "A simple digital clock built using JavaScript with smooth ticking updates.",
      features: ["Real-time updates", "Lightweight"],
      repo: "https://github.com/Tharik786/Digital-Clock",
      category: "Utility",
    },
  ],

  seo: {
    short:
      "Mohammed Tharik — Web Developer (React, Python, MySQL). Portfolio of responsive, modern web applications.",
  },
};

/* ======================
   HELPER UTILITIES
   ====================== */

const defaultResponses = [
  "I can help with Tharik's projects, skills, experience, resume, GitHub, or LinkedIn. What would you like to know?",
  "Ask: 'Show skills', 'Projects list', 'Tell me about Portfolio Website', or 'Contact'.",
];

function fuzzyFindProject(query) {
  if (!query) return null;
  const q = query.toLowerCase();
  return (
    KNOWLEDGE.projects.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.slug && p.slug.toLowerCase().includes(q)) ||
        p.summary.toLowerCase().includes(q)
    ) || null
  );
}

function formatSkillsText() {
  const { frontend, backend, database, tools } = KNOWLEDGE.skills;
  const mapArr = (arr) => arr.map((s) => `${s.name} (${s.level}%)`).join(", ");
  return `Frontend: ${mapArr(frontend)}\nBackend: ${mapArr(backend)}\nDatabase: ${mapArr(database)}\nTools: ${tools.join(
    ", "
  )}`;
}

function formatProjectShortList() {
  return KNOWLEDGE.projects
    .map((p, i) => `${i + 1}. ${p.name} — ${p.category}`)
    .join("\n");
}

function formatProjectDetail(p) {
  return (
    `🔸 ${p.name}\n\n` +
    `📄 Summary:\n${p.summary}\n\n` +
    (p.features && p.features.length ? `✨ Key features:\n- ${p.features.join("\n- ")}\n\n` : "") +
    `💻 Repo: ${p.repo}\n` +
    (p.live ? `🔗 Live: ${p.live}\n` : "")
  );
}

function seoSummary() {
  return `${KNOWLEDGE.name} — ${KNOWLEDGE.title}. ${KNOWLEDGE.seo.short} Contact: ${KNOWLEDGE.email}. GitHub: ${KNOWLEDGE.github}. LinkedIn: ${KNOWLEDGE.linkedin}.`;
}

/* ======================
   MAIN COMPONENT
   ====================== */

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "start",
      isBot: true,
      text:
        "Hello — I'm Mohammed Tharik's assistant. Ask about projects, skills, experience, resume, GitHub or LinkedIn. Use the chips for quick actions.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  // scroll to bottom whenever messages change
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  // Core local "NLU" / response generator
  const generateReply = (text) => {
    const lower = text?.toLowerCase?.().trim() || "";
    if (!lower) return "Please type a question or choose a suggestion.";

    // direct commands / chips
    if (["show skills", "skills"].some((k) => lower.includes(k))) {
      return formatSkillsText();
    }
    if (["projects list", "projects", "list projects"].some((k) => lower.includes(k))) {
      return `Here are the projects:\n\n${formatProjectShortList()}\n\nAsk for details with \"Tell me about <project name>\".`;
    }
    if (["seo summary", "seo"].some((k) => lower.includes(k))) {
      return seoSummary();
    }
    if (["contact", "email"].some((k) => lower.includes(k))) {
      return `Contact: ${KNOWLEDGE.email}\nLinkedIn: ${KNOWLEDGE.linkedin}\nGitHub: ${KNOWLEDGE.github}`;
    }
    if (["resume", "download resume", "cv"].some((k) => lower.includes(k))) {
      return `Download resume: ${KNOWLEDGE.resume}`;
    }
    if (["about", "who is", "bio"].some((k) => lower.includes(k))) {
      return `${KNOWLEDGE.about}\n\nExperience: ${KNOWLEDGE.experience}`;
    }
    if (["github", "repo", "repository"].some((k) => lower.includes(k))) {
      const p = fuzzyFindProject(lower);
      if (p) return formatProjectDetail(p);
      return `GitHub: ${KNOWLEDGE.github}\nProjects: ${KNOWLEDGE.projects.map((p) => p.name).join(", ")}`;
    }
    if (["linkedin"].some((k) => lower.includes(k))) {
      return `LinkedIn: ${KNOWLEDGE.linkedin}`;
    }

    // specific project query (try fuzzy match)
    if (lower.startsWith("tell me about") || lower.startsWith("details") || lower.includes("project")) {
      const p = fuzzyFindProject(lower);
      if (p) return formatProjectDetail(p);
    }

    // generic question words
    if (/^(who|what|when|how|why|where)\b/.test(lower)) {
      // try project detect
      const p = fuzzyFindProject(lower);
      if (p) return formatProjectDetail(p);
      // fallback
      if (lower.includes("who")) {
        return `${KNOWLEDGE.name} — ${KNOWLEDGE.title}. ${KNOWLEDGE.about}`;
      }
    }

    // fallback: try a project match anywhere
    const p = fuzzyFindProject(lower);
    if (p) return formatProjectDetail(p);

    // default fallback
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  // send message as user and append bot reply (local)
  const sendMessage = async (text) => {
    if (!text?.trim?.()) return;
    const userMsg = { id: `u-${Date.now()}`, isBot: false, text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    // simulate thinking delay (short)
    await new Promise((r) => setTimeout(r, 300 + Math.random() * 400));
    try {
      const reply = generateReply(text);
      const botMsg = { id: `b-${Date.now()}`, isBot: true, text: reply };
      setMessages((m) => [...m, botMsg]);
      // focus back to input
      inputRef.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  // handle Enter / Shift+Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!loading) sendMessage(input);
    }
  };

  // quick suggestion chips
  const suggestions = [
    "Show skills",
    "Projects list",
    "Contact",
    "Download resume",
    "SEO summary",
    "Tell me about Portfolio Website",
  ];

  return (
    <>
      {/* Floating button if closed */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 rounded-full p-4 bg-indigo-600 text-white shadow-2xl"
          onClick={() => setIsOpen(true)}
          aria-label="Open chat"
        >
          <MessageCircle size={20} />
        </motion.button>
      )}

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className={`fixed bottom-6 right-6 z-50 w-[520px] max-w-[95vw] rounded-xl overflow-hidden shadow-2xl bg-white dark:bg-gray-900 border dark:border-gray-700`}
            role="dialog"
            aria-label="AI assistant chat"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
              <div className="flex items-center gap-3">
                <Bot size={18} />
                <div className="flex flex-col">
                  <span className="font-semibold">AI Assistant</span>
                  <span className="text-xs opacity-80">{KNOWLEDGE.title}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized((s) => !s)}
                  className="p-1 rounded hover:bg-white/10"
                  aria-label="Minimize chat"
                >
                  {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsMinimized(false);
                  }}
                  className="p-1 rounded hover:bg-white/10"
                  aria-label="Close chat"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Minimized preview */}
            {isMinimized ? (
              <div className="px-4 py-3">
                <div className="text-sm text-gray-700 dark:text-gray-200">
                  Chat minimized — click the header controls or type a message to open.
                </div>
                <div className="flex gap-2 mt-3 overflow-x-auto">
                  {suggestions.slice(0, 4).map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* Suggestions area */}
                <div className="px-4 pt-4 pb-2 bg-white dark:bg-gray-900">
                  <div className="flex gap-2 flex-wrap">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="text-sm px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        aria-label={`Suggestion: ${s}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <div className="px-4 pt-4 pb-2 h-[360px] overflow-y-auto bg-white dark:bg-gray-900">
                  <ul className="space-y-4">
                    {messages.map((m) => (
                      <li key={m.id} className={`flex ${m.isBot ? "justify-start" : "justify-end"}`}>
                        <div
                          className={`rounded-lg p-3 max-w-[90%] whitespace-pre-line text-sm leading-relaxed ${
                            m.isBot
                              ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                              : "bg-indigo-600 text-white"
                          }`}
                        >
                          {m.text}
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div ref={endRef} />
                </div>

                {/* Input area */}
                <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t dark:border-gray-700">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!loading) sendMessage(input);
                    }}
                    className="flex gap-2"
                    role="search"
                    aria-label="Chat input"
                  >
                    <textarea
                      ref={inputRef}
                      rows={1}
                      className="flex-1 resize-none px-3 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700 text-sm focus:outline-none"
                      placeholder="Ask about projects, skills, resume, contact, SEO..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      aria-label="Type your message"
                    />

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-60"
                      aria-label="Send message"
                    >
                      {loading ? "Sending..." : <Send size={16} />}
                    </button>
                  </form>
                </div>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
