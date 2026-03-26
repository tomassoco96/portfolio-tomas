export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  location: string;
  type: string;
  problem: string;
  solution: string;
  stack: string[];
  metrics: { label: string; before: string; after: string; improvement: string }[];
  testimonial: { text: string; author: string; role: string };
  timeline: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "bellavita",
    client: "BellaVita Cosmetics",
    industry: "E-commerce / Beauty",
    location: "Miami, FL",
    type: "AI Content Pipeline",
    problem:
      "2-person marketing team spending 25+ hours/week creating content for 5 platforms. Only 15 posts/month — far below competitors.",
    solution:
      "Built an end-to-end AI content pipeline using n8n + OpenAI API. Content ideation engine scrapes trends, AI generates platform-specific copy aligned with brand voice, visuals auto-brief to Canva templates, and approved content auto-schedules via Metricool. Includes bilingual EN/ES module for LATAM markets.",
    stack: ["n8n", "OpenAI API", "Google Sheets API", "Metricool API", "Canva API", "Airtable"],
    metrics: [
      { label: "Posts/month", before: "15", after: "62", improvement: "+313%" },
      { label: "Hours/week on content", before: "25 hrs", after: "6 hrs", improvement: "-76%" },
      { label: "Engagement rate", before: "2.1%", after: "3.8%", improvement: "+81%" },
      { label: "Monthly content cost", before: "$4,200", after: "$280", improvement: "-93%" },
    ],
    testimonial: {
      text: "We went from struggling to post 3 times a week to having a month of content ready in a single afternoon. The bilingual module alone paid for the project in the first week.",
      author: "Sofia Martinez",
      role: "Marketing Director, BellaVita Cosmetics",
    },
    timeline: "8 days",
  },
  {
    id: "urbangear",
    client: "UrbanGear",
    industry: "E-commerce / Fashion",
    location: "New York, NY",
    type: "AI Customer Service Chatbot",
    problem:
      "300+ daily customer inquiries, 6+ hour response time, estimated $15K/month lost from unanswered pre-purchase questions.",
    solution:
      "Built a custom AI chatbot powered by Voiceflow + OpenAI API, trained on 2,400+ SKUs, shipping policies, and 3,000+ past support conversations. Multi-channel deployment (website, Instagram DMs, email triage) with smart escalation when confidence drops below 85%.",
    stack: ["Voiceflow", "OpenAI API", "Shopify API", "ShipStation API", "Meta API", "n8n", "Airtable"],
    metrics: [
      { label: "Auto-resolved inquiries", before: "0%", after: "83%", improvement: "New" },
      { label: "Response time", before: "6+ hours", after: "15 seconds", improvement: "-99.9%" },
      { label: "Abandoned cart recovery", before: "2%", after: "12%", improvement: "+500%" },
      { label: "Monthly support cost", before: "$8,500", after: "$2,100", improvement: "-75%" },
    ],
    testimonial: {
      text: "The chatbot handles sizing questions, tracks orders, and even suggests add-ons — our support team now focuses on complex issues only. The abandoned cart recovery alone generates $18K/month in revenue we were leaving on the table.",
      author: "Marcus Chen",
      role: "Operations Manager, UrbanGear",
    },
    timeline: "10 days",
  },
  {
    id: "peakperformance",
    client: "Peak Performance Realty",
    industry: "Real Estate",
    location: "Austin, TX",
    type: "Full Business Automation System",
    problem:
      "12 agents spending 3+ hours/day on lead follow-up, manual CRM entry, templated emails, and hand-made reports. Losing 40% of leads due to slow follow-up.",
    solution:
      "Built a complete AI automation ecosystem: lead capture from Zillow/Facebook/website auto-pushed to GoHighLevel CRM, AI lead qualification (Claude API) with Hot/Warm/Cold scoring, 14-day personalized drip campaigns, automated appointment scheduling synced with Google Calendar, and weekly AI-generated performance reports.",
    stack: ["n8n", "Claude API", "GoHighLevel", "Google Calendar API", "Slack API", "Twilio", "Facebook Marketing API"],
    metrics: [
      { label: "Lead response time", before: "4-8 hours", after: "2 minutes", improvement: "-99%" },
      { label: "Manual hours/week per agent", before: "15+ hrs", after: "3 hrs", improvement: "-80%" },
      { label: "Lead-to-appointment conversion", before: "8%", after: "19%", improvement: "+138%" },
      { label: "Monthly deals closed", before: "11", after: "17", improvement: "+55%" },
    ],
    testimonial: {
      text: "Our agents were spending half their day on admin work instead of selling. Tomas built a system that captures leads, qualifies them with AI, follows up automatically, and even books showings. Our close rate went up 55%.",
      author: "David Miller",
      role: "Broker/Owner, Peak Performance Realty",
    },
    timeline: "14 days",
  },
  {
    id: "nexadigital",
    client: "NexaDigital",
    industry: "Marketing Agency",
    location: "Toronto, Canada",
    type: "Agency Operating System",
    problem:
      "Team of 4 maxed out at 8 clients. Monthly reporting took 2 days per client. Couldn't scale without hiring.",
    solution:
      "Built an 'Agency Operating System': automated client reporting (AI pulls data from Meta/Google/Analytics, generates narrative insights, auto-populates branded Slides), scaled content pipeline to 8 clients with brand voice profiles, campaign alert system monitoring every 4 hours with AI diagnosis, and automated client onboarding.",
    stack: ["n8n", "OpenAI API", "Google Ads API", "Meta Marketing API", "Google Slides API", "GoHighLevel", "Slack API"],
    metrics: [
      { label: "Clients managed", before: "8 (maxed)", after: "14", improvement: "+75%" },
      { label: "Hours/month on reporting", before: "16 days", after: "2 days", improvement: "-87.5%" },
      { label: "Content pieces/month", before: "120", after: "340", improvement: "+183%" },
      { label: "Agency monthly revenue", before: "$24K", after: "$42K", improvement: "+75%" },
    ],
    testimonial: {
      text: "We went from burning out at 8 clients to comfortably managing 14 with the same team. Tomas understood our agency's pain points because he ran one himself — that made all the difference.",
      author: "Rachel Torres",
      role: "CEO, NexaDigital",
    },
    timeline: "18 days",
  },
  {
    id: "flowfit",
    client: "FlowFit Studios",
    industry: "Fitness / Local Business",
    location: "Los Angeles, CA",
    type: "AI Chatbot + Lead Nurturing",
    problem:
      "Front desk spending 4+ hours/day on repetitive questions. Losing 40% of leads because follow-up happened 24-48 hours after inquiry. 35% no-show rate.",
    solution:
      "Built an integrated AI chatbot + lead nurturing system: Voiceflow bot trained on 3 locations' class schedules and pricing (bilingual EN/ES), automated 7-day email+SMS nurturing for unconverted leads, no-show recovery system, and MindBody API integration for automatic trial class booking.",
    stack: ["Voiceflow", "Claude API", "MindBody API", "n8n", "Twilio", "Meta API", "Google Sheets"],
    metrics: [
      { label: "Lead-to-trial conversion", before: "12%", after: "31%", improvement: "+158%" },
      { label: "No-show rate", before: "35%", after: "18%", improvement: "-49%" },
      { label: "Front desk inquiry hours", before: "4 hrs/day", after: "45 min/day", improvement: "-81%" },
      { label: "New members/month", before: "45", after: "78", improvement: "+73%" },
    ],
    testimonial: {
      text: "Our front desk staff was drowning in phone calls and DMs asking the same questions. Now the chatbot handles everything — in English and Spanish — and our trial bookings almost tripled.",
      author: "Amanda Liu",
      role: "Owner, FlowFit Studios",
    },
    timeline: "10 days",
  },
];
