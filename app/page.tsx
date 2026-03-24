"use client";

import { useState } from "react";

// --- Quiz Data ---

type PersonalityKey = "boldAdventurer" | "cozyClassic" | "zenMinimalist" | "healthNut";

const personalities: Record<PersonalityKey, { name: string; coffee: string; tagline: string; description: string }> = {
  boldAdventurer: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    description: "You tackle life head-on. You don't wait for things to happen — you make them happen. Your coffee should be just as fearless as you are.",
  },
  cozyClassic: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    description: "You know what you love and you lean into it fully. Life's best moments are the simple, warm ones — and your coffee reflects that perfectly.",
  },
  zenMinimalist: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    description: "You cut through the noise and find the essence of things. No fuss, no frills — just clarity. Your coffee is pure and intentional, just like you.",
  },
  healthNut: {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    description: "You treat your body as the adventure vehicle it is. Every choice is intentional, every habit is purposeful. Your coffee fuels the best version of you.",
  },
};

const questions: { question: string; answers: { text: string; personality: PersonalityKey }[] }[] = [
  {
    question: "Pick a Netflix Saturday:",
    answers: [
      { text: "A show that gets your heart pumping — action, thrillers, docs", personality: "boldAdventurer" },
      { text: "A comfort rewatch you know by heart", personality: "cozyClassic" },
      { text: "A slow, thoughtful documentary or foreign film", personality: "zenMinimalist" },
      { text: "Something inspiring — a nature doc or wellness series", personality: "healthNut" },
    ],
  },
  {
    question: "It's Saturday morning. What's your ideal vibe?",
    answers: [
      { text: "Hiking a trail before 7am", personality: "boldAdventurer" },
      { text: "Reading in a cozy blanket fort", personality: "cozyClassic" },
      { text: "Quiet meditation and journaling", personality: "zenMinimalist" },
      { text: "Farmers market + smoothie run", personality: "healthNut" },
    ],
  },
  {
    question: "You're packing for a trip. You are:",
    answers: [
      { text: "Throwing stuff in a bag the night before", personality: "boldAdventurer" },
      { text: "Bringing every comfort item just in case", personality: "cozyClassic" },
      { text: "One perfectly organized carry-on, nothing extra", personality: "zenMinimalist" },
      { text: "Researching the best hiking trails and healthy restaurants", personality: "healthNut" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Boundless energy and fearlessness", personality: "boldAdventurer" },
      { text: "Making any space feel warm and welcoming", personality: "cozyClassic" },
      { text: "Complete mental clarity at all times", personality: "zenMinimalist" },
      { text: "Perfect health and vitality forever", personality: "healthNut" },
    ],
  },
  {
    question: "Your ideal workspace:",
    answers: [
      { text: "Anywhere with wifi and a challenge to solve", personality: "boldAdventurer" },
      { text: "Your favorite spot at home with candles and a playlist", personality: "cozyClassic" },
      { text: "Minimalist desk, no clutter, total focus", personality: "zenMinimalist" },
      { text: "Standing desk by a window with a green smoothie nearby", personality: "healthNut" },
    ],
  },
  {
    question: "Pick a desert island item:",
    answers: [
      { text: "A flare gun and a survival kit", personality: "boldAdventurer" },
      { text: "A stack of your favorite books and a blanket", personality: "cozyClassic" },
      { text: "A journal and a pen", personality: "zenMinimalist" },
      { text: "Seeds to grow your own food", personality: "healthNut" },
    ],
  },
];

// --- Quiz Logic ---

function calculateResult(answers: PersonalityKey[]): PersonalityKey {
  const tally: Record<PersonalityKey, number> = {
    boldAdventurer: 0,
    cozyClassic: 0,
    zenMinimalist: 0,
    healthNut: 0,
  };
  for (const a of answers) tally[a]++;
  return (Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0]) as PersonalityKey;
}

// --- Components ---

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="text-center">
      <div className="mb-2 text-sm font-semibold tracking-widest uppercase" style={{ color: "var(--accent)" }}>
        Basecamp Coffee
      </div>
      <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
        What&apos;s Your Coffee Personality?
      </h1>
      <p className="mb-8 text-base" style={{ color: "var(--primary)" }}>
        Answer 6 quick questions and we&apos;ll match you with your perfect Basecamp brew.
      </p>
      <button
        onClick={onStart}
        className="w-full py-3 px-6 rounded-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
        style={{ background: "var(--primary)" }}
      >
        Start the Quiz
      </button>
    </div>
  );
}

