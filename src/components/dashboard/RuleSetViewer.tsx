import React, { useState } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ChevronRight, ChevronDown, Shield, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ruleGroups } from './RuleGroups';

export function RuleSetViewer() {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['g1']);
  const [searchTerm, setSearchTerm] = useState('');
  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]);
  };
  return <Card className="h-full" noPadding>
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <CardTitle>Network Policy Ruleset</CardTitle>
          <CardDescription>
            Manage firewall rules and traffic policies
          </CardDescription>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input type="text" placeholder="Search rules..." className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <div className="bg-slate-50/50 min-h-[400px]">
        {ruleGroups.map(group => <div key={group.id} className="border-b border-slate-100 last:border-0">
            <button onClick={() => toggleGroup(group.id)} className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-white border border-slate-200 text-slate-600 shadow-sm`}>
                  {group.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {group.name}
                  </h4>
                  <p className="text-xs text-slate-500">{group.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="neutral">{group.rules.length} rules</Badge>
                {expandedGroups.includes(group.id) ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
              </div>
            </button>

            <AnimatePresence>
              {expandedGroups.includes(group.id) && <motion.div initial={{
            height: 0,
            opacity: 0
          }} animate={{
            height: 'auto',
            opacity: 1
          }} exit={{
            height: 0,
            opacity: 0
          }} transition={{
            duration: 0.2
          }} className="overflow-hidden bg-white">
                  <div className="px-4 pb-4">
                    <div className="rounded-lg border border-slate-200 overflow-hidden">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                          <tr>
                            <th className="px-4 py-3 w-1/4">Rule Name</th>
                            <th className="px-4 py-3">Protocol</th>
                            <th className="px-4 py-3">Source</th>
                            <th className="px-4 py-3">Destination</th>
                            <th className="px-4 py-3">Action</th>
                            <th className="px-4 py-3 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {group.rules.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase())).map(rule => <tr key={rule.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-4 py-3 font-medium text-slate-900 flex items-center gap-2">
                                  <Shield size={14} className="text-slate-400" />
                                  {rule.name}
                                </td>
                                <td className="px-4 py-3 text-slate-600 font-mono text-xs">
                                  {rule.protocol}
                                </td>
                                <td className="px-4 py-3 text-slate-600">
                                  {rule.source}
                                </td>
                                <td className="px-4 py-3 text-slate-600">
                                  {rule.destination}
                                </td>
                                <td className="px-4 py-3">
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize
                                  ${rule.action === 'allow' ? 'bg-emerald-100 text-emerald-700' : rule.action === 'deny' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {rule.action}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <div className="flex items-center justify-end gap-2">
                                    <div className={`w-2 h-2 rounded-full ${rule.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                                    <span className="text-slate-500 capitalize">
                                      {rule.status}
                                    </span>
                                  </div>
                                </td>
                              </tr>)}
                        </tbody>
                      </table>
                      {group.rules.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && <div className="p-8 text-center text-slate-500 text-sm">
                          No rules found matching "{searchTerm}"
                        </div>}
                    </div>
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>)}
      </div>
    </Card>;
}