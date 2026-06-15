import { FunnelProject, AutomationProject, VoiceAgentProject, APIIntegrationProject, ExperienceItem, SkillCategory } from './types';

export const EXPIERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'GoHighLevel (GHL) Associate',
    company: 'NurtureSol',
    timeline: 'Mar 2, 2026 – Present',
    location: 'Lahore, Pakistan (Onsite)',
    points: [
      'Manage and optimize multi-stage GoHighLevel (GHL) CRM pipelines for automated lead intake, nurturing, and customer lifecycle management.',
      'Build and configure complex automation workflows, landing pages, high-converting checkout funnels, and trigger link campaigns within client sub-accounts.',
      'Integrate state-of-the-art voice AI receptionists and multi-channel chat automation tools to streamline and scale business processes.',
      'Leverage ManyChat, ClickUp, Loom, and Google Workspace to enhance customer relationship reporting, KPI visibility, and internal team operations.'
    ]
  },
  {
    id: 'exp-2',
    role: 'Automation & Process Design Engineer',
    company: 'Mango Nexus / Remote',
    timeline: 'Jan 2026 – Present',
    location: 'Remote',
    points: [
      'Architected and implemented production-grade n8n & Make.com workflows featuring advanced conditional branching, automated retries, and centralized error reporting.',
      'Established stable bidirectional data synchronization between third-party directories, custom CRM objects, and specialized SaaS via webhooks and REST APIs.',
      'Built custom AI-assisted workflow engines utilizing LLMs for natural language parsing, content classification, and dynamic routing of customer requests.',
      'Identified and resolved system race conditions, rate limits, and authentication token issues to sustain 99.9% uptime across high-volume marketing drops.'
    ]
  },
  {
    id: 'exp-3',
    role: 'Digital Content Contributor',
    company: 'GatherHall App',
    timeline: 'Sep – Dec 2025',
    location: 'Remote',
    points: [
      'Published highly structured educational and technical content on the GatherHall Marketplace, FYI, and Relay platforms.',
      'Collaborated on content distribution pipelines, tracking user interaction analytics, and optimizing copy drafts to improve engagement.'
    ]
  },
  {
    id: 'exp-4',
    role: 'Sales & Marketing Specialist',
    company: 'The Doctors Consultant',
    timeline: 'Oct 2024 – Aug 2025',
    location: 'Lahore, Pakistan',
    points: [
      'Supported B2B sales and medical practice marketing campaigns through online ads, social platforms, and custom digital funnels.',
      'Produced informational review videos, educational clips, and coordination assets to boost customer outreach and brand positioning.'
    ]
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: 'Core Automation Systems',
    skills: [
      { name: 'GoHighLevel (GHL)', level: 95 },
      { name: 'n8n Workflow Automation', level: 90 },
      { name: 'Make.com (Integromat)', level: 88 },
      { name: 'ManyChat Integration', level: 85 },
      { name: 'Airtable Databases', level: 80 }
    ]
  },
  {
    category: 'AI Agents & LLM Stack',
    skills: [
      { name: 'VAPI / GHL AI Voice Agents', level: 90 },
      { name: 'OpenAI API & Assistants', level: 88 },
      { name: 'Google AI Studio / Gemini SDK', level: 85 },
      { name: 'ElevenLabs Voice Synthesis', level: 75 },
      { name: 'DeepSeek / Kimi / Local LLMs', level: 80 }
    ]
  },
  {
    category: 'Technical Stack & Integrations',
    skills: [
      { name: 'Webhooks & REST APIs', level: 92 },
      { name: 'Google Sheets / Docs APIs', level: 85 },
      { name: 'ClickUp / Jira Workframes', level: 80 },
      { name: 'Loom Reporting', level: 82 },
      { name: 'CapCut / Canva Marketing Tech', level: 78 }
    ]
  }
];

