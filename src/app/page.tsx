"use client";

import { useState } from "react";
import ScoreCard from "@/components/Dashboard/ScoreCard";
import Chart from "@/components/Dashboard/Chart";
import PromptsTable, { PromptData } from "@/components/Dashboard/PromptsTable";
import TrackPromptModal from "@/components/Dashboard/TrackPromptModal";

const initialPrompts: PromptData[] = [
  { id: 1, prompt: "Best CRM for small business 2026", engine: "ChatGPT", rank: 1, sentiment: "Positive" },
  { id: 2, prompt: "Salesforce alternatives", engine: "Claude", rank: 3, sentiment: "Neutral" },
  { id: 3, prompt: "Top rated enterprise CRM tools", engine: "Perplexity", rank: 2, sentiment: "Positive" },
  { id: 4, prompt: "Affordable customer management software", engine: "Gemini", rank: 5, sentiment: "Negative" },
];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prompts, setPrompts] = useState<PromptData[]>(initialPrompts);

  const handleAddPrompt = (promptText: string) => {
    const engines = ["ChatGPT", "Claude", "Gemini", "Perplexity"];
    const randomEngine = engines[Math.floor(Math.random() * engines.length)];
    const randomRank = Math.floor(Math.random() * 5) + 1;
    const sentiments: ("Positive" | "Neutral" | "Negative")[] = ["Positive", "Neutral", "Negative"];
    const randomSentiment = sentiments[Math.floor(Math.random() * sentiments.length)];

    const newPrompt: PromptData = {
      id: Date.now(),
      prompt: promptText,
      engine: randomEngine,
      rank: randomRank,
      sentiment: randomSentiment,
    };

    setPrompts([newPrompt, ...prompts]);
  };

  return (
    <main style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="fade-in stagger-1">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Brand Visibility Overview</h1>
        <button 
          className="btn" 
          onClick={() => setIsModalOpen(true)}
          style={{ backgroundColor: 'var(--accent)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 500 }}
        >
          + Track New Prompt
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        <ScoreCard title="Global Visibility Score" score="78/100" change="+4.2%" isPositive={true} staggerClass="stagger-1" />
        <ScoreCard title="ChatGPT Share of Voice" score="42%" change="+1.2%" isPositive={true} staggerClass="stagger-2" />
        <ScoreCard title="Claude Recommendation" score="18%" change="-2.4%" isPositive={false} staggerClass="stagger-3" />
        <ScoreCard title="Total Tracked Prompts" score="1,245" change="+124" isPositive={true} staggerClass="stagger-4" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.5rem' }}>
        <Chart />
        <PromptsTable prompts={prompts} />
      </div>

      <TrackPromptModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddPrompt={handleAddPrompt}
      />
    </main>
  );
}
