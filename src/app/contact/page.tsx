import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, LinkedIn, GitHub, X, Instagram and Discord for Muhammad Hamza Azeem, based in Gujranwala, Pakistan.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact />;
}