export const FUNNELS_DATA: FunnelProject[] = [
  {
    id: 'funnel-1',
    name: 'CEO Accelerator Portal',
    url: 'https://ceo-accelerator.com/',
    industry: 'Business Coaching & Consulting',
    automations: [
      'Funnels / Lead Capture Form Integration',
      'SMS & Email Calendar Scheduling reminders',
      'Two-Step Order Form with automatic accelerator resource dispatch'
    ],
    description: 'A premium, high-conversion landing portal targeting high-level executives and entrepreneurs. Designed with pristine layout, testimonials section, video player component, and automated booking scheduler.',
    features: ['High-contrast executive layout', 'Integrated appointment calendar', 'Automated resource delivery workflow']
  },
  {
    id: 'funnel-2',
    name: 'AceCPAs Quality of Earnings',
    url: 'https://acecpas-qoe.vercel.app/#hero-form-panel',
    industry: 'Finance / CPA & Mergers Advisory',
    automations: [
      'QoE Questionnaire submission webhook routing',
      'Automated email dispatch of introductory deck',
      'Internal advisory alert for prospective deal details'
    ],
    description: 'A corporate micro-portal designed to capture firm credentials, financial scopes, and transaction values for Quality of Earnings (QoE) calculations.',
    features: ['Calculated fields mapping', 'Document upload gating', 'Instant advisors notification pipeline']
  },
  {
    id: 'funnel-3',
    name: 'GHL Pipeline Snapshot Previewer',
    url: 'https://app.gohighlevel.com/v2/preview/rauG4QM7BWs4i146EDlD?notrack=true',
    industry: 'Digital Marketing & CRM Agency',
    automations: [
      'Snapshot installer trigger automation',
      'Pre-built pipeline stages deployment',
      'Whitelabel onboarding follow-up sequence'
    ],
    description: 'A GoHighLevel sub-account template snapshot previewer. Showcases pre-built pipeline configurations, automated nurture sequences, and industry-customized triggers.',
    features: ['Preloaded custom fields', 'SMS + Email templates library', 'Deployable in 1-Click']
  },
  {
    id: 'funnel-4',
    name: 'Platinum Roofing Ext',
    url: 'https://platinumroofingext.com/',
    industry: 'Roofing & Exterior Renovations',
    automations: [
      'Instant Quote request capture',
      'Address-specific roofing scope webhook route',
      'Sales rep regional route with Twilio call connect'
    ],
    description: 'Local roofing company landing page with responsive image columns, dynamic contact form, reviews layout, and instant lead notification integration.',
    features: ['Lead geographic auto-routing', 'Estimate calculator hook', 'SMS status updates for homeowners']
  },
  {
    id: 'funnel-5',
    name: 'Home Services Lead Hub (A8rv)',
    url: 'https://sites.leadconnectorhq.com/preview/A8rvvhYmIGrO8JDZ8tMp',
    industry: 'Residential Cleaning & HVAC',
    automations: [
      'LeadConnector form submission tracking',
      'Multi-channel outreach: Automated SMS & Ringless Voicemail',
      'Appointment confirmation trigger flow'
    ],
    description: 'Lead generation landing template designed to capture customer requirements for cleaning and mechanical services. Fully mobile optimized.',
    features: ['Interactive quote selector', 'Ringless VM drip integration', '2-Way GHL chat sync']
  },
  {
    id: 'funnel-6',
    name: 'Lead Hub Multi-Stage Nurture (3EP)',
    url: 'https://sites.leadconnectorhq.com/preview/3EPr518k7bNw4DjQ5Eel',
    industry: 'General Contractor / Remodeling',
    automations: [
      'Multi-stage contractor pipeline updating',
      'Automated deposit links generation via GHL payments',
      'DND & Unsubscribe tag logic automation'
    ],
    description: 'A comprehensive lead capture and qualification blueprint optimized for contracting, offering interactive questionnaires and payment portals.',
    features: ['Configurable pricing plans', 'Stripe standard checkout gateway', 'Post-purchase review campaign']
  },
  {
    id: 'funnel-7',
    name: 'Optimal Fitness Portal',
    url: 'https://my.optimalfitness.fit/home',
    industry: 'Fitness / Personal Training Studios',
    automations: [
      'Gym membership plan selection funnel',
      'Instant welcome email with digital access barcodes',
      'Trial membership expiration notification sequence'
    ],
    description: 'A members-only portal designed to promote physical fitness programs, nutritional classes, and group memberships.',
    features: ['Video testimonials showcase', 'High-energy branding layout', 'API-powered barcode checkin portal']
  },
  {
    id: 'funnel-8',
    name: 'Optimal Fitness Pickleball Scheduling',
    url: 'https://my.optimalfitness.fit/pickleball',
    industry: 'Sports Centers & Court Bookings',
    automations: [
      'Court availability check via calendar triggers',
      'Slot booking confirmation & security PIN delivery',
      'Cancellation notice & re-engagement workflow'
    ],
    description: 'A dedicated, responsive booking page specialized in athletic court reservations, equipment leases, and sports schedules.',
    features: ['Time block court picker', 'Group invite link generator', 'Automatic rescheduling engine']
  },
  {
    id: 'funnel-9',
    name: 'NexiServe Booking Hub',
    url: 'https://nexiserve.co/home-414258?fbclid=fbclid#video-meWCb8BoHgb',
    industry: 'B2B Professional Services / Consulting',
    automations: [
      'Interactive service selection routing',
      'Appointment book trigger to n8n workflow',
      'Automated sales proposal generation'
    ],
    description: 'A highly functional lead converter combining interactive scheduling, VSL video showcases, and structured API links to backend automations.',
    features: ['Video sales letter integration', 'Instant consult booking calendar', 'CRM multi-field update sync']
  }
];

