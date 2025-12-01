import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { MoreHorizontal, ExternalLink, Activity, AlertCircle } from 'lucide-react';
import { Org } from './OrgSwitcher';
interface TenantListProps {
  orgs: Org[];
  onSelectOrg: (org: Org) => void;
}
export function TenantList({
  orgs,
  onSelectOrg
}: TenantListProps) {
  return <Card noPadding>
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <CardTitle>Tenant Directory</CardTitle>
          <CardDescription>
            Overview of all managed organizations
          </CardDescription>
        </div>
        <Button variant="outline" size="sm">
          Export Report
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Organization</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Users</th>
              <th className="px-6 py-4">Usage</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orgs.map((org, i) => <tr key={org.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                      {org.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">
                        {org.name}
                      </div>
                      <div className="text-xs text-slate-500">ID: {org.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant="neutral">{org.plan}</Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {i === 2 ? <>
                        <AlertCircle size={16} className="text-amber-500" />
                        <span className="text-amber-700 font-medium">
                          Warning
                        </span>
                      </> : <>
                        <Activity size={16} className="text-emerald-500" />
                        <span className="text-emerald-700 font-medium">
                          Healthy
                        </span>
                      </>}
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {Math.floor(Math.random() * 50) + 5} active
                </td>
                <td className="px-6 py-4">
                  <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900 rounded-full" style={{
                  width: `${Math.floor(Math.random() * 80) + 10}%`
                }} />
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => onSelectOrg(org)} title="Switch to this org">
                      <ExternalLink size={16} />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontal size={16} />
                    </Button>
                  </div>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </Card>;
}