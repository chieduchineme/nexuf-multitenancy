import React, { useState } from 'react';
import { ChevronDown, Building2, Globe, Check, Square, CheckSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export type Org = {
  id: string;
  name: string;
  plan: string;
};
interface OrgSwitcherProps {
  selectedOrgs: Org[]; // Empty array means "All Organizations"
  orgs: Org[];
  onSwitch: (orgs: Org[]) => void;
}
export function OrgSwitcher({
  selectedOrgs,
  orgs,
  onSwitch
}: OrgSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isAllSelected = selectedOrgs.length === 0;
  const toggleOrg = (org: Org) => {
    if (isAllSelected) {
      // If currently "All", switching to specific one
      onSwitch([org]);
    } else {
      const isSelected = selectedOrgs.some(o => o.id === org.id);
      if (isSelected) {
        // Remove org
        const newSelection = selectedOrgs.filter(o => o.id !== org.id);
        onSwitch(newSelection); // If empty, it becomes "All" automatically based on our logic, or we can keep it empty to mean "All"
      } else {
        // Add org
        onSwitch([...selectedOrgs, org]);
      }
    }
  };
  const selectAll = () => {
    onSwitch([]);
    setIsOpen(false);
  };
  const getLabel = () => {
    if (selectedOrgs.length === 0) return 'All Organizations';
    if (selectedOrgs.length === 1) return selectedOrgs[0].name;
    return `${selectedOrgs.length} Organizations`;
  };
  const getSubLabel = () => {
    if (selectedOrgs.length === 0) return 'Global View';
    if (selectedOrgs.length === 1) return selectedOrgs[0].plan;
    return 'Filtered View';
  };
  return <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 transition-colors text-left border border-transparent focus:outline-none focus:ring-2 focus:ring-slate-600">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-md ${selectedOrgs.length === 1 ? 'bg-indigo-500' : 'bg-emerald-500'} text-white`}>
            {selectedOrgs.length === 1 ? <Building2 size={16} /> : <Globe size={16} />}
          </div>
          <div className="flex flex-col truncate">
            <span className="text-sm font-medium text-slate-200 truncate">
              {getLabel()}
            </span>
            <span className="text-xs text-slate-500 truncate">
              {getSubLabel()}
            </span>
          </div>
        </div>
        <ChevronDown size={16} className={`text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div initial={{
          opacity: 0,
          y: -10,
          scale: 0.95
        }} animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }} exit={{
          opacity: 0,
          y: -10,
          scale: 0.95
        }} transition={{
          duration: 0.15
        }} className="absolute top-full left-0 right-0 mt-2 z-20 bg-slate-900 border border-slate-700 rounded-lg shadow-xl overflow-hidden py-1">
              <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                <span>Context</span>
                {selectedOrgs.length > 0 && <button onClick={selectAll} className="text-indigo-400 hover:text-indigo-300 text-[10px]">
                    Clear Filters
                  </button>}
              </div>

              <button onClick={selectAll} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-800 transition-colors text-left group">
                <div className="flex items-center justify-center w-8 h-8 rounded-md bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Globe size={16} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-slate-200">
                    All Organizations
                  </div>
                  <div className="text-xs text-slate-500">
                    Multi-tenant Overview
                  </div>
                </div>
                {isAllSelected && <Check size={16} className="text-emerald-500" />}
              </button>

              <div className="my-1 border-t border-slate-800" />

              <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Select Organizations
              </div>

              <div className="max-h-64 overflow-y-auto">
                {orgs.map(org => {
              const isSelected = selectedOrgs.some(o => o.id === org.id);
              return <button key={org.id} onClick={e => {
                e.stopPropagation();
                toggleOrg(org);
              }} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-800 transition-colors text-left group">
                      <div className={`flex-shrink-0 text-slate-400 group-hover:text-slate-200`}>
                        {isSelected ? <CheckSquare size={18} className="text-indigo-500" /> : <Square size={18} />}
                      </div>
                      <div className="flex items-center justify-center w-8 h-8 rounded-md bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <Building2 size={16} />
                      </div>
                      <div className="flex-1 truncate">
                        <div className="text-sm font-medium text-slate-200 truncate">
                          {org.name}
                        </div>
                        <div className="text-xs text-slate-500">{org.plan}</div>
                      </div>
                    </button>;
            })}
              </div>

              <div className="p-2 border-t border-slate-800 mt-1">
                <button className="w-full py-1.5 text-xs text-center text-slate-400 hover:text-slate-200 border border-dashed border-slate-700 rounded hover:border-slate-500 transition-colors">
                  + Add Organization
                </button>
              </div>
            </motion.div>
          </>}
      </AnimatePresence>
    </div>;
}