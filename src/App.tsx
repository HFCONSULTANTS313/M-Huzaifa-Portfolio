import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, Settings, ArrowRight, CheckCircle, Database, PhoneCall, 
  Globe, Code, AlertTriangle, Play, Pause, Sun, Moon, Mail, Phone, 
  MapPin, ExternalLink, Calendar, Layers, Sparkles, MessageSquare, 
  Briefcase, Zap, Cpu, Users, RefreshCw, Send, Check, Linkedin
} from 'lucide-react';

import { EXPIERIENCE_DATA, SKILLS_DATA, FUNNELS_DATA, AUTOMATIONS_DATA, VOICE_AGENTS_DATA, API_INTEGRATIONS_DATA } from './data';
import { PipelineVisualizer } from './components/PipelineVisualizer';
import { PipelineNode } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'funnels' | 'automations' | 'chatbots' | 'integrations' | 'contact'>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true; // Default to dark mode for an automated modern look
  });

  // Filter state for funnels
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<'GoHighLevel' | 'n8n' | 'API Integration Systems' | 'Other'>('GoHighLevel');
  const [activeAutomationId, setActiveAutomationId] = useState<string>('auto-ghl-1');
  const [activeAutomationIndex, setActiveAutomationIndex] = useState<number>(0);
  const [chatbotStep, setChatbotStep] = useState<number>(-1);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Dynamic chatbot states
  const [selectedAgentIndex, setSelectedAgentIndex] = useState<number>(0);
  const [userChatInput, setUserChatInput] = useState<string>('');
  const [customChatHistory, setCustomChatHistory] = useState<Record<number, { sender: 'user' | 'agent'; text: string; timestamp: string; latency?: { stt: number; llm: number; tts: number; total: number } }[]>>({
    0: [],
    1: [],
    2: []
  });
  const [chatIsTyping, setChatIsTyping] = useState<boolean>(false);
  const [activeLatencyMetrics, setActiveLatencyMetrics] = useState<{ stt: number; llm: number; tts: number; total: number } | null>(null);

  // Toast State
  const [toast, setToast] = useState<{ type: 'success' | 'warn' | 'info'; title: string; message: string } | null>(null);

  // Form State
  const [contactForm, setContactForm] = useState({
    clientName: '',
    clientEmail: '',
    company: '',
    techRequired: 'GoHighLevel Integration',
    customNotes: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Extract unique industries for funnel filtering
  const funnelIndustries = ['All', ...new Set(FUNNELS_DATA.map(f => f.industry))];

  const filteredFunnels = selectedIndustry === 'All' 
    ? FUNNELS_DATA 
    : FUNNELS_DATA.filter(f => f.industry === selectedIndustry);

  const activeAutomation = AUTOMATIONS_DATA.find(aut => aut.id === activeAutomationId) || AUTOMATIONS_DATA[0];
  const activeChatbot = VOICE_AGENTS_DATA[selectedAgentIndex] || VOICE_AGENTS_DATA[0];

  const handleCopyPrompt = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const getMockAgentResponse = (userPrompt: string, agentId: string): { text: string; latency: { stt: number; llm: number; tts: number; total: number } } => {
    const q = userPrompt.toLowerCase();
    let text = "";
    
    if (agentId === 'voice-1') {
      if (q.includes('hour') || q.includes('open') || q.includes('time') || q.includes('when')) {
        text = "We are open Monday through Thursday from 8:00 AM to 6:00 PM, and on Friday from 8:00 AM to 2:00 PM. We are closed on weekends. Would you like me to book an appointment for you?";
      } else if (q.includes('price') || q.includes('cost') || q.includes('price') || q.includes('uninsured') || q.includes('pay') || q.includes('charge')) {
        text = "Our dental cleaning and exam package for uninsured patients starts at just $149. We also accept all major family PPO insurances such as Delta Dental, Cigna, MetLife, and Aetna.";
      } else if (q.includes('service') || q.includes('clean') || q.includes('whitening') || q.includes('veneers') || q.includes('invisalign') || q.includes('treat')) {
        text = "Aspiring Smiles provides fully comprehensive care: preventive cleanings, diagnostic exam packages, porcelain white fillings, Zoom laser teeth whitening, ceramic veneers, and Invisalign aligners. What can we help you look into?";
      } else if (q.includes('appointment') || q.includes('book') || q.includes('schedule') || q.includes('visit') || q.includes('opening') || q.includes('free')) {
        text = "I'd be glad to register you! We currently have slots available this coming Thursday morning. May I secure that time for you?";
      } else {
        text = "Hi there! I am Sarah, the clinic's virtual voice receptionist. I can help you schedule appointments, provide our clinic services list, uninsured pricing, and explain our insurance policies. How may I assist you today?";
      }
    } else if (agentId === 'voice-2') {
      if (q.includes('webhook') || q.includes('post') || q.includes('payload') || q.includes('trigger') || q.includes('map') || q.includes('field')) {
        text = "To map fields, you capture the raw JSON via a custom webhook block in n8n or GoHighLevel. Muhammad Huzaifa configures intermediate parsing steps to validate and clean properties before CRM updates trigger, ensuring perfect database precision.";
      } else if (q.includes('compliance') || q.includes('hipaa') || q.includes('secure') || q.includes('clinical') || q.includes('privacy')) {
        text = "We enforce strict compliance by segregating non-discoverable CRM logs (firm correspondence, text flows) from patient health records in EMR/EHR systems (like Ambula or Simple Practice). Data never spills over where it shouldn't!";
      } else if (q.includes('experience') || q.includes('cert') || q.includes('certified') || q.includes('n8n') || q.includes('who')) {
        text = "Huzaifa holds n8n Level 1 and No-Code AI Builder certifications. He architectures advanced multi-branch workflows with automatic error recovery, custom API middleman proxy services, and rate protection queues.";
      } else {
        text = "Hi! I am Alex, Muhammad Huzaifa's AI Operations Avatar. Ask me about n8n pipelines, custom Webhook integrations, webhook field mapping, and HIPAA data compliance practices. How can I guide you?";
      }
    } else {
      if (q.includes('miss') || q.includes('no-show') || q.includes('no show') || q.includes('replay') || q.includes('webinar') || q.includes('recording')) {
        text = "No worries at all about missing the session! To protect credentials and legal guidelines, please complete our 10-second digital Scope of Appointment form. Once signed, the GHL platform will automatically unlock the Webex replay on the next page!";
      } else if (q.includes('county') || q.includes('zip') || q.includes('where') || q.includes('reps') || q.includes('location')) {
        text = "Under Medicare Advantage protocols, we map participants by ZIP code to their regional counties. Enter your 5-digit ZIP on our qualification template page, and the system instantly coordinates your application with the local representative.";
      } else {
        text = "Hello! I am Sarah, virtual outreach manager at Legacy Wealth. I can help coordinate webinar schedules, explain the digital Scope of Appointment compliance form, or help you locate secure county reps. How can I help you support your clients?";
      }
    }
    
    // Calculate dynamic lifelike latency times
    const stt = Math.floor(Math.random() * 20 + 35); // 35-55ms
    const llm = Math.floor(Math.random() * 60 + 95); // 95-155ms
    const tts = Math.floor(Math.random() * 40 + 75); // 75-115ms
    const total = stt + llm + tts;
    
    return {
      text,
      latency: { stt, llm, tts, total }
    };
  };

  const handleSendCustomMessage = (text: string) => {
    if (!text.trim()) return;
    
    const userMsg = {
      sender: 'user' as const,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setCustomChatHistory(prev => ({
      ...prev,
      [selectedAgentIndex]: [...(prev[selectedAgentIndex] || []), userMsg]
    }));
    
    setUserChatInput('');
    setChatIsTyping(true);
    setActiveLatencyMetrics(null);
    
    setTimeout(() => {
      const response = getMockAgentResponse(text, activeChatbot.id);
      const agentMsg = {
        sender: 'agent' as const,
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        latency: response.latency
      };
      
      setCustomChatHistory(prev => ({
        ...prev,
        [selectedAgentIndex]: [...(prev[selectedAgentIndex] || []), agentMsg]
      }));
      setChatIsTyping(false);
      setActiveLatencyMetrics(response.latency);
    }, 1200);
  };

  const triggerToast = (type: 'success' | 'warn' | 'info', title: string, message: string) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 4500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.clientName || !contactForm.clientEmail) return;
    
    // Simulate high level webhook post
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({
        clientName: '',
        clientEmail: '',
        company: '',
        techRequired: 'GoHighLevel Integration',
        customNotes: ''
      });
      triggerToast('success', '⚡ GoHighLevel Contact Synced', 'Your request has been successfully synced with Muhammad Huzaifa\'s CRM sub-account. You\'ll receive a notification email shortly!');
    }, 2000);
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col transition-colors duration-300">
        
        {/* Navigation & Header */}
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-900/60 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/15">
                MH
              </div>
              <div>
                <h1 className="font-sans font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white leading-none">
                  Muhammad Huzaifa
                </h1>
                <span className="text-[10px] font-mono text-emerald-500 dark:text-emerald-400 font-bold tracking-wider uppercase">
                  AI Automation Engineer
                </span>
              </div>
            </div>

            {/* Desktop Navbar */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { id: 'home', label: 'Dashboard', icon: Cpu },
                { id: 'funnels', label: 'Funnels & Pages', icon: Globe },
                { id: 'automations', label: 'CRM Automations', icon: Zap },
                { id: 'chatbots', label: 'Voice & AI Bots', icon: PhoneCall },
                { id: 'integrations', label: 'API Integrations', icon: Database },
                { id: 'contact', label: 'Inquire', icon: Mail }
              ].map(tab => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-btn-${tab.id}`}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium font-sans cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 font-semibold' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Header Tray */}
            <div className="flex items-center gap-3">
              <button
                id="theme-toggle"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 cursor-pointer transition-colors border border-transparent dark:border-slate-800"
                aria-label="Toggle accessibility theme mode"
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
              </button>
              
              <button
                id="header-cta-btn"
                onClick={() => setActiveTab('contact')}
                className="hidden lg:flex items-center gap-1.5 px-4 py-2 text-xs font-bold font-sans rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-sm shadow-emerald-500/10 cursor-pointer transition-all"
              >
                Assemble Workflow
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Mobile Bottom Navbar (Extremely fluid) */}
          <div className="md:hidden flex items-center justify-around h-12 border-t border-slate-200/60 dark:border-slate-900/40 bg-white dark:bg-slate-950 px-2">
            {[
              { id: 'home', label: 'Home', icon: Cpu },
              { id: 'funnels', label: 'Funnels', icon: Globe },
              { id: 'automations', label: 'Flows', icon: Zap },
              { id: 'chatbots', label: 'AI Bots', icon: PhoneCall },
              { id: 'integrations', label: 'APIs', icon: Database },
              { id: 'contact', label: 'Inquire', icon: Mail }
            ].map(tab => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-mob-btn-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded-lg text-[9px] font-mono cursor-pointer transition-all ${
                    isActive 
                      ? 'text-indigo-500 dark:text-indigo-400 font-bold' 
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Hero Section Spotlight */}
        <section className="bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900/30 border-b border-slate-200/50 dark:border-slate-900/30 py-8 text-slate-800 dark:text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/40 text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  AVAILABLE FOR CONTRACT WORK & ARCHITECT CONSULTANT GIGS
                </div>
                <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight">
                  I Build Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-500 to-indigo-500">GoHighLevel Automations</span> & custom API Webhook Systems
                </h2>
                <p className="font-sans text-sm sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                  Specialized GHL Associate, n8n Level-1 Certified Engineer, and AI Voice Architect. I construct bulletproof, CMS/HIPAA compliant workflows, transaction pipelines, and conversational voice interfaces that eliminate manual overhead.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3">
                  <button 
                    onClick={() => setActiveTab('automations')}
                    className="px-5 py-2.5 text-xs font-bold font-sans bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-600/10 cursor-pointer transition"
                  >
                    Auditing Built Automations
                  </button>
                  <button 
                    onClick={() => setActiveTab('contact')}
                    className="px-5 py-2.5 text-xs font-bold font-sans rounded-xl border border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer text-slate-700 dark:text-slate-300 transition"
                  >
                    Simulate Client Webhook
                  </button>
                </div>
              </div>

              {/* Quick Metrics display */}
              <div className="lg:col-span-4 bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-850 shadow-sm grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center flex flex-col justify-center">
                  <span className="text-2xl font-mono font-bold text-slate-900 dark:text-white block">20+</span>
                  <span className="text-[9.5px] uppercase font-mono tracking-wider text-slate-400 font-semibold leading-tight mt-0.5">Funnel deployed</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center flex flex-col justify-center">
                  <span className="text-2xl font-mono font-bold text-indigo-500 block">35+</span>
                  <span className="text-[9.5px] uppercase font-mono tracking-wider text-slate-400 font-semibold leading-tight mt-0.5">CRM Automation System Build</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center flex flex-col justify-center">
                  <span className="text-2xl font-mono font-bold text-emerald-500 block">5</span>
                  <span className="text-[9.5px] uppercase font-mono tracking-wider text-slate-400 font-semibold leading-tight mt-0.5">AI Voice & Chat Agents</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center flex flex-col justify-center">
                  <span className="text-2xl font-mono font-bold text-amber-500 block">20+</span>
                  <span className="text-[9.5px] uppercase font-mono tracking-wider text-slate-400 font-semibold leading-tight mt-0.5">Debuged the Systems</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center col-span-2">
                  <span className="text-xs sm:text-sm font-sans font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 mb-1 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 py-0.5 px-2 rounded-lg border border-emerald-500/10">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    HIPAA & CMS Compliant
                  </span>
                  <span className="text-[9.5px] font-sans text-slate-500 block">EMR / CRM Data Segregations</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Tabs Switcher Pane */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <AnimatePresence mode="wait">
            
            {/* HOME / DASHBOARD TAB */}
            {activeTab === 'home' && (
              <motion.div
                key="home-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-12"
              >
                {/* Professional Certifications & Experience Headline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Bio & Certifications */}
                  <div className="space-y-6">
                    <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-indigo-500" />
                      Engineering Background & Certs
                    </h3>
                    <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      I have configured high-performing automation systems that facilitate enterprise customer pathways. Combining my computer science background (BSCS, University of Lahore) with practical marketing operations, I map out logical models where digital steps trigger exactly as programmed.
                    </p>
                    
                    <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-indigo-500 border border-indigo-500/20 rounded-full p-0.5 shrink-0" />
                        <div>
                          <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200 leading-tight">
                            n8n Level 1 Certified
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400">Node Configuration Mastery</span>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-indigo-500 border border-indigo-500/20 rounded-full p-0.5 shrink-0" />
                        <div>
                          <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200 leading-tight">
                            n8n No-Code AI Builder
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400">AI workflows & Langchain nodes</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Operational Tech Stack Matrix */}
                  <div className="space-y-4">
                    <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
                      <Settings className="w-5 h-5 text-emerald-500" />
                      Collaborating Stack & Tech Matrix
                    </h3>
                    <p className="font-sans text-sm text-slate-600 dark:text-slate-400">
                      High-performing automation must complement the client's managing suites. I deploy custom APIs into standard collaborating hubs.
                    </p>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {[
                        { label: 'Slack VoIP / Webhooks', category: 'collaboration' },
                        { label: 'ClickUp API Tasks', category: 'collaboration' },
                        { label: 'Jira Software Alerts', category: 'collaboration' },
                        { label: 'Trello Board Automation', category: 'collaboration' },
                        { label: 'Google Workspace sync', category: 'utilities' },
                        { label: 'ElevenLabs Speech Synth', category: 'ai' },
                        { label: 'OpenAI API & Assistant', category: 'ai' },
                        { label: 'Google AI Studio', category: 'ai' },
                        { label: 'DeepSeek LLM Integration', category: 'ai' },
                        { label: 'Kimi Chinese LLMs', category: 'ai' },
                        { label: 'Higgsfield AI Video tool', category: 'ai' },
                        { label: 'Canva Design suite', category: 'utilities' },
                        { label: 'CapCut Video tech', category: 'utilities' }
                      ].map(tech => (
                        <span 
                          key={tech.label}
                          className={`text-xs font-mono px-3 py-1 rounded-xl border ${
                            tech.category === 'ai' 
                              ? 'bg-violet-500/10 border-violet-500/20 text-violet-400' 
                              : tech.category === 'collaboration'
                                ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                : 'bg-slate-500/10 border-slate-500/20 text-slate-400'
                          }`}
                        >
                          {tech.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Grid Spotlight on GHL Associate Experience */}
                <div className="space-y-6">
                  <div className="border-b border-slate-200 dark:border-slate-900 pb-3">
                    <h3 className="font-sans font-bold text-2xl text-slate-900 dark:text-white">
                      Professional Experience Highlights
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Career trajectory building enterprise pipelines</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {EXPIERIENCE_DATA.map(item => (
                      <div key={item.id} className="relative p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-900 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-mono font-bold text-indigo-500 dark:text-indigo-400 bg-indigo-500/5 px-2.5 py-1 rounded border border-indigo-500/10">
                              {item.timeline}
                            </span>
                            <span className="text-xs font-sans text-slate-400 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5" />
                              {item.location.split(' (')[0]}
                            </span>
                          </div>
                          
                          <h4 className="font-sans font-extrabold text-base text-slate-900 dark:text-slate-50 leading-tight mb-1">
                            {item.role}
                          </h4>
                          <span className="font-sans text-xs text-indigo-500 font-semibold mb-3 block">
                            At {item.company}
                          </span>

                          <ul className="space-y-2.5 mt-4">
                            {item.points.map((pt, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                                <span className="flex-1">{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visualizer and Live Webhook triggers banner */}
                <div className="p-6 sm:p-8 bg-gradient-to-tr from-indigo-900 to-slate-950 text-white rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8 space-y-3">
                      <h3 className="font-sans font-bold text-2xl tracking-tight">
                        Wanna Audit an Live Automation Simulation?
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                        I compiled an actual mock GHL Leads Form system. Feel free to submit an custom request, and the engine will print real-time logs simulating demographic indexing, n8n webhook routes, custom GHL tagging, and dashboard analytics syncs.
                      </p>
                    </div>
                    <div className="lg:col-span-4 flex justify-center lg:justify-end">
                      <button 
                        onClick={() => setActiveTab('contact')}
                        className="px-6 py-3 text-xs font-bold font-sans rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition cursor-pointer"
                      >
                        Launch Visual Simulator
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* FUNNELS & HOMEPAGES TAB */}
            {activeTab === 'funnels' && (
              <motion.div
                key="funnels-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="border-b border-slate-200 dark:border-slate-900 pb-4">
                  <h3 className="font-sans font-bold text-2xl text-slate-900 dark:text-white">
                    Showcase of Landing Pages & Funnels
                  </h3>
                  <p className="font-sans text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Every landing page features precise layout hierarchy, mobile optimization, and native integration with GoHighLevel triggers.
                  </p>
                </div>

                {/* Filter Menu */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold mr-2 block">
                    Filter by Industry:
                  </span>
                  {funnelIndustries.map(ind => (
                    <button
                      key={ind}
                      onClick={() => setSelectedIndustry(ind)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-sans transition-all cursor-pointer ${
                        selectedIndustry === ind 
                          ? 'bg-emerald-500 text-slate-950 font-bold' 
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>

                {/* Grid list of funnels */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredFunnels.map(funnel => (
                    <div key={funnel.id} className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-900 shadow-sm overflow-hidden flex flex-col justify-between">
                      <div className="p-5 space-y-4">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[10px] font-mono font-bold uppercase text-emerald-500 dark:text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                            {funnel.industry}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">ID: {funnel.id}</span>
                        </div>

                        <div>
                          <h4 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-tight">
                            <a 
                              href={funnel.url}
                              target="_blank"
                              rel="noreferrer referrerPolicy='no-referrer'"
                              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              {funnel.name}
                              <ExternalLink className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shrink-0" />
                            </a>
                          </h4>
                          <p className="font-sans text-xs text-slate-500 dark:text-slate-400 mt-1.5 min-h-[48px] leading-relaxed">
                            {funnel.description}
                          </p>
                        </div>

                        {/* Custom tags applied */}
                        <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-900 pt-3">
                          <span className="block text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                            GHL TRIGGERS INTEGRATED:
                          </span>
                          <ul className="space-y-1 pl-1">
                            {funnel.automations.map((aut, idx) => (
                              <li key={idx} className="text-[11px] font-sans text-slate-600 dark:text-slate-400 leading-tight flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 shrink-0"></span>
                                <span>{aut}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Footer: Live Link Button */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-900">
                        <a 
                          href={funnel.url}
                          target="_blank"
                          rel="noreferrer referrerPolicy='no-referrer'"
                          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold font-sans bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md shadow-indigo-600/5"
                        >
                          Evaluate Live Funnel
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* AUTOMATIONS & FLOWS TAB */}
            {activeTab === 'automations' && (
              <motion.div
                key="automations-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="font-sans font-bold text-2xl text-slate-900 dark:text-white">
                      Enterprise Pipeline Audits
                    </h3>
                    <p className="font-sans text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Choose any major automation system below categorized by section to load its flowchart architecture and audit parameters.
                    </p>
                  </div>
                  
                  {/* Category Selection Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    {[
                      { id: 'GoHighLevel', label: 'GoHighLevel', count: 8, desc: 'GHL pipelines and sub-account workflows', icon: Zap },
                      { id: 'n8n', label: 'n8n Workflows', count: 2, desc: 'Advanced Level-1 n8n backend architectures', icon: Cpu },
                      { id: 'API Integration Systems', label: 'API Integrations', count: 2, desc: 'Secure custom EMR, Stripe & SOAP bridges', icon: Database },
                      { id: 'Other', label: 'Other Systems', count: 2, desc: 'Make.com campaigns and ManyChat agents', icon: Layers }
                    ].map(cat => {
                      const count = AUTOMATIONS_DATA.filter(a => a.category === cat.id).length;
                      const Icon = cat.icon;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setSelectedCategory(cat.id as any);
                            const firstInCat = AUTOMATIONS_DATA.find(a => a.category === cat.id);
                            if (firstInCat) {
                              setActiveAutomationId(firstInCat.id);
                            }
                          }}
                          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between h-28 ${
                            selectedCategory === cat.id
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                              : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-900 text-slate-900 dark:text-white hover:border-slate-300 dark:hover:border-slate-800'
                          }`}
                        >
                          <span className="font-sans font-bold text-sm tracking-tight">{cat.label}</span>
                          <div className="flex items-center justify-between mt-2 w-full">
                            <span className={`text-[10px] font-mono uppercase tracking-wider block ${
                              selectedCategory === cat.id ? 'text-indigo-100' : 'text-slate-400'
                            }`}>
                              {count} {count === 1 ? 'Project' : 'Projects'}
                            </span>
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                              selectedCategory === cat.id ? 'bg-indigo-500/40 text-indigo-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}>
                              <Icon className="w-4 h-4" />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active category projects pills selection */}
                  <div className="flex flex-wrap gap-2 border-b border-slate-100 dark:border-slate-900/60 pb-5 pt-1">
                    {AUTOMATIONS_DATA.filter(a => a.category === selectedCategory).map((aut) => (
                      <button
                        key={aut.id}
                        onClick={() => setActiveAutomationId(aut.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-sans font-medium transition cursor-pointer flex items-center gap-2 ${
                          activeAutomationId === aut.id
                            ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-200 dark:border-indigo-900/40'
                            : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-900/40 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${activeAutomationId === aut.id ? 'bg-indigo-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-700'}`} />
                        <span>{aut.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Campaign description container */}
                <div className="p-6 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-900 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-900 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest block mb-1">
                        ACTIVE SYSTEM SCHEMATIC
                      </span>
                      <h4 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white tracking-tight leading-tight">
                        {activeAutomation.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        System Sub-scope: {activeAutomation.campaignName}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1 md:justify-end max-w-sm">
                      {activeAutomation.platforms.map(p => (
                        <span key={p} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold font-mono text-indigo-400 tracking-wider block uppercase">SYSTEM SCOPE DESCRIPTION</span>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                          {activeAutomation.description}
                        </p>
                      </div>
                      <div className="space-y-1.5 pt-2 border-t border-slate-50 dark:border-slate-900/40">
                        <h5 className="font-bold font-sans text-xs uppercase tracking-wider text-slate-400">
                          CAMPAIGN BRIEF & OBJECTIVES
                        </h5>
                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-xs font-mono">
                          {activeAutomation.brief}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {activeAutomation.storage && (
                        <div>
                          <h5 className="font-bold font-sans text-xs uppercase tracking-wider text-slate-400">
                            DATA LOGGING & MASTER STORAGE
                          </h5>
                          <p className="text-slate-600 dark:text-slate-350 text-xs italic font-mono mt-1">
                            💾 {activeAutomation.storage}
                          </p>
                        </div>
                      )}

                      {activeAutomation.limits && (
                        <div>
                          <h5 className="font-bold font-sans text-xs uppercase tracking-wider text-slate-400 mb-1.5">
                            PLATFORM LIMITS & RATE PROTECTIONS
                          </h5>
                          <ul className="space-y-1">
                            {activeAutomation.limits.map((l, i) => (
                              <li key={i} className="text-xs text-amber-500 flex items-start gap-1.5 leading-relaxed font-mono">
                                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                <span>{l}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Embedded Pipeline Flow chart visualizer */}
                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-widest font-semibold text-slate-400">
                    INTERACTIVE COMPILER SCHEMAS
                  </h4>
                  <PipelineVisualizer nodes={activeAutomation.flowchart} />
                </div>
              </motion.div>
            )}

            {/* AI VOICE RECEPTIONISTS & CHATBOTS */}
            {activeTab === 'chatbots' && (
              <motion.div
                key="chatbots-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="border-b border-slate-200 dark:border-slate-900 pb-4">
                  <h3 className="font-sans font-bold text-2xl text-slate-900 dark:text-white">
                    GHL AI Voice Agents & Conversational Assistants
                  </h3>
                  <p className="font-sans text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Deploying custom-configured natural voice pipelines and support characters built on top of Retell, Vapi, and GoHighLevel.
                  </p>
                </div>

                {/* Agent Selection tabs */}
                <div className="flex flex-wrap gap-2.5">
                  {VOICE_AGENTS_DATA.map((agent, index) => (
                    <button
                      key={agent.id}
                      onClick={() => {
                        setSelectedAgentIndex(index);
                        setChatbotStep(-1);
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-sans font-semibold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        selectedAgentIndex === index
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-sm'
                          : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-900 hover:bg-slate-50 dark:hover:bg-slate-900'
                      }`}
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      {agent.name.split('(')[0].trim()}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Side: Voice Assistant Sandbox */}
                  <div className="lg:col-span-5 bg-slate-950 text-white p-5 rounded-3xl border border-slate-850 space-y-5 shadow-xl relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
                    
                    {/* Top Status Header */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-[10px] font-mono font-bold tracking-wider text-emerald-400">TELEPHONY CH. ACTIVE</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">G.711 / Opus / Vapi v2</span>
                    </div>

                    <div className="flex gap-4 items-center bg-slate-900/60 p-3 rounded-2xl border border-slate-850">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-indigo-500 flex items-center justify-center text-white scale-102 shadow-md">
                          <PhoneCall className="w-5 h-5 animate-pulse" />
                        </div>
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border border-slate-900 rounded-full"></span>
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-mono font-extrabold text-white">
                          {activeChatbot.role}
                        </h4>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1.5 font-sans">
                          <span>{activeChatbot.businessName}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-slate-500 text-[9px]">{activeChatbot.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Simulation Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          {chatbotStep !== -1 ? 'SCENARIO DEMO RUNNING' : 'LIVE CONVERSATIONAL AUDITOR'}
                        </span>
                        {chatbotStep !== -1 ? (
                          <button 
                            onClick={() => setChatbotStep(-1)}
                            className="text-[9px] font-mono text-slate-400 hover:text-white underline cursor-pointer"
                          >
                            Switch to Live Sandbox
                          </button>
                        ) : (
                          <button 
                            onClick={() => {
                              setChatbotStep(0);
                              setCustomChatHistory(prev => ({ ...prev, [selectedAgentIndex]: [] }));
                            }}
                            className="text-[9px] font-mono text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                          >
                            Run Scenario Script
                          </button>
                        )}
                      </div>

                      {chatbotStep === -1 ? (
                        /* LIVE SANDBOX */
                        <div className="space-y-3.5">
                          {/* Messages Flow */}
                          <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-850 h-[220px] overflow-y-auto custom-scrollbar space-y-3 text-xs">
                            {customChatHistory[selectedAgentIndex]?.length === 0 && (
                              <div className="h-full flex flex-col items-center justify-center text-center p-4 text-slate-500 space-y-2">
                                <Cpu className="w-6 h-6 text-slate-600 animate-pulse" />
                                <p className="font-sans text-[11px] leading-relaxed">
                                  Telephony link ready. Ask this assistant custom operations questions using the text box or the quick-ask chips!
                                </p>
                              </div>
                            )}

                            {customChatHistory[selectedAgentIndex]?.map((msg, index) => (
                              <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1`}>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[9px] font-mono text-slate-500 uppercase">
                                    {msg.sender === 'user' ? 'Caller' : 'Assistant'}
                                  </span>
                                  <span className="text-[9px] text-slate-600">{msg.timestamp}</span>
                                </div>
                                <div className={`p-2.5 rounded-xl max-w-[90%] leading-relaxed ${
                                  msg.sender === 'user' 
                                    ? 'bg-indigo-650 text-white rounded-tr-none' 
                                    : 'bg-slate-950 text-slate-100 rounded-tl-none border border-slate-800'
                                }`}>
                                  {msg.text}
                                </div>

                                {msg.latency && (
                                  <div className="text-[9px] font-mono text-emerald-500 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 mt-1 flex items-center gap-1.5">
                                    <span>STT: {msg.latency.stt}ms</span>
                                    <span>•</span>
                                    <span>LLM: {msg.latency.llm}ms</span>
                                    <span>•</span>
                                    <span>TTS: {msg.latency.tts}ms</span>
                                    <span>•</span>
                                    <span className="font-bold">Total: {msg.latency.total}ms</span>
                                  </div>
                                )}
                              </div>
                            ))}

                            {chatIsTyping && (
                              <div className="flex flex-col items-start space-y-1">
                                <span className="text-[9px] font-mono text-slate-500 uppercase">Assistant is speaking...</span>
                                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl rounded-tl-none flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
                                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Quick Inquiry Chips */}
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-mono uppercase tracking-wide text-slate-500 font-semibold">Quick Inquiry Chips</span>
                            <div className="flex flex-wrap gap-1.5">
                              {selectedAgentIndex === 0 && (
                                <>
                                  <button onClick={() => handleSendCustomMessage("What are your clinic hours?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">What are dental hours?</button>
                                  <button onClick={() => handleSendCustomMessage("How much is your uninsured clinical package?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">Uninsured Packages</button>
                                  <button onClick={() => handleSendCustomMessage("Do you have openings this Thursday?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">Thursday availability</button>
                                </>
                              )}
                              {selectedAgentIndex === 1 && (
                                <>
                                  <button onClick={() => handleSendCustomMessage("How do I map dynamic custom fields inside GHL webhooks?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">Mapping webhooks</button>
                                  <button onClick={() => handleSendCustomMessage("Are your database connections HIPAA compliant?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">EMR Privacy Compliances</button>
                                  <button onClick={() => handleSendCustomMessage("What certifications do you have?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">n8n Certifications</button>
                                </>
                              )}
                              {selectedAgentIndex === 2 && (
                                <>
                                  <button onClick={() => handleSendCustomMessage("I missed theMedicare webinar. Can I get a replay link?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">Missed webinar link</button>
                                  <button onClick={() => handleSendCustomMessage("What counties do you operate in?")} className="px-2 py-1 bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-300 rounded cursor-pointer transition">County zip check</button>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Message box form */}
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              value={userChatInput}
                              onChange={(e) => setUserChatInput(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleSendCustomMessage(userChatInput)}
                              placeholder={`Type a question for ${activeChatbot.role.split(' ')[0]}...`}
                              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                            />
                            <button 
                              onClick={() => handleSendCustomMessage(userChatInput)}
                              className="p-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition cursor-pointer"
                            >
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* SEQUENCE SCENARIO PLAYBACK */
                        <div className="space-y-4">
                          <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 text-xs leading-relaxed max-h-[220px] overflow-y-auto custom-scrollbar space-y-3">
                            {activeChatbot.dialogExample.slice(0, chatbotStep + 1).map((d, index) => (
                              <div key={index} className="space-y-1.5">
                                <div className="text-slate-400 font-semibold flex items-center gap-1 font-mono text-[10px]">
                                  <Users className="w-3 h-3 text-indigo-500" /> CALLER:
                                </div>
                                <div className="text-slate-300 italic pl-1.5 border-l border-indigo-500">"{d.user}"</div>
                                
                                <div className="text-emerald-400 font-semibold flex items-center gap-1 font-mono text-[10px] mt-2">
                                  <PhoneCall className="w-3 h-3 text-emerald-500" /> AI RECEPTIONIST:
                                </div>
                                <div className="text-white bg-slate-950 p-2.5 rounded-xl border border-slate-800 leading-relaxed">
                                  {d.agent}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex gap-2">
                            {chatbotStep < activeChatbot.dialogExample.length - 1 ? (
                              <button
                                onClick={() => setChatbotStep(chatbotStep + 1)}
                                className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold cursor-pointer transition"
                              >
                                Trigger Next Turn
                              </button>
                            ) : (
                              <div className="text-xs text-emerald-400 text-center w-full font-mono font-semibold p-1 animate-pulse">
                                🎉 Preset Scenario Concluded Successfully!
                              </div>
                            )}
                            <button
                              onClick={() => setChatbotStep(-1)}
                              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs cursor-pointer transition"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Side: Prompt and Knowledge base auditor */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Prompt Auditor */}
                    <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-900 shadow-sm">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-900 mb-4">
                        <span className="text-xs font-mono text-indigo-500 dark:text-indigo-400 font-semibold uppercase tracking-wide">
                          VAPI STAGES: System Prompts Builder
                        </span>
                        <button
                          onClick={() => handleCopyPrompt(activeChatbot.systemPrompt, 'prompt')}
                          className="text-[10px] px-2.5 py-1 bg-slate-100 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 rounded hover:bg-slate-100 dark:hover:bg-slate-900 font-mono transition"
                        >
                          {copiedText === 'prompt' ? '✓ Copied Prompt' : 'Copy System Setup'}
                        </button>
                      </div>
                      
                      <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl font-mono text-[11px] text-slate-700 dark:text-slate-300 overflow-x-auto max-h-[220px] whitespace-pre-wrap leading-relaxed border border-slate-200/50 dark:border-slate-800/60">
                        {activeChatbot.systemPrompt}
                      </div>
                    </div>

                    {/* Knowledge base auditor */}
                    <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-900 shadow-sm">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-900 mb-4">
                        <span className="text-xs font-mono text-emerald-500 dark:text-emerald-400 font-semibold uppercase tracking-wide">
                          VAPI STAGES: Local Knowledge-Base Markdown
                        </span>
                        <button
                          onClick={() => handleCopyPrompt(activeChatbot.knowledgeBase, 'kb')}
                          className="text-[10px] px-2.5 py-1 bg-slate-100 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 rounded hover:bg-slate-100 dark:hover:bg-slate-900 font-mono transition"
                        >
                          {copiedText === 'kb' ? '✓ Copied KB' : 'Copy Local KB'}
                        </button>
                      </div>
                      
                      <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl font-mono text-[11px] text-slate-700 dark:text-slate-300 overflow-x-auto max-h-[160px] whitespace-pre-wrap leading-relaxed border border-slate-200/50 dark:border-slate-800/60">
                        {activeChatbot.knowledgeBase}
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* API INTEGRATIONS & SYNC TAB */}
            {activeTab === 'integrations' && (
              <motion.div
                key="integrations-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="border-b border-slate-200 dark:border-slate-900 pb-4">
                  <h3 className="font-sans font-bold text-2xl text-slate-900 dark:text-white">
                    3rd Party Rest APIs & Sync Integrations
                  </h3>
                  <p className="font-sans text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Exhibiting real-time bidirectional data mapping pipelines securely built within legal privacy standards.
                  </p>
                </div>

                {API_INTEGRATIONS_DATA.map(project => (
                  <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Architecture and security context */}
                    <div className="lg:col-span-5 bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-900 shadow-sm space-y-4">
                      <div>
                        <span className="text-[10px] font-mono text-indigo-500 uppercase tracking-widest font-semibold block mb-0.5">
                          REST API INTEGRATION SPECIALTY
                        </span>
                        <h4 className="font-sans font-bold text-lg text-slate-900 dark:text-white leading-tight">
                          {project.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Integration middleware: {project.tool}
                        </p>
                      </div>

                      <div className="space-y-3 pt-2">
                        <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                          COMPLIANCE & LEGAL SAFEGUARDS
                        </h5>
                        <ul className="space-y-2">
                          {project.architectureNotes?.map((note, i) => (
                            <li key={i} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex items-start gap-1.5">
                              <Check className="w-4 h-4 text-emerald-500 bg-emerald-500/10 rounded p-0.5 shrink-0 mt-0.5" />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-900">
                        <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                          SYNC PIPELINE SETUP SEQUENCE
                        </h5>
                        <ul className="space-y-1 p-1">
                          {project.setupSteps?.map((step, idx) => (
                            <li key={idx} className="text-[11px] font-mono text-slate-500 leading-tight">
                              Step {idx + 1}: {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Sync Payload mapper */}
                    <div className="lg:col-span-7 bg-slate-900 text-slate-200 p-5 rounded-3xl border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                            BIDIRECTIONAL FIELD MAPPER
                          </span>
                          <p className="text-[10px] text-slate-500 font-mono">
                            Direction: {project.syncDirection}
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase">
                          REST JSON
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full font-mono text-xs">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-400 text-left">
                              <th className="pb-2 font-medium">GHL Custom Field Key</th>
                              <th className="pb-2 font-medium">➔ ➔ ➔</th>
                              <th className="pb-2 font-medium">Target EMR Value</th>
                              <th className="pb-2 font-medium text-right font-mono">Validate</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {project.fields.map((f, i) => (
                              <tr key={i} className="hover:bg-slate-800/40">
                                <td className="py-2.5 font-semibold text-sky-400">{f.sourceField}</td>
                                <td className="py-2.5 text-slate-500">syncs</td>
                                <td className="py-2.5 text-slate-300">{f.targetField}</td>
                                <td className="py-2.5 text-right">
                                  <span className={`inline-block text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded border ${
                                    f.required 
                                      ? 'text-emerald-400 border-emerald-400/20 bg-emerald-400/10' 
                                      : 'text-slate-500 border-slate-700 bg-slate-800/50'
                                  }`}>
                                    {f.required ? 'REQUIRED' : 'PASSIVE'}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                ))}
              </motion.div>
            )}

            {/* CONTACT & SIMULATOR TAB */}
            {activeTab === 'contact' && (
              <motion.div
                key="contact-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Elegant centered contact options */}
                <div className="flex justify-center">
                  <div className="w-full max-w-2xl bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-900 shadow-sm space-y-6">
                    <div className="space-y-2 text-center">
                      <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/60 mb-3">
                        <Users className="w-6 h-6" />
                      </div>
                      <h4 className="font-sans font-bold text-lg text-slate-900 dark:text-white">
                        Let's Build Your Automations
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
                        Whether you need complex comment-trigger sequence Drops, Scope of Appointment Medicare webinar compliant gates, EHR/CRM rest API middleman decoders, or high-performing design sub-account snapshots, I engineer structures that last.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {/* Gmail/Email Connection link */}
                      <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-900/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-start gap-3 text-sm hover:border-indigo-200 dark:hover:border-indigo-950/40 transition">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center text-rose-500 shrink-0">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-slate-400 uppercase font-semibold">DIRECT GMAIL SUPPORT</span>
                          <a 
                            href="mailto:huzaifanadeem2018@gmail.com" 
                            className="font-sans font-semibold text-slate-800 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline transition-colors block text-sm mt-0.5"
                          >
                            huzaifanadeem2018@gmail.com
                          </a>
                        </div>
                      </div>

                      {/* WhatsApp Trigger link */}
                      <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-900/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-start gap-3 text-sm hover:border-indigo-200 dark:hover:border-indigo-950/40 transition">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-500 shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-slate-400 uppercase font-semibold">WHATSAPP DIRECT CHAT</span>
                          <a 
                            href="https://wa.me/923003300569"
                            target="_blank"
                            rel="noreferrer"
                            className="font-sans font-semibold text-slate-800 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline transition-colors block text-sm mt-0.5"
                          >
                            +92 300 3300569
                          </a>
                        </div>
                      </div>

                      {/* LinkedIn Profile link */}
                      <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-900/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-start gap-3 text-sm hover:border-indigo-200 dark:hover:border-indigo-950/40 transition">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center text-indigo-505 shrink-0">
                          <Linkedin className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-slate-400 uppercase font-semibold">LINKEDIN NETWORKING</span>
                          <a 
                            href="https://www.linkedin.com/in/muhammad-huzaifa-hf1316/"
                            target="_blank"
                            rel="noreferrer"
                            className="font-sans font-semibold text-slate-800 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline transition-colors block text-sm mt-0.5"
                          >
                            muhammad-huzaifa-hf1316
                          </a>
                        </div>
                      </div>

                      {/* Location details */}
                      <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-900/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-start gap-3 text-sm">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center text-slate-500 shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-slate-400 uppercase font-semibold">PRIMARY HUB</span>
                          <span className="font-sans font-semibold text-slate-800 dark:text-white block text-sm mt-0.5">
                            Lahore, Pakistan
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-900 py-10 mt-16 transition-colors text-slate-500 dark:text-slate-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                  MH
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white leading-none">
                    Muhammad Huzaifa
                  </h4>
                  <p className="text-[9px] font-mono mt-1 text-slate-400 uppercase">
                    AI Automation & GHL Solutions Architect
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <a 
                  href="https://www.linkedin.com/in/muhammad-huzaifa-hf1316/"
                  target="_blank"
                  rel="noreferrer referrerPolicy='no-referrer'"
                  className="hover:text-indigo-500 cursor-pointer"
                >
                  LINKEDIN
                </a>
                <span>•</span>
                <a 
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer referrerPolicy='no-referrer'"
                  className="hover:text-indigo-500 cursor-pointer"
                >
                  GITHUB
                </a>
                <span>•</span>
                <a 
                  href="mailto:huzaifanadeem2018@gmail.com"
                  className="hover:text-indigo-500 cursor-pointer"
                >
                  GET IN TOUCH
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 dark:border-slate-900 pt-6 text-[10px] text-center text-slate-400 font-mono">
              <span>© {new Date().getFullYear()} MUHAMMAD HUZAIFA. ALL ARCHITECTURES DECODER REGISTERED UNDER APPLICABLE LICENSES.</span>
            </div>
          </div>
        </footer>

        {/* Toast Notification Container (Iframe-Safe & Non-blocking) */}
        {toast && (
          <div id="toast-notif-box" className="fixed bottom-6 right-6 z-50 max-w-sm bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xl p-4 flex items-start gap-3 backdrop-blur-md transition-all">
            <div className="w-7 h-7 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 mt-0.5">
              <CheckCircle className="w-4.5 h-4.5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white leading-tight">
                {toast.title}
              </h4>
              <p className="font-sans text-[10.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button 
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-white text-base leading-none cursor-pointer p-0.5 font-mono select-none"
            >
              ×
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
