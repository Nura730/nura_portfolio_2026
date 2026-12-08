
"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "bot" | "user";
  text: string;
};

const suggestions = [
  "Who is Arun?",
  "What are his skills?",
  "Tell me about his experience",
  "Show me his projects",
  "Can I hire him?",
];

const PROFILE = {
  name: "Arun",
  email: "arunshanmugavel12@gmail.com",
  github: "https://github.com/Nura730",
  linkedin: "https://www.linkedin.com/in/nura-dev",
};

function getReply(question: string): string {
  const q = question
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const has = (...terms: string[]) =>
    terms.some((term) => q.includes(term));

  // Greetings
  if (
    /^(hi|hii|hello|hey|good morning|good afternoon|good evening)$/.test(q)
  ) {
    return "Hello! 👋 I'm Arun AI, your portfolio assistant. I can help you learn about Arun's skills, projects, experience and background. What would you like to know?";
  }

  if (has("thank you", "thanks", "thank u")) {
    return "You're welcome! 😊 Let me know if you want to know anything else about Arun.";
  }

  // Help
  if (has("what can you do", "what can i ask", "help me", "your purpose")) {
    return "I can help you explore Arun's portfolio. You can ask about his skills, education, projects, work experience, cybersecurity interests, resume and contact details.";
  }

  // Contact and hiring
  if (
    has(
      "contact",
      "email",
      "hire",
      "hiring",
      "reach him",
      "reach arun",
      "get in touch",
      "collaborate",
      "collaboration",
      "work with him",
      "available for work",
      "job opportunity",
      "phone number"
    )
  ) {
    return `Interested in working with Arun? You can reach him at ${PROFILE.email} or use the Contact section of this portfolio. He welcomes project and collaboration enquiries.`;
  }

  // GitHub
  if (has("github", "git hub", "source code", "repositories", "repository","social")) {
    return `You can explore Arun's code and repositories on GitHub:\n${PROFILE.github}`;
  }

  // LinkedIn
  if (has("linkedin", "linked in", "professional profile","social")) {
    return `You can connect with Arun on LinkedIn:\n${PROFILE.linkedin}`;
  }

  // Resume
  if (has("resume", "cv", "curriculum vitae")) {
    return "You can view Arun's resume through the Resume link in the navigation bar. It opens the PDF in a new browser tab.";
  }

  // Experience
  if (
    has(
      "experience",
      "internship",
      "intern",
      "worked",
      "work history",
      "previous job",
      "previous jobs",
      "professional background",
      "career",
      "employment",
      "companies",
      "where has he worked",
      "where did he work",
      "work experience",
      "job experience"
    )
  ) {
    return "Arun's professional experience includes:\n\n• Frontend & Digital Marketing Intern — Tripxplo, Tripmilestone Pvt Ltd (October 2025 – October 2026).\n\n• Web Developer — INVODES (July 2025 – Present).\n\n• Video Editor — TWISMA Business Solutions (September 2026 – October 2026).\n\nHe has also participated in hackathons. Visit the Experience section for more details.";
  }

  // Projects
  if (
    has(
      "project",
      "projects",
      "built",
      "build",
      "created",
      "developed",
      "portfolio work",
      "what has he made",
      "what did he make",
      "his work",
      "show me his work",
      "show projects"
    )
  ) {
    return "Arun's portfolio features seven projects:\n\n1. NURA — Food Delivery Platform\n2. FIRO — Shared Expense Management\n3. ForgeAI — AI Product Builder\n4. Neerwatch — Water Monitoring Dashboard\n5. MediOrchestra — Hospital Operations Platform\n6. MediStock — Medicine Availability Platform\n7. Everest Textile Mills — Textile Management Platform\n\nExplore the Projects section to see them.";
  }

  // Education
  if (
    has(
      "education",
      "college",
      "degree",
      "university",
      "study",
      "studying",
      "student",
      "qualification",
      "academic",
      "course",
      "computer science engineering"
    )
  ) {
    return "Arun is pursuing a B.E. in Computer Science Engineering (2024–Present).";
  }

  // Cybersecurity
  if (
    has(
      "cybersecurity",
      "cyber security",
      "ethical hacking",
      "linux",
      "security",
      "hacking"
    )
  ) {
    return "Arun is an aspiring cybersecurity engineer. He is actively learning through Linux practice, system fundamentals and security labs. Cybersecurity is one of his main areas of interest.";
  }

  // Frontend and web development
  if (
    has(
      "frontend",
      "front end",
      "web development",
      "web developer",
      "website",
      "websites",
      "react",
      "tailwind",
      "html",
      "css",
      "javascript"
    )
  ) {
    return "Arun is interested in frontend and web development. His technologies include HTML, CSS, JavaScript, React and Tailwind CSS. You can explore his work in the Projects section.";
  }

  // Automation
  if (has("automation", "automate", "n8n", "google apps script", "workflow")) {
    return "Arun has experience building automation workflows and working with n8n and Google Apps Script. Automation is one of his key areas of interest.";
  }

  // AI
  if (
    has("artificial intelligence", "machine learning", "ai solutions") ||
    q === "ai" ||
    q.startsWith("ai ")
  ) {
    return "Arun is interested in AI solutions and creative technology. ForgeAI is one of the projects featured in his portfolio.";
  }

  // Skills
  if (
    has(
      "skill",
      "skills",
      "technology",
      "technologies",
      "tech stack",
      "programming language",
      "programming languages",
      "framework",
      "frameworks",
      "tools",
      "what does he know",
      "what can he do",
      "technical knowledge"
    )
  ) {
    return "Arun's technical skills and interests include:\n\n💻 Frontend: HTML, CSS, JavaScript, React and Tailwind CSS.\n\n⚙️ Automation: n8n and Google Apps Script.\n\n🔐 Cybersecurity: Linux fundamentals and system basics.\n\n🐍 Programming: Python, C, C++, Java and SQL basics.\n\n🛠️ Tools: Git, VS Code, debugging and problem solving.";
  }

  // Identity and introduction
  if (
    has(
      "who is",
      "who are you",
      "who is this",
      "tell me about",
      "about arun",
      "introduce",
      "yourself",
      "background",
      "about him",
      "who am i talking to"
    ) ||
    q === "arun" ||
    q === "about"
  ) {
    return "Arun is a Computer Science Engineering student and aspiring cybersecurity engineer. He enjoys building practical digital solutions and exploring frontend development, automation, AI solutions, cybersecurity and creative media.";
  }

  // What does Arun do?
  if (
    has(
      "what does arun do",
      "what does he do",
      "what is his role",
      "profession",
      "occupation",
      "what is he doing"
    )
  ) {
    return "Arun is a Computer Science Engineering student with professional experience in web development, digital marketing and video editing. He is also developing his skills in cybersecurity and automation.";
  }

  // Fallback
  return "I'm not completely sure what you're asking. I can help with questions about:\n\n• Arun's skills and technologies\n• Projects and websites\n• Work experience\n• Education\n• Cybersecurity and automation\n• Resume and contact details\n\nTry asking in a different way, and I'll do my best to help! 😊";
}

