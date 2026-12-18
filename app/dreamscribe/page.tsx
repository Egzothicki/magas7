import type { Metadata } from "next";
import { Dreamscribe } from "./Dreamscribe";

export const metadata: Metadata = {
  title: { absolute: "Magas7 Dreamscribe · Talk in the meeting, get the tasks on WhatsApp" },
  description:
    "Dreamscribe joins your Google Meet calls, listens for the people you choose, and sends every spoken task to your WhatsApp as it happens. Call notes arrive when the call ends.",
  alternates: { canonical: "/dreamscribe" },
  openGraph: {
    type: "website",
    url: "https://magas7.com/dreamscribe",
    siteName: "MAGAS7",
    title: "Magas7 Dreamscribe",
    description: "Say it in the meeting. It's on your WhatsApp before the call ends.",
    images: [{ url: "/ds/og.jpg", width: 1200, height: 630, alt: "Magas7 Dreamscribe in a Google Meet call" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magas7 Dreamscribe",
    description: "Say it in the meeting. It's on your WhatsApp before the call ends.",
    images: ["/ds/og.jpg"],
  },
  other: { "theme-color": "#081226" },
};

export default function DreamscribePage() {
  return <Dreamscribe />;
}
