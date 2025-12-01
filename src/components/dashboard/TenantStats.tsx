import {  Activity, Users, ShieldCheck, AlertTriangle } from 'lucide-react';

export interface StatItem {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: string;
}
export interface StatsOverviewProps {
  mode: 'multi' | 'single';
}
  
export const multiTenantStats: StatItem[] = [{
    label: 'Total Active Tenants',
    value: '124',
    change: '+3 this week',
    trend: 'up',
    icon: <Users className="text-blue-600" size={20} />,
    color: 'bg-blue-50'
  }, {
    label: 'System Health',
    value: '98.9%',
    change: '-0.1% vs last week',
    trend: 'down',
    icon: <Activity className="text-emerald-600" size={20} />,
    color: 'bg-emerald-50'
  }, {
    label: 'Active Alerts',
    value: '12',
    change: '4 critical',
    trend: 'neutral',
    icon: <AlertTriangle className="text-amber-600" size={20} />,
    color: 'bg-amber-50'
  }, {
    label: 'Global Policies',
    value: '856',
    change: '+12 updates',
    trend: 'up',
    icon: <ShieldCheck className="text-indigo-600" size={20} />,
    color: 'bg-indigo-50'
  }];

export const singleTenantStats: StatItem[] = [{
    label: 'Connected Devices',
    value: '1,248',
    change: '+12% vs last month',
    trend: 'up',
    icon: <Users className="text-blue-600" size={20} />,
    color: 'bg-blue-50'
  }, {
    label: 'Uptime (30d)',
    value: '99.99%',
    change: 'Perfect record',
    trend: 'up',
    icon: <Activity className="text-emerald-600" size={20} />,
    color: 'bg-emerald-50'
  }, {
    label: 'Security Incidents',
    value: '0',
    change: 'Last 24 hours',
    trend: 'neutral',
    icon: <ShieldCheck className="text-indigo-600" size={20} />,
    color: 'bg-indigo-50'
  }, {
    label: 'Bandwidth Usage',
    value: '4.2 TB',
    change: 'Approaching limit',
    trend: 'down',
    icon: <AlertTriangle className="text-amber-600" size={20} />,
    color: 'bg-amber-50'
  }];

export const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

export const item = {
    hidden: {
      y: 20,
      opacity: 0
    },
    show: {
      y: 0,
      opacity: 1
    }
  };