// Turn recognised URLs and email addresses into clickable links
function MessageText({ text }: { text: string }) {
  const pattern =
    /(https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        if (/^https?:\/\//i.test(part)) {
          return (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-[#e96d25] underline underline-offset-2 hover:text-[#ff853d]"
            >
              {part}
            </a>
          );
        }

        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
          return (
            <a
              key={index}
              href={`mailto:${part}`}
              className="font-medium text-[#e96d25] underline underline-offset-2 hover:text-[#ff853d]"
            >
              {part}
            </a>
          );
        }

        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! I'm Arun AI 🤖 Ask me about Arun's skills, projects, experience or portfolio.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  function clearChat() {
  setMessages([
    {
      role: "bot",
      text: "Hi! I'm Arun AI 🤖 Ask me about Arun's skills, projects, experience or portfolio.",
    },
  ]);
  setInput("");
  setIsTyping(false);
}

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    const question = text.trim();

    if (!question || isTyping) return;

    setMessages((current) => [
      ...current,
      { role: "user", text: question },
    ]);

    setInput("");
    setIsTyping(true);

    const reply = getReply(question);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: "bot", text: reply },
      ]);

      setIsTyping(false);
    }, 850);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100]">
      {isOpen && (
        <div className="mb-4 flex h-[min(500px,calc(100dvh-110px))] w-[calc(100vw-40px)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-[#171717] p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff853d] text-xl">
                🤖
              </div>

              <div>
                <h3 className="text-lg font-bold">
                  Arun <span className="text-[#ff853d]">AI</span>
                </h3>
                <div className="flex items-center gap-2">
  <span className="relative flex h-2 w-2">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
  </span>

  <p className="text-xs text-neutral-400">
    Online Assistant
  </p>
</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
  <button
    type="button"
    onClick={clearChat}
    aria-label="Clear conversation"
    title="Clear chat"
    className="text-sm text-neutral-300 transition hover:text-[#ff853d]"
  >
    ↻
  </button>

  <button
    type="button"
    onClick={() => setIsOpen(false)}
    aria-label="Close chatbot"
    className="text-2xl text-neutral-300 transition hover:text-white"
  >
    ×
  </button>
</div>
          </div>

          {/* Conversation */}
          <div
            className="flex-1 space-y-3 overflow-y-auto bg-[#f7f6f3] p-4"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-md bg-[#ff853d] text-white"
                      : "rounded-bl-md bg-white text-neutral-800 shadow-sm"
                  }`}
                >
                  <MessageText text={message.text} />
                </div>
              </div>
            ))}

            {/* Typing animation */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-5 py-4 shadow-sm">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="h-2 w-2 animate-bounce rounded-full bg-[#ff853d]"
                      style={{
                        animationDelay: `${dot * 150}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested questions */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-neutral-100 bg-white px-4 py-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  disabled={isTyping}
                  className="rounded-full border border-neutral-200 px-3 py-2 text-xs transition hover:border-[#ff853d] hover:text-[#e96d25] disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Message input */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2 border-t border-neutral-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me something..."
              aria-label="Type your message"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full bg-[#f3f3f3] px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#ff853d]"
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ff853d] text-xl text-white transition hover:bg-[#e96d25] disabled:cursor-not-allowed disabled:opacity-50"
            >
              ➤
            </button>
          </form>
        </div>
      )}

      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close Arun AI" : "Open Arun AI"}
        aria-expanded={isOpen}
        className="ml-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ff853d] text-2xl text-white shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:bg-[#e96d25] hover:shadow-[0_12px_30px_rgba(255,133,61,0.4)] active:scale-95"
      >
        {isOpen ? "×" : "🤖"}
      </button>
    </div>
  );
}
