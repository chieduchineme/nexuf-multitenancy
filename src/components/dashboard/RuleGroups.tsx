import { Globe, Network, Lock } from 'lucide-react';

type Rule = {
  id: string;
  name: string;
  protocol: string;
  source: string;
  destination: string;
  action: 'allow' | 'deny' | 'log';
  status: 'active' | 'inactive';
};
type RuleGroup = {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  rules: Rule[];
};


export const ruleGroups: RuleGroup[] = [{
  id: 'g1',
  name: 'Inbound Traffic Policies',
  description: 'Rules governing external traffic entering the network',
  icon: <Globe size={18} />,
  rules: [{
    id: 'r1',
    name: 'HTTP/HTTPS Allow',
    protocol: 'TCP',
    source: 'Any',
    destination: 'Web Servers',
    action: 'allow',
    status: 'active'
  }, {
    id: 'r2',
    name: 'SSH Access',
    protocol: 'TCP',
    source: 'VPN Subnet',
    destination: 'Mgmt Servers',
    action: 'allow',
    status: 'active'
  }, {
    id: 'r3',
    name: 'Block Malicious IPs',
    protocol: 'Any',
    source: 'Threat List',
    destination: 'Any',
    action: 'deny',
    status: 'active'
  }]
}, {
  id: 'g2',
  name: 'Internal Segmentation',
  description: 'East-west traffic controls between departments',
  icon: <Network size={18} />,
  rules: [{
    id: 'r4',
    name: 'Finance to HR',
    protocol: 'TCP',
    source: 'Finance VLAN',
    destination: 'HR VLAN',
    action: 'deny',
    status: 'active'
  }, {
    id: 'r5',
    name: 'Dev to Prod',
    protocol: 'Any',
    source: 'Dev VLAN',
    destination: 'Prod VLAN',
    action: 'log',
    status: 'active'
  }]
}, {
  id: 'g3',
  name: 'Compliance & Security',
  description: 'Mandatory security baselines applied to all endpoints',
  icon: <Lock size={18} />,
  rules: [{
    id: 'r6',
    name: 'Block Legacy Protocols',
    protocol: 'UDP/TCP',
    source: 'Any',
    destination: 'Any',
    action: 'deny',
    status: 'inactive'
  }]
}];