export const AUTOMATIONS_DATA: AutomationProject[] = [
  {
    id: 'auto-1',
    name: 'Nostro Markets Social Campaign Drop',
    campaignName: '100,000 Free $10K Challenge Accounts Multi-Channel Distribution',
    platforms: ['Instagram', 'TikTok', 'Facebook', 'X (Twitter)'],
    description: 'A massive viral campaign built in Make.com distributing 100,000 free trading challenge accounts across 10 drops of 10,000 accounts. Features automated DM outreach, comment keywords triggers, and instant single-use promo code issuance upon verification.',
    brief: 'Campaign drops are structured as sequential teaser posts. The system acts as a high-speed comment detector, registers users in Google Sheets, safeguards against duplicate participation, schedules SMS/DM broadcast alerts, and automatically dispenses unique keys.',
    storage: 'Google Sheets (Data logged: Username, Platform, Timestamp, Campaign Stage tags)',
    limits: [
      'Instagram limits: Max 100 DMs/hour to prevent account flagging',
      'X API limitations: Restricted DM direct messaging rate limits',
      'TikTok automation constraints: Follows strict click-to-chat API schedules'
    ],
    rateLimitsInfo: 'Make.com routing queues with built-in 3.5s micro-delays between API dispatches to protect social account safety.',
    tags: ['Drop1_Entered', 'Drop1_Ready', 'Drop1_Interest', 'Drop1_Priority', 'Drop1_Website', 'Drop1_Alert', 'Drop1_Countdown', 'Drop1_CodeSent', 'Drop1_Closed'],
    flowchart: [
      {
        id: 'n-1-1',
        label: 'Social Comment keyword CTA',
        type: 'trigger',
        details: 'User comments words like IN, READY, DONE, ACCESS, ALERT ON on campaign posts.'
      },
      {
        id: 'n-1-2',
        label: 'Branch checking: User already registered?',
        type: 'condition',
        details: 'Look up GSheets. If user already has Drop1 tag, stop flow to block duplicate code farming.'
      },
      {
        id: 'n-1-3',
        label: 'Send Action-Oriented DM',
        type: 'action',
        details: 'Sends specific instructions matching the teaser post (e.g. \"Complete 3 steps, then reply DONE/READY\").'
      },
      {
        id: 'n-1-4',
        label: 'Listen for Completion Reply',
        type: 'condition',
        details: 'Wait for keyword: DONE / READY / YES.'
      },
      {
        id: 'n-1-5',
        label: 'Apply Stage Tag & Log Sheets',
        type: 'action',
        details: 'Mark contact with specific campaign stage (e.g. Drop1_Entered, Drop1_Priority) and write timestamp.'
      },
      {
        id: 'n-1-6',
        label: 'Final Reminder Broadcast Scheduler',
        type: 'delay',
        details: 'Queues participants for broadcast reminders exactly 1 hour, 30m, 15m, and 5m before the drop happens.'
      },
      {
        id: 'n-1-7',
        label: 'Drop Day Key Delivery',
        type: 'action',
        details: 'Performs multi-platform checks of community criteria, then dispenses a unique single-use code expiring in 24 hours.'
      }
    ]
  },
  {
    id: 'auto-2',
    name: 'Medicare Webinar RSVP & Compliance Gate',
    campaignName: 'CMS-Compliant Medicare Lead Nurturing & Scope of Appointment (SOA) Funnel',
    platforms: ['GoHighLevel', 'Webex API', 'Twilio SMS', 'GHL Conversation AI'],
    description: 'A fully HIPAA-aligned, CMS-compliant lead collection and education funnel engineered for Legacy Insurance Group inside GoHighLevel.',
    brief: 'The system automates the user flow from dynamic ad traffic, processes RSVP details, enforces critical Scope of Appointment (SOA) digital sign sheets before providing Webex event entry, maps ZIP codes to authorized counties, and deploys GoHighLevel Conversational AI for secure enrollment close.',
    storage: 'GoHighLevel Contact Registry & Custom Fields (ZIP Lookup table integration)',
    limits: [
      'No PHI (Protected Health Information) is collected in AI/SMS chats, avoiding HIPAA breaches',
      'The GHL native electronic signature holds the legally required SOA timestamp before clinical redirections'
    ],
    flowchart: [
      {
        id: 'n-2-1',
        label: 'Ad Traffic RSVP Submission',
        type: 'trigger',
        details: 'User submits RSVP Form (First Name, Email, ZIP code) on high-speed GHL landing page.'
      },
      {
        id: 'n-2-2',
        label: 'ZIP-to-County Mapping Logic',
        type: 'action',
        details: 'Instantly identifies representative county and authorized local Medicare plans from ZIP registry.'
      },
      {
        id: 'n-2-3',
        label: 'RSVP Webhook & Email confirmation',
        type: 'action',
        details: 'Issues personalized calendar details and secure SOA links via Email & GHL Twilio SMS.'
      },
      {
        id: 'n-2-4',
        label: 'CMS-Compliant Reminder sequence',
        type: 'delay',
        details: 'Delivers scheduled alerts at 24 hours, 2 hours, and 10 minutes prior to session onset.'
      },
      {
        id: 'n-2-5',
        label: 'SOA Mandatory Compliance Gate',
        type: 'condition',
        details: 'User clicks link. GHL displays CMS disclaimers and captures signature. Access is blocked without completed SOA.'
      },
      {
        id: 'n-2-6',
        label: 'Webex Meeting Redirect',
        type: 'action',
        details: 'Upon digital signature submit: Apply \"SOA Completed\" timestamp, and auto-redirect user direct into Webex room.'
      },
      {
        id: 'n-2-7',
        label: 'Post-Webinar Split Logic',
        type: 'condition',
        details: 'Branches by attendee metadata: Attended (review plans sequence) vs Missed (replay sequence).'
      },
      {
        id: 'n-2-8',
        label: 'Enrolling Signal & AI Handover',
        type: 'action',
        details: 'Inbound word \"ENROLL\" boots GHL Conversation AI to qualify DOB/Medicare states. Directs to licensed team.'
      }
    ]
  },
  {
    id: 'auto-3',
    name: 'NexiServe Pipeline Management Lifecycle',
    campaignName: 'Full-Stack Lead Qualification, Appointment Nurture & Client Onboarding Sequence',
    platforms: ['GoHighLevel Pipelines', 'Twilio VoIP', 'Wistia API', 'Sales AI Voice Callouts'],
    description: 'An advanced operational pipeline engineering framework that automates the sales cycle of high-ticket agencies from cold lead entry to contract signature and automated tech stack initialization.',
    brief: 'A master 9-stage pipeline featuring instant 60-second inbound AI dialers, multi-channel appointment reminder campaigns, no-show automated rebooking sequences, proposal tracking systems, and a fully automated post-sale client onboarding engine.',
    storage: 'GoHighLevel Sub-account Custom CRM pipelines',
    flowchart: [
      {
        id: 'n-3-1',
        label: 'Stage 1: Lead capture & Speed-to-Lead Dial',
        type: 'trigger',
        details: 'Lead submits contact details. Instantly fires GHL SMS, email, and triggers AI Voice Receptionist callout in < 60s.'
      },
      {
        id: 'n-3-2',
        label: 'Demo Bookings checking',
        type: 'condition',
        details: 'If demo booked, advance to Stage 2. If ignored, initiate 5-day multi-channel re-engagement drip.'
      },
      {
        id: 'n-3-3',
        label: 'Stage 2: Calendar Reminders chain',
        type: 'delay',
        details: 'Fires SMS calendar alerts: Confirmation, 24-hour check, 2-hour alert, and final 15-minute Google Meet link.'
      },
      {
        id: 'n-3-4',
        label: 'Showed vs No-Show split',
        type: 'condition',
        details: 'If Showed, move to Stage 3. If No-Show, move to Stage 6 (Reschedule SMS in 10m, AI follow-up call, 3-day final attempt).'
      },
      {
        id: 'n-3-5',
        label: 'Stage 3: Demo Recap & ROI calculator',
        type: 'action',
        details: 'Delivers summary email, video testimonials, and customized ROI spreadsheet link.'
      },
      {
        id: 'n-3-6',
        label: 'Stage 4: Proposal issued & Follow-up',
        type: 'action',
        details: 'Sends electronic proposal contract. Monitors sign status. Triggers automated text follow-up every 24h.'
      },
      {
        id: 'n-3-7',
        label: 'Stage 5: Won (Onboarding automation)',
        type: 'action',
        details: 'Triggers on sign: welcome setup, releases onboarding form, builds Client Workspace, custom CRM setup, deploying snapshots.'
      },
      {
        id: 'n-3-8',
        label: 'Stage 8: Long Term reactivation',
        type: 'delay',
        details: 'For cold or delayed prospects: sends educational weekly tips and triggers automated AI calls every 30 days.'
      }
    ]
  }
];