function QuestionCard({
  question,
  index,
  total,
  onAnswer,
}: {
  question: (typeof questions)[0];
  index: number;
  total: number;
  onAnswer: (personality: PersonalityKey) => void;
}) {
  return (
    <div>
      {/* Progress */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: "var(--muted)" }}>
          Question {index + 1} of {total}
        </span>
      </div>
      <div className="w-full h-0.5 mb-6 rounded" style={{ background: "var(--border)" }}>
        <div
          className="h-full rounded transition-all duration-300"
          style={{ width: `${((index + 1) / total) * 100}%`, background: "var(--accent)" }}
        />
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold mb-6 leading-snug" style={{ color: "var(--foreground)" }}>
        {question.question}
      </h2>

      {/* Answers */}
      <div className="flex flex-col gap-3">
        {question.answers.map((answer, i) => (
          <button
            key={i}
            onClick={() => onAnswer(answer.personality)}
            className="w-full text-left py-4 px-5 border rounded-sm font-normal text-sm transition-all cursor-pointer"
            style={{ borderColor: "var(--border)", color: "var(--primary)", background: "white" }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
              (e.currentTarget as HTMLButtonElement).style.background = "#FFF8EE";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLButtonElement).style.background = "white";
            }}
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultScreen({ result, onRetake }: { result: PersonalityKey; onRetake: () => void }) {
  const p = personalities[result];
  const [copied, setCopied] = useState(false);

  function handleShare() {
    const message = `I'm a ${p.name} ☕ My perfect Basecamp Coffee brew is ${p.coffee}. What's yours?`;
    navigator.clipboard.writeText(message).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="text-center" style={{ animation: "fadeSlideUp 0.5s ease forwards" }}>
      <div className="mb-2 text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--muted)" }}>
        Your Coffee Personality
      </div>
      <h2 className="text-3xl font-bold mb-1" style={{ color: "var(--foreground)" }}>
        {p.name}
      </h2>
      <p className="text-sm italic mb-6" style={{ color: "var(--accent)" }}>
        &ldquo;{p.tagline}&rdquo;
      </p>

      <div className="py-5 px-6 rounded-sm mb-6" style={{ background: "#FFF8EE", border: "1px solid var(--border)" }}>
        <div className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "var(--muted)" }}>
          Your Perfect Brew
        </div>
        <div className="text-xl font-bold" style={{ color: "var(--primary)" }}>
          {p.coffee}
        </div>
      </div>

      <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--primary)" }}>
        {p.description}
      </p>

      <button
        onClick={handleShare}
        className="w-full py-3 px-6 rounded-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer mb-3"
        style={{ background: copied ? "var(--accent)" : "var(--primary)" }}
      >
        {copied ? "Copied to clipboard!" : "Share your result"}
      </button>

      <button
        onClick={onRetake}
        className="w-full py-3 px-6 rounded-sm font-semibold border transition-opacity hover:opacity-80 text-sm cursor-pointer"
        style={{ borderColor: "var(--border)", color: "var(--primary)", background: "white" }}
      >
        Retake the Quiz
      </button>
    </div>
  );
}

// --- Main App ---

export default function Home() {
  const [stage, setStage] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);
  const [result, setResult] = useState<PersonalityKey | null>(null);

  function handleStart() {
    setStage("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  }

  function handleAnswer(personality: PersonalityKey) {
    const newAnswers = [...answers, personality];
    if (currentQuestion + 1 >= questions.length) {
      setAnswers(newAnswers);
      setResult(calculateResult(newAnswers));
      setStage("result");
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function handleRetake() {
    setStage("intro");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: "var(--background)" }}
    >
      <div
        className="w-full max-w-lg rounded-sm p-10"
        style={{ background: "white", border: "1px solid var(--border)" }}
      >
        {stage === "intro" && <IntroScreen onStart={handleStart} />}
        {stage === "quiz" && (
          <QuestionCard
            question={questions[currentQuestion]}
            index={currentQuestion}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {stage === "result" && result && (
          <ResultScreen result={result} onRetake={handleRetake} />
        )}
      </div>
    </main>
  );
}
