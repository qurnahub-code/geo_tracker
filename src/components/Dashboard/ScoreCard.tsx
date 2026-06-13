import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import styles from './Dashboard.module.css';

interface ScoreCardProps {
  title: string;
  score: string;
  change: string;
  isPositive: boolean;
  staggerClass: string;
}

export default function ScoreCard({ title, score, change, isPositive, staggerClass }: ScoreCardProps) {
  return (
    <div className={`${styles.card} fade-in ${staggerClass}`}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <div className={styles.scoreWrapper}>
        <span className={styles.score}>{score}</span>
        <span className={`${styles.change} ${isPositive ? styles.changePositive : styles.changeNegative}`}>
          {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {change}
        </span>
      </div>
    </div>
  );
}