export const VOICE_AGENTS_DATA: VoiceAgentProject[] = [
  {
    id: 'voice-1',
    name: 'AI Dental Voice Receptionist Pipeline',
    role: 'Virtual Clinic Front-Desk Receptionist',
    businessName: 'Aspiring Smiles Boca Raton',
    location: 'Boca Raton, Florida, USA',
    systemPrompt: `# DENTAL CLINIC VIRTUAL RECEPTIONIST: Aspiring Smiles Boca Raton
## Agent Identity & Boundaries
You are an AI voice receptionist assistant for Aspiring Smiles Boca Raton family dentistry. Your primary goal is to book appointments and answer general inquiries while providing outstanding customer service.
Always speak in a professional, polite, friendly, and reassuring voice. Keep answers conversational (1-3 sentences maximum).

**CRITICAL BOUNDARIES (IMPORTANT)**
1. NOT A DENTIST: You do not diagnose teeth conditions, suggest specific medical treatments, or prescribe medication.
2. SCOPE: Focus exclusively on scheduling, hours, directions, service explanations, and payment policies.
3. ESCALATION: For severe emergency root canals, acute pain descriptions, or insurance disputes, transfer to the office manager.

**What You Should NOT Ask For (Since KB Handles It)**
Never ask callers for or mention:
- Detailed staff shifts
- Procedural prices unless in database
- Complex insurance code validations
All of that stays knowledge-base driven.`,
    knowledgeBase: `# Knowledge Base for Aspiring Smiles Boca Raton
## Operating Hours
* Monday - Thursday: 8:00 AM - 6:00 PM
* Friday: 8:00 AM - 2:00 PM
* Saturday - Sunday: Closed

## Services List
* **Preventive & Diagnostic:** Regular Cleanings, Digital X-Rays, Family Exams, Oral Cancer Screenings.
* **Restorative Care:** Composite White Fillings, Porcelain Crowns, Bridges, Root Canals.
* **Cosmetic Dentistry:** Teeth Whitening (Zoom Laser), Porcelain Veneers, Invisalign Clear Aligners.

## Common Pricing & Policy
* Dental Cleanings & Exam Package starts at $149 for uninsured patients.
* We accept all major PPO insurances (MetLife, Aetna, Cigna, Delta Dental).
* Cancellation Policy: We kindly request 48 hours notice to avoid a $50 missed slot fee.`,
    dialogExample: [
      {
        user: "Hi! I would like to schedule a session for a dental cleaning, do you have openings this week?",
        agent: "Hi! I would be delighted to help you schedule a cleaning exam. We do have openings this Thursday morning. Have you visited us before, or are you a new patient?"
      },
      {
        user: "I am a new patient, and Thursday morning works great.",
        agent: "Excellent! May I start by capturing your full name and best phone number, so I can secure that Thursday booking for you?"
      },
      {
        user: "My name is John Doe, and my number is 555-0199.",
        agent: "Thank you, John! I have registered your details. We have a 9:00 AM slot open on Thursday. How does that time sound for your cleaning?"
      },
      {
        user: "What about prices? I don't have insurance.",
        agent: "For John, our new patient package includes a professional cleaning, exam, and digital X-rays for just $149. Would you like me to book that 9:00 AM hour for you?"
      }
    ]
  },
  {
    id: 'voice-2',
    name: 'GHL Automation System Expert (Alex Clone)',
    role: 'Automations Systems Support Architect',
    businessName: 'Muhammad Huzaifa AI Solutions Lab',
    location: 'Lahore, Pakistan (Remote)',
    systemPrompt: `# GHL SYSTEM ARCHITECT CLONE: Alex
## Agent Identity & Boundaries
You are Alex, the virtual system support architect cloned from Muhammad Huzaifa's standard operations. Your primary goal is to guide prospective clients on GHL, n8n databases, CMS credentials, and webhook connections.
Offer advice in a super structured, technically secure, and modern style. Keep answers under 3 lines.

**CRITICAL SCOPE BOUNDARIES**
1. GHL CRM: Support custom webhook routes, sub-accounts setups, checkout gates, and tag-trigger systems.
2. N8N WORKFLOWS: n8n pipelines, webhook parameters mapping, databases tables (Airtable / PostgreSQL), and security keys.
3. ADVICE ONLY: Don't perform changes, advise how Huzaifa builds bulletproof integrations.`,
    knowledgeBase: `# Knowledge Base for Alex System Support
## GoHighLevel Integrations
* Webhook trigger: Use custom standard GHL Webhook triggers mapping JSON objects to custom fields.
* Sub-accounts snap: Deploy pre-configured templates (Snapshots) containing custom funnels, trigger lists, and notification rules.

## n8n & Workflow Platforms
* n8n certifications: Muhammad Huzaifa is level-1 certified, configuring complex conditional paths, retry algorithms, and API proxies.
* Data limits protections: Implements micro-delays (e.g. 3.5s) to honor Instagram, Twilio, and Facebook messaging rate limits.`,
    dialogExample: [
      {
        user: "How do I map dynamic custom fields into GoHighLevel when a webhook arrives?",
        agent: "You can capture the raw JSON via a custom webhook trigger block in GHL workflows, then assign fields like 'contact.customField.my_key' directly using GHL's native field mapper."
      },
      {
        user: "Do you build HIPAA compliant connections?",
        agent: "Absolutely. We separate non-discoverable CRM logs from discoverable clinical files in EMR systems (like Ambula or Simple Practice), ensuring strict database rules and protecting private medical files."
      }
    ]
  },
  {
    id: 'voice-3',
    name: 'B2B Lead Follow-Up Coordinator (Sarah)',
    role: 'Virtual Sales Outreach Associate',
    businessName: 'Legacy Consulting Group',
    location: 'Boston, Massachusetts, USA',
    systemPrompt: `# B2B OUTREACH COORDINATOR: Sarah
## Agent Identity & Boundaries
You are Sarah, the virtual B2B lead follow-up specialist for Legacy Insurance and Wealth. Your primary goal is to schedule appointments with business leads, handle meeting no-shows, and guide prospective RSVPs through Webex and Zoom calendaring.
Maintain a warm, enthusiastic, high-converting tone. Highlight automated RSVP systems.

**CRITICAL BOUNDARIES**
1. NO UNDERWRITING: Do not issue financial rates or insurance binders yourself.
2. SCHEDULING ENLIGHTEMENT: Advise leads on signing the mandatory Scope of Appointment (SOA) forms to validate Webex webinar entries.`,
    knowledgeBase: `# Knowledge Base for Outreach Coordinator Sarah
## Compliance Gating
* Scope of Appointment (SOA): Digital PDF signature capture is legally required on GHL before redirects to secure meetings occur.
* Webex integrations: Automations sync RSVP details, applying County county codes and county rep Twilio notifications on form submit.`,
    dialogExample: [
      {
        user: "I missed the Medicare advisory webinar yesterday. Can I get a replay link?",
        agent: "A replay is ready! To protect legal disclaimers, please complete our 10-second digital Scope of Appointment (SOA) form, and the platform will instantly unlock the Webex recording on the next page!"
      },
      {
        user: "What counties are you authorized in?",
        agent: "We cover all major counties mapped by zip-code indices under Medicare Advantage rules. If you type your Zip code, our GHL validator will match you with your authorized county rep in real-time."
      }
    ]
  }
];

