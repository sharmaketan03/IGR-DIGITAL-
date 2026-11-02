import ContactPage from "@/app/(site)/contact/page";
import type { Metadata } from "next";
import { buildUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Book a Discovery Call & Strategy Meeting | IGR Digital",
  description:
    "Schedule a 1-on-1 discovery meeting with senior search directors at IGR Digital to discuss your pipeline and revenue goals.",
  alternates: {
    canonical: buildUrl("/book-a-meeting/"),
  },
};

export default function BookAMeetingPage() {
  return <ContactPage />;
}

