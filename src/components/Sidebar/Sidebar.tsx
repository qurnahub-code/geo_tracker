"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Target, Users, Settings, Activity } from 'lucide-react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <Activity className={styles.icon} />
        <span>Profound.ai</span>
      </div>
      
      <nav className={styles.nav}>
        <Link href="/" className={`${styles.navItem} ${pathname === '/' ? styles.active : ''} btn fade-in stagger-1`}>
          <LayoutDashboard size={18} />
          Overview
        </Link>
        <Link href="/prompts" className={`${styles.navItem} ${pathname === '/prompts' ? styles.active : ''} btn fade-in stagger-2`}>
          <Target size={18} />
          Prompts
        </Link>
        <Link href="/competitors" className={`${styles.navItem} ${pathname === '/competitors' ? styles.active : ''} btn fade-in stagger-3`}>
          <Users size={18} />
          Competitors
        </Link>
      </nav>

      <div className={styles.spacer} />

      <nav className={`${styles.nav} ${styles.settings}`}>
        <Link href="/settings" className={`${styles.navItem} ${pathname === '/settings' ? styles.active : ''} btn fade-in stagger-4`}>
          <Settings size={18} />
          Settings
        </Link>
      </nav>
    </aside>
  );
}
