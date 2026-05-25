import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { Subheading } from "@/components/subheading";
import React from "react";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen p-4 md:pt-20 md:pb-10">
        <Heading>Contact me</Heading>

        <Subheading>I&apos;m open to Free lance work</Subheading>

        <ContactForm />
      </Container>
    </div>
  );
}
