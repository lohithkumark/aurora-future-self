import { useState } from "react";
import { Mic } from "lucide-react";

import { useHealth } from "../context/HealthContext";
import { calculateHealthScore } from "../lib/healthEngine";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";

import TypingIndicator from "../components/companion/TypingIndicator";

type Message = {
  role: "assistant" | "user";
  content: string;
};

const CompanionPage = () => {
  const { profile } = useHealth();

  const score = calculateHealthScore(profile);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hello, I'm Aurora. Based on your profile, your current Future Health Score is ${score}. How can I help you improve your future health?`,
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const { listening, startListening } =
    useSpeechRecognition();

  const speak = (text: string) => {
    const utterance =
      new SpeechSynthesisUtterance(text);

    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(
      utterance
    );
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userInput = input.toLowerCase();

    let response = `Your current health score is ${score}. Based on your profile, improving sleep consistency and reducing stress would provide the biggest long-term benefit.`;

    if (userInput.includes("sleep")) {
      response = `Your sleep quality is "${profile.sleep}". Improving sleep consistency could increase your projected health score significantly and reduce future health risks.`;
    } else if (userInput.includes("stress")) {
      response = `Your current stress level is ${profile.stress}/100. Lowering stress could improve burnout risk and increase your future health score.`;
    } else if (
      userInput.includes("activity") ||
      userInput.includes("exercise")
    ) {
      response = `Your activity level is "${profile.activity}". Increasing weekly exercise could improve cardiovascular health and long-term wellness.`;
    } else if (
      userInput.includes("hydration") ||
      userInput.includes("water")
    ) {
      response = `Your hydration level is "${profile.hydration}". Better hydration can improve recovery, focus and overall wellness.`;
    } else if (userInput.includes("future")) {
      response = `Aurora predicts that if you maintain healthy habits, your health trajectory can improve from ${score} today to approximately ${Math.min(
        score + 12,
        100
      )} within the next 2 years.`;
    } else if (userInput.includes("score")) {
      response = `Your current Future Health Score is ${score}. The fastest way to improve it is through better sleep quality, lower stress and consistent activity.`;
    } else if (userInput.includes("diet")) {
      response =
        "A balanced diet rich in protein, vegetables, fruits and hydration can improve long-term wellness and energy levels.";
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: input,
      },
    ]);

    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response,
        },
      ]);

      speak(response);

      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto flex h-screen max-w-md flex-col">

        {/* Header */}
        <div className="border-b border-white/10 p-5">
          <h1 className="text-2xl font-bold">
            Aurora AI
          </h1>

          <p className="text-sm text-gray-400">
            Personalized Future Health Companion
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 overflow-x-auto px-4 py-3">
          <button
            onClick={() =>
              setInput("How can I improve my sleep?")
            }
            className="rounded-full bg-white/10 px-4 py-2 text-sm"
          >
            💤 Sleep
          </button>

          <button
            onClick={() =>
              setInput("How can I reduce stress?")
            }
            className="rounded-full bg-white/10 px-4 py-2 text-sm"
          >
            🧠 Stress
          </button>

          <button
            onClick={() =>
              setInput(
                "How can I improve my future score?"
              )
            }
            className="rounded-full bg-white/10 px-4 py-2 text-sm"
          >
            📈 Score
          </button>

          <button
            onClick={() =>
              setInput("Tell me about my future")
            }
            className="rounded-full bg-white/10 px-4 py-2 text-sm"
          >
            🔮 Future
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[85%] rounded-2xl p-4 ${
                msg.role === "assistant"
                  ? "bg-white/10"
                  : "ml-auto bg-cyan-500"
              }`}
            >
              {msg.content}
            </div>
          ))}

          {isTyping && <TypingIndicator />}
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-4">
          <div className="flex gap-3">

            <input
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              placeholder="Ask Aurora..."
              className="
                flex-1
                rounded-xl
                bg-white/10
                px-4
                py-3
                outline-none
              "
            />

            <button
              onClick={sendMessage}
              className="
                rounded-xl
                bg-cyan-500
                px-5
                font-medium
              "
            >
              Send
            </button>

            <button
              onClick={() =>
                startListening((text) => {
                  setInput(text);
                })
              }
              className={`
                rounded-xl
                px-4
                ${
                  listening
                    ? "bg-red-500"
                    : "bg-violet-500"
                }
              `}
            >
              <Mic size={20} />
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CompanionPage;