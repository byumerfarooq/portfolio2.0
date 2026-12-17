export interface PipelineNode {
  id: string;
  step: string;
  label: string;
  tool: string;
  trigger: string;
  logic: string;
  safeguard: string;
  sla: string;
}

export interface ScreenshotSlot {
  id: string;
  label: string;
  title: string;
  caption: string;
  resolution: string;
  suggestedPath: string;
}

export interface CaseStudyDetail {
  id: string;
  slug: string;
  tabLabel: string;
  category: string;
  title: string;
  subtitle: string;
  client: {
    name: string;
    industry: string;
    location: string;
    website?: string;
    websiteLabel?: string;
  };
  timeline: string;
  role: string;
  stack: string[];
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  overview: string;
  beforePoints: string[];
  afterPoints: string[];
  nodes: PipelineNode[];
  screenshots: ScreenshotSlot[];
  deliverables: string[];
  outcomes: string[];
  relatedService: {
    label: string;
    href: string;
  };
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    id: "1",
    slug: "arc-rehabilitation-pilates",
    tabLabel: "ARC Rehabilitation",
    category: "Healthcare & Clinic Growth Systems",
    title: "ARC Rehabilitation & Pilates",
    subtitle:
      "Replacing fragmented clinic spreadsheets and manual PDF emailing with an 11-branch clinical intake engine inside GoHighLevel.",
    client: {
      name: "ARC Rehabilitation & Pilates",
      industry: "Physiotherapy & Reformer Pilates",
      location: "Ballina, Co. Mayo, Ireland",
      website: "https://arcrehab.ie/",
      websiteLabel: "arcrehab.ie",
    },
    timeline: "3 Weeks Delivery",
    role: "Lead CRM & Automation Architect",
    stack: [
      "GoHighLevel",
      "Meta Lead Ads",
      "Custom CRM Pipelines",
      "Automated PDF Delivery",
      "Email & SMS Nurture",
      "Reformer Pilates Funnels",
    ],
    metrics: [
      {
        value: "285+",
        label: "Active Patient Leads",
        detail: "Captured & structured in CRM",
      },
      {
        value: "11",
        label: "Condition Workflows",
        detail: "Dynamic clinical branching",
      },
      {
        value: "4",
        label: "Pipeline Stages",
        detail: "End-to-end assessment visibility",
      },
      {
        value: "< 8s",
        label: "PDF Resource Dispatch",
        detail: "Zero manual front-desk touch",
      },
    ],
    overview:
      "ARC Rehabilitation & Pilates is a specialist physiotherapy, rehabilitation, and Reformer Pilates clinic based in Ballina, Co. Mayo, Ireland, founded by chartered physiotherapist Stephen Clarke. Working with major insurance providers including VHI, LAYA, and Irish Life, ARC has guided over 1,000 patients toward long-term recovery from chronic pain, sporting injuries, and movement limitations.",
    beforePoints: [
      "Meta Lead Ads and organic inquiries arrived without a centralized CRM, causing inconsistent handling.",
      "Front-desk staff spent hours daily manually emailing condition PDFs one patient at a time.",
      "Prospects received generic one-size-fits-all replies rather than injury-specific clinical guidance.",
      "Zero pipeline visibility meant warm inquiries slipped through the cracks before assessment.",
    ],
    afterPoints: [
      "Real-time Meta Lead Ads webhook capture logs tagged opportunities in under 2 seconds.",
      "System reads the patient's reported injury area and dispatches the exact preparation PDF.",
      "11 tailored follow-up tracks nurture back pain, sports rehab, post-op, and Pilates inquiries.",
      "Full 4-stage clinic pipeline plus ongoing newsletter sequences track every lead cleanly.",
    ],
    nodes: [
      {
        id: "capture",
        step: "01",
        label: "Meta & Web Capture",
        tool: "Meta Lead Ads + GHL",
        trigger: "Patient submits a Reformer Pilates or physiotherapy assessment inquiry.",
        logic: "Instantly normalizes contact info, attaches campaign UTM tracking, and prevents duplicate profiles.",
        safeguard: "Existing patients are merged cleanly without losing visit history.",
        sla: "1.4s ingestion",
      },
      {
        id: "router",
        step: "02",
        label: "11-Branch Triage",
        tool: "GHL Conditional Router",
        trigger: "Inbound inquiry arrives tagged with the patient's primary pain focus.",
        logic: "Routes contacts into one of 11 specialized tracks including Lumbar, Neck, Sports Injury, Post-Op, or Reformer Pilates.",
        safeguard: "Unmapped inquiries default safely to a clean general assessment sequence.",
        sla: "0.8s routing",
      },
      {
        id: "dispatch",
        step: "03",
        label: "Instant PDF & SMS",
        tool: "GHL Workflow Engine",
        trigger: "Matching clinical branch activates immediately after lead capture.",
        logic: "Emails the relevant physiotherapy preparation guide plus a friendly SMS invitation with live calendar slots.",
        safeguard: "14-day cooldown prevents repeat guides if a patient submits twice.",
        sla: "4.2s delivery",
      },
      {
        id: "booking",
        step: "04",
        label: "Calendar & Kill-Switch",
        tool: "GHL Calendar Sync",
        trigger: "Patient confirms an assessment slot inside the clinic booking widget.",
        logic: "Promotes the lead to Stage 03, sends pre-visit instructions, and keeps front-desk staff updated automatically.",
        safeguard: "Immediate exit switch halts all unbooked follow-up SMS drips the moment they book.",
        sla: "Real-time lock",
      },
    ],
    screenshots: [
      {
        id: "arc-pipeline",
        label: "Capture 01 · Main CRM View",
        title: "GoHighLevel 4-Stage Patient Pipeline",
        caption: "Live pipeline board organizing 285+ inbound patient inquiries from new lead capture through booked physiotherapy assessment.",
        resolution: "1920 × 1080",
        suggestedPath: "/public/case-studies/arc-pipeline.png",
      },
      {
        id: "arc-workflows",
        label: "Capture 02 · Workflow Logic",
        title: "11-Branch Condition Automation Canvas",
        caption: "Visual workflow branching routing each injury inquiry to tailored PDF downloads and condition-specific nurture emails.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/arc-workflows.png",
      },
      {
        id: "arc-funnel",
        label: "Capture 03 · Patient Journey",
        title: "Reformer Pilates High-Converting Funnel",
        caption: "Mobile-optimized assessment landing page built inside GoHighLevel around patient questions and insurance coverage.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/arc-funnel.png",
      },
    ],
    deliverables: [
      "Custom Clinic Website Design & GoHighLevel Build",
      "Facebook Lead Ads Real-Time CRM Synchronization",
      "Four-Stage Patient Pipeline & Status Tracking",
      "11 Automated Condition-Specific Follow-Up Sequences",
      "Instant Automated PDF Information Pack Delivery",
      "Reformer Pilates Assessment High-Converting Landing Page",
      "Branded Patient Newsletter & Long-Term Nurture Flows",
    ],
    outcomes: [
      "Captured and organized over 285 active patient leads inside a centralized, searchable CRM.",
      "Eliminated manual info-pack emailing by automating condition-specific PDF delivery for the front desk.",
      "Launched 11 targeted educational follow-up sequences aligned with each patient's clinical inquiry.",
      "Built a structured, scalable patient acquisition backbone ready for ongoing paid ad traffic.",
    ],
    relatedService: {
      label: "Explore GoHighLevel Automation",
      href: "/services/gohighlevel-automation",
    },
    testimonial: {
      quote:
        "By building a complete patient growth system inside GoHighLevel, our clinic now captures, nurtures, and tracks every lead seamlessly. The automated condition-specific follow-ups and instant info packs have saved our front desk countless hours while noticeably increasing booked appointments.",
      author: "Stephen Clarke",
      role: "Founder & Chartered Physiotherapist, ARC Rehabilitation & Pilates",
    },
  },
  {
    id: "2",
    slug: "abnehmen-im-liegen-hamburg",
    tabLabel: "Abnehmen Hamburg",
    category: "AI & Multi-Channel Clinic CRM",
    title: "Abnehmen im Liegen Hamburg",
    subtitle:
      "Unifying WhatsApp Business API and email behind LinaBot—a 24/7 German-language AI booking assistant with under-5-second responses.",
    client: {
      name: "Abnehmen im Liegen Hamburg",
      industry: "Wellness & Body Contouring Clinic",
      location: "Hamburg, Germany",
      website: "https://shape.abnehmenhamburg.info/",
      websiteLabel: "shape.abnehmenhamburg.info",
    },
    timeline: "2.5 Weeks Delivery",
    role: "AI Conversation & CRM Architect",
    stack: [
      "GoHighLevel",
      "LinaBot Custom AI",
      "WhatsApp Business API",
      "Unified Team Inbox",
      "Appointment Reminders",
      "Email Marketing",
    ],
    metrics: [
      {
        value: "< 5s",
        label: "AI Reply Latency",
        detail: "24/7 treatment & pricing answers",
      },
      {
        value: "2 Channels",
        label: "Unified Inbox",
        detail: "WhatsApp Business + Email merged",
      },
      {
        value: "5+",
        label: "Core Workflows",
        detail: "Reminders, reviews & escalation",
      },
      {
        value: "100%",
        label: "SOP Documented",
        detail: "Team trained for self-management",
      },
    ],
    overview:
      "Abnehmen im Liegen Hamburg is a premier German wellness and body-contouring clinic offering specialized slimming, muscle toning, and metabolic treatments. As inquiry volume grew, managing disconnected communications across WhatsApp and email began overwhelming the team and risking missed bookings.",
    beforePoints: [
      "Evening and weekend WhatsApp inquiries waited until the next clinic shift.",
      "Staff toggled constantly between separate WhatsApp devices and email accounts.",
      "Inconsistent templates and manual confirmations led to avoidable no-shows.",
      "No structured post-session follow-up to collect reviews or schedule repeat sessions.",
    ],
    afterPoints: [
      "LinaBot answers approved pricing and safety questions in German within 5 seconds 24/7.",
      "WhatsApp Business API and email flow into one unified GoHighLevel team inbox.",
      "Automated 24-hour WhatsApp prep reminders confirm attendance hands-free.",
      "Clinic staff update AI answers and run daily operations via documented SOP guides.",
    ],
    nodes: [
      {
        id: "ingest",
        step: "01",
        label: "WhatsApp & Email Sync",
        tool: "WhatsApp Business API",
        trigger: "New client inquiry lands on WhatsApp Business or clinic email.",
        logic: "Routes messages into one GoHighLevel conversation view linked to the client record.",
        safeguard: "Separates active booked clients cleanly from first-time FAQ prospects.",
        sla: "0.9s sync",
      },
      {
        id: "linabot",
        step: "02",
        label: "LinaBot Knowledge Triage",
        tool: "LinaBot Custom AI",
        trigger: "Incoming prospect question awaits clinic response.",
        logic: "Searches curated German clinic guides on safety, session duration, and pricing to respond naturally.",
        safeguard: "Low-confidence or sensitive medical queries automatically hold for human review.",
        sla: "3.4s reply",
      },
      {
        id: "handoff",
        step: "03",
        label: "Human Escalation Guard",
        tool: "GHL Inbox Rules",
        trigger: "Medical contraindication, complex scheduling request, or staff intervention.",
        logic: "Silently pauses LinaBot on that thread and alerts the clinic owner with full chat context.",
        safeguard: "Manual replies from any team member automatically lock out bot messages.",
        sla: "Instant mute",
      },
      {
        id: "retention",
        step: "04",
        label: "Reminders & Reviews",
        tool: "WhatsApp Templates",
        trigger: "Appointment reaches T-24h or treatment session finishes.",
        logic: "Sends approved pre-visit prep advice and post-treatment Google review invitations.",
        safeguard: "Respects official Meta template rules and messaging windows automatically.",
        sla: "Scheduled trigger",
      },
    ],
    screenshots: [
      {
        id: "hamburg-inbox",
        label: "Capture 01 · Unified Inbox",
        title: "WhatsApp Business & Email Merged Inbox",
        caption: "Single workspace consolidating every WhatsApp thread, email dialogue, and appointment history inside GoHighLevel.",
        resolution: "1920 × 1080",
        suggestedPath: "/public/case-studies/hamburg-inbox.png",
      },
      {
        id: "hamburg-linabot",
        label: "Capture 02 · AI Agent",
        title: "LinaBot 24/7 Conversation & Handoff Flow",
        caption: "Curated German knowledge prompts answering pricing and safety questions with built-in staff escalation triggers.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/hamburg-linabot.png",
      },
      {
        id: "hamburg-templates",
        label: "Capture 03 · Retention",
        title: "Pre-Care Reminders & Post-Session Reviews",
        caption: "Approved WhatsApp Business message sequences confirming attendance and gathering post-visit feedback.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/hamburg-templates.png",
      },
    ],
    deliverables: [
      "Centralized GoHighLevel CRM Architecture",
      "LinaBot Custom AI Assistant Implementation & Knowledge Base",
      "WhatsApp Business API Integration & Template Optimization",
      "Unified Multi-Channel Communications Inbox (Email & WhatsApp)",
      "Automated Appointment Reminder & Post-Visit Review Sequences",
      "Comprehensive Clinic Team Operating Guides",
    ],
    outcomes: [
      "LinaBot answers approved customer questions 24/7 in under five seconds with clean staff handoffs.",
      "Consolidated WhatsApp and email into a single inbox, eliminating app-switching for clinic staff.",
      "Automated multi-step appointment reminders and post-visit review requests across channels.",
      "Enabled staff to manage daily communications and AI knowledge independently via clear SOP guides.",
    ],
    relatedService: {
      label: "Explore AI Chatbot Development",
      href: "/services/ai-chatbot-development",
    },
    testimonial: {
      quote:
        "Muhammad and his team did an excellent job building and structuring our systems. From automation to overall setup, everything was handled professionally and with great attention to detail. Communication was clear, timelines were respected, and the results matched exactly what was promised.",
      author: "Cilem Knauf",
      role: "Owner, Abnehmen im Liegen Hamburg",
    },
  },
  {
    id: "3",
    slug: "the-posture-doctor",
    tabLabel: "The Posture Doctor",
    category: "Funnel CRO & Healthcare EHR",
    title: "The Posture Doctor",
    subtitle:
      "Plugging mobile funnel leaks before ad scale and connecting Practice Hub EHR to a kill-switch-protected 3-step SMS recall loop.",
    client: {
      name: "The Posture Doctor / Busselton Chiropractic Clinic",
      industry: "Chiropractic & Postural Healthcare",
      location: "Western Australia",
      website: "https://signup.posturedoctor.com.au/posture-doctor",
      websiteLabel: "posturedoctor.com.au",
    },
    timeline: "3 Weeks Delivery",
    role: "Funnel CRO & EHR Integration Specialist",
    stack: [
      "GoHighLevel",
      "Practice Hub EHR",
      "Mobile Funnel CRO",
      "Webhook Field Mapping",
      "3-Step SMS Recall",
      "Kill-Switch Safeguards",
    ],
    metrics: [
      {
        value: "100%",
        label: "Pre-Calendar Capture",
        detail: "Zero anonymous drop-offs",
      },
      {
        value: "3-Step",
        label: "Smart SMS Recall",
        detail: "Triggered on EHR Did-Not-Arrive",
      },
      {
        value: "Real-Time",
        label: "Practice Hub Sync",
        detail: "EHR status mapped via webhook",
      },
      {
        value: "0",
        label: "Duplicate Recall Texts",
        detail: "Enforced by pre-send kill-switch",
      },
    ],
    overview:
      "Operating as Busselton Chiropractic Clinic in Western Australia, The Posture Doctor runs structured clinical assessments for patients with chronic back pain, sciatica, and postural issues. Ahead of scaling paid advertising, a technical audit uncovered conversion blockers in mobile layout, missing pre-booking lead capture, and manual staff recall calls inside Practice Hub.",
    beforePoints: [
      "Headline typos and broken mobile UX caused headlines to clip and CTAs to drop below the fold.",
      "Visitors abandoned the booking calendar anonymously with zero lead data saved.",
      "Missing medical compliance disclaimers left the clinic exposed prior to paid traffic.",
      "Reception spent hours phoning missed Practice Hub appointments manually.",
    ],
    afterPoints: [
      "Clean mobile-first CRO overhaul with medical disclaimers and sharp above-the-fold CTAs.",
      "Pre-booking opt-in step captures 100% of engaged prospects prior to calendar slots.",
      "Practice Hub 'Did Not Arrive' triggers a 10-minute buffered 3-step SMS recall flow.",
      "Real-time kill-switch logic cancels recall texts if a patient rebooks or replies.",
    ],
    nodes: [
      {
        id: "cro",
        step: "01",
        label: "Pre-Booking Capture",
        tool: "GHL CRO Funnel",
        trigger: "Mobile visitor clicks to book their sciatica or postural assessment.",
        logic: "Captures name, mobile, and email plus clinical consent before presenting live appointment times.",
        safeguard: "Ensures abandoned calendar visitors still enter automated follow-up cleanly.",
        sla: "Zero lead leak",
      },
      {
        id: "ehr",
        step: "02",
        label: "Practice Hub Sync",
        tool: "Webhook Field Mapper",
        trigger: "Reception marks an appointment as 'Did Not Arrive' inside Practice Hub EHR.",
        logic: "Updates custom fields for last missed visit type and patient booking URL inside GoHighLevel.",
        safeguard: "Built-in 10-minute grace buffer avoids false texts when staff update late arrivals.",
        sla: "10m grace buffer",
      },
      {
        id: "killswitch",
        step: "03",
        label: "Kill-Switch Validation",
        tool: "GHL Guard Logic",
        trigger: "System prepares each staged SMS recall (Day 0, Day 2, Day 5).",
        logic: "Verifies Practice Hub still shows no upcoming booking and no reception override tag exists.",
        safeguard: "Aborts the sequence automatically the instant any rebooking or reply occurs.",
        sla: "< 0.3s gate check",
      },
      {
        id: "recall",
        step: "04",
        label: "Dynamic Rebook SMS",
        tool: "Practice Hub Link Engine",
        trigger: "Patient passes all pre-dispatch safety checks.",
        logic: "Sends warm, personalized SMS referencing their exact missed service with a 1-tap Practice Hub link.",
        safeguard: "Any inbound reply routes straight to reception and stops automation.",
        sla: "1-tap rebook",
      },
    ],
    screenshots: [
      {
        id: "posture-ehr",
        label: "Capture 01 · EHR Sync",
        title: "Practice Hub to GoHighLevel Recall Engine",
        caption: "Real-time EHR field mapping triggering buffered missed-appointment SMS follow-ups with smart exit checks.",
        resolution: "1920 × 1080",
        suggestedPath: "/public/case-studies/posture-ehr-sync.png",
      },
      {
        id: "posture-cro",
        label: "Capture 02 · Mobile Funnel",
        title: "Mobile Pre-Calendar Opt-In Overhaul",
        caption: "Redesigned mobile assessment landing page fixing viewport clipping, headline clarity, and compliance copy.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/posture-mobile-cro.png",
      },
      {
        id: "posture-killswitch",
        label: "Capture 03 · Safeguards",
        title: "Kill-Switch Conditional Workflow Logic",
        caption: "Multi-condition gate checking future Practice Hub appointments and staff tags prior to every recall message.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/posture-killswitch.png",
      },
    ],
    deliverables: [
      "Comprehensive GoHighLevel Strategic Funnel Audit & Roadmap",
      "Mobile CRO Funnel Overhaul (Hierarchy, Copy, Medical Compliance)",
      "Practice Hub 3rd-Party EHR Custom Field Mapping",
      "6-7 Advanced Workflow Automations inside GoHighLevel",
      "3-Step Automated SMS Missed Appointment Recall Sequence",
      "Real-Time Kill-Switch Workflow Safeguards",
      "Dynamic SMS & Email Practice Hub Template Library",
    ],
    outcomes: [
      "Turned a leaking funnel into a clean, mobile-optimized booking journey prepared for paid ad traffic.",
      "Engaged visitors now submit contact details before seeing the calendar, enabling structured CRM follow-up.",
      "Hands-free recall engine sends staged SMS reminders after a missed appointment with direct rebooking links.",
      "Eliminated duplicate data entry and replaced manual front-desk follow-up calls with smart kill-switch rules.",
    ],
    relatedService: {
      label: "Explore Appointment Automation",
      href: "/services/appointment-automation",
    },
    testimonial: {
      quote:
        "The audit was an eye-opener. Fixing our mobile funnel and integrating Practice Hub with automated SMS recalls has plugged our lead leaks and taken the burden of chasing missed appointments completely off our front desk.",
      author: "Clinical Director",
      role: "The Posture Doctor / Busselton Chiropractic Clinic",
    },
  },
  {
    id: "4",
    slug: "coaching-ecosystem-rebuild",
    tabLabel: "Coaching Ecosystem",
    category: "High-Volume CRM Architecture",
    title: "Multi-Offer Coaching Ecosystem",
    subtitle:
      "Cleansing 10,000+ legacy contacts, routing Fathom AI coaching notes to Slack, and automating Stripe SaaS onboarding.",
    client: {
      name: "High-Ticket Education & Coaching Academy",
      industry: "Online Education & Business Coaching",
      location: "United States / Global",
    },
    timeline: "4 Weeks Delivery",
    role: "Lead CRM & Multi-System Architect",
    stack: [
      "GoHighLevel",
      "n8n",
      "Zapier",
      "Pabbly Connect",
      "Fathom AI",
      "Slack API",
      "Stripe API",
    ],
    metrics: [
      {
        value: "10,000+",
        label: "Contacts Re-Segmented",
        detail: "Purged dead tags & duplicates",
      },
      {
        value: "100%",
        label: "Meeting Notes Sync",
        detail: "Fathom AI to Slack automated",
      },
      {
        value: "Instant",
        label: "SaaS Provisioning",
        detail: "Courses & sub-accounts auto-built",
      },
      {
        value: "0",
        label: "Conflicting Workflows",
        detail: "Legacy race conditions resolved",
      },
    ],
    overview:
      "A high-ticket business education academy running multiple coaching tiers, mastermind groups, and a database of tens of thousands of past and active students. Rapid growth had accumulated 3 years of technical debt—duplicated contacts, broken tags, slow post-call notes, and manual student provisioning delays.",
    beforePoints: [
      "Over 10,000 contacts tangled across broken tags, overlapping lists, and conflicting workflows.",
      "Coaches spent 40+ minutes after every call summarizing transcripts and emailing action items.",
      "Staff provisioned SaaS sub-accounts and course memberships manually after checkout.",
      "Disjointed Stripe payment webhooks triggered accidental access revocations during retries.",
    ],
    afterPoints: [
      "Clean, re-segmented GoHighLevel smart lists separating active, dormant, and VIP students.",
      "Fathom AI transcripts summarize via n8n/Zapier and post straight to client Slack channels.",
      "Stripe checkout instantly provisions GoHighLevel SaaS sub-accounts and course portals.",
      "Graceful billing webhook reconciliation handles payment retries and dunning cleanly.",
    ],
    nodes: [
      {
        id: "cleanse",
        step: "01",
        label: "Database Re-Segmentation",
        tool: "GoHighLevel CRM Audit",
        trigger: "Scheduled cleanup and incoming multi-funnel lead ingestion.",
        logic: "Deduplicates legacy records, purges orphaned tags, and assigns clean lifecycle smart lists.",
        safeguard: "Separates lead magnets, webinar attendees, and high-ticket coaching applications cleanly.",
        sla: "10k+ records clean",
      },
      {
        id: "fathom",
        step: "02",
        label: "Fathom AI to Slack",
        tool: "n8n + Fathom + Slack API",
        trigger: "Recorded coaching call finishes inside Fathom AI.",
        logic: "Extracts key decisions, homework items, and summary bullets, posting cleanly into client Slack channels.",
        safeguard: "Matches call attendees to CRM opportunities before publishing internal notes.",
        sla: "< 15s post-call",
      },
      {
        id: "provision",
        step: "03",
        label: "SaaS & Course Unlock",
        tool: "Stripe + GHL SaaS API",
        trigger: "Student completes Stripe checkout for coaching tier or mastermind.",
        logic: "Automatically provisions membership portal access, snapshot sub-account, and welcome sequence.",
        safeguard: "Idempotency check prevents duplicate sub-accounts if Stripe retries a webhook.",
        sla: "Instant access",
      },
      {
        id: "billing",
        step: "04",
        label: "Dunning & Access Guard",
        tool: "Stripe Webhook Router",
        trigger: "Subscription renewal succeeds, fails temporarily, or cancels.",
        logic: "Runs gentle payment recovery reminders during grace period without premature lockouts.",
        safeguard: "Only revokes course/SaaS access after final configured retry exhaustion.",
        sla: "Zero false lockouts",
      },
    ],
    screenshots: [
      {
        id: "coaching-crm",
        label: "Capture 01 · CRM Cleanup",
        title: "Segmented Smart Lists & Multi-Offer Pipelines",
        caption: "Cleaned 10,000+ contact database organized into active cohort tiers, VIP masterminds, and re-engagement lists.",
        resolution: "1920 × 1080",
        suggestedPath: "/public/case-studies/coaching-crm-cleanup.png",
      },
      {
        id: "coaching-n8n",
        label: "Capture 02 · Fathom Pipeline",
        title: "Fathom AI Transcript to Slack Action Router",
        caption: "Automated workflow transforming coaching call recordings into structured Slack action items without manual notes.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/coaching-fathom-slack.png",
      },
      {
        id: "coaching-stripe",
        label: "Capture 03 · Provisioning",
        title: "Stripe Checkout to SaaS & Course Unlock",
        caption: "Webhook orchestration provisioning GoHighLevel sub-accounts, memberships, and dunning safeguards on payment.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/coaching-stripe-sync.png",
      },
    ],
    deliverables: [
      "Full CRM Database Audit & Re-Segmentation (10k+ Records)",
      "Automated Fathom AI to Slack Meeting Summarization Pipeline",
      "Automated Course & Membership Onboarding Infrastructure",
      "Instant SaaS Sub-Account Provisioning via Webhooks",
      "Payment Webhook Reconciliation & Dunning Sequence Logic",
    ],
    outcomes: [
      "Resolved conflicting legacy automations and cleaned contact segmentation across the GoHighLevel database.",
      "Automated Fathom AI meeting transcript summaries and action-item routing directly into Slack channels.",
      "Replaced manual onboarding steps with automated course and SaaS sub-account provisioning after Stripe checkout.",
    ],
    relatedService: {
      label: "Explore n8n Automation",
      href: "/services/n8n-automation",
    },
  },
  {
    id: "5",
    slug: "elearning-agency-outbound",
    tabLabel: "B2B Outbound Engine",
    category: "B2B Lead Generation",
    title: "B2B Outbound Engine for eLearning Agency",
    subtitle:
      "Turnkey cold email infrastructure combining authenticated secondary domains, Instantly.ai outreach, and real-time GoHighLevel reply routing.",
    client: {
      name: "Corporate eLearning & Content Agency",
      industry: "Digital Learning & Enterprise Training",
      location: "United States",
    },
    timeline: "2 Weeks Delivery",
    role: "Outbound Deliverability & CRM Architect",
    stack: [
      "GoHighLevel White-Label",
      "Instantly.ai",
      "Custom SMTP & DNS",
      "Opportunity Pipelines",
      "Webhook Reply Routing",
    ],
    metrics: [
      {
        value: "SPF/DKIM",
        label: "DNS Hardened",
        detail: "Full DMARC & domain isolation",
      },
      {
        value: "Real-Time",
        label: "Webhook Handoff",
        detail: "Positive replies enter GHL instantly",
      },
      {
        value: "Multi-Week",
        label: "Cadence Engine",
        detail: "Automated L&D touchpoints",
      },
      {
        value: "Turnkey",
        label: "AE Alert System",
        detail: "SMS & email push on warm interest",
      },
    ],
    overview:
      "A premier corporate eLearning agency producing bespoke enterprise training modules needed a predictable outbound B2B acquisition pipeline targeting L&D directors and HR executives—without risking the sender reputation of their primary brand domain.",
    beforePoints: [
      "Previous cold campaigns lacked DNS authentication and frequently landed in spam folders.",
      "Positive replies sat unnoticed in crowded shared inboxes until prospects went cold.",
      "No centralized pipeline existed to track enterprise leads from cold outreach to signed deal.",
      "Warm objections and unsubscribe requests required tedious manual sorting.",
    ],
    afterPoints: [
      "Dedicated secondary sending domains isolated with SPF, DKIM, DMARC, and warm-up schedules.",
      "Instantly.ai positive replies trigger an instant webhook creating an Opportunity in GoHighLevel.",
      "Account executives receive real-time SMS and email alerts the second a warm reply arrives.",
      "White-labeled GHL pipeline tracks every L&D decision maker cleanly through closing.",
    ],
    nodes: [
      {
        id: "dns",
        step: "01",
        label: "Domain & DNS Setup",
        tool: "SPF / DKIM / DMARC",
        trigger: "Provisioning secondary outbound sending domains and inboxes.",
        logic: "Configures cryptographic DNS records, custom tracking domains, and staged inbox warm-up.",
        safeguard: "Completely isolates the agency's primary corporate domain from cold outreach risk.",
        sla: "Protected reputation",
      },
      {
        id: "cadence",
        step: "02",
        label: "Multi-Week Sequences",
        tool: "Instantly.ai",
        trigger: "Verified L&D and HR prospect list enters scheduled outreach.",
        logic: "Executes multi-touch thought leadership sequences across rotated warmed inboxes.",
        safeguard: "Daily send caps and randomized spacing preserve high inbox placement.",
        sla: "Balanced delivery",
      },
      {
        id: "webhook",
        step: "03",
        label: "Reply Webhook Bridge",
        tool: "Instantly → GHL Webhook",
        trigger: "Prospect replies positively or requests training pricing.",
        logic: "Creates or updates the GoHighLevel contact, logs thread context, and opens an Opportunity card.",
        safeguard: "Auto-filters out-of-office bounces and unsubscribes before AE routing.",
        sla: "< 2s handoff",
      },
      {
        id: "alert",
        step: "04",
        label: "Instant AE Dispatch",
        tool: "GHL Sales Pipeline",
        trigger: "New warm Opportunity lands in Stage 01 of the outbound board.",
        logic: "Sends immediate SMS and email alert with full reply text and prospect company details.",
        safeguard: "Follow-up task reminder triggers if no AE reply is logged within 4 business hours.",
        sla: "Zero missed leads",
      },
    ],
    screenshots: [
      {
        id: "outbound-pipeline",
        label: "Capture 01 · Sales Board",
        title: "White-Labeled GoHighLevel Outbound Pipeline",
        caption: "Centralized opportunity board tracking interested L&D directors from cold reply through discovery and proposal.",
        resolution: "1920 × 1080",
        suggestedPath: "/public/case-studies/outbound-ghl-pipeline.png",
      },
      {
        id: "outbound-instantly",
        label: "Capture 02 · Campaign Health",
        title: "Instantly.ai Warmed Inbox & Cadence Matrix",
        caption: "Multi-week enterprise outreach sequences running across authenticated secondary domains with inbox rotation.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/outbound-instantly.png",
      },
      {
        id: "outbound-webhook",
        label: "Capture 03 · Reply Routing",
        title: "Webhook Trigger & AE Alert Workflow",
        caption: "Automated filtering separating interested replies from out-of-office notices and notifying account executives.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/outbound-webhook-flow.png",
      },
    ],
    deliverables: [
      "Secondary Domain & DNS Authentication Setup (SPF, DKIM, DMARC)",
      "Instantly.ai Multi-Week Cold Outreach Cadence",
      "White-Labeled GoHighLevel Sales Pipeline",
      "Webhook Integration for Real-Time Lead Ingestion",
      "Automated AE Lead Routing & Instant Push Alerts",
    ],
    outcomes: [
      "Configured authenticated secondary sending domains and structured sequences to protect main agency reputation.",
      "Positive replies from Instantly.ai automatically enter the GHL sales pipeline and alert account executives.",
      "Created a centralized, trackable outbound pipeline for L&D and enterprise training decision makers.",
    ],
    relatedService: {
      label: "Explore Lead Follow-Up Automation",
      href: "/services/lead-follow-up-automation",
    },
  },
  {
    id: "6",
    slug: "agency-intake-automation",
    tabLabel: "Agency Onboarding",
    category: "Workflow & Operations",
    title: "Agency Client Onboarding & Intake Automation",
    subtitle:
      "Conditional intake forms, automated missing-asset nudges, and instant Google Drive, Slack, and task provisioning on signup.",
    client: {
      name: "Full-Service Digital Marketing Agency",
      industry: "Marketing & Creative Services",
      location: "Global / Remote",
    },
    timeline: "2 Weeks Delivery",
    role: "Operations & Workflow Automation Architect",
    stack: [
      "GoHighLevel",
      "Zapier",
      "Slack API",
      "Google Drive API",
      "Conditional Routing",
      "Automated Reminders",
    ],
    metrics: [
      {
        value: "Conditional",
        label: "Dynamic Intake Forms",
        detail: "Adapts to purchased services",
      },
      {
        value: "Drive + Slack",
        label: "Auto-Provisioned",
        detail: "Folders & channels created live",
      },
      {
        value: "Automated",
        label: "Asset Reminders",
        detail: "Zero manual chasing emails",
      },
      {
        value: "5-Stage",
        label: "Onboarding Board",
        detail: "Full leadership kickoff visibility",
      },
    ],
    overview:
      "A fast-growing full-service agency managing paid media, SEO, and content production struggled with post-sale onboarding bottlenecks. Account managers spent hours chasing logos, ad access, and brand assets via email while manually building Drive folders and Slack channels for every new client.",
    beforePoints: [
      "Staff spent 5+ hours per new client chasing logos, guidelines, and ad logins over email.",
      "One-size-fits-all intake forms confused clients by asking irrelevant service questions.",
      "Account managers built Google Drive folders, Slack channels, and tasks manually each time.",
      "Kickoffs slipped by 7–10 days while missing assets stalled creative production.",
    ],
    afterPoints: [
      "Conditional GoHighLevel forms reveal only questions matching the client's purchased package.",
      "Polite multi-channel SMS and email nudges chase missing assets until 100% submitted.",
      "Zapier auto-creates branded Drive folders, private Slack channels, and assigned tasks.",
      "5-stage onboarding pipeline gives leadership live status across every active kickoff.",
    ],
    nodes: [
      {
        id: "intake",
        step: "01",
        label: "Conditional Intake Portal",
        tool: "GoHighLevel Forms",
        trigger: "New agency client signs agreement and opens onboarding portal.",
        logic: "Shows tailored questions and upload fields only for the services purchased (Paid Ads, SEO, Content).",
        safeguard: "Required field gates ensure ad account IDs and brand kits arrive cleanly.",
        sla: "Zero clutter",
      },
      {
        id: "workspace",
        step: "02",
        label: "Workspace Provisioning",
        tool: "Zapier + Drive + Slack",
        trigger: "Client moves to 'Signed / Onboarding Started' inside CRM.",
        logic: "Creates structured Google Drive folders, opens a private client Slack channel, and posts kickoff summary.",
        safeguard: "Standardized naming conventions prevent duplicate folders across repeat retainers.",
        sla: "< 10s setup",
      },
      {
        id: "reminders",
        step: "03",
        label: "Asset Chase Drips",
        tool: "GHL Email & SMS",
        trigger: "48 hours pass with outstanding required onboarding uploads.",
        logic: "Sends friendly reminder links showing exactly which access step or asset remains pending.",
        safeguard: "Automatically exits the sequence the moment the intake form is marked complete.",
        sla: "Hands-free follow-up",
      },
      {
        id: "handoff",
        step: "04",
        label: "5-Stage Production Sync",
        tool: "GHL Pipeline + Tasks",
        trigger: "All onboarding assets verified and Drive folder populated.",
        logic: "Advances the card to 'Ready for Kickoff' and assigns build tasks to the media buyer or strategist.",
        safeguard: "Leadership alerts fire if any client lingers in intake beyond target SLA.",
        sla: "Full visibility",
      },
    ],
    screenshots: [
      {
        id: "agency-board",
        label: "Capture 01 · Onboarding Pipeline",
        title: "5-Stage Client Onboarding Tracking Board",
        caption: "Live operational board tracking signed clients from payment through asset completion and production kickoff.",
        resolution: "1920 × 1080",
        suggestedPath: "/public/case-studies/agency-onboarding-board.png",
      },
      {
        id: "agency-intake",
        label: "Capture 02 · Conditional Form",
        title: "Service-Aware Dynamic Intake Experience",
        caption: "Smart GoHighLevel intake branches showing only relevant asset requests based on the client's retainer scope.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/agency-conditional-intake.png",
      },
      {
        id: "agency-zapier",
        label: "Capture 03 · Provisioning",
        title: "Google Drive, Slack & Task Automation Bridge",
        caption: "Multi-step Zapier workflow provisioning structured folders, channels, and team kickoff tasks on signup.",
        resolution: "1440 × 900",
        suggestedPath: "/public/case-studies/agency-zapier-provisioning.png",
      },
    ],
    deliverables: [
      "GoHighLevel Conditional Multi-Tier Intake Forms",
      "Automated Asset Collection Drip & Reminder Engine",
      "Automated Google Drive & Slack Channel Provisioning",
      "Five-Stage Visual Onboarding Pipeline",
      "Team Task Assignment & Handoff Automations",
    ],
    outcomes: [
      "Replaced manual email chasing with dynamic conditional intake forms and automated reminder drips.",
      "Automated Google Drive folder creation, private Slack channel setup, and team task assignment upon signup.",
      "Eliminated scattered asset handoffs so account managers see live onboarding status in one pipeline.",
    ],
    relatedService: {
      label: "Explore Zapier Automation",
      href: "/services/zapier-automation",
    },
  },
];

const caseStudiesLookup: Record<string, CaseStudyDetail> = {};
for (const item of CASE_STUDIES) {
  caseStudiesLookup[item.id] = item;
  caseStudiesLookup[item.slug] = item;
}

export function getCaseStudyByIdOrSlug(idOrSlug: string): CaseStudyDetail | undefined {
  return caseStudiesLookup[idOrSlug];
}
