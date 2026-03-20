'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign, TrendingUp, Youtube, Gift, ShoppingBag,
  CreditCard, ArrowUpRight, ChevronRight, BarChart3
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const earningsData = [
  { month: 'Jul', brandDeals: 18000, adsense: 2400, affiliate: 1200, other: 800 },
  { month: 'Aug', brandDeals: 22000, adsense: 3100, affiliate: 1800, other: 1200 },
  { month: 'Sep', brandDeals: 15000, adsense: 2800, affiliate: 2100, other: 900 },
  { month: 'Oct', brandDeals: 35000, adsense: 4200, affiliate: 2800, other: 1500 },
  { month: 'Nov', brandDeals: 28000, adsense: 3900, affiliate: 3200, other: 2100 },
  { month: 'Dec', brandDeals: 42000, adsense: 5100, affiliate: 4100, other: 2800 },
];

const sources = [
  { label: 'Brand Deals', icon: DollarSign, color: '#6366f1', amount: 42000, change: '+18%', key: 'brandDeals' },
  { label: 'AdSense / YouTube', icon: Youtube, color: '#f87171', amount: 5100, change: '+31%', key: 'adsense' },
  { label: 'Affiliate Links', icon: Gift, color: '#34d399', amount: 4100, change: '+28%', key: 'affiliate' },
  { label: 'Other / Merch', icon: ShoppingBag, color: '#fbbf24', amount: 2800, change: '+33%', key: 'other' },
];

const totalMonthly = sources.reduce((s, src) => s + src.amount, 0);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-xl text-xs"
        style={{ background: 'var(--bg-overlay)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}>
        <p className="font-medium mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: ₹{p.value?.toLocaleString('en-IN')}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function EarningsPage() {
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year'>('month');

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
            Earnings Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            All your income streams in one place
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--bg-elevated)' }}>
          {(['month', 'quarter', 'year'] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize"
              style={{
                background: period === p ? 'var(--bg-overlay)' : 'transparent',
                color: period === p ? 'var(--text-primary)' : 'var(--text-muted)',
              }}>
              {p}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Total earnings hero */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="card relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(52,211,153,0.06))', border: '1px solid rgba(99,102,241,0.25)' }}>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-5">
          <DollarSign className="w-32 h-32" style={{ color: '#6366f1' }} />
        </div>
        <div className="relative z-10 flex items-center gap-8 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
              Total This {period === 'month' ? 'Month' : period === 'quarter' ? 'Quarter' : 'Year'}
            </p>
            <p className="text-4xl font-black text-gradient" style={{ fontFamily: 'var(--font-display)' }}>
              ₹{totalMonthly.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}>
            <TrendingUp className="w-4 h-4" style={{ color: '#34d399' }} />
            <span className="text-sm font-bold" style={{ color: '#34d399' }}>+24% vs last month</span>
          </div>
          <div className="text-right ml-auto">
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Projected Annual</p>
            <p className="text-xl font-black" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              ₹{(totalMonthly * 12).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Source breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {sources.map((src, i) => (
          <motion.div key={src.label}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.04 }}
            className="card group cursor-pointer card-hover">
            <div className="flex items-start justify-between mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${src.color}18` }}>
                <src.icon className="w-4 h-4" style={{ color: src.color }} />
              </div>
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: src.color }} />
            </div>
            <p className="text-xl font-black mb-0.5" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              ₹{src.amount.toLocaleString('en-IN')}
            </p>
            <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{src.label}</p>
            <p className="text-xs font-medium" style={{ color: '#34d399' }}>{src.change} this month</p>
          </motion.div>
        ))}
      </div>

      {/* Earnings chart */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
            Earnings Over Time
          </h3>
          <div className="flex gap-3">
            {sources.map(src => (
              <div key={src.label} className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: src.color }} />
                {src.label.split(' ')[0]}
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={earningsData}>
            <defs>
              {sources.map(src => (
                <linearGradient key={src.key} id={`grad-${src.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={src.color} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={src.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} width={52} />
            <Tooltip content={<CustomTooltip />} />
            {sources.map(src => (
              <Area key={src.key} type="monotone" dataKey={src.key} name={src.label}
                stroke={src.color} strokeWidth={2} fill={`url(#grad-${src.key})`} dot={false} stackId="1" />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent transactions */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
            Recent Transactions
          </h3>
          <button className="text-xs flex items-center gap-1" style={{ color: '#6366f1' }}>
            View all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2">
          {[
            { desc: 'NutriBlend Pro — Campaign Payment', amount: 35000, date: 'Dec 20', type: 'brand', status: 'paid' },
            { desc: 'YouTube AdSense — November', amount: 5100, date: 'Dec 18', type: 'adsense', status: 'paid' },
            { desc: 'TechGear India — 50% advance', amount: 11000, date: 'Dec 15', type: 'brand', status: 'paid' },
            { desc: 'Affiliate — Amazon Dec earnings', amount: 4100, date: 'Dec 12', type: 'affiliate', status: 'pending' },
          ].map((tx, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(99,102,241,0.1)' }}>
                <CreditCard className="w-4 h-4" style={{ color: '#6366f1' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{tx.desc}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{tx.date}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  +₹{tx.amount.toLocaleString('en-IN')}
                </p>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: tx.status === 'paid' ? 'rgba(52,211,153,0.1)' : 'rgba(251,191,36,0.1)',
                    color: tx.status === 'paid' ? '#34d399' : '#fbbf24',
                  }}>
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
