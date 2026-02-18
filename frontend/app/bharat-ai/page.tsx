"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/navbar";
import ReactMarkdown from "react-markdown";

import { Send, Mic } from "lucide-react";
import SpeechRecognition, {
    useSpeechRecognition,
} from "react-speech-recognition";

export default function BharatAIPage() {
    const [messages, setMessages] = useState([
        {
            role: "bot",
            text: "Namaste! I'm BharatAI — your civil engineering assistant.\nAsk me anything: construction costs, Vastu, contractors, materials in India.",
        },
    ]);

    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    // 🔥 hydration-safe mount check
    const [mounted, setMounted] = useState(false);

    // speech hook
    const {
        transcript,
        listening: isListening,
        resetTranscript,
        browserSupportsSpeechRecognition,
    } = useSpeechRecognition();

    // mount effect
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (transcript && !isListening) {
            setInput(transcript.trim());
        }
    }, [transcript, isListening]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    // ❗ AFTER all hooks
    if (!mounted) return null;

    const send = async () => {
        if (!input.trim()) return;
        const q = input.trim();

        setMessages((prev) => [...prev, { role: "user", text: q }]);
        setInput("");
        resetTranscript();
        setIsLoading(true);

        try {
            const projectContext = JSON.parse(
                localStorage.getItem("projectContext") || "{}",
            );

            const res = await fetch("https://niwas-backend.onrender.com/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: q,
                    context: projectContext,
                }),
            });

            if (!res.ok) throw new Error("Backend error");

            const data = await res.json();
            setMessages((prev) => [
                ...prev,
                { role: "bot", text: data.reply || "No reply received." },
            ]);
        } catch (err) {
            console.error(err);
            setMessages((prev) => [
                ...prev,
                {
                    role: "bot",
                    text: "Backend not responding. Start your FastAPI server.",
                },
            ]);
        }

        setIsLoading(false);
    };

    const toggleVoice = () => {
        if (!browserSupportsSpeechRecognition) {
            alert("Voice not supported in this browser. Best on Chrome.");
            return;
        }
        if (isListening) {
            SpeechRecognition.stopListening();
        } else {
            SpeechRecognition.startListening({
                language: "en-IN",
                continuous: false,
                interimResults: false,
            });
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-gray-100 flex flex-col">
            <Navbar />
            <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6 md:py-12">
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white/90">
                        BharatAI
                    </h1>
                    <p className="mt-1 text-sm text-gray-400">
                        Civil Engineering • India-focused
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto space-y-6 md:space-y-8 pb-6">
                    {messages.map((m: any, i) => (
                        <div
                            key={i}
                            className={`flex flex-col ${
                                m.role === "user" ? "items-end" : "items-start"
                            }`}
                        >
                            <div
                                className={`max-w-[85%] md:max-w-[70%] px-5 py-3.5 rounded-2xl text-base leading-relaxed ${
                                    m.role === "user"
                                        ? "bg-blue-600/90 text-white"
                                        : "bg-[#1a1a1a] text-gray-100 border border-gray-800"
                                }`}
                            >
                                <div className="prose prose-invert max-w-none">
  <ReactMarkdown>
    {m.text}
  </ReactMarkdown>
</div>

                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex items-center gap-3 text-gray-400 text-sm">
                            <div className="w-5 h-5 rounded-full bg-gray-700 animate-pulse" />
                            Thinking...
                        </div>
                    )}

                    <div ref={bottomRef} />
                </div>

                <div className="mt-4 sticky bottom-0 bg-[#0a0a0a] pt-4">
                    <div className="flex items-center gap-3 bg-[#111111] border border-gray-800 rounded-full px-5 py-3">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    send();
                                }
                            }}
                            placeholder="Ask about costs, Vastu, contractors..."
                            className="flex-1 bg-transparent outline-none text-base placeholder-gray-500"
                        />

                        <button
                            onClick={toggleVoice}
                            className={`p-2 rounded-full ${
                                isListening
                                    ? "bg-red-600/70"
                                    : "hover:bg-gray-800"
                            } transition-colors`}
                            disabled={!browserSupportsSpeechRecognition}
                        >
                            <Mic size={20} />
                        </button>

                        <button
                            onClick={send}
                            disabled={isLoading || !input.trim()}
                            className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>

                    {!browserSupportsSpeechRecognition && (
                        <p className="text-xs text-gray-500 mt-2 text-center">
                            Voice not available — use Chrome for best experience
                        </p>
                    )}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 pb-6 flex flex-wrap gap-2 justify-center text-sm">
                {[
                    "1200 sqft house cost?",
                    "How to save on materials?",
                    "Vastu tips for north-facing plot?",
                ].map((q, i) => (
                    <button
                        key={i}
                        onClick={() => setInput(q)}
                        className="px-4 py-1.5 rounded-full bg-gray-800/70 hover:bg-gray-700 text-gray-300 transition-colors text-xs"
                    >
                        {q}
                    </button>
                ))}
            </div>
        </div>
    );
}
