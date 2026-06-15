import React, { useState } from 'react';
import { PipelineNode } from '../types';
import { Play, ArrowRight, Zap, PlayCircle, Clock, Check, Mail, Phone, AlertTriangle, Layers, Info } from 'lucide-react';

interface PipelineVisualizerProps {
  nodes: PipelineNode[];
}

export const PipelineVisualizer: React.FC<PipelineVisualizerProps> = ({ nodes }) => {
  const [selectedNode, setSelectedNode] = useState<PipelineNode | null>(nodes[0] || null);
  const [activeStepId, setActiveStepId] = useState<string | null>(null);

  const getNodeColor = (type: PipelineNode['type']) => {
    switch (type) {
      case 'trigger': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30';
      case 'action': return 'bg-sky-500/10 text-sky-500 border-sky-500/30';
      case 'condition': return 'bg-amber-500/10 text-amber-500 border-amber-500/30';
      case 'delay': return 'bg-violet-500/10 text-violet-500 border-violet-500/30';
      case 'split': return 'bg-pink-500/10 text-pink-500 border-pink-500/30';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/30';
    }
  };

  const getNodeBadge = (type: PipelineNode['type']) => {
    switch (type) {
      case 'trigger': return { label: 'TRIGGER', icon: Zap };
      case 'action': return { label: 'ACTION', icon: PlayCircle };
      case 'condition': return { label: 'IF/THEN', icon: AlertTriangle };
      case 'delay': return { label: 'DELAY', icon: Clock };
      case 'split': return { label: 'SPLIT', icon: Layers };
      default: return { label: 'STEP', icon: Info };
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 dark:bg-slate-900/40 p-4 sm:p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
      {/* Sidebar: Interactive Flow Nodes */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
          <h4 className="font-sans font-semibold text-sm text-slate-500 dark:text-slate-400">Interactive Pipeline Stream</h4>
          <span className="text-xs text-indigo-500 dark:text-indigo-400 font-mono">Click step to audit logic</span>
        </div>

        <div className="relative pl-4 space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {nodes.map((node, idx) => {
            const BadgeInfo = getNodeBadge(node.type);
            const isSelected = selectedNode?.id === node.id;
            const IconComponent = BadgeInfo.icon;

            return (
              <div 
                key={node.id} 
                id={`node-${node.id}`}
                className={`relative group cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? 'translate-x-1' 
                    : 'hover:translate-x-0.5'
                }`}
                onClick={() => {
                  setSelectedNode(node);
                  setActiveStepId(node.id);
                }}
              >
                {/* Node Dot / Logo */}
                <div className={`absolute left-[-15px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all bg-white dark:bg-slate-950 z-10 ${
                  isSelected 
                    ? 'border-indigo-500 text-indigo-500 scale-110 shadow-lg shadow-indigo-500/20' 
                    : 'border-slate-300 dark:border-slate-700 text-slate-400 group-hover:border-slate-400'
                }`}>
                  <span className="text-xs font-mono font-bold">{idx + 1}</span>
                </div>

                {/* Card Container */}
                <div className={`ml-8 p-4 rounded-xl border transition-all ${
                  isSelected 
                    ? 'bg-white dark:bg-slate-950 border-indigo-500/40 shadow-md shadow-slate-200/50 dark:shadow-none' 
                    : 'bg-white/80 dark:bg-slate-950/70 border-slate-200/60 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-950'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded border ${getNodeColor(node.type)}`}>
                      <IconComponent className="w-3 h-3" />
                      {BadgeInfo.label}
                    </span>
                    {node.duration && (
                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded">
                        ⌛ {node.duration}
                      </span>
                    )}
                  </div>
                  
                  <h5 className="font-sans font-medium text-sm text-slate-900 dark:text-slate-100 mb-1">
                    {node.label}
                  </h5>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {node.details}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right side: Detailed Property Auditor */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        {selectedNode ? (
          <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm h-full flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80 mb-3">
                <span className="text-xs font-mono text-indigo-500 dark:text-indigo-400 font-semibold tracking-wide">
                  SYSTEM LOG AUDITOR
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Node ID: {selectedNode.id}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono font-medium">STEP TITLE</h4>
                  <p className="font-sans font-semibold text-base text-slate-900 dark:text-slate-50 text-wrap mt-0.5">
                    {selectedNode.label}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono font-medium">OPERATIONAL DESCRIPTION</h4>
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {selectedNode.details || "No secondary notes declared for this step. Built entirely visual inside automation compiler."}
                  </p>
                </div>

                {selectedNode.tags && selectedNode.tags.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono font-medium mb-1.5">MUTABLE WORKSPACE TAGS</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedNode.tags.map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedNode.template && (
                  <div className="mt-4 p-3.5 bg-slate-50 dark:bg-slate-900/80 rounded-xl border border-slate-200/60 dark:border-slate-800/60 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2 border-b border-slate-200/60 dark:border-slate-800 pb-1.5">
                      <Mail className="w-3.5 h-3.5 text-indigo-500" />
                      <span>CRM Email Copy Hook</span>
                    </div>
                    {selectedNode.template.subject && (
                      <div className="mb-2">
                        <span className="text-slate-400">Subject:</span> <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedNode.template.subject}</span>
                      </div>
                    )}
                    <div className="whitespace-pre-line text-slate-600 dark:text-slate-300 italic pl-2 border-l-2 border-indigo-500 bg-slate-100/50 dark:bg-slate-900 p-2 rounded">
                      "{selectedNode.template.body}"
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500 bg-emerald-500/10 rounded p-0.5 shrink-0" />
              <span>GHL Trigger Logic Synced Successfully</span>
            </div>
          </div>
        ) : (
          <div className="h-full bg-slate-100 dark:bg-slate-950/40 p-6 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center text-slate-400">
            <Layers className="w-10 h-10 mb-2 stroke-1 text-slate-300 dark:text-slate-700" />
            <p className="text-xs">No node selected. Click any step in the flow to inspect database properties.</p>
          </div>
        )}
      </div>
    </div>
  );
};
