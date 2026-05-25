"use client";

import React, { useState } from "react";
import { toast } from "sonner";

type FORM = {
  name: string;
  email: string;
  message: string;
};

export const ContactForm = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("handle");

    const { name, email, message } = formData;

    if (!name || !email || !message) {
      toast.error("Please Fill all the fields");

      return;
    }

    // here write api call
  };

  const { formData, setFormData } = useState<FORM>({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="shadow-section-inset border-y mx-auto border-neutral-100 my-6 py-20"
    >
      <div className="mx-auto flex max-w-lg flex-col">
        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium tracking-tight text-neutral-600"
            htmlFor="name"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            onChange={handleChange}
            type="text"
            placeholder="Tyler Durden"
            className="shadow-aceternity focus:ring-primary rounded-md px-2 py-1 text-sm focus:ring-2 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium tracking-tight text-neutral-600"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            onChange={handleChange}
            type="email"
            placeholder="tyler@project.com"
            className="shadow-aceternity focus:ring-primary rounded-md px-2 py-1 text-sm focus:ring-2 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="text-sm font-medium tracking-tight text-neutral-600"
          >
            Message
          </label>
          <textarea
            rows={5}
            id="message"
            name="message"
            onChange={handleChange}
            placeholder="You're crazy good, never change."
            className="shadow-aceternity focus:ring-primary resize-none rounded-md px-2 py-1 text-sm focus:ring-2 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="bg-primary rounded-md px-4 py-2 text-white"
        >
          Submit
        </button>
      </div>
    </form>
  );
};
