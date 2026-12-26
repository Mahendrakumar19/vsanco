export interface SolutionItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortSummary: string;
  overview: string;
  targetAudience: string[];
  keyCapabilities: string[];
  businessBenefits: string[];
  useCases: {
    title: string;
    description: string;
  }[];
  prerequisites: string[];
  limitationsAndNotes: string[];
  officialProviderLink: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface SolutionCategory {
  slug: string;
  name: string;
  headline: string;
  description: string;
  iconName: string;
  highlights: string[];
  solutions: string[]; // slugs
}

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    slug: "connectivity",
    name: "Business Connectivity",
    headline: "High-Performance Dedicated Internet and Private Networks",
    description:
      "Enterprise-grade connectivity solutions engineered for continuous uptime, symmetric bandwidth, and multi-site secure networking across India.",
    iconName: "Network",
    highlights: [
      "Guaranteed symmetric bandwidth up to 10 Gbps",
      "Robust Service Level Agreement (SLA) with dual-ring fiber",
      "Dedicated bandwidth with low latency and static IP support",
      "Comprehensive multi-location MPLS and point-to-point links",
    ],
    solutions: [
      "smart-internet-leased-line",
      "mpls-vpn",
      "point-to-point-leased-line",
    ],
  },
  {
    slug: "business-communications",
    name: "Cloud Communications",
    headline: "Smart Cloud Telephony and Enterprise Voice Infrastructure",
    description:
      "Transform business voice operations with AI-ready cloud telephony, intelligent call routing, scalable SIP trunks, and contact centre platforms.",
    iconName: "PhoneCall",
    highlights: [
      "Smartflo cloud communication suite with web & mobile agent access",
      "Seamless integration with popular CRMs (Salesforce, Zoho, LeadSquared)",
      "SIP trunking with high concurrent call handling",
      "1800 national toll-free numbers with intelligent IVR routing",
    ],
    solutions: [
      "smartflo-cloud-telephony",
      "sip-trunk",
      "smartflo-ai",
      "hosted-contact-center",
      "toll-free-services",
    ],
  },
  {
    slug: "business-messaging",
    name: "Business Messaging",
    headline: "Compliant Multi-Channel Customer Engagement Platforms",
    description:
      "Engage customers via official WhatsApp Business Platform and DLT-registered enterprise SMS for notifications, OTPs, and relationship marketing.",
    iconName: "MessageSquare",
    highlights: [
      "Official WhatsApp Business Platform API deployment and template approval support",
      "DLT-compliant high-speed transactional and promotional SMS gateway",
      "Real-time delivery reports and comprehensive campaign analytics",
      "Automated two-way conversational workflows and chatbots",
    ],
    solutions: ["whatsapp-business-platform", "smart-sms"],
  },
  {
    slug: "collaboration-productivity",
    name: "Collaboration & Productivity",
    headline: "Modern Workplace Tools for Distributed Enterprise Teams",
    description:
      "Empower your workforce with enterprise subscriptions, seamless cloud migration, and localized partner support for leading productivity suites.",
    iconName: "Users",
    highlights: [
      "Microsoft 365 licensing, deployment and domain migration",
      "Google Workspace setup, identity federation and Google Meet integration",
      "Centralized billing and dedicated partner onboarding support",
      "Robust data security, backup and device administration controls",
    ],
    solutions: ["microsoft-365", "google-workspace", "zoom-rooms"],
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud & Infrastructure",
    headline: "Secure, Scalable Enterprise Cloud Hosting & Disaster Recovery",
    description:
      "Flexible compute, sovereign Indian data centre hosting, and automated disaster recovery solutions designed for enterprise business continuity.",
    iconName: "Cloud",
    highlights: [
      "Tier-III/IV certified Indian data centres with low network latency",
      "Automated cloud backup and Disaster Recovery as a Service (DRaaS)",
      "High-availability compute and isolated virtual private clouds (VPC)",
      "Predictable billing with no hidden egress surcharges",
    ],
    solutions: ["azure-ai", "cloud-backup-dr", "tata-tele-cloud"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    headline: "Proactive Perimeter and Threat Protection Solutions",
    description:
      "Safeguard your network, customer data, and applications with managed firewalls, DDoS mitigation, web application firewalls, and endpoint protection.",
    iconName: "ShieldCheck",
    highlights: [
      "Multi-gigabit upstream DDoS scrubbing and zero-day threat neutralization",
      "Cloud Web Application Firewall (WAF) guarding against OWASP Top 10 vulnerabilities",
      "Managed virtual firewalls with real-time intrusion prevention (IPS)",
      "Continuous threat monitoring and compliance audit readiness",
    ],
    solutions: [
      "ddos-mitigation",
      "web-application-firewall",
      "endpoint-security",
      "virtual-firewall",
    ],
  },
  {
    slug: "managed-services",
    name: "Managed Services",
    headline: "End-to-End Enterprise Network Architecture & NOC Operations",
    description:
      "Offload complex network operations with managed SD-WAN, enterprise Wi-Fi networks, and fully managed routing infrastructure with 24x7 monitoring.",
    iconName: "Cpu",
    highlights: [
      "Managed SD-WAN with application-aware traffic prioritization",
      "Turnkey enterprise campus Wi-Fi with captive portals and analytics",
      "Proactive 24x7 NOC monitoring and rapid fault resolution",
      "Transparent single-window management and periodic optimization reports",
    ],
    solutions: ["managed-sd-wan", "managed-wi-fi", "managed-router"],
  },
];

