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
    timeline: 'Jan 2026 – Apr 2026',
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
  // 1. GHL PROJECTS
  {
    id: 'auto-ghl-1',
    name: 'Project One Home Agency: Homeowner Acquisition Pipeline',
    category: 'GoHighLevel',
    campaignName: 'Homeowner Acquisition Pipeline System',
    platforms: ['GoHighLevel', 'Ray-Ban Meta Glasses', 'Cloud Storage'],
    description: 'Complete lead-to-retained homeowners pipeline system that automates lead collection, custom GHL confirmation notifications, salesperson callback reminders, technician assignment, Ray-Ban Meta video vaults, and compliance storage.',
    brief: 'A highly optimized residential home services workflow that turns paid leads (Forms/AI) into active on-site restoration/renovation jobs. Built for high-volume local agency dispatch and homeowner interaction.',
    tags: ['Real Estate', 'Video Vault', 'SMS/Email Automation'],
    flowchart: [
      {
        id: 'ghl-1-1',
        label: 'Lead Form Submission',
        type: 'trigger',
        details: 'Homeowner fills out lead-form on One Home AI Landing Page. Tagged with homeowner-lead-new.'
      },
      {
        id: 'ghl-1-2',
        label: 'GHL Automated SMS Dispatch',
        type: 'action',
        details: 'Sends immediate text: "Hi! We received your request. Our scheduling coordinator is matching you with a local tech. Hold tight!"',
        template: {
          subject: 'Your One Home Request Received!',
          body: 'Hello, your home service request has been received. Our coordinator is looking up certified technicians in your ZIP code.'
        }
      },
      {
        id: 'ghl-1-3',
        label: 'Sales Coordinator Callback Call Task',
        type: 'action',
        details: 'Automated high-priority task created for inside sales representative to dial the homeowner within 5 minutes.'
      },
      {
        id: 'ghl-1-4',
        label: 'Appointment Selection',
        type: 'condition',
        details: 'If homeowner books dynamic consultation appointment. Yes -> Appt Confirmed. No -> Re-engage Lead.'
      },
      {
        id: 'ghl-1-5',
        label: 'Appt Confirmed & SMS Ring',
        type: 'action',
        details: 'Locked-in slot triggers email and text with calendar links, technician trade bio, and photo identification.'
      },
      {
        id: 'ghl-1-6',
        label: 'Trade/Location Vendor Match',
        type: 'action',
        details: 'Queries vendor list by trade type, geographic ZIP, and rating score. Assigns suitable certified technician.'
      },
      {
        id: 'ghl-1-7',
        label: 'Dispatch Alarm to Tech',
        type: 'action',
        details: 'Issues email & text to tech. Sends PDF job briefs, address map directions, and customer issue details.'
      },
      {
        id: 'ghl-1-8',
        label: 'Ray-Ban Meta Stream Activation',
        type: 'action',
        details: 'Tech arrives on-site. Activates Ray-Ban Meta Smart Glasses video capture to document the damage/renovation needs in real-time.'
      },
      {
        id: 'ghl-1-9',
        label: 'Vault Video Upload',
        type: 'action',
        details: 'Service uploaded directly to encrypted secure Cloud Storage Vault folder. Homeowner receives link to access raw footage.'
      },
      {
        id: 'ghl-1-10',
        label: 'Service Completion Check',
        type: 'condition',
        details: 'Validates if invoice paid and job complete. Yes -> Move to Retention/Review. No -> Send Follow-Up sequence.'
      },
      {
        id: 'ghl-1-11',
        label: 'Lapsed Reactivation',
        type: 'delay',
        duration: '30 Days',
        details: 'Unresponsive or cold homeowners are entered into a 30-day reactivation program featuring customized maintenance promotions.'
      }
    ]
  },
  {
    id: 'auto-ghl-2',
    name: 'Project One Home Agency: Vendor Onboarding Pipeline',
    category: 'GoHighLevel',
    campaignName: 'Local Contractor Network Onboarding Workspace',
    platforms: ['GoHighLevel', 'GHL Courses', 'Twilio'],
    description: 'Onboarding system for local home service vendors designed to build business registers, track introductions, trigger salesperson callback calendars, and host training video certifications.',
    brief: 'A systematic 9-stage funnel designed for scaling B2B field sales contractor recruitment. Qualifies, trains, and verifies local trade businesses to ensure standard operations compliance.',
    tags: ['B2B Contractor', 'Training Portal', 'Twilio Alerts'],
    flowchart: [
      {
        id: 'ghl-2-1',
        label: 'Resource List Upload',
        type: 'trigger',
        details: 'CSV lists from BNI, NPC, or Chamber directory. Contacts created and tagged as prospect-vendor.'
      },
      {
        id: 'ghl-2-2',
        label: 'B2B Introduction Drip',
        type: 'action',
        details: 'Day 0 introductory email. Outlines the One Home partners program benefits and revenue shares.'
      },
      {
        id: 'ghl-2-3',
        label: 'Friction-Free SMS Nudge',
        type: 'action',
        details: 'Gentle Day 2 SMS follow-up: "Hey {Contact Name}, wanted to verify you got our contractor revenue sheet. Got 5 mins?"'
      },
      {
        id: 'ghl-2-4',
        label: 'Corporate Schedule Confirmation',
        type: 'action',
        details: 'Contractor books calendar interview lock. Fires reminders: 24h & 1h prior via interactive texts.'
      },
      {
        id: 'ghl-2-5',
        label: 'GHL Video Training Portal Access',
        type: 'action',
        details: 'Grants contractor credentials to GHL Course portal. Vendor must complete 10-minute rules-and-regulations training video.'
      },
      {
        id: 'ghl-2-6',
        label: 'Course Completion Webhook',
        type: 'trigger',
        details: 'Webhook signals 100% video completion. Vendor contract signed. System automatically triggers next activation sequence.'
      },
      {
        id: 'ghl-2-7',
        label: 'LeadSpeed Sub-account Sync',
        type: 'action',
        details: 'Contractor is set up in LeadSpeed CRM sub-account to receive real-time customer opportunities.'
      },
      {
        id: 'ghl-2-8',
        label: 'Category Slot Lock',
        type: 'action',
        details: 'Places vendor inside high-priority trade categories (e.g. Roofers Miami). Max 2 active partners per ZIP area.'
      },
      {
        id: 'ghl-2-9',
        label: 'Unresponsive Re-engagement',
        type: 'delay',
        duration: '90 Days',
        details: 'Cold or silent contractors are queued inside a 90-day archive filter with periodic industry tips.'
      }
    ]
  },
  {
    id: 'auto-ghl-3',
    name: 'Project One Home Agency: LeadSpeed Sales Pipeline',
    category: 'GoHighLevel',
    campaignName: 'LeadSpeed Software Core Sales Framework',
    platforms: ['GoHighLevel', 'Claude API', 'CRM Webhooks'],
    description: 'Designed to recruit and onboard home service agencies and contractors. Pre-installs dynamic revenue audit sheets powered by Claude API, automated 5-touch email & SMS marketing flows, and closed-won contract setups.',
    brief: 'Generates Speed-to-Lead reports and showcases operational margins dynamically, motivating small contractor companies to license One Home\'s tech stack for a setup fee plus sub-account subscriptions.',
    tags: ['Claude AI Integration', 'Consulting sales', 'Payment Triggers'],
    flowchart: [
      {
        id: 'ghl-3-1',
        label: 'B2B Audit Request',
        type: 'trigger',
        details: 'Agency submissions asking for free Speed-to-Lead Audit analysis. Auto-triggers webhook.'
      },
      {
        id: 'ghl-3-2',
        label: 'Claude API Assessment Generator',
        type: 'action',
        details: 'Middleman node fires request to Claude API with business details. Receives dynamic sales report PDF with action recommendations.'
      },
      {
        id: 'ghl-3-3',
        label: '5-Touch B2B Follow-Up Drip',
        type: 'action',
        details: 'Drips dynamic emails with audit PDFs, homeowner testimonial video clips, and calendar booking redirects.'
      },
      {
        id: 'ghl-3-4',
        label: 'High-Value Demo Booked',
        type: 'action',
        details: 'Business owner schedules private demo with Todd & Zaid partners onboarding walkthrough.'
      },
      {
        id: 'ghl-3-5',
        label: 'Live Platform Walkthrough',
        type: 'action',
        details: 'Shows active GHL boards, AI chat modules, and technician video vaults. Closed-won status mapped.'
      },
      {
        id: 'ghl-3-6',
        label: 'Revenue split Contract Issued',
        type: 'action',
        details: 'Fires setup contract details ($2,500 retainer) and percentage on lead-rev conversions.'
      },
      {
        id: 'ghl-3-7',
        label: 'Snapshot Template Injection',
        type: 'action',
        details: 'On contract lock, the system creates a GHL sub-account and injects pre-built snapshot templates.'
      },
      {
        id: 'ghl-3-8',
        label: 'Dormant Lead Archive',
        type: 'delay',
        duration: '45 Days',
        details: 'Non-purchasing demo leads receive monthly B2B industry success cases to spark reactivation.'
      }
    ]
  },
  {
    id: 'auto-ghl-4',
    name: 'Project One Home Agency: Concierge Gift Sales Pipeline',
    category: 'GoHighLevel',
    campaignName: 'Real Estate Office Concierge Gift Partnership',
    platforms: ['GoHighLevel', 'Fulfillment APIs', 'LinkedIn Hooks'],
    description: 'B2B Outreach sequence targeting real estate offices. Automates realtor program demo bookings and post-close gift-box ordering setups.',
    brief: 'Establishes a steady source of referral business by partnering with realtors who send home-buyers "One Home Welcome Packages". Helps realtors look premium while driving homeowners directly into the service acquisition stream.',
    tags: ['Realtor Outreach', 'Gift Integration', 'Referral Network'],
    flowchart: [
      {
        id: 'ghl-4-1',
        label: 'Realtor List Compilation',
        type: 'trigger',
        details: 'Import of local real estate brokerages and active real estate license holders.'
      },
      {
        id: 'ghl-4-2',
        label: 'Multi-Channel Outreach sent',
        type: 'action',
        details: 'Fires automated Intro email, SMS, and custom LinkedIn invite messages regarding Realtor VIP gifts program.'
      },
      {
        id: 'ghl-4-3',
        label: 'Demo Walkthrough Scheduled',
        type: 'action',
        details: 'Interested broker schedules dynamic video walkthrough showing physical concierge box samples and tracking portal.'
      },
      {
        id: 'ghl-4-4',
        label: 'Monthly Standby Order Confirmed',
        type: 'action',
        details: 'Realtor registers card to auto-order "Welcome Concierge Boxes" ($99 each) mailed on behalf of their home-buyers on closing day.'
      },
      {
        id: 'ghl-4-5',
        label: 'Physical Box Mailout Trigger',
        type: 'action',
        details: 'Realtor clicks "Home Closed" inside GHL CRM. Sends coordinate data via webhook to gift fulfillment center.'
      },
      {
        id: 'ghl-4-6',
        label: 'Homeowner Claims Registry',
        type: 'action',
        details: 'Homeowner scans QR code inside Welcome Box. Claims free home-protection registration, entering the Acquisition Pipeline.'
      },
      {
        id: 'ghl-4-7',
        label: 'Realtor Nurture & Retention',
        type: 'delay',
        duration: '60 Days',
        details: 'Sends realtor monthly retention emails showing physical box reviews and neighborhood closing stories.'
      }
    ]
  },
  {
    id: 'auto-ghl-5',
    name: 'Project One Home Agency: Service Coordination Pipeline',
    category: 'GoHighLevel',
    campaignName: 'Real-Time Field Dispatch Coordination Framework',
    platforms: ['GoHighLevel', 'Technician App', 'Ray-Ban Stream API'],
    description: 'Schedules active technicians, sends tomorrow check-ins and imminent 2-hour arrival warnings, coordinates field dispatches, supports Meta Smart Glasses POV media clips, and updates work status automatically.',
    brief: 'The engine that coordinates active jobs on the day of delivery. Removes manual check-up calls by auto-notifying both customers and field workers at mathematically optimal windows.',
    tags: ['Real-Time Dispatch', 'Meta Glasses Connect', 'Arriving Alerts'],
    flowchart: [
      {
        id: 'ghl-5-1',
        label: 'Job Booking Confirmed',
        type: 'trigger',
        details: 'Triggered when-homeowner accepts on-site restoration quote. Blocks calendar slots.'
      },
      {
        id: 'ghl-5-2',
        label: 'Day-Before Comfort Check-In',
        type: 'action',
        details: 'Sends "See you tomorrow" text at 4:30 PM with technician bio, arrival window, and support contact.',
        template: {
          subject: 'Confirming your home appointment tomorrow!',
          body: 'Hello! Just writing to verify our technician is on schedule for tomorrow: {Appointment Time}. Let us know if you need to adjust!'
        }
      },
      {
        id: 'ghl-5-3',
        label: '2-Hour "On The Way" Alert',
        type: 'action',
        details: 'Imminent 2-hour warning text dispatched with real-time GPS tracking redirect link. Tags: tech-en-route.'
      },
      {
        id: 'ghl-5-4',
        label: 'Ray-Ban Meta Smart Glasses POV',
        type: 'action',
        details: 'Technician initiates Ray-Ban video capture to stream live POV work setup. Auto-applies cloud upload tags.'
      },
      {
        id: 'ghl-5-5',
        label: 'Status Completed Check',
        type: 'condition',
        details: 'Checks if jobs complete. Yes -> Save video link and send vault link. No -> Create return job task.'
      },
      {
        id: 'ghl-5-6',
        label: 'Customer Folder Generation',
        type: 'action',
        details: 'System creates a custom digital folder inside homeowner-vault containing videos, digital checklist, and warranty files.'
      },
      {
        id: 'ghl-5-7',
        label: 'Rescheduled Trigger Handler',
        type: 'delay',
        duration: '1 Hour',
        details: 'If homeowner missed or rescheduled on-site dispatch, fires an automated CRM slot to select a new date.'
      }
    ]
  },
  {
    id: 'auto-ghl-6',
    name: 'Project One Home Agency: Retention & Review Pipeline',
    category: 'GoHighLevel',
    campaignName: 'Automated Post-Service Reputation & Reactivation',
    platforms: ['GoHighLevel', 'Google Reviews API', 'Drip Marketing'],
    description: 'Automates 3-day post-service follow-up reviews via SMS & Email, registers feedback tags, runs long-term 60-day & 90-day seasonal homeowner tips, and triggers 30-day reactivation sequences.',
    brief: 'A long-term trust-building workflow. Boosts client local SEO standings by picking up Google Reviews automatically while securing ongoing retention through seasonal newsletter alerts.',
    tags: ['Review Booster', 'Reputation Sync', 'Seasonal Reactivation'],
    flowchart: [
      {
        id: 'ghl-6-1',
        label: 'Completion Wait Delay',
        type: 'trigger',
        details: 'Wait exactly 3 days after technician registers job as 100% complete and invoice paid.'
      },
      {
        id: 'ghl-6-2',
        label: 'Review Request SMS Drop',
        type: 'action',
        details: 'Sends personalized SMS: "Hey {First Name}, how did our team do? If you loved the Ray-Ban video reels, leave us a 5-star review here: {Google Review Key}"'
      },
      {
        id: 'ghl-6-3',
        label: 'Feedback Classifier',
        type: 'condition',
        details: 'System listens for user review/reply. Positive Reply -> Send Thanks + Gift. Negative/Neutral -> Trigger Alert to Support.'
      },
      {
        id: 'ghl-6-4',
        label: 'Five-Star Bonus Trigger',
        type: 'action',
        details: 'Applies reviewed-customer tag. Sends digital $10 Starbucks voucher and a reusable neighborhood referral coupon.'
      },
      {
        id: 'ghl-6-5',
        label: '60-Day Seasonal Home Tips Drip',
        type: 'action',
        details: 'Every 60 days, sends custom climate maintenance newsletter tips (e.g., preparing your roof for hurricane season or HVAC winter checkup).'
      },
      {
        id: 'ghl-6-6',
        label: '90-Day Inspection Rebook Offer',
        type: 'action',
        details: 'Offers free annual inspection checkup to homeowners. Pressing calendar link registers work-order directly.'
      },
      {
        id: 'ghl-6-7',
        label: 'Unresponsive Re-engagement Drip',
        type: 'delay',
        duration: '180 Days',
        details: 'For homeowners who have not transacted in 6 months, boots a special "Neighbor loyalty discount" promotion.'
      }
    ]
  },
  {
    id: 'auto-ghl-7',
    name: 'Project NexiServe: Pipeline Management Lifecycle',
    category: 'GoHighLevel',
    campaignName: 'NexiServe Professional Contractor Lead & Sales CRM',
    platforms: ['GoHighLevel Pipelines', 'Twilio API VoIP', 'Wistia API', 'Sales AI Voice Callouts'],
    description: 'Comprehensive lead nurture workspace designed for roofing, solar, and local contractor clients. Features 60-second speed-to-lead automated calls, SMS, showing logic, won onboarding snapshots, and AI reactivation loops.',
    brief: 'An outstanding multi-stage CRM workflow representing the industry standard for roofing and home improvement contractors. Ensures no lead is left untracked with real-time SMS responders and automated no-show recovery calendars.',
    tags: ['Roofing Contractors', 'Speed-to-Lead', 'Appointment Recovery'],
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
        details: 'For cold or delayed prospects: sends weekly tips and triggers automated AI calls every 30 days.'
      }
    ]
  },
  {
    id: 'auto-ghl-8',
    name: 'Project Legacy Wealth: Medicare Webinar RSVP & Compliance Gate',
    category: 'GoHighLevel',
    campaignName: 'CMS-Compliant Medicare Advantage Webinar Funnel',
    platforms: ['GoHighLevel', 'Webex REST Webhooks', 'Legal PDF Engine'],
    description: 'CMS-Aligned lead acquisition that qualifies prospects by ZIP-to-County lookup and locks mandatory Scope of Appointment (SOA) digital sign sheets before redirecting into live Webex webinar feeds.',
    brief: 'A bulletproof HIPAA and CMS-compliant webinar marketing system. Eliminates manual verification work by legally validating Scope of Appointments (SOA) and automatically allocating authorized county reps.',
    tags: ['HIPAA / CMS Compliance', 'Scope of Appointment (SOA)', 'Insurance Platform'],
    flowchart: [
      {
        id: 'n-2-1',
        label: 'Ad Traffic Landing Opt-In',
        type: 'trigger',
        details: 'User registers on GHL landing page with Name, Email, and ZIP code.'
      },
      {
        id: 'n-2-2',
        label: 'ZIP-to-County Rep Allocation',
        type: 'action',
        details: 'Automated script cross-references ZIP code against county licensing boards. Instantly flags regional certified broker.'
      },
      {
        id: 'n-2-3',
        label: 'RSVP Confirmation Drip',
        type: 'action',
        details: 'Sends instant calendar invites, email attachments, and SMS confirmations with webinar access links.'
      },
      {
        id: 'n-2-4',
        label: 'Compliance Reminders Sequence',
        type: 'delay',
        details: 'Drips CMS-approved webinar alerts: 24h, 2h, and 10m before event, advising to sign compliance SOA card.'
      },
      {
        id: 'n-2-5',
        label: 'Scope of Appointment (SOA) Consent Gate',
        type: 'condition',
        details: 'User clicks access link. Lands on GHL Scope of Appointment (SOA) document. Digitally signs fields and submits.'
      },
      {
        id: 'n-2-6',
        label: 'Webex Redirect & Tag Update',
        type: 'action',
        details: 'SOA signature saves PDF in contact logs. Applies tag soa-compliant-yes, automatically unlocking direct redirect into live webinar room.'
      },
      {
        id: 'n-2-7',
        label: 'Post-Webinar Tracker Split',
        type: 'condition',
        details: 'Webhook checks Webex presence logs. If Attended -> Starts 3-day health review sequence. If Missed -> Starts Replay Campaign.'
      },
      {
        id: 'n-2-8',
        label: 'Interactive AI Conversion',
        type: 'action',
        details: 'Triggers GHL AI bot if customer texts "ENROLL". Qualifies plans and hands over to licensed local agent.'
      }
    ]
  },

  // 2. N8N PROJECTS
  {
    id: 'auto-n8n-1',
    name: 'Project n8n: Lead Ingestion & Intelligent Scoring Engine',
    category: 'n8n',
    campaignName: 'n8n Advanced Lead Scoring & Enrichment Pipeline',
    platforms: ['n8n', 'OpenAI API', 'Slack', 'ClickUp'],
    description: 'High-speed multi-branch lead intake workflow that enriches raw web-forms using OpenAI, scores lead quality, creates high-priority ClickUp tasks, and notifies sales reps via Slack.',
    brief: 'A Level-1 certified n8n architecture designed to automate real-estate and sales team queues. Solves the bottleneck of manual lookup by pre-evaluating deal sizes automatically with LLMs.',
    tags: ['n8n Certified Workflow', 'OpenAI Enrichment', 'Internal Routing'],
    flowchart: [
      {
        id: 'n8n-1-1',
        label: 'REST API Webhook Trigger',
        type: 'trigger',
        details: 'Unified webhook collects JSON payload from Facebook Ads, GHL, and Jotform.'
      },
      {
        id: 'n8n-1-2',
        label: 'JSON Field Cleanser & Mapper',
        type: 'action',
        details: 'Processes phone layouts, extracts emails, and filters empty strings. Sets fallback values.'
      },
      {
        id: 'n8n-1-3',
        label: 'OpenAI GPT-4o Scoring Agent',
        type: 'action',
        details: 'Queries GPT-4o API with prompt mapping company size, budget details, and text query. Returns 1-10 priority score.'
      },
      {
        id: 'n8n-1-4',
        label: 'Lead Score Branching Router',
        type: 'condition',
        details: 'Scoring evaluation. If Score >= 7 -> Fast-track routing. If Score < 7 -> Standard CRM pool.'
      },
      {
        id: 'n8n-1-5',
        label: 'ClickUp VIP Task Generation',
        type: 'action',
        details: 'Creates VIP sales lead board ticket in ClickUp with automated due date set to 2 hours. Assigns lead partner.'
      },
      {
        id: 'n8n-1-6',
        label: 'Slack Rep Immediate Notification',
        type: 'action',
        details: 'Dispatches Slack rich-media block in sales channel with click-to-dial phone link and OpenAI analysis brief.'
      },
      {
        id: 'n8n-1-7',
        label: 'Failover Queue Handler',
        type: 'split',
        details: 'n8n Error Trigger captures any API timeouts. Automatically routes raw logs into a backup Google Sheet.'
      }
    ]
  },
  {
    id: 'auto-n8n-2',
    name: 'Project n8n: EMR Clinic Scheduler & Database Sync',
    category: 'n8n',
    campaignName: 'n8n Real-Time EMR Calendar & Database Bridge',
    platforms: ['n8n', 'Acra EMR API', 'PostgreSQL', 'Twilio'],
    description: 'Bridges private clinical EMR appointment schedules with secure customer billing relational databases. Automates calendar updates, validates therapist schedules, and updates client records.',
    brief: 'Keeps on-premise healthcare SQL tables 100% synchronized with outbound GHL CRM fields in lockstep with HIPAA guidelines regarding client encryption.',
    tags: ['n8n Healthcare Sync', 'Relational DB Bridge', 'HIPAA Secure'],
    flowchart: [
      {
        id: 'n8n-2-1',
        label: 'Clinic Calendar Change Poll',
        type: 'trigger',
        details: 'n8n scheduler polls Clinic API every 5 minutes to find newly booked, canceled, or moved therapist slots.'
      },
      {
        id: 'n8n-2-2',
        label: 'HIPAA Field Filter Node',
        type: 'action',
        details: 'Strips out medical history and specific clinical fields. Retains only first name, last name, date, time, and patient ID.'
      },
      {
        id: 'n8n-2-3',
        label: 'Database Record Exists Lookup',
        type: 'condition',
        details: 'Queries central PostgreSQL table to match patients. Yes -> Update row. No -> Write insert query.'
      },
      {
        id: 'n8n-2-4',
        label: 'Direct PostgreSQL Query',
        type: 'action',
        details: 'Safely enters booking metadata inside company on-prem database using secure SSH tunnel connections.'
      },
      {
        id: 'n8n-2-5',
        label: 'Twilio Patient Dispatch Text',
        type: 'action',
        details: 'Sends fully customizable transactional SMS: "Your appointment has been logged on {date} at {time} with One Home. Be on standby!"'
      },
      {
        id: 'n8n-2-6',
        label: 'GHL Pipeline Coordinate Updates',
        type: 'action',
        details: 'Triggers GHL standard pipeline sync card to advance user to "Appointment Registered" column.'
      }
    ]
  },
  {
    id: 'auto-n8n-3',
    name: 'Project n8n: AI Voice Agent Prompt & Retrieval KB Generator',
    category: 'n8n',
    campaignName: 'n8n Web Crawler, Auto-Scraper, GPT-4o Prompt Builder & RAG KB Injector',
    platforms: ['n8n', 'OpenAI GPT-4o/LM Chat', 'Vapi AI APIs', 'LeadConnector (GHL) Custom Objects'],
    description: 'A state-of-the-art n8n agent builder workflow that triggers on custom objects webhook data, scrapes business websites deeply across up to 30 pages via recursive HTTP crawling, generates comprehensive 2-paragraph summaries, and synthesizes 100% voice-optimized receptionist system prompts and structured knowledge-base markdown files before sync-logging them into LeadConnector CRM.',
    brief: 'Bypasses hours of manual front-office setup by translating raw client domains into fully operational Vapi voice assistant brains programmatically. Ensures safe, HIPAA-compliant brand data retrieval with multi-branch LLM reasoning agents.',
    tags: ['RAG KB Generation', 'AI Voice Prompter', 'LeadConnector Sync'],
    flowchart: [
      {
        id: 'n8n-3-1',
        label: 'Webhook Lead Trigger',
        type: 'trigger',
        details: 'Triggers when a new clinic AI record is submitted containing a website domain from LeadConnector custom objects.'
      },
      {
        id: 'n8n-3-2',
        label: 'HTML Scraper Node',
        type: 'action',
        details: 'Performs recursive HTTP GET web scraping of the homepage. Extracts body, headers, and meta titles.'
      },
      {
        id: 'n8n-3-3',
        label: 'Link Extraction Filter',
        type: 'action',
        details: 'HTML CSS Selector extracts all "a" anchor href links and converts relative paths like "/" to absolute URLs.'
      },
      {
        id: 'n8n-3-4',
        label: 'Deduplicate Links Script',
        type: 'condition',
        details: 'Custom JavaScript deduplicates URLs and filters out third-party/external redirect sites.'
      },
      {
        id: 'n8n-3-5',
        label: 'Dynamic Multi-Page Crawl Loop',
        type: 'delay',
        duration: 'Batch Splits',
        details: 'Batch splits the first 30 validated internal URLs and issues asynchronous parallel fetch queries.'
      },
      {
        id: 'n8n-3-6',
        label: 'HTML to Markdown Parser',
        type: 'action',
        details: 'n8n Markdown conversion block transforms heavy nested HTML DOM objects into clean, spartan plaintext copy.'
      },
      {
        id: 'n8n-3-7',
        label: 'OpenAI GPT-4o Web Summarizer',
        type: 'action',
        details: 'Queries GPT-4o Mini with detailed system parameters to write a precise 2-paragraph structured business summary abstract containing services, hours, team, and pricing.'
      },
      {
        id: 'n8n-3-8',
        label: 'Vapi Front-Desk Prompt Synthesis',
        type: 'action',
        details: 'Agent node runs specialized "Dental CRM Specialist Prompter" instructions, formulating a complete, voice-optimized conversational system prompt.'
      },
      {
        id: 'n8n-3-9',
        label: 'RAG Retrieval KB Generator',
        type: 'action',
        details: 'Agent node compiles a complete knowledge base markdown specifying services, pricing, operating hours, FAQs, and emotional support protocols.'
      },
      {
        id: 'n8n-3-10',
        label: 'Media Host PDF Upload',
        type: 'action',
        details: 'Converts generated text files into CRM-ready attachments and posts to the LeadConnector media repository via multipart form webhooks.'
      },
      {
        id: 'n8n-3-11',
        label: 'GHL Record Update PUT',
        type: 'action',
        details: 'Executes dynamic CRM PUT requests to store newly generated prompt and knowledge-base URLs within the custom object tables.'
      }
    ],
    storage: 'LeadConnector Custom Object Database & Vapi SaaS Vault',
    limits: [
      'OpenAI API Rate limits: Managed using n8n batch node delays to stay safe',
      'LeadConnector API restrictions: Supports standard HTTP versioning headers and authorization secrets',
      'Domain crawl restrictions: Skips robots.txt restricted files to maintain crawl ethics'
    ]
  },
  {
    id: 'auto-n8n-4',
    name: 'Project n8n: Deep Google Maps Scraping & LinkedIn Lead Enrichment',
    category: 'n8n',
    campaignName: 'n8n Google Maps Business Harvester & B2B Profile Finder',
    platforms: ['n8n', 'Apify Google Maps Scraper', 'Firecrawl API', 'SerpAPI (Google)', 'Google Sheets API'],
    description: 'A massive lead-generation and enrichment architecture that extracts business contacts from Google Maps search results, crawls their corporate websites for decision-maker support emails using Firecrawl, queries Google Organic via SerpAPI to secure LinkedIn profiles, and logs clean enriched B2B contact lists inside Google Sheets.',
    brief: 'Powers high-velocity marketing pipelines by generating warm CRM-ready contact sheets on autopilot. Replaces expensive lead brokers with robust scrape loops and real-time social profiles matching scripts.',
    tags: ['B2B Enrichment', 'Google Maps Scrape', 'LinkedIn Finder'],
    flowchart: [
      {
        id: 'n8n-4-1',
        label: 'Scheduler / Manual Trigger',
        type: 'trigger',
        details: 'Triggers on demand with customizable targets like "beauty salon", "dental clinic", or "real estate agent" and region limits.'
      },
      {
        id: 'n8n-4-2',
        label: 'Apify Google Maps Scraper',
        type: 'action',
        details: 'Queries Apify scraper task actors dynamically with target keywords to harvest 50+ business listings containing physical address, coordinates, phone numbers, and websites.'
      },
      {
        id: 'n8n-4-3',
        label: 'Deduplicate Businesses Script',
        type: 'condition',
        details: 'Removes multiple branch duplicates of identical businesses based on name and coordinates.'
      },
      {
        id: 'n8n-4-4',
        label: 'Loop Batch Splitting Node',
        type: 'delay',
        duration: 'Item Batching',
        details: 'Batches items one-by-one to prevent third-party API timeout errors or rate limit flagging.'
      },
      {
        id: 'n8n-4-5',
        label: 'Firecrawl Website Scraper',
        type: 'action',
        details: 'Sends request to Firecrawl API to extract full contact sections, text copys, and header nodes from the business domain.'
      },
      {
        id: 'n8n-4-6',
        label: 'Regex Email Extractor Script',
        type: 'action',
        details: 'Runs n8n-side regular expressions to scrape and deduplicate corporate emails from the Firecrawl text copy.'
      },
      {
        id: 'n8n-4-7',
        label: 'SerpAPI Organic Search',
        type: 'action',
        details: 'Launches Google query for "{Business Name} LinkedIn" via SerpAPI to find associated professional networking pages.'
      },
      {
        id: 'n8n-4-8',
        label: 'LinkedIn URL Match Script',
        type: 'condition',
        details: 'Filters the organic search JSON results to extract company showcase pages or personal profiles matching the target business name.'
      },
      {
        id: 'n8n-4-9',
        label: 'Combine Fields (Set Node)',
        type: 'action',
        details: 'Configures n8n key-value pairs matching business name, address, phone number, website, scraped emails, and LinkedIn profile link.'
      },
      {
        id: 'n8n-4-10',
        label: 'Google Sheets Append Row',
        type: 'action',
        details: 'Executes Google Sheets database append cells to record the high-value lead B2B dossiers directly inside a target spreadsheet.'
      }
    ],
    storage: 'Google Sheets (Fields: Business Name, Address, Phone, Website, Scraped Emails, LinkedIn Profile)',
    limits: [
      'Firecrawl API bounds: 10 calls/minute limit on free tiers managed with batch-delays to prevent failure',
      'SerpAPI constraints: Runs rate-limiting guards to prevent Google search captcha blockades',
      'Google Sheets API limits: Up to 100 write coordinates per minute maximum'
    ]
  },

  // 3. API INTEGRATION SYSTEMS
  {
    id: 'auto-api-1',
    name: 'Project Ascend Health: Clinical & CRM Data Separation',
    category: 'API Integration Systems',
    campaignName: 'Bidirectional Ambula EMR & GoHighLevel Synchronization',
    platforms: ['GoHighLevel', 'Ambula EMR API', 'Clinic Sync Pro API Layer', 'Simple Practice'],
    description: 'Secures bidirectional synchronization of client files between GoHighLevel CRM and Ambula/Simple Practice EMR. Implements strict data structures separation: legal therapy SOAP notes remain inside EMR, while contact demographics sync to GHL.',
    brief: 'A major HIPAA/CMS compliant system designed to protect clinical therapist SOAP files from sales discovery pipelines. Integrates secure demographics mapping, automated case updates, and therapist appointment status triggers.',
    tags: ['EMR / CRM Sync', 'Clinic Sync Pro API', 'HIPAA / Legal Segregation'],
    flowchart: [
      {
        id: 'n-1-1',
        label: 'GHL Patient Intake Webhook',
        type: 'trigger',
        details: 'Patient fills out intake sheet inside GHL. Enters "Intake Pending" stage. Securely forwards anonymized demographic JSON.'
      },
      {
        id: 'n-1-2',
        label: 'Clinic Sync Pro API Verification',
        type: 'action',
        details: 'Validates ZIP coverage, insurance PPO authorization, and processes standard deduplication scripts.'
      },
      {
        id: 'n-1-3',
        label: 'Ambula EMR Patient Account Register',
        type: 'action',
        details: 'Queries Ambula EMR API. Auto-creates clinical patient chart profile. Simple Practice container triggers setup.'
      },
      {
        id: 'n-1-4',
        label: 'Secure Demographics GHL Return Update',
        type: 'action',
        details: 'Secures generated unique Clinic Patient ID from Ambula and writes back into GHL Custom Field profile.'
      },
      {
        id: 'n-1-5',
        label: 'EMR-Only Clinical Document Lock',
        type: 'action',
        details: 'Strict legal separation limit: Therapy SOAP notes and Diagnostic history folders are written directly into Ambula EMR, bypassing GHL entirely.'
      },
      {
        id: 'n-1-6',
        label: 'Therapist Schedule Hook',
        type: 'trigger',
        details: 'Therapist logs appointment completed in Ambula EMR. System triggers webhook callback code.'
      },
      {
        id: 'n-1-7',
        label: 'Pipeline Stage Update Advanced',
        type: 'action',
        details: 'GHL Contact stage automatically advances from "Schedule Booked" to "Intake Complete & Active Practice Client".'
      },
      {
        id: 'n-1-8',
        label: 'Clinic Billing Active Hook',
        type: 'action',
        details: 'Triggers QuickBooks invoice and logs transactional records inside central practice trackers.'
    }
    ]
  },
  {
    id: 'auto-api-2',
    name: 'Project Stripe: Bidirectional SaaS Webhook Router',
    category: 'API Integration Systems',
    campaignName: 'Stripe SaaS Custom Webhook Event Hub',
    platforms: ['GoHighLevel', 'Stripe API', 'Custom API Gateway', 'Slack'],
    description: 'High-frequency custom stripe router webhook that tracks customer purchase tags, registers active recurring subscriptions, applies CRM user grants, and coordinates financial accounting.',
    brief: 'A production API middleware layer built to synchronize Stripe subscription webhooks with GoHighLevel CRM workflows without losing multi-tier membership access values during failed renewals.',
    tags: ['Stripe REST API', 'Webhook Router', 'SaaS Onboarding'],
    flowchart: [
      {
        id: 'stripe-1-1',
        label: 'Stripe webhook Event Heard',
        type: 'trigger',
        details: 'Triggers on stripe checkout.session.completed or customer.subscription.deleted events.'
      },
      {
        id: 'stripe-1-2',
        label: 'HMAC Signature Authentication',
        type: 'action',
        details: 'Authenticates raw request signature against Stripe endpoint secrets to protect CRM database entries from spoofing.'
      },
      {
        id: 'stripe-1-3',
        label: 'JSON Metadata Field Mapper',
        type: 'action',
        details: 'Extracts buyer name, email, platform ID, and specific custom subscription tier variables.'
      },
      {
        id: 'stripe-1-4',
        label: 'Subscription Type Branching',
        type: 'condition',
        details: 'Split based on charge event. If Payment Success -> Access Activator. If Failed -> Grace Period reminder.'
      },
      {
        id: 'stripe-1-5',
        label: 'GHL Contact Access Grant Tag',
        type: 'action',
        details: 'Adds tag premium-subscriber and triggers active snapshot templates. User access instantly authorized.'
      },
      {
        id: 'stripe-1-6',
        label: 'Grace Period SMS Trigger',
        type: 'action',
        details: 'On payment fail, sets GHL tag retry-scheduled. Triggers 3-day SMS grace timer with personalized update payment link.'
      },
      {
        id: 'stripe-1-7',
        label: 'Slack Sales Channel Alert',
        type: 'action',
        details: 'Dispatches real-time invoice summaries inside the advertising channel with commission split sheets.'
      }
    ]
  },

  // 4. OTHER PROJECTS
  {
    id: 'auto-other-1',
    name: 'Project Nostro Markets: Viral Account Drop Campaign',
    category: 'Other',
    campaignName: '100,000 $10K Challenge Trading Accounts Multi-Channel Viral Campaign (Drop #1)',
    platforms: ['Make.com Workflow', 'Instagram DM Graph API', 'TikTok Comments API', 'Facebook Messenger', 'WhatsApp Channel', 'Google Sheets DB'],
    description: 'A massive multi-platform viral outreach and distribution engine automated via Make.com that disperses 10,000 free $10K challenge trading accounts for Drop #1. Features an 8-post countdown sequence, dynamic comment-to-DM triggers (IN, ACCESS, ALERT ON, DONE, READY), real-time single-user database validation, Google Sheets ledger tracking, and automated pre-drop broadcast alert workflows.',
    brief: 'Automates high-vibe lead queuing by enforcing strict campaign rules: 1 user = 1 entry limit across all teaser/countdown posts. Dispenses single-use challenge keys with 24-hour expirations while mapping user platform tags iteratively.',
    tags: ['100k Challenge Drop', 'Make.com Campaign', 'Lead Logging DB', 'Broadcast Alerts'],
    flowchart: [
      {
        id: 'nostro-1-1',
        label: 'Social Post Comment API Trigger',
        type: 'trigger',
        details: 'Observer catches user keyword comments (IN, ACCESS, ALERT ON, DONE, READY) or trader tags across Daily Instagram, TikTok, Facebook, and X (Twitter) posts.'
      },
      {
        id: 'nostro-1-2',
        label: 'Google Sheets Unique Checker',
        type: 'condition',
        details: 'Validates user\'s username + platform payload. Yes (New Customer) -> Continue. No (Duplicate comment) -> Silently flag and abort duplicate keys processing.'
      },
      {
        id: 'nostro-1-3',
        label: 'Post 1: Warm Announcement Set',
        type: 'action',
        details: 'If Post 1 (CTA: Tag 1 trader), DM sends intro script and registration steps. If user answers "DONE", maps tag "Drop1_Entered" and triggers notification setup.'
      },
      {
        id: 'nostro-1-4',
        label: 'Post 2: 7 Days to Go Flow',
        type: 'action',
        details: 'If Post 2 (CTA: Tag 3 traders & follow), DM schedules checklist warning and prompts "READY". If "READY", maps tag "Drop1_Ready" inside Google Sheet.'
      },
      {
        id: 'nostro-1-5',
        label: 'Post 3 & 4: Interest & Priority Access',
        type: 'action',
        details: 'Post 3 (CTA: Comment IN) enqueues "Drop1_Interest" tag. Post 4 (CTA: Share to story) triggers auto DM and tags "Drop1_Priority" for priority queue entrance.'
      },
      {
        id: 'nostro-1-6',
        label: 'Post 5 & 6: Signup Leak & WhatsApp Alert',
        type: 'action',
        details: 'Post 5 (Comment ACCESS) sends private signup register link and tags "Drop1_Website". Post 6 (Comment ALERT ON) pushes WhatsApp community redirect and tags "Drop1_Alert".'
      },
      {
        id: 'nostro-1-7',
        label: 'Post 7 & 8: Leaderboard & Final Countdown',
        type: 'action',
        details: 'Post 7 (Comment country) logs "Drop1_Community". Post 8 (Share post) tags "Drop1_Countdown" and flags user status as fully primed on Sheets.'
      },
      {
        id: 'nostro-1-8',
        label: 'Final Reminder Broadcast Engine',
        type: 'delay',
        duration: 'Before Drop',
        details: 'Cron script triggers broadcast notifications to all registered users exactly 1 hour, 30 mins, 15 mins, and 5 mins before Drop Day opens.'
      },
      {
        id: 'nostro-1-9',
        label: 'Drop Day: Unique Code Dispense',
        type: 'action',
        details: 'Generates single-use discount promo code (24h expiry) and sends in DM on Drop Hour. Automatically tags user "Drop1_CodeSent" inside central Google Sheets database.'
      },
      {
        id: 'nostro-1-10',
        label: 'After-Drop Transition',
        type: 'action',
        details: 'Post-service trigger handles "10,000 accounts claimed" state, redirects leftover traffic into WhatsApp community, and tags user "Drop1_Closed" for Drop #2.'
      }
    ],
    storage: 'Google Sheets (Data Logged: Username, Platform, Timestamp, Campaign state tags, Promo Code claimed)',
    limits: [
      'Rate limiter controls: Make.com scenarios buffer queue dispatches to obey IG DM limits (Max 100 DMs/hour)',
      'X API caps: DM detection runs on strict polling offsets due to X rate boundary updates',
      'Anti-Spam duplicates: Strict username deduplication algorithm runs on row creation to prevent dual claims'
    ]
  },
  {
    id: 'auto-other-2',
    name: 'Project WhatsApp: ManyChat Appointment Setter Bot',
    category: 'Other',
    campaignName: 'ManyChat AI WhatsApp Lead Setter Flow',
    platforms: ['ManyChat', 'WhatsApp Business API', 'Calendly API', 'GHL'],
    description: 'Conversational lead triage and automated appointment setter bot deploying interactive chat trees, qualifying client queries, and scheduling Calendly consulting calls in real-time.',
    brief: 'A high-impact conversational setter that qualifies social leads in real-time. Turns organic ad clicks into scheduled consultation board appointments inside GoHighLevel.',
    tags: ['Conversational Chat Tree', 'ManyChat Builder', 'Calendly sync'],
    flowchart: [
      {
        id: 'set-1-1',
        label: 'WhatsApp CTA Clicked',
        type: 'trigger',
        details: 'Prospect clicks WhatsApp button on Meta Ad. Initiates setter conversation dialogue.'
      },
      {
        id: 'set-1-2',
        label: 'Human-style Welcome Message',
        type: 'action',
        details: 'Sends instant WhatsApp text: "Hi! I am {First Name}\'s virtual calendar coordinator. What trade service did you look to schedule?"'
      },
      {
        id: 'set-1-3',
        label: 'Lead Qualification Filter',
        type: 'condition',
        details: 'Checks if prospect answers yes/no questions regarding state zip code coverage and service size.'
      },
      {
        id: 'set-1-4',
        label: 'Calendly Slot API Lookup',
        type: 'action',
        details: 'Queries Calendly integration slots. Sends direct clean booking card button showing next 3 open calendar times.'
      },
      {
        id: 'set-1-5',
        label: 'Booking Confirmed Webhook',
        type: 'trigger',
        details: 'Lead clicks time card. Appointment confirmed signals back. Applies tag setter-appointment-booked.'
      },
      {
        id: 'set-1-6',
        label: 'GHL Lead Database Update',
        type: 'action',
        details: 'Fires demographic context payload to GHL contact records to advance user in GHL deals board.'
      }
    ]
  },
  {
    id: 'auto-other-3',
    name: 'Project Avatar Clone: 6-Step AI Video Content Engine',
    category: 'Other',
    campaignName: 'AI Digital Twin & Voice Avatar Autopilot Video Machine',
    platforms: ['NanoBanana Pro', 'Flux 2.0', 'ElevenLabs Voice Engine', 'VEO 3.1 & Kling AI', 'OpenArt / Magnific Escalators'],
    description: 'A highly complex multi-model AI video production pipeline that converts static human photos into realistic video clones. Clones human voices using ElevenLabs emotional matching prompts, upscales content to 8K via Magnific to prevent artifacting, and synchronizes lip animations and physics using Kling/VEO to turn templates into automated social media channels.',
    brief: 'Guarantees constant multi-platform visibility on autopilot. Stacks specialized image, upscaling, audio cloning, and motion generating models to manufacture high-retention video assets daily.',
    tags: ['Digital Human Clone', 'Voice Duplication', '4K Cinematic Upscale'],
    flowchart: [
      {
        id: 'avatar-3-1',
        label: 'Step 1: Face Identity Selection',
        type: 'trigger',
        details: 'Uses NanoBanana Pro for outfit/location matching and Flux 2.0 / Seedrem 4 raw engines to lock in hyper-realistic facial pore structures.'
      },
      {
        id: 'avatar-3-2',
        label: 'Step 2: Full Training Dataset Compilation',
        type: 'action',
        details: 'Stitches 10-20 high-fidelity photos across diverse angles, focus settings, and clothes list profiles to eliminate video stiffness.'
      },
      {
        id: 'avatar-3-3',
        label: 'Step 3: High-Fidelity 8K Upscale',
        type: 'action',
        details: 'Processes photos through OpenArt and Magnific AI to enhance skin textures and eliminate rendering noise before feeding into video models.'
      },
      {
        id: 'avatar-3-4',
        label: 'Step 4: ElevenLabs Emotional Voice Clone',
        type: 'action',
        details: 'Clones vocal profiles using specialized business/tutorial prompts that capture breathing, pacing, warmth, and micro-pauses.'
      },
      {
        id: 'avatar-3-5',
        label: 'Step 5: JSON Video & Lip Sync',
        type: 'action',
        details: 'Sends prompting payload to VEO 3.1 and Kling AI to control camera angles and physical posture. PixVerse manages custom word coordinate lip-sync.'
      },
      {
        id: 'avatar-3-6',
        label: 'Step 6: Final Caption & Assembly Publisher',
        type: 'action',
        details: 'MathCare Voice and Video engine stitches the video, captions, and audio overlays into high-converting MP4 reels.'
      }
    ],
    storage: 'Cloud CDN Storage Vault & Social Publishing Feeds',
    limits: [
      'Resolution requirement: All source assets must be upscaled to 4K+ to ensure high motion model compatibility',
      'Compute requirements: Managed using GPU priority servers to prevent audio-video synthesis delays',
      'AI generation bounds: Employs strict alignment filters to prevent identity abuse or unauthorized voice copying'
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
      'Data Integrity Rule: Clinical details and session conversation files must NEVER sync to GHL to protect client-attorney legal privilege.'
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
      'Configuring GHL workflow to fire outgoing demographic payload webhook on GHL stage update to "Intake Complete".',
      'Deploying NodeJS middleman API or n8n routing logic verifying duplicate entries via First Name + DOB lookup.',
      'Writing GHL custom field updater taking returned JSON "ambula_id" and stamping the contact record.',
      'Activating Ambula endpoints notifying GHL of completed appointments and state moves (e.g. Discharged, Active).'
    ]
  }
];
