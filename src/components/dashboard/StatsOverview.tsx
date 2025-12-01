import React, { Children } from 'react';
import { Card } from '../ui/Card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { StatsOverviewProps, multiTenantStats, singleTenantStats, container, item } from './TenantStats';

export function StatsOverview({
  mode
}: StatsOverviewProps) {
  const stats = mode === 'multi' ? multiTenantStats : singleTenantStats;
  return <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => <motion.div key={index} variants={item}>
          <Card className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.color}`}>{stat.icon}</div>
              <div className={`flex items-center text-xs font-medium ${stat.trend === 'up' ? 'text-emerald-600' : stat.trend === 'down' ? 'text-red-600' : 'text-slate-500'}`}>
                {stat.trend === 'up' && <ArrowUpRight size={14} className="mr-1" />}
                {stat.trend === 'down' && <ArrowDownRight size={14} className="mr-1" />}
                {stat.change}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                {stat.value}
              </h3>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
          </Card>
        </motion.div>)}
    </motion.div>;
}