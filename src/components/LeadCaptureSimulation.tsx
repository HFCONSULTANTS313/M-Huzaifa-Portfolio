import React, { useState, useEffect } from 'react';
import { PlayCircle, Database, Check, Cpu, Send, RefreshCw, Terminal, Layers } from 'lucide-react';

export const LeadCaptureSimulation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    industry: 'Real Estate',
    budget: '$1,000 - $3,000',
    notes: ''
  });

  const [simStatus, setSimStatus] = useState<'idle' | 'webhook_received' | 'database_checking' | 'ghl_created' | 'slack_notified' | 'completed'>('idle');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [showJson, setShowJson] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const industries = [
    'Real Estate',
    'Finance & CPA',
    'Medical & Dental Clinic',
    'Home Services / Contractors',
    'SaaS & Agencies',
    'E-commerce & Fitness'
  ];

  const budgets = [
    '<$1,000',
    '$1,000 - $3,000',
    '$3,000 - $5,000',
    '$5,000+'
  ];

  const addLog = (msg: string) => {
    setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const runSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setValidationError("Please provide a name and email to trigger the simulation pipeline.");
      return;
    }

    setValidationError(null);
    setConsoleLogs([]);
    setSimStatus('webhook_received');
  };

  useEffect(() => {
    if (simStatus === 'idle') return;

    if (simStatus === 'webhook_received') {
      addLog(`📡 POST /api/v1/webhook HTTP/1.1 received from client IP.`);
      addLog(`Payload: ${JSON.stringify({ name: formData.name, email: formData.email, industry: formData.industry, budget: formData.budget })}`);
      const timer = setTimeout(() => {
        addLog(`✔️ Token Authenticated successfully. Routing to Lead Router...`);
        setSimStatus('database_checking');
      }, 1200);
      return () => clearTimeout(timer);
    }

    if (simStatus === 'database_checking') {
      addLog(`🔍 Looking up GoHighLevel contact index for unique email: ${formData.email}`);
      const timer = setTimeout(() => {
        addLog(`⚠️ Contact record not found. Generating unique ASC_PATIENT_ID profile...`);
        addLog(`📂 Preparing database rows for writing...`);
        setSimStatus('ghl_created');
      }, 1200);
      return () => clearTimeout(timer);
    }

    if (simStatus === 'ghl_created') {
      addLog(`✨ GoHighLevel API contact successfully created! ID: ghl_rec_${Math.floor(Math.random() * 900000 + 100000)}`);
      addLog(`🏷️ Applying custom tags: [Industry_${formData.industry.replace(/\s+/g, '')}, Budget_${formData.budget.replace(/[^\w]/g, '')}]`);
      addLog(`📝 Syncing record properties with Google Sheets master log...`);
      const timer = setTimeout(() => {
        addLog(`✔️ GSheets rows successfully updated.`);
        setSimStatus('slack_notified');
      }, 1200);
      return () => clearTimeout(timer);
    }

    if (simStatus === 'slack_notified') {
      addLog(`💬 Deploying notification webhook payload to Huzaifa's Slack Workspace...`);
      addLog(`📣 Sending Discord notification update: "New Automation Lead: ${formData.name} in ${formData.industry}!"`);
      const timer = setTimeout(() => {
        addLog(`🚀 Slack and GHL Pipelines completely synchronized.`);
        setSimStatus('completed');
      }, 1200);
      return () => clearTimeout(timer);
    }

    if (simStatus === 'completed') {
      addLog(`🎉 SUCCESS: Lifecycle pipeline run completed with 0 errors. Response Status 201 Created.`);
    }
  }, [simStatus]);

  const resetSim = () => {
    setSimStatus('idle');
    setConsoleLogs([]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 text-slate-100 p-6 rounded-3xl shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-4 mb-6 gap-4">
        <div>
          <h4 className="font-sans font-bold text-lg text-emerald-400 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400 animate-pulse" />
            CRM & n8n Live Pipeline Playground
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Submit a simulated inquiry to watch Huzaifa's automated webhook pipeline process data.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {simStatus !== 'idle' && (
            <button 
              onClick={resetSim}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono flex items-center gap-1 transition"
            >
              <RefreshCw className="w-3 h-3" />
              Reset Engine
            </button>
          )}
          <button 
            onClick={() => setShowJson(!showJson)}
            className="text-xs px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 font-mono transition"
          >
            {showJson ? 'Terminal Logs' : 'View CRM JSON'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form panel */}
        <div className="lg:col-span-5 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
          <form onSubmit={runSimulation} className="space-y-4">
            {validationError && (
              <div id="validation-err-msg" className="p-3 text-xs bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl leading-relaxed animate-fade-in">
                ⚠️ {validationError}
              </div>
            )}
            <div>
              <label className="block text-xs uppercase text-slate-400 font-mono mb-1.5 font-semibold">Your Name *</label>
              <input 
                type="text" 
                name="name"
                required
                disabled={simStatus !== 'idle'}
                placeholder="CEO / Venture Partner"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans transition"
              />
            </div>

            <div>
              <label className="block text-xs uppercase text-slate-400 font-mono mb-1.5 font-semibold">Business Email *</label>
              <input 
                type="email" 
                name="email"
                required
                disabled={simStatus !== 'idle'}
                placeholder="partner@yourfirm.com"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase text-slate-400 font-mono mb-1.5 font-semibold">Target Industry</label>
                <select 
                  name="industry"
                  disabled={simStatus !== 'idle'}
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans transition block"
                >
                  {industries.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase text-slate-400 font-mono mb-1.5 font-semibold">Allocated Budget</label>
                <select 
                  name="budget"
                  disabled={simStatus !== 'idle'}
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans transition block"
                >
                  {budgets.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase text-slate-400 font-mono mb-1.5 font-semibold">Flow Scope (Optional)</label>
              <textarea 
                name="notes"
                rows={2}
                disabled={simStatus !== 'idle'}
                placeholder="We want to automate patient routing or comment replies..."
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans transition"
              />
            </div>

            <button 
              type="submit"
              disabled={simStatus !== 'idle'}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 font-bold rounded-xl text-slate-950 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              <Send className="w-4 h-4 shrink-0" />
              Trigger n8n Webhook Endpoint
            </button>
          </form>
        </div>

        {/* Process Flow & Logs */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          {!showJson ? (
            <div className="flex flex-col justify-between h-full space-y-6">
              {/* Process Stages Visual Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className={`p-3 rounded-xl border text-center transition-all ${
                  simStatus === 'webhook_received' 
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 scale-102 font-semibold' 
                    : simStatus !== 'idle' && simStatus !== 'webhook_received'
                      ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-500/70'
                      : 'border-slate-800/80 bg-slate-950/30 text-slate-500'
                }`}>
                  <Terminal className="w-4 h-4 mx-auto mb-1 text-slate-400 group" />
                  <span className="text-[10px] font-mono block">1. Webhook Post</span>
                </div>

                <div className={`p-3 rounded-xl border text-center transition-all ${
                  simStatus === 'database_checking' 
                    ? 'border-amber-500 bg-amber-500/10 text-amber-400 scale-102 font-semibold' 
                    : simStatus !== 'idle' && simStatus !== 'webhook_received' && simStatus !== 'database_checking'
                      ? 'border-amber-500/30 bg-amber-500/5 text-amber-500/70'
                      : 'border-slate-800/80 bg-slate-950/30 text-slate-500'
                }`}>
                  <Database className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                  <span className="text-[10px] font-mono block">2. DB Lookup</span>
                </div>

                <div className={`p-3 rounded-xl border text-center transition-all ${
                  simStatus === 'ghl_created' 
                    ? 'border-sky-500 bg-sky-500/10 text-sky-400 scale-102 font-semibold' 
                    : simStatus !== 'idle' && simStatus !== 'webhook_received' && simStatus !== 'database_checking' && simStatus !== 'ghl_created'
                      ? 'border-sky-500/30 bg-sky-500/5 text-sky-500/70'
                      : 'border-slate-800/80 bg-slate-950/30 text-slate-500'
                }`}>
                  <Layers className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                  <span className="text-[10px] font-mono block">3. CRM Sync</span>
                </div>

                <div className={`p-3 rounded-xl border text-center transition-all ${
                  simStatus === 'slack_notified' || simStatus === 'completed'
                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400 scale-102 font-semibold' 
                    : 'border-slate-800/80 bg-slate-950/30 text-slate-500'
                }`}>
                  <Send className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                  <span className="text-[10px] font-mono block">4. Alert Spool</span>
                </div>
              </div>

              {/* Console logs output */}
              <div className="flex-1 bg-black/80 rounded-2xl p-4 font-mono text-xs overflow-y-auto max-h-[220px] min-h-[160px] border border-slate-800/80 mt-2 space-y-1.5 custom-scrollbar">
                {consoleLogs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-600 italic">
                    <span>⚡ ENGINE IS READY TO SPIN...</span>
                    <span>Fill form and hit trigger webhook to test</span>
                  </div>
                ) : (
                  consoleLogs.map((log, idx) => (
                    <div key={idx} className={`${
                      log.includes('✔️') || log.includes('SUCCESS') ? 'text-emerald-400 font-semibold' :
                      log.includes('⚠️') || log.includes('received') ? 'text-amber-400' :
                      log.includes('POST') ? 'text-sky-400' : 'text-slate-300'
                    }`}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            /* JSON View */
            <div className="h-full bg-black/80 rounded-2xl p-4 font-mono text-xs border border-slate-800 overflow-y-auto max-h-[300px]">
              <div className="text-xs text-indigo-400 mb-2 border-b border-slate-800 pb-1 font-semibold flex items-center justify-between">
                <span>SIMULATED GHL/VAPI PAYLOAD SCHEMA</span>
                <span className="text-[10px] text-slate-500">Header v2021-07-28</span>
              </div>
              <pre className="text-emerald-400 leading-relaxed overflow-x-auto">
{JSON.stringify({
  action: "webhook_capture",
  timestamp: new Date().toISOString(),
  lead_connector: {
    locationId: "LOkua93I81LSDrlKr2C9",
    contact: {
      first_name: formData.name.split(' ')[0] || "John",
      last_name: formData.name.split(' ').slice(1).join(' ') || "Doe",
      email: formData.email,
      customFields: {
        "ASC_Industry": formData.industry,
        "ASC_Budget_Band": formData.budget,
        "ASC_Operational_Notes": formData.notes || "Not specified"
      },
      tags: [
        `GHL_${formData.industry.toUpperCase().replace(/\s+/g, "_")}`,
        `Budget_${formData.budget.replace(/[^\w]/g, '')}`
      ]
    }
  },
  router: {
    agent: "Muhammad Huzaifa",
    specialization: "AI Automation & Funnels Engineer",
    slack_channel: "#ghl-client-stream",
    sheets_id: "sheet_0x82f1b8a9cf291ab"
  }
}, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
