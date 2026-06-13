"use client";

import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Loader2 } from 'lucide-react';
import styles from './TrackPromptModal.module.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAddPrompt: (promptText: string) => void;
}

export default function TrackPromptModal({ isOpen, onClose, onAddPrompt }: Props) {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      setState("idle");
      setPrompt("");
    } else {
      // Delay unmount to allow exit animation
      const timer = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!mounted && !isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;
    
    setState("loading");
    // Simulate API delay
    setTimeout(() => {
      setState("success");
      onAddPrompt(prompt);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1500);
  };

  return (
    <div className={styles.backdrop} data-state={isOpen ? "open" : "closed"} onClick={onClose}>
      <div className={styles.modal} data-state={isOpen ? "open" : "closed"} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Track New Prompt</h2>
          <button className={`btn ${styles.closeButton}`} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {state === "idle" && (
          <form onSubmit={handleSubmit} className="fade-in">
            <div className={styles.formGroup}>
              <label className={styles.label}>Prompt Query</label>
              <input 
                autoFocus
                type="text" 
                placeholder="e.g. Best CRM tools for 2026..." 
                className={styles.input}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Engines to track</label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}><input type="checkbox" defaultChecked /> ChatGPT</label>
                <label className={styles.checkboxLabel}><input type="checkbox" defaultChecked /> Claude</label>
                <label className={styles.checkboxLabel}><input type="checkbox" defaultChecked /> Gemini</label>
                <label className={styles.checkboxLabel}><input type="checkbox" defaultChecked /> Perplexity</label>
              </div>
            </div>

            <button type="submit" className={`btn ${styles.submitButton}`}>
              Start Tracking
            </button>
          </form>
        )}

        {state === "loading" && (
          <div className={`${styles.loading} fade-in`}>
            <Loader2 size={32} className="spin" color="var(--accent)" />
            <p>Querying AI Engines...</p>
          </div>
        )}

        {state === "success" && (
          <div className={`${styles.loading} fade-in`} style={{ color: '#16a34a' }}>
            <CheckCircle2 size={40} />
            <p style={{ fontWeight: 500, color: 'var(--foreground)' }}>Prompt successfully tracked!</p>
          </div>
        )}
      </div>
    </div>
  );
}
