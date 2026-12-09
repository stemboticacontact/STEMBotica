"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function SchoolBatchForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    schoolName: "",
    city: "",
    contactPerson: "",
    phone: "",
    email: "",
    studentCount: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect school batch enquiry form to backend API / CRM later.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#A8C6B0] bg-[#EAF3E9] p-6 text-slate-800"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#246447]" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-lg font-bold text-[#246447]">
              Batch Enquiry Recorded (UI Demo)
            </h3>
            <p className="mt-1 text-sm text-slate-700">
              Thank you, <strong>{formData.contactPerson || "Educator"}</strong> from{" "}
              <strong>{formData.schoolName || "your school"}</strong>. In the live version, this
              request will be sent to the STEMBotica School Partnerships team.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  schoolName: "",
                  city: "",
                  contactPerson: "",
                  phone: "",
                  email: "",
                  studentCount: "",
                  message: "",
                });
              }}
              className="mt-4 rounded-xl bg-[#183D35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102D27] cursor-pointer"
            >
              Submit Another Request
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
      <h2 className="font-heading text-xl font-bold text-slate-900">
        Request a School Batch
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Fill in your school details to request bulk pricing, teacher workshops, or a custom batch code (UI preview).
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="schoolName" className="block text-xs font-semibold text-slate-700">
            School Name *
          </label>
          <input
            id="schoolName"
            type="text"
            required
            value={formData.schoolName}
            onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
            placeholder="e.g. Delhi Public School, Ghaziabad"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-xs font-semibold text-slate-700">
            City / State *
          </label>
          <input
            id="city"
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="e.g. Muradnagar, Ghaziabad"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contactPerson" className="block text-xs font-semibold text-slate-700">
            Contact Person (Principal / Coordinator) *
          </label>
          <input
            id="contactPerson"
            type="text"
            required
            value={formData.contactPerson}
            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
            placeholder="Full name"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-slate-700">
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
            Official Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="coordinator@school.edu.in"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="studentCount" className="block text-xs font-semibold text-slate-700">
            Estimated Number of Students *
          </label>
          <input
            id="studentCount"
            type="number"
            min={5}
            required
            value={formData.studentCount}
            onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
            placeholder="e.g. 60"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="schoolMessage" className="block text-xs font-semibold text-slate-700">
            Message / Preferred Topics
          </label>
          <textarea
            id="schoolMessage"
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us your preferred STEM topics, lab setup needs, or kit requirements..."
            className="mt-1 w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:border-[#183D35] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 min-h-12 w-full rounded-xl bg-[#B84B0B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C44D08] cursor-pointer sm:w-auto"
      >
        Submit School Batch Request
      </button>
    </form>
  );
}