export const SOLUTIONS_DATA: Record<string, SolutionItem> = {
  "smart-internet-leased-line": {
    id: "sol_smart_internet",
    slug: "smart-internet-leased-line",
    name: "Smart Internet",
    categorySlug: "connectivity",
    categoryName: "Business Connectivity",
    shortSummary:
      "Get dedicated Internet Leased Line with built-in DNS security, centralised control, and full network visibility for multi-location businesses.",
    overview:
      "You get enterprise-grade Internet Leased Line with DNS-based security, proactive monitoring, and CXO-level dashboards in a single managed service, reducing cyber risk, simplifying operations, and improving ROI across every location.",
    targetAudience: [
      "Mid-market to large enterprises running cloud-hosted ERP, CRM, and voice services",
      "IT/ITeS companies requiring consistent high-bandwidth video conferencing and code deployments",
      "Financial services institutions requiring low-latency, deterministic network links",
      "Corporate headquarters and multi-floor branch offices",
    ],
    keyCapabilities: [
      "Dedicated, symmetrical Internet Leased Line with bandwidth options from 10 Mbps to 1 Gbps",
      "DNS-layer security restricting unwanted and risky domains",
      "Blocks malware, botnets, phishing, ransomware, adware, and command-and-control callbacks",
      "Proactive monitoring, DIY policies, and CXO-level dashboards in a single managed service",
    ],
    businessBenefits: [
      "Reduced Cyber Risk: DNS-layer protection significantly lowers exposure to malware, phishing, and ransomware across users and locations",
      "Stronger Network Manageability: Proactive monitoring and managed configuration reduce IT effort and keep links healthy",
      "Better Policy Control & Compliance: DIY policies let you enforce acceptable-use rules aligned with company guidelines",
      "Cost Optimisation for Growing Teams: Bandwidth-based pricing secures unlimited users with no incremental per-user cost",
    ],
    useCases: [
      {
        title: "Enterprise Cloud Application Access",
        description:
          "Ensures reliable, jitter-free performance for mission-critical SaaS tools such as SAP, Salesforce, Microsoft 365, and AWS workloads.",
      },
      {
        title: "High-Definition Video Conferencing & VoIP",
        description:
          "Symmetric upload speeds ensure executive boardrooms and call centre agents experience zero voice dropouts or video freezing.",
      },
    ],
    prerequisites: [
      "Physical site survey and feasibility verification at the designated delivery address",
      "Internal network terminating equipment (router or firewall) capable of receiving Gigabit Ethernet handoff",
      "Authorized customer signatory for telecom lease agreements",
    ],
    limitationsAndNotes: [
      "Service availability and exact delivery timelines depend on fiber feasibility at the specific postal address",
      "Standard contract terms require an annual or multi-year enterprise commitment",
      "DNS security features filter known malicious domains but do not replace comprehensive endpoint protection",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/data-services/smart-internet/",
    faqs: [
      {
        question: "How does a leased line differ from standard business broadband?",
        answer:
          "Broadband is a shared medium with asymmetrical speeds (faster downloads than uploads) and contended bandwidth ratios. A Smart Internet Leased Line provides dedicated, 1:1 symmetrical bandwidth reserved exclusively for your business, backed by contractually enforced SLAs.",
      },
      {
        question: "What is the typical deployment timeline for a leased line?",
        answer:
          "Once the physical site feasibility survey is completed and the order is booked, fiber delivery typically ranges between 2 to 4 weeks depending on right-of-way permissions and building infrastructure.",
      },
      {
        question: "Can we upgrade our bandwidth later without changing physical cables?",
        answer:
          "Yes. In most installations where fiber terminating equipment supports higher speeds, bandwidth upgrades can be provisioned logically with minimal or zero downtime.",
      },
    ],
  },
  "mpls-vpn": {
    id: "sol_mpls_vpn",
    slug: "mpls-vpn",
    name: "Smart VPN-MPLS",
    categorySlug: "connectivity",
    categoryName: "Business Connectivity",
    shortSummary:
      "Enjoy seamless, reliable and secure multi-location connectivity that is ideal for your digital workplace.",
    overview:
      "Deploy Smart VPN MPLS to overcome capacity limitations and manage dynamic converged application traffic patterns. Stay ahead with Quality of Service (QoS) capabilities that prioritize and manage traffic with consistent high-performance across multiple applications.",
    targetAudience: [
      "Enterprises with 5+ branches, retail outlets, or manufacturing plants across India",
      "Banks, NBFCs, and financial institutions adhering to strict RBI data transmission guidelines",
      "Pharmaceutical and healthcare networks running centralized core systems",
    ],
    keyCapabilities: [
      "Seamless, reliable and secure multi-location connectivity for digital workplaces",
      "Quality of Service (QoS) capabilities that prioritize and manage dynamic converged application traffic",
      "Fail-safe connectivity with multiple last-mile options and optimized bandwidth sizing",
      "Fully meshed private network architecture",
    ],
    businessBenefits: [
      "Consistent high-performance across multiple business applications",
      "Overcomes capacity limitations of commercial internet connections",
      "Tailor-made connectivity to support multi-location growth and resiliency",
    ],
    useCases: [
      {
        title: "Retail & Branch Banking Interconnection",
        description:
          "Seamlessly connects regional branches to central data centers with sub-50ms latency and high data integrity.",
      },
      {
        title: "Supply Chain & Factory Integration",
        description:
          "Links manufacturing floors and remote distribution hubs to ERP systems in real time.",
      },
    ],
    prerequisites: [
      "Feasibility audit across all designated branch locations",
      "Enterprise IP addressing plan (private RFC 1918 subnets)",
    ],
    limitationsAndNotes: [
      "MPLS is an internal private network and requires a separate gateway or breakout for public internet access",
      "Pricing depends on the number of sites, bandwidth per node, and localized last-mile infrastructure",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/data-services/smart-mpls-vpn/",
    faqs: [
      {
        question: "Can we combine MPLS VPN with our existing Internet connections?",
        answer:
          "Yes. Many enterprises deploy a hybrid WAN or SD-WAN architecture where critical ERP data routes over private MPLS, while general SaaS traffic routes over Internet Leased Lines.",
      },
      {
        question: "Is data sent over MPLS encrypted?",
        answer:
          "MPLS provides logical private isolation separated from the public internet. For enhanced compliance, IPSec encryption tunnels can be layered on top of MPLS connections.",
      },
    ],
  },
  "smartflo-cloud-telephony": {
    id: "sol_smartflo",
    slug: "smartflo-cloud-telephony",
    name: "Smartflo",
    categorySlug: "business-communications",
    categoryName: "Cloud Communications",
    shortSummary:
      "Seamlessly connect with your customers across multiple channels with our smart, flexible, secure, and reliable cloud communication suite.",
    overview:
      "Smartflo is an anytime, anywhere cloud communication suite that integrates voice, WhatsApp, email, SMS, and video. Connect customers to the right agent in real time, automate call handling for faster resolutions, and gain actionable insights into contact center performance.",
    targetAudience: [
      "Inside sales teams, telesales, and customer support desks",
      "Organizations with hybrid, remote, or field sales workforces",
      "Enterprises looking to eliminate capital expenditure on physical EPABX and telephone wiring",
      "Businesses needing strict call tracking, recording, and agent productivity metrics",
    ],
    keyCapabilities: [
      "Integrates voice, WhatsApp, email, SMS, and video in one cloud communication suite",
      "Intelligent routing connects customers to the right agent or department in real time",
      "Automates call handling for faster resolutions",
      "Actionable insights into contact center performance and CRM integrations",
    ],
    businessBenefits: [
      "Seamlessly connect with customers across multiple channels from anywhere",
      "Streamline contact center operations and elevate customer engagement",
      "Flexible, scalable, and secure cloud-based operating model",
    ],
    useCases: [
      {
        title: "Inbound Customer Support & Lead Routing",
        description:
          "Intelligently routes incoming calls based on customer tier, caller language, or agent availability, minimizing customer wait times.",
      },
      {
        title: "High-Velocity Inside Sales Campaigns",
        description:
          "Sales reps click-to-dial directly from CRM leads; call duration, outcomes, and recordings are automatically synchronized.",
      },
    ],
    prerequisites: [
      "Stable business internet connection (minimum 100 kbps per concurrent agent voice stream)",
      "Standard web browser (Chrome, Edge) or modern smartphone for agent softphone usage",
      "KYC documentation for enterprise telecommunications registration",
    ],
    limitationsAndNotes: [
      "Voice quality relies on the underlying internet connection stability of the agent's location",
      "Outbound campaigns must comply with TRAI telemarketing and DND guidelines",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/cloud-and-saas/smartflo/",
    faqs: [
      {
        question: "Do our agents need physical desk phones to use Smartflo?",
        answer:
          "No. Smartflo operates via a modern web softphone in standard browsers, mobile apps on Android/iOS, or softphone applications, allowing agents to work from offices or homes.",
      },
      {
        question: "Can we integrate Smartflo with our custom in-house CRM?",
        answer:
          "Yes. Smartflo provides comprehensive REST APIs and Webhooks that allow your engineering team to trigger calls, capture call logs, and receive real-time call events in any internal software.",
      },
      {
        question: "Can we retain our existing phone numbers?",
        answer:
          "Depending on your existing telecom circle and number type, number porting or virtual number bridging can be configured. Our team will verify number feasibility during the consultation.",
      },
    ],
  },
  "sip-trunk": {
    id: "sol_sip_trunk",
    slug: "sip-trunk",
    name: "SIP Trunk",
    categorySlug: "business-communications",
    categoryName: "Cloud Communications",
    shortSummary:
      "Harness the power of a flexible, scalable, and future-ready IP-based voice solution with TTBS SIP Trunk.",
    overview:
      "TTBS SIP Trunk ensures your business never misses a call, opportunity, or connection. Replace outdated PSTN lines with a single, intelligent IP link that supports between 20 and 1,500 simultaneous calls with SLA-backed uptime, automatic failover, and real-time monitoring.",
    targetAudience: [
      "Large contact centers and BPOs with high outbound and inbound call volumes",
      "Enterprises with IP-PBX systems (Avaya, Cisco, Asterisk, FreePBX, 3CX)",
      "Organizations wanting to consolidate multiple regional telephone lines into a single centralized pipe",
    ],
    keyCapabilities: [
      "Single, intelligent IP link supporting between 20 and 1,500 simultaneous calls",
      "Dual last-mile redundancy and automatic failover for business continuity",
      "High-definition voice and agile channel management from a single dashboard",
      "SLA-backed uptime and real-time monitoring",
    ],
    businessBenefits: [
      "Always-On Connectivity: Maintain 24x7 voice access with redundant design",
      "Future-Ready Scalability: Scale from 20 to 1,500 channels effortlessly",
      "Lower Infrastructure Costs: Reduce hardware and maintenance expenses",
      "Secure and Compliant: Ensure safe, standards-aligned voice communication",
    ],
    useCases: [
      {
        title: "BPO / Contact Center Consolidation",
        description:
          "Connects large enterprise dialers to the national telecom network with low call setup latency.",
      },
      {
        title: "Multi-Department Direct Inward Dialing",
        description:
          "Assigns unique phone extensions to hundreds of corporate staff members over one centralized trunk.",
      },
    ],
    prerequisites: [
      "Compatible IP-PBX or Session Border Controller (SBC) supporting SIP protocol RFC 3261",
      "Dedicated data link or fiber connection to ensure voice packet priority",
    ],
    limitationsAndNotes: [
      "Requires an enterprise Session Border Controller (SBC) or IP-PBX configured by qualified network engineers",
      "Telephony regulations in India prohibit interconnecting PSTN and VoIP on the same unmanaged PBX without authorized architecture",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/voice-services/sip-trunk-services/",
    faqs: [
      {
        question: "What is the difference between a PRI line and a SIP Trunk?",
        answer:
          "PRI uses legacy TDM copper lines restricted to blocks of 30 channels. SIP Trunking runs over IP/fiber, offering dynamic scalability in increments of your choice, lower hardware costs, and superior disaster recovery flexibility.",
      },
      {
        question: "Can we keep our existing Direct Inward Dialing (DID) numbers?",
        answer:
          "In many telecom circles, existing numbers can be ported to SIP trunks. Our team will verify porting feasibility for your circle.",
      },
    ],
  },
  "smartflo-ai": {
    id: "sol_smartflo_ai",
    slug: "smartflo-ai",
    name: "Smartflo AI",
    categorySlug: "business-communications",
    categoryName: "Cloud Communications",
    shortSummary:
      "Deliver human-like, omnichannel experiences with AI-powered voice, chat, and video — built for personalization and scale.",
    overview:
      "Smartflo AI is an intelligent communication suite that combines generative AI, natural language understanding, and predictive analytics to help businesses automate, personalize, and scale customer conversations across chat, voice, and video.",
    targetAudience: [
      "Enterprises automating 24/7 inbound customer support and lead qualification",
      "Contact centers seeking AI-assisted call routing, sentiment analysis, and transcription",
      "Organizations deploying omnichannel bots across voice, WhatsApp, and web chat",
    ],
    keyCapabilities: [
      "24/7 conversational AI on WhatsApp, Web, RCS, Facebook & Instagram",
      "Voice intent real-time routing in 10+ languages",
      "Sentiment detection, KYC checks, and automated meeting summaries",
      "Generative AI, natural language understanding, and predictive analytics",
    ],
    businessBenefits: [
      "24x7 Omnichannel Support: Serve customers where and when they need you",
      "Reduced Operational Costs: Automate routine interactions without additional headcount",
      "Regulatory Confidence: AI-audited conversations ensure script and legal compliance",
      "Scalable Personalization: Deliver 1:1 experience in any language or channel",
    ],
    useCases: [
      {
        title: "Automated Lead Qualification & Appointment Booking",
        description:
          "AI voicebots qualify inbound leads, verify intent, and schedule callbacks or demos in real time.",
      },
      {
        title: "24x7 Intelligent Support Triage",
        description:
          "Handles order status, FAQs, and ticket creation automatically, escalating complex issues to live agents.",
      },
    ],
    prerequisites: [
      "Active Smartflo subscription or enterprise voice/messaging setup",
      "Defined conversational flows and CRM/webhook endpoints",
    ],
    limitationsAndNotes: [
      "Custom bot training and CRM integrations are scoped during technical onboarding",
    ],
    officialProviderLink:
      "https://www.tatatelebusiness.com/business-communication/integrated-solutions/smartflo-ai/",
    faqs: [
      {
        question: "How does Smartflo AI hand off calls to live agents?",
        answer:
          "When a customer requests a human or reaches an escalation rule, Smartflo AI transfers the live call along with the conversation transcript directly to an available agent.",
      },
    ],
  },
  "azure-ai": {
    id: "sol_azure_ai",
    slug: "azure-ai",
    name: "Azure AI",
    categorySlug: "cloud-infrastructure",
    categoryName: "Cloud & Infrastructure",
    shortSummary:
      "Drive innovation and enhance decision-making with Azure AI capabilities, tailored for your business needs.",
    overview:
      "Transform your operations with Microsoft Azure AI solutions from TTBS. Build, train, and deploy AI models at scale, extract information from structured and unstructured data, develop conversational agents, and boost efficiency across industries.",
    targetAudience: [
      "Enterprises building AI-driven analytics, document processing, and copilot workflows",
      "IT teams modernizing legacy workloads on Microsoft Azure cloud infrastructure",
      "Organizations requiring enterprise-grade data security and Indian cloud compliance",
    ],
    keyCapabilities: [
      "Build, train, and deploy AI models at scale on Microsoft Azure",
      "Extract information from structured and unstructured data",
      "Develop conversational agents for customer service",
      "Leverage Azure cloud capabilities for secure enterprise AI",
    ],
    businessBenefits: [
      "Increased Efficiency: Automate routine tasks to save time and resources",
      "Enhanced Decision-Making: Gain insights from data to inform strategies",
      "Customer Personalization: Deliver customized experiences at scale",
      "Scalable Solutions: Grow your AI capabilities with your business",
    ],
    useCases: [
      {
        title: "Enterprise Knowledge Copilot & Document Processing",
        description:
          "Automates invoice extraction, contract review, and internal policy Q&A with Azure AI.",
      },
      {
        title: "Customer Sentiment & Predictive Analytics",
        description:
          "Analyzes operational and customer interaction data to uncover trends and churn risks.",
      },
    ],
    prerequisites: [
      "Microsoft Azure tenant or willingness to onboard via TTBS Cloud Solutions",
      "Defined data governance and workload requirements",
    ],
    limitationsAndNotes: [
      "Consumption-based Azure AI usage is billed based on deployed models and compute tiers",
    ],
    officialProviderLink:
      "https://www.tatatelebusiness.com/cloud-infrastructure/microsoft-azure/azure-ai/",
    faqs: [
      {
        question: "Does TTBS provide managed support for Azure AI deployment?",
        answer:
          "Yes, TTBS and partner specialists assist with architecture sizing, cloud migration, and ongoing managed Azure operations.",
      },
    ],
  },
  "whatsapp-business-platform": {
    id: "sol_whatsapp",
    slug: "whatsapp-business-platform",
    name: "WhatsApp Business Platform",
    categorySlug: "business-messaging",
    categoryName: "Business Messaging",
    shortSummary:
      "Ensure a seamless and superior customer experience with enhanced business communication on WhatsApp Business Platform.",
    overview:
      "WhatsApp Business Platform through the Smartflo business suite allows businesses to chat with customers, provide support, send notifications, and adapt to new challenges with advanced API integration and dedicated TTBS support.",
    targetAudience: [
      "E-commerce, retail, and delivery businesses automating order tracking and customer queries",
      "Banks, fintechs, and insurance providers delivering statement updates and policy alerts",
      "Healthcare networks managing appointment scheduling and diagnostic report delivery",
      "Educational institutions communicating with prospective and enrolled students",
    ],
    keyCapabilities: [
      "WhatsApp Business Platform API integration through the Smartflo business suite",
      "Customer support, automated notifications, and marketing communication on WhatsApp",
      "Scalable enterprise architecture with robust security",
      "Dedicated TTBS onboarding and technical support",
    ],
    businessBenefits: [
      "Ensure a seamless and superior customer experience across messaging",
      "Boost impactful customer interactions with Smartflo-enabled WhatsApp",
      "Adapt to new business communication challenges with scalable APIs",
    ],
    useCases: [
      {
        title: "Transactional Alerts & Customer Support",
        description:
          "Deliver OTPs, ticket confirmations, and order tracking with instant delivery and read confirmation.",
      },
      {
        title: "Lead Qualification & Inquiries",
        description:
          "Engage prospective website visitors via WhatsApp chat, capturing lead criteria automatically before handing over to sales.",
      },
    ],
    prerequisites: [
      "Verified Facebook Business Manager account",
      "Dedicated clean phone number that is not currently registered on personal or WhatsApp Business App",
      "Pre-approved message templates adhering to Meta messaging policies",
    ],
    limitationsAndNotes: [
      "All conversational marketing templates require prior approval from Meta",
      "Green Tick verification is granted exclusively at Meta's discretion based on brand notability",
      "Message costs are structured under Meta's conversation-based pricing model",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/cloud-and-saas/smartflo/whatsapp-business-platform/",
    faqs: [
      {
        question: "Can we use our existing company landline or toll-free number for WhatsApp?",
        answer:
          "Yes, virtual numbers and landlines can be registered on the WhatsApp Business API provided they can receive an OTP verification via voice call or SMS during onboarding.",
      },
      {
        question: "Does Vsanco Technologies guarantee the Green Verified Badge?",
        answer:
          "No agency or partner can guarantee the Green Tick. Meta grants verified badges based on their independent notability criteria. We assist you in preparing all prerequisite business manager documentation.",
      },
    ],
  },
  "smart-sms": {
    id: "sol_smart_sms",
    slug: "smart-sms",
    name: "SMS Solutions",
    categorySlug: "business-messaging",
    categoryName: "Business Messaging",
    shortSummary:
      "Enable secure and compliant business messaging for OTPs, alerts, and campaigns with reliable delivery at scale.",
    overview:
      "TTBS SMS Solutions bring direct operator connectivity, geo-redundant infrastructure, DLT-registered headers and templates, and end-to-end ownership into one platform — delivering lower compliance risk and reliable enterprise messaging.",
    targetAudience: [
      "Financial institutions and online portals requiring sub-5-second OTP delivery",
      "Service businesses issuing automated appointment, renewal, and billing reminders",
      "Brands running large-scale seasonal promotional campaigns to opted-in audiences",
    ],
    keyCapabilities: [
      "Direct operator connectivity through dedicated SMSC links",
      "Geo-redundant infrastructure with multiple backups for uptime and continuity",
      "DLT-registered headers and templates for compliant messaging",
      "Campaign creation, scheduling, and real-time tracking with CRM-linked tools",
    ],
    businessBenefits: [
      "Lower Compliance Risk: Supports compliant messaging with registered headers and templates",
      "More Reliable Delivery: Improves delivery confidence for OTPs, alerts, and campaigns",
      "Better Visibility: Track delivery status and campaign performance in real time",
      "Unified Communication: Manage OTPs, alerts, corporate messages, and campaigns on one platform",
    ],
    useCases: [
      {
        title: "Two-Factor Authentication & OTPs",
        description:
          "Delivers time-sensitive authentication codes with priority queuing within seconds.",
      },
      {
        title: "Account & Transaction Notifications",
        description:
          "Notifies users of debit/credit alerts, order dispatch updates, and service appointments.",
      },
    ],
    prerequisites: [
      "Enterprise registration on an authorized DLT telecom portal (Vilpower, PingConnect, etc.)",
      "Pre-approved Header (Sender ID) and Content Templates registered on the DLT platform",
    ],
    limitationsAndNotes: [
      "Promotional SMS can only be sent between 10:00 AM and 09:00 PM to non-DND numbers",
      "Messages failing DLT template variable character matching will be blocked by operator firewalls",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/marketing-solutions/sms-solutions/",
    faqs: [
      {
        question: "What is DLT registration and why is it mandatory?",
        answer:
          "DLT (Distributed Ledger Technology) is a blockchain-based system mandated by TRAI in India to prevent spam. Every business sending commercial SMS must register their business entity, sender headers, and message templates before sending messages.",
      },
      {
        question: "Can Vsanco Technologies assist with our DLT registration?",
        answer:
          "Yes. Our team guides your business through entity registration, document submission, header approval, and template formatting.",
      },
    ],
  },
  "microsoft-365": {
    id: "sol_m365",
    slug: "microsoft-365",
    name: "Microsoft 365",
    categorySlug: "collaboration-productivity",
    categoryName: "Collaboration & Productivity",
    shortSummary:
      "Enable teams to communicate, collaborate, access files, and stay productive anywhere with Microsoft 365.",
    overview:
      "Microsoft 365 gives businesses access to trusted productivity tools, cloud services, and security capabilities including Exchange, Outlook, Microsoft Teams, OneDrive, and SharePoint through TTBS — a Microsoft Gold Partner with certified deployment support.",
    targetAudience: [
      "Small and mid-sized businesses modernizing corporate email from legacy POP/IMAP systems",
      "Distributed organizations requiring secure remote collaboration and video meetings via Teams",
      "Enterprises needing centralized identity, single sign-on (SSO), and device compliance",
    ],
    keyCapabilities: [
      "Exchange and Outlook for business email, calendars, and communication",
      "Microsoft Teams for chat, calls, meetings, and teamwork across locations",
      "Word, Excel, PowerPoint, Outlook, Publisher, and Access as per plan",
      "OneDrive and SharePoint cloud storage with enterprise security controls",
    ],
    businessBenefits: [
      "Remote Working: Access apps, files, email, and meetings from office, home, or remote locations",
      "Simpler IT: Bring productivity, communication, storage, and security into one platform",
      "Secure Work: Support secure email, access control, information protection, and cyber defence",
      "Lower Data Risk: Cloud storage and controlled access help reduce data loss",
    ],
    useCases: [
      {
        title: "Enterprise Email Migration",
        description:
          "Migrates business email from shared web hosting to secure Microsoft Exchange Online with zero email loss.",
      },
      {
        title: "Secure Remote Workforce Operations",
        description:
          "Equips remote employees with Teams collaboration and automated file backup on OneDrive.",
      },
    ],
    prerequisites: [
      "Active corporate domain name (DNS management access required for domain verification)",
      "Employee count and role-based feature requirement assessment",
    ],
    limitationsAndNotes: [
      "Vsanco Technologies and TTBS provide subscription provisioning and tier-1 partner support; software features are governed by Microsoft terms",
      "Storage limits and app installations depend on the specific license tier chosen (Basic, Standard, Premium)",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/cloud-and-saas/microsoft-365/",
    faqs: [
      {
        question: "Can we mix and match different Microsoft 365 plans for different employees?",
        answer:
          "Yes. You can assign Business Basic to frontline workers and Business Standard or Premium to executive and finance staff on the same tenant, optimizing software spending.",
      },
      {
        question: "Will our existing emails be preserved during migration?",
        answer:
          "Yes. Our migration process copies all historical emails, folders, contacts, and calendar entries to Exchange Online with scheduled switchovers to prevent disruption.",
      },
    ],
  },
  "google-workspace": {
    id: "sol_gworkspace",
    slug: "google-workspace",
    name: "Google Workspace",
    categorySlug: "collaboration-productivity",
    categoryName: "Collaboration & Productivity",
    shortSummary:
      "Industry-best, flexible, innovative, and collaborative suite of digital workspace solutions powered by AI.",
    overview:
      "Google Workspace business solutions seamlessly integrate Gmail, Drive, Calendar, Meet, Docs, Sheets, Slides, and Chat in one secure place — helping teams connect, collaborate, and work from anywhere with enterprise-grade security.",
    targetAudience: [
      "Startups, technology firms, and digital enterprises seeking browser-first collaboration",
      "Organizations with agile, fast-moving teams that co-edit documents and spreadsheets in real time",
      "Enterprises wanting enterprise-grade spam filtering and zero-maintenance email infrastructure",
    ],
    keyCapabilities: [
      "Gmail: Secure, ad-free business email platform",
      "Drive, Docs, Sheets & Slides: Collaborative cloud storage and productivity apps",
      "Meet & Chat: Enterprise-grade video conferencing and 1:1/group messaging",
      "Calendar: Integrated online calendars designed for teams",
    ],
    businessBenefits: [
      "Boosts collaboration with tools designed for work from anywhere",
      "Helps connect and collaborate with teams, customers, and partners",
      "Helps manage tools easily and reduces operational costs",
      "Protects your business with enterprise-grade security",
    ],
    useCases: [
      {
        title: "Collaborative Project Teams",
        description:
          "Multiple team members collaborate simultaneously on project spreadsheets, proposals, and presentations.",
      },
      {
        title: "Company-Wide Virtual Town Halls",
        description:
          "Host secure, high-quality video meetings for hundreds of attendees across distributed offices.",
      },
    ],
    prerequisites: [
      "Access to corporate domain DNS records (MX, SPF, DKIM verification)",
    ],
    limitationsAndNotes: [
      "Google Workspace requires active internet connectivity for full real-time collaboration, although offline mode is available for Docs/Sheets",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/cloud-and-saas/google-workspace-solutions/",
    faqs: [
      {
        question: "How difficult is it to migrate our existing emails to Google Workspace?",
        answer:
          "Google Workspace provides built-in migration tools (Data Migration Service) that migrate emails, calendars, and contacts seamlessly from your current provider.",
      },
    ],
  },
  "cloud-backup-dr": {
    id: "sol_cloud_backup",
    slug: "cloud-backup-dr",
    name: "Backup & Archival Solution (Vaultastic)",
    categorySlug: "cloud-infrastructure",
    categoryName: "Cloud & Infrastructure",
    shortSummary:
      "Protect your business from data loss, compliance risks, and productivity drains with Vaultastic — the managed backup and archival solution from TTBS.",
    overview:
      "Vaultastic helps you take control of your data lifecycle with zero-touch automation, long-term retention, and real-time search capabilities across emails, chats, files, cloud drives, SaaS, and CRM data — meeting RBI, SEBI, and IRDAI mandates.",
    targetAudience: [
      "Enterprises hosting on-premises servers, accounting databases, or private cloud workloads",
      "Organizations complying with regulatory audit mandates for off-site data retention",
      "Businesses seeking insurance against ransomware encryption and catastrophic hardware loss",
    ],
    keyCapabilities: [
      "Automatically captures and archives live and legacy data",
      "Covers emails, chats, files, cloud drives, SaaS, and CRM data",
      "Scales seamlessly with built-in disaster recovery capabilities",
      "Role-based access controls and real-time search via digital data management portal",
    ],
    businessBenefits: [
      "Business Continuity: Protect data from system failures and cyber threats",
      "Regulatory Compliance: Meet RBI, SEBI, IRDAI & other regulatory mandates",
      "Operational Efficiency: Save time with auto archiving and quick data access",
      "Lower Storage Costs: Consolidate infrastructure and reduce overprovisioning",
    ],
    useCases: [
      {
        title: "Ransomware Defense & Rapid Recovery",
        description:
          "Enables instant rollback to an immutable, uninfected snapshot within minutes of a security event.",
      },
      {
        title: "Financial Record Archival",
        description:
          "Automates retention of audited accounting databases for mandatory 7+ year compliance cycles.",
      },
    ],
    prerequisites: [
      "Adequate outbound internet bandwidth for initial snapshot upload",
      "Inventory of target servers, operating system versions, and storage volumes",
    ],
    limitationsAndNotes: [
      "First-time full backup duration depends on total data size and available upload bandwidth",
      "Specific RPO/RTO metrics are customized based on the recovery tier chosen",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/managed-services/vaultastic-data-backup-archival/",
    faqs: [
      {
        question: "Where is our backup data physically hosted?",
        answer:
          "All data is stored in certified, enterprise-grade Tier-III/IV data centers located within Indian territorial borders, fulfilling all domestic data residency requirements.",
      },
    ],
  },
  "ddos-mitigation": {
    id: "sol_ddos",
    slug: "ddos-mitigation",
    name: "Smart DDoS",
    categorySlug: "cybersecurity",
    categoryName: "Cybersecurity",
    shortSummary:
      "A comprehensive cyber security solution that protects your business from sophisticated botnet and DDoS attacks.",
    overview:
      "TTBS Smart DDoS provides cost-effective, robust, and scalable DDoS defense to detect, protect, and connect — ensuring uninterrupted business continuity, operational stability, and quick recovery.",
    targetAudience: [
      "Online banking, payment gateways, and fintech platforms",
      "High-traffic e-commerce and retail portals during promotional events",
      "Public-facing enterprise customer portals and SaaS providers",
    ],
    keyCapabilities: [
      "Comprehensive protection against sophisticated botnet and DDoS attacks",
      "Detect, protect, and connect architecture for uninterrupted operations",
      "Scalable and performance-focused DDoS defense",
      "Proactive monitoring and rapid threat mitigation",
    ],
    businessBenefits: [
      "Uninterrupted Business Continuity and operational stability",
      "Minimize impact of volumetric and botnet DDoS attacks",
      "Cost-effective, reliable, and enables quick recovery",
    ],
    useCases: [
      {
        title: "Mission-Critical Web Application Protection",
        description:
          "Maintains uninterrupted customer transaction processing during active cyber attacks.",
      },
    ],
    prerequisites: [
      "Enterprise owns public IP prefixes (/24 minimum for BGP route advertisement) or uses TTBS leased line IP allocation",
    ],
    limitationsAndNotes: [
      "DDoS mitigation protects against network and application flood attacks; it does not replace web application code vulnerability patching",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/cyber-security/ddos-prevention/",
    faqs: [
      {
        question: "Does DDoS mitigation add noticeable latency to legitimate visitors?",
        answer:
          "No. Carrier-grade scrubbing nodes utilize route optimization so legitimate clean traffic experiences sub-millisecond forwarding overhead.",
      },
    ],
  },
  "managed-sd-wan": {
    id: "sol_sdwan",
    slug: "managed-sd-wan",
    name: "SD-WAN iFLX",
    categorySlug: "managed-services",
    categoryName: "Managed Services",
    shortSummary:
      "Bringing intelligence and flexibility to network management with TTBS SD-WAN iFLX.",
    overview:
      "Optimise your network performance with SD-WAN iFLX. Ensure the best use of ILL, MPLS, and Broadband last-mile resources with criticality-based routing, granular visibility and analytics, and unified threat protection across multi-location branches.",
    targetAudience: [
      "Multi-branch retail chains, logistics providers, and hospital networks",
      "Enterprises migrating heavily to cloud applications (AWS, Azure, SaaS)",
      "Organizations looking to reduce high recurring costs of secondary MPLS lines by augmenting with broadband",
    ],
    keyCapabilities: [
      "Supports ILL, MPLS, and Broadband-based last-mile connectivity",
      "Criticality-based routing to the most reliable WAN link",
      "Best-in-class security with advanced and unified threat protection",
      "Granular visibility, analytics, and simplified multi-location branch setup",
    ],
    businessBenefits: [
      "Cost-effective and optimal use of available connectivity",
      "Optimized network performance and uptime across branches",
      "Unified threat protection and centralized visibility",
    ],
    useCases: [
      {
        title: "Retail Chain Branch Rollout",
        description:
          "Connects hundreds of retail stores across tier-2 and tier-3 cities with automated failover between dual links.",
      },
      {
        title: "Hybrid Cloud Connectivity",
        description:
          "Directs cloud-bound SaaS traffic straight to the internet while keeping internal ERP traffic on secure tunnels.",
      },
    ],
    prerequisites: [
      "Underlying primary and secondary internet or private circuits at each site",
      "Branch network architecture review with TTBS solution architects",
    ],
    limitationsAndNotes: [
      "End-to-end SD-WAN performance still relies on the quality and latency of the underlying physical access networks",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/data-services/sd-wan/",
    faqs: [
      {
        question: "Can SD-WAN work with our existing internet lines from different providers?",
        answer:
          "Yes. SD-WAN is transport-agnostic and can overlay connections from TTBS and third-party broadband or 4G/5G connections seamlessly.",
      },
    ],
  },
  "managed-wi-fi": {
    id: "sol_managed_wifi",
    slug: "managed-wi-fi",
    name: "Managed Wi-Fi",
    categorySlug: "managed-services",
    categoryName: "Managed Services",
    shortSummary:
      "Experience reliable and secure Managed Wi-Fi solutions tailored to your business needs.",
    overview:
      "TTBS Managed Wi-Fi delivers uninterrupted access and effortless management with a centralized insights dashboard, zero-touch deployment, advanced AAA authentication, scalable firewalls, and reliable OEM infrastructure.",
    targetAudience: [
      "Corporate campuses, coworking spaces, and modern multi-floor offices",
      "Hospitals, educational universities, and training institutes",
      "Hotels, convention centres, and premium retail venues",
    ],
    keyCapabilities: [
      "Dashboard for infrastructure and user-level insights",
      "Zero-touch deployment with centralized control",
      "Advanced AAA for user access and authentication",
      "Scalable firewalls on reliable OEM infrastructure",
    ],
    businessBenefits: [
      "Enhanced Productivity: Reliable connectivity boosts employee efficiency",
      "Improved CX: Seamless internet access for customers and guests",
      "Cost-Effective: Reduce IT costs with managed services",
      "Operational Efficiency: Minimize downtime with proactive management",
    ],
    useCases: [
      {
        title: "Corporate Headquarters Campus Coverage",
        description:
          "Enables executives to move between conference rooms, floors, and cafeteria without call disconnects.",
      },
      {
        title: "Hospitality & Guest Access Management",
        description:
          "Offers branded login screens and fair-use bandwidth limits for visiting clients and guests.",
      },
    ],
    prerequisites: [
      "Physical architectural floor plans for RF signal simulation and cable route planning",
      "Underlying internet leased line connection",
    ],
    limitationsAndNotes: [
      "Hardware remains managed under an operating lease model for the duration of the contract term",
    ],
    officialProviderLink: "https://www.tatatelebusiness.com/network-and-connectivity/businesswifi/managedwifi/",
    faqs: [
      {
        question: "Who maintains the hardware if an access point fails?",
        answer:
          "The service includes full hardware replacement and on-site technician support under defined SLA turnaround times.",
      },
    ],
  },
};
