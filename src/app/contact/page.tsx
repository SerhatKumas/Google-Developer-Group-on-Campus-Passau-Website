import { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";

export const metadata: Metadata = {
  title: "Join Us & Community Hub",
  description:
    "Join 250+ students in our active WhatsApp group, visit our Google chapter page, or connect with student leads at the University of Passau.",
};

export default function ContactPage() {
  return <ContactView />;
}