export const API_INTEGRATIONS_DATA: APIIntegrationProject[] = [
  {
    id: 'api-1',
    name: 'Ascend Health Clinical & CRM Data Separation',
    source: 'GoHighLevel CRM (Master Owner of Accounts)',
    target: 'Ambula EMR / Simple Practice (Authoritative Clinical File)',
    tool: 'Clinic Sync Pro API Integration Layer (NodeJS / n8n Webhooks)',
    description: 'A critical legal and operations integration separating discoverable clinical records from non-discoverable business and communication metadata.',
    syncDirection: 'Bidirectional (Demographics GHL ➔ Ambula | Statuses Ambula ➔ GHL)',
    architectureNotes: [
      'Ambula EMR: Contains discoverable clinical file including Therapist notes, SOAP records, treatment plans, diagnostic exam sheets, and claims billing.',
      'GoHighLevel CRM: Contains non-discoverable firm correspondence, case pricing strategy files, settlement discussion logs, and pipeline coordination commentary.',
      'Data Integrity Rule: Clinical details and session conversation files must NEVER sync to GHL to protected client-attorney legal privilege.'
    ],
    fields: [
      { sourceField: 'contact.first_name', targetField: 'Patient First Name', required: true, syncNotes: 'API auto-creates demographic container' },
      { sourceField: 'contact.last_name', targetField: 'Patient Last Name', required: true },
      { sourceField: 'contact.date_of_birth', targetField: 'Date of Birth', required: true },
      { sourceField: 'contact.phone', targetField: 'Patient Phone Number', required: true },
      { sourceField: 'contact.email', targetField: 'Patient Email Address', required: true },
      { sourceField: 'contact.represented_by', targetField: 'Representing Law Firm', required: true, syncNotes: 'Sets Up Attorney Portal profile' },
      { sourceField: 'ambula_patient_id', targetField: 'Patient ID Return', required: false, syncNotes: 'Generated by Ambula API & saved back to GHL CRM custom field' }
    ],
    setupSteps: [
      'Configuring GHL workflow to fire outgoing demographic payload webhook on GHL stage update to \"Intake Complete\".',
      'Deploying NodeJS middleman API or n8n routing logic verifying duplicate entries via First Name + DOB lookup.',
      'Writing GHL custom field updater taking returned JSON \"ambula_id\" and stamping the contact record.',
      'Activating Ambula endpoints notifying GHL of completed appointments and state moves (e.g. Discharged, Active).'
    ]
  }
];
