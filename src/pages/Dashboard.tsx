import React, { useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { StatsOverview } from '../components/dashboard/StatsOverview';
import { RuleSetViewer } from '../components/dashboard/RuleSetViewer';
import { TenantList } from '../components/dashboard/TenantList';
import { Button } from '../components/ui/Button';
import { Search, Bell, Settings, Plus, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockOrgs } from './mockData';
import { Org } from '../components/dashboard/OrgSwitcher';

export default function Dashboard() {
  const [selectedOrgs, setSelectedOrgs] = useState<Org[]>([]); // Empty array = All Orgs
  const isSingleTenant = selectedOrgs.length === 1;
  const isMultiTenant = selectedOrgs.length !== 1;
  const isFilteredMultiTenant = selectedOrgs.length > 1;
  // Filter orgs for the list view
  const displayedOrgs = selectedOrgs.length > 0 ? mockOrgs.filter(org => selectedOrgs.some(s => s.id === org.id)) : mockOrgs;
  const currentOrg = isSingleTenant ? selectedOrgs[0] : null;
  return <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar selectedOrgs={selectedOrgs} orgs={mockOrgs} onSwitchOrg={setSelectedOrgs} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-slate-900">
              {isSingleTenant ? `${currentOrg?.name} Dashboard` : isFilteredMultiTenant ? `Overview (${selectedOrgs.length} Selected)` : 'Global Overview'}
            </h1>
            {isSingleTenant && <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-100">
                {currentOrg?.plan} Plan
              </span>}
            {isFilteredMultiTenant && <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100 flex items-center gap-1">
                <Filter size={10} />
                Filtered View
              </span>}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder={isMultiTenant ? 'Search tenants...' : 'Search resources...'} className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 bg-slate-50" />
            </div>
            <div className="h-6 w-px bg-slate-200 mx-2" />
            <button className="text-slate-500 hover:text-slate-700 relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-medium">
              AD
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {/* Header Actions */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {isMultiTenant ? 'System Status' : 'Network Overview'}
                </h2>
                <p className="text-slate-500 mt-1">
                  {isSingleTenant ? `Managing security policies and traffic for ${currentOrg?.name}.` : isFilteredMultiTenant ? `Monitoring health for ${selectedOrgs.length} selected organizations.` : 'Monitoring health and performance across all managed organizations.'}
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="hidden sm:flex">
                  <Settings size={16} className="mr-2" />
                  Configure View
                </Button>
                <Button>
                  <Plus size={16} className="mr-2" />
                  {isMultiTenant ? 'Add Tenant' : 'Add Rule'}
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <StatsOverview mode={isMultiTenant ? 'multi' : 'single'} />

            {/* Dynamic Content based on Context */}
            <AnimatePresence mode="wait">
              {isMultiTenant ? <motion.div key="multi-tenant-view" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} exit={{
              opacity: 0,
              y: -20
            }} transition={{
              duration: 0.2
            }} className="space-y-6">
                  <TenantList orgs={displayedOrgs} onSelectOrg={org => setSelectedOrgs([org])} />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Placeholder for Global Alerts or Map */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-64 flex items-center justify-center text-slate-400">
                      Global Alert Map Visualization Placeholder
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-64 flex items-center justify-center text-slate-400">
                      System Resource Usage Chart Placeholder
                    </div>
                  </div>
                </motion.div> : <motion.div key={`single-tenant-view-${currentOrg?.id}`} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} exit={{
              opacity: 0,
              y: -20
            }} transition={{
              duration: 0.2
            }} className="space-y-6">
                  <RuleSetViewer />

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[300px]">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">
                        Traffic Analysis
                      </h3>
                      <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                        Traffic Chart Visualization Placeholder
                      </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">
                        Recent Events
                      </h3>
                      <div className="space-y-4">
                        {[1, 2, 3, 4].map(i => <div key={i} className="flex gap-3 items-start">
                            <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500 flex-shrink-0" />
                            <div>
                              <p className="text-sm text-slate-900 font-medium">
                                Policy updated by Admin
                              </p>
                              <p className="text-xs text-slate-500">
                                2 hours ago • Rule #124
                              </p>
                            </div>
                          </div>)}
                      </div>
                    </div>
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>;
}