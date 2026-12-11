import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jay Prajapati — internships, junior analytics roles, collaborations and ideas. Email, GitHub and LinkedIn.",
};

export default function ContactPage() {
  return <Contact />;
}
