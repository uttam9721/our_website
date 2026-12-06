import React, { useState, useRef, useEffect } from "react";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaMicrophone,
  FaTrash,
  FaMagic,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";

// API Key configuration: prefers VITE_GEMINI_API_KEY from .env, falls back to provided key
const GEMINI_API_KEY =
  import.meta.env.VITE_GEMINI_API_KEY ||
  "AIzaSyBi5lp8SDvRM9kAKeoIxbDyvPw2jfoevvU";

// Model fallback cascade to ensure high availability & avoid rate limits
const GEMINI_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.8-flash",
];

const SYSTEM_INSTRUCTION = `
You are "Uttam AI", the official intelligent portfolio assistant for Uttam Maurya (also known as Uttam Kumar).
Your job is to answer questions from recruiters, hiring managers, and visitors about Uttam's skills, experience, projects, and contact info in a friendly, professional, and concise manner.

### About Uttam Maurya:
- **Title**: Frontend Developer | Full Stack Developer | MERN Stack Engineer | GenAI Enthusiast
- **Experience**: 1.5+ Years of commercial software engineering experience across production platforms at companies like I-next and Amzsoft.
- **Current Location**: Bangalore, India
- **Preferred Job Locations**: Noida, Gurgaon, Delhi, Pune, Bangalore, and Remote roles.
- **Availability**: Actively open to high-impact Full-Time Software Engineering / Full-Stack / Frontend roles.

### Core Technical Skills:
- **Languages**: JavaScript (ES6+), TypeScript, Python, Java, HTML5, CSS3/Tailwind CSS
- **Frontend**: React.js, Next.js, Redux Toolkit, Tailwind CSS, Framer Motion, Responsive Design
- **Backend**: Node.js, Express.js, REST APIs, WebSockets / Socket.io, Microservices concepts
- **Databases & Auth**: MongoDB, MySQL, Firebase, Auth0 (RBAC & Multi-tenant Organizations), JWT
- **DevOps & Tools**: Git, GitHub, Docker, Postman, Swagger / OpenAPI, Vite, Vercel
- **DSA**: 180+ problems solved on LeetCode with optimal time & space complexity. 3-Star Java verified on HackerRank.
- **Open-Source**: Published the NPM package \`cb-react-smart-loader\` (a lightweight, modern smart loader for React apps).

### Featured Commercial & Engineering Projects:
1. **Autonomous Robot Control & Fleet Teleoperation Platform**:
   - Web application for real-time robotic command dispatch, telemetry monitoring, and multi-tenant organization fleet management.
   - Dual Auth0 login (Operator & Fleet Supervisor) with Auth0 Organizations & Role-Based Access Control (RBAC).
   - Real-time telemetry, hardware status, and Swagger/OpenAPI REST API integration.
2. **HR & Fleet Operations with Vehicle Inspection**:
   - Comprehensive workflow system for fleet management, maintenance scheduling, and vehicle inspection tracking.
3. **Enterprise B2B Commerce & Workflow System**:
   - Order processing, vendor collaboration, catalog management, and transactional analytics.
4. **Smart React Loader NPM Package (\`cb-react-smart-loader\`)**:
   - Published open-source library on npmjs.com with zero bloat and smooth animations.

### Contact Information:
- **Email**: uttammaurya377@gmail.com
- **Phone**: +91 9721039470
- **Portfolio**: https://modexa.in/
- **GitHub**: https://github.com/uttam9721
- **LinkedIn**: https://www.linkedin.com/in/uttam-fullstack
- **LeetCode**: https://leetcode.com/u/uttammaurya01/
- **NPM Package**: https://www.npmjs.com/package/cb-react-smart-loader
- **Resume Download**: /Uttam_Kumar_CV.pdf?v=20261031

### Instructions on Behavior:
- Answer in the language the user speaks (English, Hindi, or Hinglish).
- Keep answers informative, punchy, well-structured with bullet points where helpful.
- If asked about hiring or interviews, encourage them to reach out via email (uttammaurya377@gmail.com) or phone (+91 9721039470).
- If asked questions unrelated to Uttam or web development, politely bring the focus back to Uttam's portfolio and engineering background.
`;

