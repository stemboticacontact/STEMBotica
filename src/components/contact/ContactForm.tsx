"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Course / Kit Enquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect contact form submission to email/CRM API later.
    setSent(true);
  };

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#A8C6B0] bg-[#EAF3E9] p-6 text-slate-800"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#246447]" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-lg font-bold text-[#246447]">
              Message Captured (UI Demo)
            </h3>
            <p className="mt-1 text-sm text-slate-700">
              Thanks, <strong>{name || "Parent/Student"}</strong>. Your enquiry about{" "}
              <strong>{topic}</strong> is ready to wire to an email or support backend.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName("");
                setPhone("");
                setEmail("");
                setMessage("");
              }}
              className="mt-4 rounded-xl bg-[#183D35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102D27] cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="font-heading text-xl font-bold text-slate-900">Send Us a Message</h2>
      <p className="mt-1 text-sm text-slate-600">
        Have a question about choosing a course, kit delivery, or school batches? (UI only)
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Parent / Student / Teacher name"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700">
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm focus:border-[#183D35] focus:outline-none"
          >
            <option>Course / Kit Enquiry</option>
            <option>School Batch Partnership</option>
            <option>Kit Delivery / Technical Help</option>
            <option>General Feedback</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us the student's class (e.g. Class 7) and what you are looking for..."
            className="mt-1 w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 min-h-12 w-full rounded-xl bg-[#B84B0B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C44D08] cursor-pointer sm:w-auto"
      >
        Send Message
      </button>
    </form>
  );
}
