import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tomas Socolsky — AI Automation Specialist",
  description:
    "I build AI-powered workflows, chatbots, and content engines that save businesses 15-20 hours a week. Built with n8n and AI. Tested on my own agency.",
  keywords: [
    "AI automation",
    "n8n workflows",
    "AI chatbot",
    "workflow automation",
    "business automation",
    "content pipeline",
    "marketing automation",
  ],
  openGraph: {
    title: "Tomas Socolsky — AI Automation Specialist",
    description:
      "Workflows, chatbots, and content engines built with n8n and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
