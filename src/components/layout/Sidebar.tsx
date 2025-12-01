import React from 'react';
import { Shield, Settings, Bell, HelpCircle, LogOut } from 'lucide-react';
import { OrgSwitcher, Org } from '../dashboard/OrgSwitcher';
import { navItems } from './NavItems';

interface SidebarProps {
  selectedOrgs: Org[];
  orgs: Org[];
  onSwitchOrg: (orgs: Org[]) => void;
}
export function Sidebar({
  selectedOrgs,
  orgs,
  onSwitchOrg
}: SidebarProps) {
  const isSingleTenant = selectedOrgs.length === 1;
  const currentOrg = isSingleTenant ? selectedOrgs[0] : null;

  return <div className="w-64 bg-slate-950 h-screen flex flex-col border-r border-slate-800 flex-shrink-0">
      {/* Header / Org Switcher */}
      <div className="p-4 border-b border-slate-800">
        <div className="mb-4 flex items-center gap-2 px-2">
          <div className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center">
            <Shield size={14} className="text-white" />
          </div>
          <span className="font-bold text-white tracking-tight">
            NetGuard Admin
          </span>
        </div>
        <OrgSwitcher selectedOrgs={selectedOrgs} orgs={orgs} onSwitch={onSwitchOrg} />
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {isSingleTenant ? 'Organization' : 'Global Management'}
        </div>

        {navItems.map((item, index) => <button key={index} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium
              ${item.active ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}>
            {item.icon}
            {item.label}
          </button>)}

        <div className="mt-8 px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          System
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors text-sm font-medium">
          <Settings size={20} />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors text-sm font-medium">
          <Bell size={20} />
          Notifications
          <span className="ml-auto bg-indigo-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
            3
          </span>
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors text-sm font-medium">
          <HelpCircle size={20} />
          Support
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-colors text-sm font-medium mt-1">
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>;
}