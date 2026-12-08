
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

    window.location.href = `mailto:arunshanmugavel12@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-28 bg-white px-4 py-24">
      <div className="mx-auto max-w-4xl text-center">

        {/* Heading */}
        <h2 className="text-3xl font-bold leading-tight text-[#354052] md:text-5xl">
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
          className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-[#ececec] bg-white p-2 shadow-sm transition focus-within:border-orange-300 focus-within:shadow-md"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0e6] text-[#ff853d]">
            ✉
          </span>

          <input
            type="email"
            required
            value={visitorEmail}
            onChange={(e) => setVisitorEmail(e.target.value)}
            placeholder="Enter Your Email Address"
            aria-label="Your email address"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#354052] outline-none placeholder:text-[#999]"
          />

          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#ff853d] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#ed7028] hover:shadow-lg hover:shadow-orange-200"
          >
            Send
          </button>
        </form>

        {/* Focus Areas */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-[#687386]">
          <span>✦ Web Development</span>
          <span>✦ AI & Automation</span>
          <span>✦ Creative Projects</span>
        </div>

      </div>
    </section>
  );
}
