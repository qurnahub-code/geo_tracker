import React from 'react';
import styles from './Dashboard.module.css';

export interface PromptData {
  id: number;
  prompt: string;
  engine: string;
  rank: number;
  sentiment: "Positive" | "Neutral" | "Negative";
}

interface Props {
  prompts: PromptData[];
}

export default function PromptsTable({ prompts }: Props) {
  return (
    <div className={`${styles.tableCard} fade-in stagger-4`}>
      <h3 className={styles.cardTitle}>Recent Prompt Tracking</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Prompt Query</th>
            <th>Engine</th>
            <th>Brand Rank</th>
            <th>Sentiment</th>
          </tr>
        </thead>
        <tbody>
          {prompts.map((p) => {
            const sentimentClass = p.sentiment === "Positive" ? styles.badgePositive : p.sentiment === "Negative" ? styles.badgeNegative : styles.badgeNeutral;
            return (
              <tr key={p.id} className={`${styles.tableRow} fade-in`}>
                <td className={styles.promptCell}>{p.prompt}</td>
                <td>{p.engine}</td>
                <td>#{p.rank}</td>
                <td>
                  <span className={`${styles.badge} ${sentimentClass}`}>
                    {p.sentiment}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
