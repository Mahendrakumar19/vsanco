export interface FAQGroup {
  category: string;
  categorySlug: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export const FAQ_DATA: FAQGroup[] = [
  {
    category: "Partner Relationship & Engagement",
    categorySlug: "partner",
    items: [
      {
        question: "What is Vsanco Technologies' relationship with Tata Tele Business Services (TTBS)?",
        answer:
          "Vsanco Technologies is an Authorised Partner of Tata Tele Business Services (TTBS), based at Green Boulevard, Sector 62, Noida. We help businesses evaluate requirements, coordinate site feasibility checks, and connect with official TTBS solutions.",
      },
      {
        question: "Who bills our business for TTBS services?",
        answer:
          "All official telecom, connectivity, cloud, and cybersecurity services are contracted and billed directly by Tata Teleservices Limited with GST-compliant invoices.",
      },
      {
        question: "How does the consultation and quotation process work?",
        answer:
          "Submit your requirements through our Request a Call Back or Request a Quote form. Our team coordinates a feasibility assessment and shares an official commercial proposal for the selected TTBS solutions.",
      },
    ],
  },
  {
    category: "Data Services & Connectivity",
    categorySlug: "connectivity",
    items: [
      {
        question: "What is Smart Internet Leased Line?",
        answer:
          "Smart Internet is a dedicated, symmetrical Internet Leased Line (10 Mbps to 1 Gbps) with built-in DNS-layer security, proactive monitoring, DIY policies, and CXO-level dashboards in a single managed service.",
      },
      {
        question: "How does Smart VPN-MPLS help multi-location businesses?",
        answer:
          "Smart VPN-MPLS provides reliable, secure multi-location connectivity with Quality of Service (QoS) capabilities to prioritize and manage dynamic converged application traffic across a fully meshed private network.",
      },
      {
        question: "What is SD-WAN iFLX?",
        answer:
          "SD-WAN iFLX is an intelligent networking solution that optimizes ILL, MPLS, and Broadband last-mile resources with criticality-based routing, granular visibility and analytics, and unified threat protection.",
      },
      {
        question: "What is TTBS Managed Wi-Fi?",
        answer:
          "TTBS Managed Wi-Fi delivers seamless, secure Wi-Fi experiences with zero-touch deployment, centralized control, advanced AAA user authentication, and scalable firewalls on reliable OEM infrastructure.",
      },
    ],
  },
  {
    category: "Smartflo, Smartflo AI & Voice Services",
    categorySlug: "communications",
    items: [
      {
        question: "What is Smartflo?",
        answer:
          "Smartflo is an anytime, anywhere cloud communication suite that integrates voice, WhatsApp, email, SMS, and video with intelligent routing, automated call handling, and actionable analytics.",
      },
      {
        question: "What is Smartflo AI?",
        answer:
          "Smartflo AI combines generative AI, natural language understanding, and predictive analytics to deliver 24/7 omnichannel engagement across voice, chat, and video — including voice intent routing in 10+ languages, sentiment detection, and AI auditing.",
      },
      {
        question: "How many simultaneous calls can TTBS SIP Trunk handle?",
        answer:
          "TTBS SIP Trunk replaces legacy PSTN lines with a single, intelligent IP link supporting between 20 and 1,500 simultaneous calls with SLA-backed uptime, dual last-mile redundancy, and automatic failover.",
      },
    ],
  },
  {
    category: "Messaging, Cloud & Cybersecurity",
    categorySlug: "messaging",
    items: [
      {
        question: "What is WhatsApp Business Platform from TTBS?",
        answer:
          "WhatsApp Business Platform through the Smartflo business suite enables businesses to connect with customers for support, automated notifications, and marketing with advanced API integration and dedicated TTBS support.",
      },
      {
        question: "How do TTBS SMS Solutions ensure compliance?",
        answer:
          "SMS Solutions combine direct operator connectivity, geo-redundant infrastructure, and DLT-registered headers and templates for secure, compliant OTPs, alerts, and campaign messaging.",
      },
      {
        question: "What is Vaultastic — Backup & Archival Solution?",
        answer:
          "Vaultastic is a managed backup and archival solution from TTBS offering automated capture, long-term retention, and real-time search across emails, chats, files, cloud drives, SaaS, and CRM data — supporting RBI, SEBI, and IRDAI mandates.",
      },
      {
        question: "How does Smart DDoS protect businesses?",
        answer:
          "Smart DDoS detects and mitigates sophisticated botnet and DDoS attacks to help maintain uninterrupted business continuity, operational stability, and quick recovery.",
      },
    ],
  },
  {
    category: "Support & Site Feasibility",
    categorySlug: "support",
    items: [
      {
        question: "How do existing customers report faults or network issues?",
        answer:
          "Active TTBS customers receive direct access to the Tata Tele Business Services 24x7 enterprise helpdesk and digital ticket portal. Vsanco Technologies also supports local relationship escalation.",
      },
      {
        question: "Can we request a site feasibility check before placing an order?",
        answer:
          "Yes. Share your office address or PIN code through our contact or quote form, and feasibility verification will be initiated with the TTBS team for your location.",
      },
    ],
  },
];
