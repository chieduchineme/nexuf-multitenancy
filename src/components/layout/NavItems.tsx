import { LayoutDashboard, Users, Shield, Network, Database } from 'lucide-react';  
  
export const navItems = [{
    icon: <LayoutDashboard size={20} />,
    label: 'Dashboard',
    active: true
  }, {
    icon: <Network size={20} />,
    label: 'Network Topology',
    active: false
  }, {
    icon: <Shield size={20} />,
    label: 'Security Rules',
    active: false
  }, {
    icon: <Users size={20} />,
    label: 'Identity & Access',
    active: false
  }, {
    icon: <Database size={20} />,
    label: 'Audit Logs',
    active: false
  }];