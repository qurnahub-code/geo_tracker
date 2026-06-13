"use client";

import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import styles from './Dashboard.module.css';

const data = [
  { name: 'Mon', ChatGPT: 4000, Claude: 2400, Perplexity: 2400 },
  { name: 'Tue', ChatGPT: 3000, Claude: 1398, Perplexity: 2210 },
  { name: 'Wed', ChatGPT: 2000, Claude: 9800, Perplexity: 2290 },
  { name: 'Thu', ChatGPT: 2780, Claude: 3908, Perplexity: 2000 },
  { name: 'Fri', ChatGPT: 1890, Claude: 4800, Perplexity: 2181 },
  { name: 'Sat', ChatGPT: 2390, Claude: 3800, Perplexity: 2500 },
  { name: 'Sun', ChatGPT: 3490, Claude: 4300, Perplexity: 2100 },
];

export default function Chart() {
  return (
    <div className={`${styles.chartCard} fade-in stagger-4`}>
      <h3 className={styles.cardTitle}>Visibility over Time (ChatGPT)</h3>
      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorCpt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--foreground)' }}
            />
            <Area type="monotone" dataKey="ChatGPT" stroke="var(--accent)" fillOpacity={1} fill="url(#colorCpt)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
