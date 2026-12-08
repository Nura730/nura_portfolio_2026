
"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [visitorEmail, setVisitorEmail] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent("Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Arun,\n\nI'd like to discuss a project with you.\n\nMy email: ${visitorEmail}`
    );

    window.location.href =
      `mailto:arunshanmugavel12@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-white px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl text-center">

        {/* Heading */}
        <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[#354052] sm:text-4xl md:text-5xl md:leading-[1.25]">
          Have an Awesome Project
          <br />
          Idea?{" "}
          <span className="text-[#ff853d]">
            Let’s Discuss
          </span>
        </h2>

        {/* Email Form */}
        <form
          onSubmit={handleSubmit}
          className="group mx-auto mt-9 flex max-w-xl items-center gap-2 rounded-full border border-[#e9e9e9] bg-white p-2 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_10px_30px_rgba(255,133,61,0.12)] focus-within:border-[#ffb477] focus-within:shadow-[0_0_0_4px_rgba(255,133,61,0.10)]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0e6] text-[#ff853d] transition-transform duration-300 group-hover:scale-105">
            ✉
          </span>

          <input
            type="email"
            required
            autoComplete="email"
            value={visitorEmail}
            onChange={(e) => setVisitorEmail(e.target.value)}
            placeholder="Enter Your Email Address"
            aria-label="Your email address"
            className="min-w-0 flex-1 bg-transparent px-1 text-sm text-[#354052] outline-none placeholder:text-[#9aa2af] md:text-base"
          />

          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#ff853d] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ed7028] hover:shadow-lg hover:shadow-orange-200/60 active:translate-y-0 active:scale-95 md:px-8"
          >
            Send
          </button>
        </form>

        {/* Focus Areas */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-[#687386] md:text-sm">
          <span className="transition-colors hover:text-[#ff853d]">
            ✦ Web Development
          </span>
          <span className="transition-colors hover:text-[#ff853d]">
            ✦ AI & Automation
          </span>
          <span className="transition-colors hover:text-[#ff853d]">
            ✦ Creative Projects
          </span>
        </div>

      </div>
    </section>
  );
}