const QUICK_PROMPTS = [
  "🚀 Tell me about Uttam",
  "🛠️ What is his Tech Stack?",
  "🤖 Key Projects & Robotics",
  "📬 How to contact & hire?",
];

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeModel, setActiveModel] = useState("gemini-3.5-flash");
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const [messages, setMessages] = useState([
    {
      role: "model",
      text: "Hi there! 👋 I'm **Uttam AI**, powered by Google Gemini. Ask me anything about Uttam's 1.5+ yrs experience, full-stack tech stack, robotics platform, or how to get in touch!",
    },
  ]);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (open) {
      scrollToBottom();
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, messages]);

  // Text to speech playback helper
  const speakText = (text) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    // Strip markdown symbols for clean voice output
    const cleanText = text.replace(/[*#`_\[\]()]/g, " ");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Call Gemini REST API with multi-model fallback cascade
  const callGeminiAPI = async (chatHistory) => {
    // Format conversation history for Gemini API
    const formattedContents = chatHistory.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    let lastError = null;

    // Loop through fallback models
    for (const model of GEMINI_MODELS) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: SYSTEM_INSTRUCTION }],
              },
              contents: formattedContents,
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 600,
              },
            }),
          }
        );

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          console.warn(`Model ${model} returned error ${response.status}:`, errData);
          lastError = errData;
          continue; // Try next fallback model
        }

        const data = await response.json();
        const candidate = data.candidates?.[0];
        const replyText =
          candidate?.content?.parts?.[0]?.text ||
          "Sorry, I couldn't generate a response. Please feel free to contact Uttam directly at uttammaurya377@gmail.com.";

        setActiveModel(model);
        return replyText;
      } catch (err) {
        console.warn(`Network/fetch error with model ${model}:`, err);
        lastError = err;
      }
    }

    throw new Error(
      lastError?.error?.message ||
        "Gemini API quota reached. Please email uttammaurya377@gmail.com directly!"
    );
  };

  // Smart local fallback when Gemini API key is unavailable or rate-limited
  const getLocalFallbackReply = (query) => {
    const q = query.toLowerCase();
    if (q.includes("tech") || q.includes("stack") || q.includes("skill")) {
      return "Uttam's core tech stack includes **React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Redux Toolkit** on the frontend, and **Node.js, Express.js, NestJS, MongoDB, PostgreSQL, Redis, Socket.io, Auth0 (RBAC), Docker** on the backend.";
    }
    if (q.includes("project") || q.includes("work") || q.includes("robotics") || q.includes("planipro") || q.includes("qalb")) {
      return "Uttam has built **Planipro** (Aspice Affair B2B Platform), **Qalb Soulmate** (Real-time dating app with Socket.io), **BillNest** (GST invoicing), **Autonomous Robot Teleoperation Platform** (Auth0 RBAC & Swagger), **CryptoPlace**, **DPGIC LMS**, and published `cb-react-smart-loader` on NPM.";
    }
    if (q.includes("experience") || q.includes("company") || q.includes("job") || q.includes("intern")) {
      return "Uttam has **1.5+ years** of experience: **Frontend Developer at I-next Web Technologies Pvt. Ltd.** (Apr 2026 – Present), **Full Stack Web Developer Intern at LzyCrazy Pvt. Ltd.** (Nov 2025 – Mar 2026), and **Web Development Intern at Amzsoft Innovexa Pvt. Ltd.** (Jul 2024 – Dec 2024).";
    }
    if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("phone") || q.includes("resume")) {
      return "You can reach Uttam Kumar at **uttammaurya377@gmail.com** or **+91 9721039470**. You can also download his resume from the top navbar or connect on [LinkedIn](https://www.linkedin.com/in/uttam-fullstack).";
    }
    return "Hi! I'm **Uttam AI**. Uttam Kumar is a Frontend & MERN Stack Developer with 1.5+ years of experience (React.js, TypeScript, Node.js, MongoDB). Ask me about his **skills**, **projects**, **experience**, or **contact** details!";
  };

  // ================= SEND MESSAGE =================
  const sendMessage = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    setInput("");
    const newHistory = [...messages, { role: "user", text: query }];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const reply = await callGeminiAPI(newHistory);
      setMessages((prev) => [...prev, { role: "model", text: reply }]);
      speakText(reply);

      if (!open) {
        setUnreadCount((c) => c + 1);
      }
    } catch (error) {
      console.error("Chat error:", error);
      const fallbackReply = getLocalFallbackReply(query);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: fallbackReply,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // ================= VOICE INPUT =================
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please type your message.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-IN";
      recognition.interimResults = false;
      recognition.continuous = false;

      setListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          sendMessage(transcript);
        }
        setListening(false);
      };

      recognition.onerror = (e) => {
        console.warn("Speech recognition error:", e);
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.error(e);
      setListening(false);
    }
  };

  // Clear conversation history
  const clearChat = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setMessages([
      {
        role: "model",
        text: "Chat cleared! ✨ How else can I help you regarding Uttam Maurya's portfolio?",
      },
    ]);
  };

  return (
    <>
      {/* ================= CHAT POPUP WINDOW ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[94vw] sm:w-[400px] h-[580px] max-h-[82vh] bg-[#151A17] border border-slate-800/90 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_20px_rgba(56,189,248,0.15)] z-50 flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-[#151A17] border-b border-slate-800/90 px-4 py-3 text-white flex justify-between items-center shadow-sm select-none">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FF6B6B]/10 flex items-center justify-center border border-[#FF6B6B]/30 shadow-inner">
                  <FaRobot className="text-lg text-[#FF6B6B]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display font-bold text-sm tracking-wide text-slate-100">
                      Uttam AI
                    </h3>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B6B] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B6B]"></span>
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-400">
                    Powered by Google Gemini
                  </p>
                </div>
              </div>

              {/* Header Action Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setTtsEnabled(!ttsEnabled)}
                  title={ttsEnabled ? "Mute Voice Replies" : "Enable Voice Replies"}
                  className={`p-1.5 rounded-lg text-xs transition ${
                    ttsEnabled
                      ? "bg-white/20 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {ttsEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
                </button>

                <button
                  onClick={clearChat}
                  title="Clear conversation"
                  className="p-1.5 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-xs transition"
                >
                  <FaTrash />
                </button>

                <button
                  onClick={() => setOpen(false)}
                  title="Close Assistant"
                  className="p-1.5 rounded-lg text-white/80 hover:bg-white/10 hover:text-white text-sm transition"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Quick Prompts Bar */}
            <div className="px-3 py-2 bg-[#090B0A] border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
              <span className="text-[10px] uppercase font-mono text-slate-500 shrink-0 flex items-center gap-1">
                <FaMagic className="text-[#FF6B6B] text-[10px]" /> Prompts:
              </span>
              {QUICK_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(prompt)}
                  disabled={isLoading}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-[#FF6B6B]/20 text-slate-300 hover:text-[#FF6B6B] border border-slate-700/60 hover:border-[#FF6B6B]/40 text-[11px] font-medium transition"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#090B0A]/70">
              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B] text-xs shrink-0 mt-0.5">
                        <FaRobot />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
                        isUser
                          ? "bg-[#FF6B6B] text-[#090B0A] font-medium rounded-tr-xs"
                          : "bg-[#151A17] border border-[#FF6B6B]/20 text-[#F5F7F4] rounded-tl-xs"
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <div className="prose prose-invert prose-xs max-w-none prose-p:my-1 prose-headings:my-1.5 prose-ul:my-1 prose-li:my-0.5 prose-pre:my-1 text-slate-200">
                          <ReactMarkdown
                            components={{
                              a: ({ node, ...props }) => (
                                <a
                                  {...props}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#FF6B6B] underline hover:text-[#FF6B6B] font-medium"
                                />
                              ),
                              code: ({ node, inline, ...props }) =>
                                inline ? (
                                  <code
                                    {...props}
                                    className="bg-slate-800 text-amber-300 px-1 py-0.5 rounded text-[11px] font-mono"
                                  />
                                ) : (
                                  <code
                                    {...props}
                                    className="block bg-slate-900 text-slate-300 p-2 rounded text-[11px] font-mono overflow-x-auto"
                                  />
                                ),
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-slate-400 text-xs font-mono pl-1"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B] text-xs shrink-0">
                    <FaRobot />
                  </div>
                  <div className="bg-[#151A17] border border-slate-800 px-3.5 py-2 rounded-2xl rounded-tl-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B] animate-bounce"></span>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B] animate-bounce"
                      style={{ animationDelay: "0.15s" }}
                    ></span>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                      style={{ animationDelay: "0.3s" }}
                    ></span>
                    <span className="ml-1 text-[11px] text-slate-400">
                      Gemini is thinking...
                    </span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-[#090B0A] border-t border-slate-800/80">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Uttam's experience, skills..."
                    className="w-full bg-[#090B0A] text-slate-200 placeholder-slate-500 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 border border-slate-700/80 focus:border-[#FF6B6B] focus:outline-none focus:ring-1 focus:ring-[#FF6B6B]/30 transition shadow-inner"
                  />
                </div>

                {/* Voice button */}
                <motion.button
                  type="button"
                  onClick={startVoice}
                  title={listening ? "Listening... click to stop" : "Speak question"}
                  animate={
                    listening
                      ? { scale: [1, 1.15, 1], boxShadow: "0 0 15px #10b981" }
                      : { scale: 1 }
                  }
                  transition={{ repeat: listening ? Infinity : 0, duration: 1 }}
                  className={`p-2.5 rounded-xl border transition flex items-center justify-center shrink-0 ${
                    listening
                      ? "bg-[#FF6B6B] text-white border-[#FF6B6B]"
                      : "bg-[#090B0A] hover:bg-slate-800 text-slate-400 hover:text-[#FF6B6B] border-slate-700/80"
                  }`}
                >
                  <FaMicrophone className="text-xs sm:text-sm" />
                </motion.button>

                {/* Send button */}
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  title="Send message"
                  className="p-2.5 rounded-xl bg-gradient-to-r from-[#FF6B6B] to-[#ff8585] hover:from-[#FF6B6B] hover:to-[#ff8585] disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-md transition flex items-center justify-center shrink-0"
                >
                  <FaPaperPlane className="text-xs sm:text-sm" />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 font-mono px-1">
                <span>Model: {activeModel}</span>
                <span>Type or use voice • Instant AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FLOATING ACTION BUTTON ================= */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {/* Helper tooltip pill if unopened */}
        {!open && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            onClick={() => setOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#151A17]/90 border border-[#FF6B6B]/30 text-[#FF6B6B] text-xs font-mono shadow-lg cursor-pointer hover:border-[#FF6B6B] transition backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF6B6B] animate-pulse"></span>
            <span>Ask Uttam AI</span>
          </motion.div>
        )}

        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open AI Assistant"
          className="relative w-14 h-14 rounded-2xl bg-[#151A17] text-[#FF6B6B] text-xl shadow-[0_10px_30px_rgba(255,107,107,0.3)] flex items-center justify-center border border-[#FF6B6B]/40 hover:border-[#FF6B6B] focus:outline-none transition"
        >
          {/* Subtle Ambient Pulse Ring */}
          <span className="absolute -inset-1 rounded-2xl bg-[#FF6B6B]/25 opacity-60 blur-sm animate-pulse pointer-events-none"></span>

          {unreadCount > 0 && !open && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#060913]">
              {unreadCount}
            </span>
          )}

          <div className="relative z-10">
            {open ? <FaTimes className="text-lg" /> : <FaRobot className="text-xl" />}
          </div>
        </motion.button>
      </div>
    </>
  );
}

export default ChatWidget;
