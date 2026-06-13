"use client";

import React from 'react';
import { Search, Bell } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.searchBar}>
        <Search size={18} color="var(--text-muted)" />
        <input type="text" placeholder="Search prompts or brands..." className={styles.searchInput} />
      </div>

      <div className={styles.actions}>
        <button className="btn" style={{ color: 'var(--text-muted)' }}>
          <Bell size={20} />
        </button>
        <div className={`${styles.profile} btn`} style={{ cursor: 'pointer' }}>
          <div className={styles.avatar}>A</div>
          <span>Acme Corp</span>
        </div>
      </div>
    </header>
  );
}
